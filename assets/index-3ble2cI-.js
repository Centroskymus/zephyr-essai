(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))o(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const i of s.addedNodes)i.tagName==="LINK"&&i.rel==="modulepreload"&&o(i)}).observe(document,{childList:!0,subtree:!0});function n(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function o(r){if(r.ep)return;r.ep=!0;const s=n(r);fetch(r.href,s)}})();const U7="modulepreload",Q7=function(e,t){return new URL(e,t).href},yM={},yb=function(t,n,o){let r=Promise.resolve();if(n&&n.length>0){let i=function(f){return Promise.all(f.map(d=>Promise.resolve(d).then(h=>({status:"fulfilled",value:h}),h=>({status:"rejected",reason:h}))))};const a=document.getElementsByTagName("link"),c=document.querySelector("meta[property=csp-nonce]"),u=c?.nonce||c?.getAttribute("nonce");r=i(n.map(f=>{if(f=Q7(f,o),f in yM)return;yM[f]=!0;const d=f.endsWith(".css"),h=d?'[rel="stylesheet"]':"";if(!!o)for(let g=a.length-1;g>=0;g--){const y=a[g];if(y.href===f&&(!d||y.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${f}"]${h}`))return;const m=document.createElement("link");if(m.rel=d?"stylesheet":U7,d||(m.as="script"),m.crossOrigin="",m.href=f,u&&m.setAttribute("nonce",u),document.head.appendChild(m),d)return new Promise((g,y)=>{m.addEventListener("load",g),m.addEventListener("error",()=>y(new Error(`Unable to preload CSS for ${f}`)))})}))}function s(i){const a=new Event("vite:preloadError",{cancelable:!0});if(a.payload=i,window.dispatchEvent(a),!a.defaultPrevented)throw i}return r.then(i=>{for(const a of i||[])a.status==="rejected"&&s(a.reason);return t().catch(s)})},pu=[];function N7(e){const t=document.getElementById(e);return t?e==="home"?t.style.display!=="none":t.classList.contains("show"):!1}function j7(e){return e instanceof HTMLElement?e instanceof HTMLInputElement||e instanceof HTMLTextAreaElement||e.isContentEditable:!1}function Jo(e,{section:t,priority:n=0,allowWhileTyping:o=!1}){const s={section:t,handler:i=>!o&&j7(i.target)?!1:e(i),priority:n};return pu.push(s),pu.sort((i,a)=>a.priority-i.priority),()=>{const i=pu.indexOf(s);i>=0&&pu.splice(i,1)}}let bM=!1;function G7(){bM||(bM=!0,document.addEventListener("keydown",e=>{for(const t of pu)if(!(t.section!==null&&!N7(t.section))&&t.handler(e)===!0)return},!0))}function qa(e){let t=e>>>0;return()=>{t=t+1831565813|0;let n=Math.imul(t^t>>>15,1|t);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}}function tp(e){let t=2166136261;for(let n=0;n<e.length;n++)t^=e.charCodeAt(n),t=Math.imul(t,16777619);return t>>>0}let Hc=null,yh=null;const d0=new Map;function bb(e){Hc=e,d0.clear(),yh=e===null?null:qa(tp(`${e}:depart`))}function xM(){return Hc!==null}function bi(e){if(Hc===null)return;const t=d0.get(e)??0;d0.set(e,t+1),yh=qa(tp(`${Hc}:${e}:${t}`))}function bh(e){if(Hc===null)return Math.random;const t=d0.get(e)??0;return d0.set(e,t+1),qa(tp(`${Hc}:${e}:${t}`))}function Be(){return yh?yh():Math.random()}const jA="zephyr:",GA=new Map;function Dl(e){try{return localStorage.getItem(jA+e)}catch{return GA.get(e)??null}}function ff(e,t){try{localStorage.setItem(jA+e,t)}catch{GA.set(e,t)}}function Ru(e){const t=Dl(`best:${e}`);if(t===null)return 0;const n=Number.parseInt(t,10);return Number.isFinite(n)&&n>=0?n:0}function gm(e,t){const n=Math.max(0,Math.floor(t));return n<=Ru(e)?!1:(ff(`best:${e}`,String(n)),!0)}function zA(e){const t=Dl(e);if(t===null)return{};try{const n=JSON.parse(t);return n!==null&&typeof n=="object"?n:{}}catch{return{}}}function z7(){return zA("reussis")}function V7(e){ff("reussis",JSON.stringify(e))}function J7(){return Dl("reussis")!==null}function W7(){return zA("bandes")}function H7(e){const t=Dl(`vus:${e}`);if(t===null)return[];try{const n=JSON.parse(t);return Array.isArray(n)?n.filter(o=>typeof o=="string"):[]}catch{return[]}}function Y7(e,t){ff(`vus:${e}`,JSON.stringify(t))}function X7(){const e=Dl("carnet");if(e===null)return{};try{const t=JSON.parse(e);return t!==null&&typeof t=="object"?t:{}}catch{return{}}}function K7(e){ff("carnet",JSON.stringify(e))}function Z7(){const e=Dl("jour");if(e===null)return{};try{const t=JSON.parse(e);return t!==null&&typeof t=="object"?t:{}}catch{return{}}}function vM(e){ff("jour",JSON.stringify(e))}const Yc=["pixele","memoire","carte","code","compte","parfait","pansophie"];function df(e){return Math.min(5,Math.max(1,Math.floor(e)||1))}const eT=.2,Dt=3;function VA(e,t){const n=Math.max(0,Dt-Math.max(0,Math.floor(t)));return Math.round(e*n/Dt)}const xi=Dt;function _a(e,t=xi){const n=[];for(let o=0;o<t;o++){const r=e[o];n.push(r===void 0?"vide":r?"plein":"rate")}return n}function Ia(e){return e.map(t=>t==="plein"?"◆":t==="rate"?"✕":"◇").join(" ")}function zr(e){return e.length>=xi}function Bl(e){return zr(e)&&e.every(t=>t)}const ue={active:!1,injecting:!1,level:1,outcome:null,game:null,chronoBas:!1,erreurs:0,ecoule:!1};let Vl=null;const w2=new Set;function ym(e,t=null){if(ue.active)for(const n of w2)n({signal:e,cible:t})}const mc=new Map;function MM(e,t){for(const[n,o]of Object.entries(e))typeof o!="number"||!Yc.includes(n)||o-t<1||mc.set(n,df(o-t))}J7()?MM(z7(),0):MM(W7(),1);function wM(){V7(Object.fromEntries(mc))}let bm=!1;const H={get active(){return ue.active},get injecting(){return ue.injecting},get level(){return ue.level},meilleur(e){return mc.get(e)??0},jour(e){bm=e},get duJour(){return bm},get game(){return ue.game},get erreurs(){return ue.erreurs},get ecoule(){return ue.ecoule},get miseGardee(){return ue.outcome!==null&&!ue.ecoule&&ue.erreurs<Dt},get outcome(){return ue.outcome},begin(e,t=1){ue.active=!0,ue.game=e,ue.outcome=null,ue.level=t,ue.chronoBas=!1,ue.erreurs=0,ue.ecoule=!1},setInjecting(e){ue.injecting=e},report(e){ue.outcome=e,ue.active&&Vl?.verdict(e),ym(e?"gagne":"perdu")},signaler(e,t=null,n=1){e==="manche-ratee"&&ue.active&&!ue.ecoule&&ue.outcome===null&&(ue.erreurs=Math.min(Dt,ue.erreurs+Math.max(1,Math.floor(n))),Vl?.entame(ue.erreurs)),ym(e,t)},ecouter(e){return w2.add(e),()=>w2.delete(e)},end(){const e=ue.outcome===!0;return e&&ue.erreurs===0&&ue.game&&!bm&&ue.level>(mc.get(ue.game)??0)&&(mc.set(ue.game,ue.level),wM()),ue.active=!1,ue.injecting=!1,ue.outcome=null,ue.game=null,ue.level=1,ue.erreurs=0,ue.ecoule=!1,e},oublierReussis(){mc.clear(),wM()},setPresenter(e){Vl=e},showDiamonds(e){ue.active&&Vl?.diamonds(e)},showTime(e){if(!ue.active)return;Vl?.time(e),e<=0&&(ue.ecoule=!0);const t=e<=eT;t!==ue.chronoBas&&(ue.chronoBas=t,ym(t?"chrono-bas":"chrono-repris"))}},JA=["pixele","carte"],tT=5,A2=()=>({joues:0,gagnes:0,n:0,somme:0,meilleur:0}),k2=()=>Array.from({length:tT},A2),Ar=new Map,gc=new Map,$i={pixele:[],carte:[]};let _r=null,$s={n:0,nuls:0},Li=null;function Rn(e){return typeof e=="number"&&Number.isFinite(e)&&e>0?Math.floor(e):0}function AM(e){return typeof e=="number"&&Number.isFinite(e)&&e>0?e:0}function nT(e){if(!Array.isArray(e))return A2();const t=Rn(e[0]);if(t===0)return A2();const n=Rn(e[2]),o=n>0?AM(e[3]):0;return{joues:t,gagnes:Math.min(t,Rn(e[1])),n,somme:o,meilleur:n>0?Math.min(AM(e[4]),o/n):0}}function oT(){const e=X7(),t=e.reliques;if(t!==null&&typeof t=="object")for(const[i,a]of Object.entries(t)){if(!Yc.includes(i)||!Array.isArray(a))continue;const c=Rn(a[0]);c!==0&&Ar.set(i,{ramassees:c,gagnees:Math.min(c,Rn(a[1]))})}const n=e.niveaux;if(n!==null&&typeof n=="object")for(const[i,a]of Object.entries(n)){if(!Yc.includes(i)||!Array.isArray(a))continue;const c=k2().map((u,f)=>nT(a[f]));c.some(u=>u.joues>0)&&gc.set(i,c)}const o=e.vol;Array.isArray(o)&&(_r={duree:Rn(o[0]),score:Rn(o[1]),distance:Rn(o[2])});const r=e.vols;if(Array.isArray(r)){const i=Rn(r[0]);$s={n:i,nuls:Math.min(i,Rn(r[1]))}}const s=e.reconnus;if(s!==null&&typeof s=="object")for(const i of JA){const a=s[i];if(!Array.isArray(a))continue;const c=a.filter(u=>typeof u=="string");$i[i]=[...new Set(c)].slice(-600)}}oT();function Ja(){K7({reliques:Object.fromEntries([...Ar].map(([e,t])=>[e,[t.ramassees,t.gagnees]])),niveaux:Object.fromEntries([...gc].map(([e,t])=>[e,t.map(n=>[n.joues,n.gagnes,n.n,n.somme,n.meilleur])])),..._r?{vol:[_r.duree,_r.score,_r.distance]}:{},...$s.n>0?{vols:[$s.n,$s.nuls]}:{},reconnus:$i})}const mt={ramasser(e,t=1){const n=Ar.get(e)??{ramassees:0,gagnees:0};n.ramassees++,Ar.set(e,n);let o=null;if(!H.duJour){const r=gc.get(e)??k2();gc.set(e,r),o=r[df(t)-1]??null,o&&o.joues++}Li={jeu:e,cumul:o},Ja()},clore(e){const t=Li;if(Li=null,!t||!e)return;const n=Ar.get(t.jeu);if(!n)return;n.gagnees=Math.min(n.ramassees,n.gagnees+1);const{cumul:o}=t;o&&(o.gagnes=Math.min(o.joues,o.gagnes+1)),Ja()},mesurer(e,t){const n=Li?.jeu===e?Li.cumul:null;!n||!Number.isFinite(t)||t<0||(n.meilleur=n.n>0?Math.min(n.meilleur,t):t,n.n++,n.somme+=t,Ja())},reconnaitre(e,t){Li?.jeu!==e||$i[e].includes(t)||($i[e]=[...$i[e],t].slice(-600),Ja())},compte(e){return Ar.get(e)??{ramassees:0,gagnees:0}},niveaux(e){return(gc.get(e)??k2()).map(t=>({joues:t.joues,gagnes:t.gagnes,moyenne:t.n>0?t.somme/t.n:null,meilleur:t.n>0?t.meilleur:null}))},rencontre(e){return(Ar.get(e)?.ramassees??0)>0},noterVol(e){_r={duree:Rn(e.duree),score:Rn(e.score),distance:Rn(e.distance)},$s.n++,_r.score===0&&$s.nuls++,Ja()},get vols(){return{...$s}},get dernierVol(){return _r},get ramassees(){let e=0;for(const t of Ar.values())e+=t.ramassees;return e},reconnus(e){return $i[e]},oublier(){Ar.clear(),gc.clear(),_r=null,$s={n:0,nuls:0};for(const e of JA)$i[e]=[];Li=null,Ja()}};function k(e){const t=document.getElementById(e);if(!t)throw new Error(`Element introuvable : #${e}`);return t}function D(e){return document.getElementById(e)}function Uo(e,t=document){const n=t.querySelector(e);if(!n)throw new Error(`Selecteur sans correspondance : ${e}`);return n}function zn(e,t=document){return Array.from(t.querySelectorAll(e))}function pa(e,t){e.classList.remove(t),e.offsetWidth,e.classList.add(t)}function xb(e){const t=getComputedStyle(e).transitionDuration.split(",")[0]?.trim()??"",n=Number.parseFloat(t);return Number.isFinite(n)?t.endsWith("ms")?n:n*1e3:0}function oe(e){for(;e.firstChild;)e.removeChild(e.firstChild)}function kM(e=new Date){const t=n=>String(n).padStart(2,"0");return`${e.getFullYear()}-${t(e.getMonth()+1)}-${t(e.getDate())}`}function rT(e){return tp(`zephyr:${e}`)}function CM(e){return typeof e=="number"&&Number.isFinite(e)&&e>0?Math.floor(e):0}function xm(e){const t=Z7();return t.date!==e?{date:e,meilleur:0,essais:0}:{date:e,meilleur:CM(t.meilleur),essais:CM(t.essais)}}let Mr=null;const Js={get actif(){return Mr!==null},armer(e=new Date){Mr=kM(e)},quitter(){Mr=null},commencer(){if(Mr===null)return null;const e=xm(Mr);return vM({...e,essais:e.essais+1}),rT(Mr)},finir(e){if(Mr===null)return!1;const t=xm(Mr),n=Math.max(0,Math.floor(e));return n<=t.meilleur?!1:(vM({...t,meilleur:n}),!0)},resultat(e=new Date){return xm(Mr??kM(e))}},sT=.5;function iT(e,t,n,o){if(e.length===0)throw new Error("choisir : vivier vide");const r=new Map;n.forEach((a,c)=>r.set(a,c));let s=e.filter(a=>!r.has(t(a)));if(s.length===0){const a=Math.max(1,Math.floor(e.length*sT));s=e.slice().sort((c,u)=>(r.get(t(c))??0)-(r.get(t(u))??0)).slice(0,a)}const i=Math.min(s.length-1,Math.floor(o()*s.length));return s[i]}function aT(e,t){return[...e.filter(n=>n!==t),t].slice(-600)}function xh(e,t,n,o=Be){const r=H7(e),s=iT(t,n,xM()?LM(e):r,o);return xM()&&LM(e).push(n(s)),Y7(e,aT(r,n(s))),s}const C2=new Map;function LM(e){let t=C2.get(e);return t||C2.set(e,t=[]),t}function cT(){C2.clear()}const lT=520,uT=460;function vb(e,t){const n=e.getContext("2d");if(!n)throw new Error(`Contexte 2D indisponible sur #${e.id}`);const o=n;let r=0,s=0;function i(){const f=e.clientWidth||lT,d=e.clientHeight||uT,h=window.devicePixelRatio||1,p=Math.round(f*h),m=Math.round(d*h),g=e.width!==p||e.height!==m;g&&(e.width=p,e.height=m),r=f,s=d,o.setTransform(h,0,0,h,0,0),g&&t?.(r,s)}i();const a=new ResizeObserver(()=>i());a.observe(e);const c=window.matchMedia(`(resolution: ${window.devicePixelRatio}dppx)`),u=()=>i();return c.addEventListener("change",u),{ctx:o,get width(){return r},get height(){return s},measure:i,dispose(){a.disconnect(),c.removeEventListener("change",u)}}}let WA=null;function nre(e){WA=e}function HA(){return WA}const Vn=60,yc=1e3/Vn,EM=5,fT=600,SM=.01,dT=1e-6;function hT(e){const t=[...e].sort((n,o)=>n-o);return t[t.length>>1]}function pT(e){const t=hT(e);let n=0,o=0;for(const u of e){const f=Math.max(1,Math.round(u/t));f>4||(n+=u,o+=f)}const r=o?n/o:t,s=yc/r,i=Math.round(s);if(i>=1&&Math.abs(s-i)<SM*i)return yc/i;const a=r/yc,c=Math.round(a);return c>=2&&Math.abs(a-c)<SM*c?yc*c:r}function vi(e){let t=0,n=0,o=0;const r=[];let s=0,i=0;function a(f){t=requestAnimationFrame(a);const d=f-n;for(n=f,r.push(d),s+=d;r.length>2&&s-r[0]>=fT;)s-=r.shift();const h=pT(r),p=Math.round((f-i)/h),m=f-i-p*h;p>=1&&Math.abs(m)<h/4?(o+=p*h,i+=p*h+m/20):(o+=d,i=f);let g=Math.floor(o/yc+dT);g>EM?(g=EM,o=0):o=Math.max(0,o-g*yc);for(let y=0;y<g;y++)if(e.step()===!1){e.draw(),u();return}e.draw()}function c(){t||(n=performance.now(),i=n,o=0,r.length=0,s=0,t=requestAnimationFrame(a))}function u(){t&&(cancelAnimationFrame(t),t=0)}return{start:c,stop:u,get running(){return t!==0}}}function mT(e){let t=1,n=0;return{pas(){if(t>=1)return e();for(n+=t;n>=1;)if(n-=1,e()===!1)return!1},regler(o){t=Math.min(1,Math.max(.05,o)),n=0},get allure(){return t}}}const L2=new Set;let PM=!1;function TM(){for(const e of L2)e()}function Mb(e){return L2.add(e),gT(),()=>L2.delete(e)}function gT(){PM||(PM=!0,document.addEventListener("visibilitychange",()=>{document.visibilityState==="hidden"&&TM()}),window.addEventListener("blur",TM))}const Se=7,At=4,me=36,tn=0,Ws=3,YA=.7,h0={largeur:655,hauteur:323,min:.85,max:1.5},Gi={mort:2,plein:7,courbe:.6,lissage:.35,prise:330},wb={reaction:12,allure:.8},E2={garde:40},Ye={apres:4,declic:.72,garde:40,presage:24,recul:45,distMin:70,distMax:120,reculMin:40,declicFonce:.9,foncerMin:30,foncerMax:50,gardeFonce:110,libre:36,eclats:7,eclatVie:26},vh={attente:300,descente:800,lecture:700},et={ecart:39,rayon:2.6,largeur:56,repere:.5,fondu:.9,sensibilite:1,elan:220,raideur:320,amorti:.62,elastique:.35,molette:.8,badge:.7,cranEchelle:1.03,cranMs:400,vibre:6,bouton:76,boutonHaut:.5,boutonBord:22,lancer:180},XA=58,Ab=460,nn={force:2.5,fond:1.6,courbe:1.2,chase:.5,coeur:16,dessin:1.2,portee:410,vit:1.2,halo:3.6,pouss:1.2,rupture:198,frag:1.4},DM={pas:30,devant:40},BM=.35,yT=1.6,bT=6,$d=70,xT=55,vT=1.4,od={ecartMin:40,ecartMax:70,premierMin:50,premierMax:70},KA=6,un={duree:900,repit:60,cadence:1,ecartHaut:70,intervalleMin:4,carrees:.7,gigognes:.4,muettes:.35,pres:90,loin:200,mecheMin:40},ee={blanc:0,arriveeMax:240,freinage:30,porte:30,sortie:{recadre:26,recadreFin:80,efface:54,effaceFin:72,revient:78,revientFin:96,crache:102,atterrit:116,mue:120,fin:168,portee:48,hauteur:16},effondre:24,hauteur:.86,largeur:.5,rapport:1.1,goulot:26,pente:.06,cases:[24,22,20],chrono:[20,22,24],prime:10,boule:5,mue:90,roulade:72,paniqueMonte:20,elan:.16,frottement:.035,vMax:4.2,rebond:.35,mouDebut:.15},Nt={bosses:.18,lobes:3,rapport:1.15,hauteur:.86,largeur:.62,desordre:.8,detente:2,portee:3.2,voronoi:1.25,passage:.45,ploieMin:2,suite:.75,porte:0,recolle:10},Ei={hauteur:.9,largeur:.62,coeur:1,premier:6,dedouble:1.8},Z={dur:360,r:30,swaySpeed:.17,push:7,debLife:90,endWin:150,vit:1.55,vitIn:40,vitOut:60,fisDur:6,ptsMur:10,ptsObjet:4,trophMur:3,trophObjet:1,trophMax:36,popR0:90,popParTroph:2.2,popRMax:170,popDetruit:.65,popRepit:45,chaleurR:120,ondeImplo:32,ondeExplo:46,pluie:7,penteMin:-.3,penteMax:.65},S2=5,MT=1500,wT=2400,AT=1e3,kT=1300,CT=1.2,LT=.82,ET=1200,ZA=1200,ST=60,PT=60,TT=8,DT=80,sn={trajet:42,etalement:36,elan:.6,depassement:.5,tache:2.4,diffusion:22,pigment:.5,bond:.5,bondPas:18},e6=26,Mh=["#12649A","#008A8E","#44A766","#9468BF","#BB8D0C","#E583B7","#594AA1","#996B06","#0F6435","#962F11","#F4A354"],t6={devant:.55,teinte:.87},je={ecart:110,effrite:380,petite:2.5,grande:7,encre:.35,eclat:[2.5,8],vie:[1e3,1600],montee:80,lancer:.28,balance:3.5,rythme:1.6,cerne:{gris:.55,faux:.5},reflet:.85},lt={effrite:320,petit:2,grand:5,long:.6,vert:.2,installe:180,force:110,frein:3.2,gravite:260,monte:[70,130],flotte:6,vie:[900,1500]},n6="500",BT=46,RT=.78,o6="0.022em",J="#16160F",Ie="#FBFBF9",r6="#0F6435",np="#962F11",FT="#006467",ai="#9468BF",ci="#12649A",Rl="#008A8E",ma="#44A766",ga="#BB8D0C",op=1.9,xr={motes:5,motesOpacite:.85,motesTaille:2.1,portee:2.1,tremble:16,ampl:1.4,affoleVitesse:2.6,affoleEcart:1.25,arcs:3,fente:.32,ecart:.8,rotation:.2,eclats:4,onde:.5,ondeDepart:.6,ondeVie:22,ondePortee:2.2,rejet:2.5,rejetTrainee:.95,rejetVie:40,terniT:45,gris:.85,terniOpacite:.55},ir={...xr,ondeDepart:1,vrille:.25,eclats:6,rotation:.2},Fl="#AF484D",Hs={large:.9,encre:.25,opacite:.6},rp={lavis:{centre:.62,milieu:.82},cueilli:{centre:.92,milieu:1}},RM=14.4,$T=240,qT=2700,P2={jusqua:25,ecart:.15,voisins:2},_T=25,en={part:1/6,taille:1.3,cadence:66,ampleur:.16,cerne:7,rayon:34,anneau:42,trait:1.5,encre:.75,second:.35},Zo={detache:36,elan:12,gonfle:.25,relais:10,recadre:80,recadreFin:150,cadreRef:323,arret:92,tenue:80,accroche:130,hisse:152,coups:4,coup:37,pose:26,creux:5,depasse:4,cede:7,queue:92,pesanteur:.93,masse:3,raideur:.14,freinCoeur:1.1,raideurQueue:2.2,freinQueue:.12,freinBalance:.992,formation:48,efface:10,tient:10,retrait:28,reprise:14,fane:30,descend:10,feuille:160,coute:.28,largeur:26,pointe:260/24,chute:140,vaEtVient:1.8,balance:16,incline:.55,penche:.35,dessous:88,sous:30,flanche:68,tombeDernier:88,feuilleDernier:100,finPartie:188,repli:{remonte:112,mue:202,fin:250}},wh={elan:8,gonfle:.25,hauteur:120,duree:78,poids:.6,balance:7,vaEtVient:1.5,incline:14,derive:.25,taille:1.3,encre:1,fondu:.35},On={rayon:26,anneau:33,trait:1.5,encre:.35,rentre:6,yeuxApres:2,yeux:42},qs={premier:.9,plafond:1,encre:.8,montee:12,retour:6,tenue:150,effacement:90},Ee={portee:1.8,haut:.35,aller:6,tenue:30,taille:4,encre:.5,gonfle:.8,elan:1.6,monte:.5,vie:36,retard:4,emporte:.6},vm={bouffees:3,ecart:6},Ve={portee:.8,loin:66,pres:8.4,maxi:3,duree:39,corps:11,grossit:.3,elan:36,eventail:120,penche:12,rebond:.25,papier:.95,yeux:.55,pressent:.5},Bt={portee:180/655,videLoin:7200,videPres:600,plafond:.5,maxi:3,cadLoin:30,cadPres:4.8,chute:66,tours:.6,arrache:10,corps:11,grossit:.35,rougit:12},kb=22,qn={portee:120/11.235,plein:36,monte:1.6,longueur:16,partie:3,pince:.6,courbe:.45,onde:.3,tension:12,retour:27,rebond:.35,yeux:.45,marge:4},We="#9A9A90",Cb=360,Fu={ralenti:.3,relique:.25,entree:.15,sortie:.075,seuil:.002},IT=1800,OT=2700,$t={dur:Cb,rStart:7,rEnd:700,fillFrac:.275,seedRate:7,contre:.5,meandre:16,meandre2:6,meandre2T:1200,rive:50,veines:[.24,.56,.83],veineL:.065,lent:.7,vif:1.2,lumBord:.62,lumVeine:1.15,scint:.18,scintT:[150,300],ecluseAmont:220,ecluseAval:110,capte:.6,marge:5,voileAmont:24,voileAval:16,caillouPad:14,caillouAmont:3.5,caillouAval:2.8,caillouAcc:.7,caillouPousse:1.4,caillouPousseR:42,viteMax:1.7,fuiteMax:1,glisse:2,moteMax:320,seedSpeed:1.1,fadeIn:.06,fadeOut:.035,pushR:52,pushForce:1.4,spring:.008,damp:.9},Je={ref:600,max:220,traineeDebit:2,traineePas:9,bris:14,fumee:.55,fumeeCote:.45,dedans:.4,grainAlpha:.85,coudeR:16.5,coudeCote:300,coudeTrait:1.6,coudeGomme:2.2,coudeTombe:1/8,coinBas:10,basLong:60,fonduDepuis:.5},Ce={points:48,sous:8,iterations:12,raideur:.55,lisse:.2,g:1240,amorti:.993,amortiChute:.9995,bombe:660,pend:450,fouet:310,tord:220,tordY:120,decolle:.4,cedeBleue:.7125,cedeRouge:.7625,necrose:33,jonction:4,boutMin:15,boutMax:30,defaitMin:18,defaitMax:51,boutVieMin:27,boutVieMax:42,poussiereColle:6,poussiereTientMin:14,poussiereTientMax:28,grains:500},ot={course:90,duree:90,montee:10,emission:36,debit:4,tombe:1/8,vieMin:40,vieMax:75,elanMin:.6,elanMax:1.6,frein:.965,errance:.04,erranceMax:.35,rMin:.8,rMax:2.2,grainAlpha:.75},Qn={coin:34,coinTel:30,tige:28,debut:24,arrivee:439,vitrail:{debut:25,duree:202,pose:[0,40],serre:[44,52],ferme:[48,56],monte:[62,124],arret:[124,140],elan:[130,142],touche:[142,148],casse:150,lance:[150,156],enroule:[156,164],raccord:[180,202],escortes:20,rayonLache:30},retour:56,suitGeste:150},UT={epaisseur:4,portee:26,prise:.45,amorti:.82,biais:.15,tour:.5,sortieMax:4,arcMin:.15},QT={retrait:.88,nait:14,souffle:{periode:120,ampl:.04,entree:20},petale:{angle:0,pointe:0,effile:0,tremble:0,vite:[1.1,1.9],min:0},murmure:{vagues:[{amp:0,nombre:2.4,allure:.075,tour:.013,ph:0},{amp:0,nombre:3.3,allure:-.055,tour:-.009,ph:2}],serre:0,entree:30},chaos:{ecart:0,seuil:.35,entree:24},miette:{taille:[1.4,2.6],pese:.09,frein:.985,elan:.7,cadence:1/0,auSouffle:0},pese:.35,feuille:{pese:.14,frein:.955,freinX:.94},rond:{frottement:0,rotation:3,spin:.006,bascule:.012,amortiSpin:.94,amortiBascule:.92}},Ct={graine:63717,contraste:.25,brume:.3,flou:3.25,duree:300,heure0:.1,vols:1.5,passage:.8,freinDefi:.85,paliDefi:.25,paliDedale:.6,allureCalme:1.2,lissage:.04},hn={encre:1.25,portee:.55,debout:1,flou:2,brume:.65,brumeHaut:.3,respire:1,gouttes:90,encreGouttes:.55,chute:.8,glisse:.8,resserre:4,retombee:.9},qt={part:.6,passage:.22,haut:.4,horizon:.14,monts:1.3,suit:1,teinte:.13,lueur:.5,lueurPortee:120,lunaison:8},Lt={graine:4111,force:.6,eclairs:10,traits:.8,eclats:4,lointains:29,grondement:1,charge:.7,pluie:.75,ecart:50,fonceHaut:.45,fonceBas:.18,nuee:.5,encreCiel:5.6,encreMin:4.6,defi:.7},ln={oiseaux:11,plan:1,encre:1.6,retard:30,traversee:250,etale:26,depuis:.24,cime:.24,battement:2,serre:.3},Ur={force:.25,bords:.15,encre:.1,monte:7,tient:6,retombe:54},de={gouttes:280,trait:{court:3.5,long:9},encre:.45,penche:.68,sautes:.45,lenteur:3,emport:.2,bleu:{point:1.4,remonte:.3,encre:.3},rouge:{couchee:4,encre:.1},pigment:.85,fondu:1,tour:.95,profondeur:1,plans:4,ecartPente:.35,ecartVitesse:.6,coups:{force:.3,tous:8,largeur:220,vitesse:4},flotte:{ampleur:.4,rythme:3},rideaux:{part:.3,largeur:300}},te={montee:12,effondrement:2.5,entree:1.5,ecranRef:375,rMontee:32,accel:5,douceur:.3,seuil:{r:.35,duree:.4,ralenti:.15,marge:.05,eteint:1.2},x:.62,y:.33},ct={sombre:.85,noircit:1,ondule:3,bandes:64,onduleFine:1,allonge:.14,echos:4,traineReduite:.5,traineGarde:.65,tours:1,tourDuree:2.6},s6={a:360,garde:40},zt={duree:11,calme:3,entre:1,onde:{fin:3,creux:16,garde:.6,longueur:60,queue:2,couture:1.2},point:{coeur:6,contour:1.1,encre:.8,parait:.15,naissance:.3,grandit:.5,serre:.35,serreEn:.08,tenue:.33,coeurAcoup:1.6,monte:.05,retombe:.1}},FM={debut:1.85,echelon:.8,fondu:.3},ye={ciel:{debut:.15,duree:.9,ondulation:5,perle:6,traine:50},page:{lavage:.45,bavure:2,retardVrai:.15,masque:24},monts:{debut:.85,ecart:.35,traversee:.35,descente:.7,sechage:.65,ondulation:4,perle:.4,perleLarg:9,traine:28,mouille:.1,granulation:.3,douceur:3},zephyr:{naissanceDebut:.1,naissanceDuree:.3,naissanceRayon:7,voyage:1,arc:.25,deroule:.55,souffle:2,plane:.05,peur:.35},reserve:{lisere:1.6,filLarg:.6,filAlpha:.22,extinction:2.4},bandeau:FM,cadre:{debut:FM.debut,fondu:.6},rampe:1,pluie:1,stick:.3},Tr={fil:0,filLargeur:1.2,anneau:1,anneauPart:.08,anneauLargeur:12,anneauMin:3,lumiere:[255,255,255],pluie:[2,14]},Vr={etire:2.2,mince:.55,echos:[[.08,.14],[.04,.28]],echoDes:.15},NT={irregulier:.45,lent:1.6},Oe={de:.6,fin:27,accelere:{fin:11.8,doublement:1.5},elan:{part:.1,duree:.3},pas:2,bloc:3,morceaux:.1,envolFin:.35,bouge:.6,proche:.9,envol:.3,densite:1,lisere:{force:.55,largeur:1,part:.35,min:.5},zephyr:1.5,echos:!1},$u={bouchee:.35,pouls:.012,poulsMax:1.2},bo={duree:1.1,obstacle:.5,loin:6,ecart:1.4,tourne:1.5,fonte:.8,grain:.7,opacite:.55,petit:.5,grandit:4.5},$e={bandeau:{de:.22,a:1,densite:.55},bordCoeur:.57,eclats:{n:320,de:.03,a:1,densite:2.2,marge:30,bout:6,taille:1,tailleEnPlus:1.5,mur:22},elan:1,fils:{bleue:.42,rouge:.56},fil:{points:26,mince:.9,minceEn:2,vide:2,effrite:{de:.2,duree:2.5,grain:2.5}},retraitEmbout:1,relais:2,palit:1,cadre:{pas:6,envol:.7,densite:1,avance:.25},efface:.9},Fe={bordNoir:.5,obstacles:{pres:20,bord:12,margeSphere:4,avale:.2},bandeau:{de:.02,fenetre:.06,hasard:.02},pas:7,bougeX:.72,bougeY:.5,anneauxMin:1,partsMin:{rond:5,carre:4,forme:4},pointsRond:20,pointsCoin:4,fleches:.25,zephyr:{peurDe:.5,peurMontee:.6,peurEn:.2,rouleDe:.12,rouleEn:.12,spirale:.22,lisereDe:.5,lisereEn:.4,regardTube:.5,peurTube:.35,peurRetombe:.5,marge:13.5,borneDouce:14,borneEn:.3,fond:.35,retrecit:.35,tours:3,plat:.55,prise:.3}},hr={duree:4.5,elan:2,elanEn:2.5,pesanteur:10.5,frottement:.82,amorti:.4,choc:.53,pas:1/120,guide:.9,reforme:.75},qd={braise:.25,fil:3,grainMin:1.5,grainMax:6},tt={pas:2.5,boite:{x0:-15,x1:15,y0:-12.5,y1:12.5},corps:{queue:-13,bec:11},hasard:.6,reforme:hr.reforme*hr.duree,lisere:.7,lisereA:.75,revient:.5,loin:140,plusLoin:160,oeil:5,oeilDe:.02,oeilEn:.96,detacheApres:.08,detacheEn:.12,chevauche:.45,rentre:.8},U={vitesse:3.15,rotation:.7,reponse:.12,roulis:.1,roulisMax:.5,cases:14,longueur:.45,boule:.17,profondeur:1.8,horizon:.4,bas:.84,proche:.25,loin:17,voile:.06,lisere:.22,eclaire:.16,verre:[222,230,242],clair:[205,214,224],sombre:[4,5,9],lumiere:[240,244,250],derive:2.4,densite:.3,entree:6,sansTrou:12.75,marge:.6,tolerance:.15,peur:5,chute:60,grace:72,eclair:21,graceImmortel:18,givre:10,brume:.6,filets:14,pointe:[215,228,240],pointeTrait:[230,240,250],cristal:[240,248,255],brumeTeinte:[232,238,244]},Ot={points:240,couture:{large:.04,force:1,forme:.68},flou:.4,volume:.8,bord:.6,reflet:.45,verre:.45,ombre:.35,ecrase:.04,cahots:.025,tremble:.05},ar={evenements:4,pentes:.4,douceur:11,droit:14.5,courbe:.7,glisse:.7,leve:.35,finSansTrou:4},eo={fond:20,bosse:5,bosseLong:4,plongeLong:4,bosses:.6,gravite:6,allureFond:1,plancher:.45,plafond:1.5},xe={prime:240,blanc:.9,parait:.7,paraitEn:.6,vue:25,regard:40,tourParLargeur:360,regardParHauteur:150,zoomMin:.4,zoomMax:6,haut:78,caseH:24,encre:1.6,relief:{long:9,angle:40}},Ht={fond:"#0b0e16",fondRgb:[11,14,22],nebuleuses:["110,125,190","165,115,165"],lueurs:["225,222,210","200,190,230"],etoiles:["245,242,232","205,215,245"],poussiere:"8,10,16",planete:"#c9c4b6"};function sp(e,t=Be){for(let n=e.length-1;n>0;n--){const o=t()*(n+1)|0,r=e[n],s=e[o];e[n]=s,e[o]=r}return e}function Qt(e){return sp(e.slice())}function jT(e){if(e.length===0)throw new Error("pickOne : collection vide");return e[Be()*e.length|0]}function xo(e,t){return e+(Be()*(t-e+1)|0)}function Nn(e,t){return e+Be()*(t-e)}const GT=Math.PI*2,i6=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],Ah=e=>{const t=Math.hypot(e[0],e[1],e[2])||1;return[e[0]/t,e[1]/t,e[2]/t]};function a6(){return new Float64Array([1,0,0,0,1,0,0,0,1])}function c6(e,t){const n=Math.hypot(e[0],e[1],e[2])*t;if(!(n>1e-12))return a6();const o=Ah(e),r=Math.cos(n),s=Math.sin(n),i=1-r;return new Float64Array([r+o[0]*o[0]*i,o[0]*o[1]*i-o[2]*s,o[0]*o[2]*i+o[1]*s,o[1]*o[0]*i+o[2]*s,r+o[1]*o[1]*i,o[1]*o[2]*i-o[0]*s,o[2]*o[0]*i-o[1]*s,o[2]*o[1]*i+o[0]*s,r+o[2]*o[2]*i])}function l6(e,t,n){const o=new Float64Array(9);for(let r=0;r<3;r++)for(let s=0;s<3;s++)o[r*3+s]=e[r*3]*t[s]+e[r*3+1]*t[3+s]+e[r*3+2]*t[6+s];n.set(o)}function zT(e){const t=Ah([e[0],e[3],e[6]]),n=[e[1],e[4],e[7]],o=t[0]*n[0]+t[1]*n[1]+t[2]*n[2],r=Ah([n[0]-o*t[0],n[1]-o*t[1],n[2]-o*t[2]]),s=i6(t,r);e.set([t[0],r[0],s[0],t[1],r[1],s[1],t[2],r[2],s[2]])}function u6(e){const t=-Math.PI/2+e;return{dx:Math.cos(t),dy:-Math.sin(t)}}function Lb(e,t,n){const o=-Math.PI/2+n,r=[Math.cos(o),Math.sin(o),0],s=[-t*r[1],t*r[0],e],i=i6(r,s);return[i[0]/U.boule,i[1]/U.boule,i[2]/U.boule]}function $M(e,t,n,o=0){l6(c6(t,n),e,e),o%60===0&&zT(e)}function VT(e,t,n){const o=new Float64Array(9);return l6(c6(t,-n),e,o),o}function qM(e,t){return[e[0]*t[0]+e[1]*t[1]+e[2]*t[2],e[3]*t[0]+e[4]*t[1]+e[5]*t[2],e[6]*t[0]+e[7]*t[1]+e[8]*t[2]]}const Mm=(()=>{const e=Ot.couture.forme,t=1-e,n=[];for(let o=0;o<Ot.points;o++){const r=o/Ot.points*GT;n.push(Ah([e*Math.cos(r)+t*Math.cos(3*r),e*Math.sin(r)-t*Math.sin(3*r),2*Math.sqrt(e*t)*Math.sin(2*r)]))}return n})();function JT(e){return e<.25?0:e<.55?1:2}function WT(e,t){const n=[[],[],[]],o=Mm.length;let r=qM(e,Mm[o-1]);for(let s=0;s<o;s++){const i=qM(e,Mm[s]);i[2]>0&&r[2]>0&&n[JT(Math.min(i[2],r[2]))].push(r[0]*t,-r[1]*t,i[0]*t,-i[1]*t),r=i}return n}const _M=3,IM=10;function Er(e,t,n,o){let r=(Math.imul(e,73856093)^Math.imul(t,19349663)^Math.imul(n,83492791)^Math.imul(o,2654435761))>>>0;return r=Math.imul(r^r>>>13,1274126177)>>>0,((r^r>>>16)>>>0)/4294967296}const HT=[[0,0,1,0,-1,0],[1,1,0,1,1,0],[0,1,0,0,0,-1],[1,0,1,1,0,1]],YT=(e,t)=>(e%t+t)%t;function XT(e,t,n,o){const r=t.length,s=[],i=[],a=(c,u)=>{const f=c<0?n:c>0?o:t;return!!f&&f[YT(u,r)]===1};for(let c=0;c<r;c++)t[c]===1&&HT.forEach(([u,f,d,h,p,m],g)=>{if(a(p,c+m))return;const y=M=>c+u+(d-u)*M,v=M=>f+(h-f)*M;for(let M=0;M<_M;M++){const b=(M+.25+.5*Er(e,c,g,M))/_M,w=.06+.05*Er(e,c,g,M+7),A=.12+.2*Er(e,c,g,M+3),C=y(b)+(c+.5-y(b))*A*2,E=v(b)+(.5-v(b))*A*2;s.push(y(b-w),v(b-w),C,E,y(b+w),v(b+w))}for(let M=0;M<IM;M++){const b=(M+Er(e,c,g+30,M))/IM,w=y(b),A=v(b),C=c+.5-w,E=.5-A,L=Math.hypot(C,E)||1,S=(Er(e,c,g+40,M)-.5)*1.1,P=Math.cos(S),T=Math.sin(S),F=(C*P-E*T)/L,B=(C*T+E*P)/L,R=.06+.12*Er(e,c,g+50,M);i.push(w,A,w+F*R,A+B*R);for(const q of[.4,.7]){const $=w+F*R*q,z=A+B*R*q;for(const I of[-.7,.7]){const Y=Math.cos(I),N=Math.sin(I);i.push($,z,$+(F*Y-B*N)*R*.35,z+(F*N+B*Y)*R*.35)}}}});return!s.length&&!i.length?null:{pointes:Float32Array.from(s),cristaux:Float32Array.from(i)}}const Eb=Math.PI/2,Sb=Math.PI/4,f6=e=>ar.douceur*Math.abs(e)/Eb;function KT(e){return e.k==="g"?f6(e.a):e.a>0?eo.bosseLong:eo.plongeLong}function d6(e){return(e.a>0?eo.bosse+eo.fond:-8)*Math.PI/180}const rd=12;function h6(e,t=!1){const n=[];for(let o=0;o<=e.v.length;o++){n.push({len:e.d[o]??0,dth:0,dps:0});const r=e.v[o];if(!r)break;if(r.k==="g"){const s=f6(r.a);n.push({len:s,dth:r.a/s,dps:0})}else{const s=xe.relief,i=(t?s.long:KT(r))/rd,a=t?Math.sign(r.a)*s.angle*Math.PI/180:d6(r);for(let c=0;c<rd;c++){const u=a*(Math.sin(Math.PI*(c+1)/rd)-Math.sin(Math.PI*c/rd));n.push({len:i,dth:0,dps:u/i})}}}return n}function ZT(e,t,n,o=!1){let r=0,s=0,i=0,a=0,c=0;for(const{len:u,dth:f,dps:d}of h6(e,o)){const h=Math.max(1,Math.ceil(u/t)),p=u/h;for(let m=0;m<h;m++){a+=f*p/2,c+=d*p/2;const g=Math.cos(c)*p;r+=Math.sin(a)*g,s-=Math.cos(a)*g,i+=Math.sin(c)*p,a+=f*p/2,c+=d*p/2,n(r,s,i,a,c)}}}function Pb(e,t=.5,n=!1){const o=[{x:0,y:0,z:0}];return ZT(e,t,(r,s,i)=>o.push({x:r,y:s,z:i}),n),o}function p6(e){const t=(o,r,s)=>(r.x-o.x)*(s.y-o.y)-(r.y-o.y)*(s.x-o.x),n=(o,r,s,i)=>t(o,r,s)*t(o,r,i)<0&&t(s,i,o)*t(s,i,r)<0;for(let o=0;o<e.length-1;o++)for(let r=o+3;r<e.length-1;r++)if(n(e[o],e[o+1],e[r],e[r+1]))return!0;return!1}const eD=()=>[Sb,Eb];function m6(e){const t=eD();return{k:"g",a:(e()<.5?-1:1)*t[Math.floor(e()*t.length)]}}function g6(e){const t={k:"p",a:e()<eo.bosses?1:-1};return t.a=d6(t),t}const y6=e=>e()<ar.pentes?g6(e):m6(e);function tD(e){let t=0;for(const n of e.v)n.k==="g"&&(n.a=(t<=0?1:-1)*Math.abs(n.a),t+=n.a)}function nD(e){const t=ar.evenements;let n={v:[],d:[]};for(let o=0;o<100;o++){n={v:[],d:[]};for(let r=0;r<t;r++)n.v.push(y6(e));n.v.some(r=>r.k==="p")||(n.v[Math.floor(e()*n.v.length)]=g6(e)),n.v.some(r=>r.k==="g")||(n.v[Math.floor(e()*n.v.length)]=m6(e));for(let r=0;r<=t;r++)n.d.push(ar.droit*(.6+.8*e()));if(!p6(Pb(n,.5,!0)))return n}return tD(n),n}const T2=e=>e.k==="g"?`g${Math.round(e.a/Sb)}`:e.a>0?"m":"d";function OM(e){return e.v.map(T2).join(",")}const Jl=(e,t)=>[...e.v.keys()].filter(n=>e.v[n].k===t),_d=(e,t)=>e[Math.floor(t()*e.length)];function wm(e,t){e.v.splice(t,1),e.d.splice(t,2,(e.d[t]+e.d[t+1])*.6)}function UM(e,t,n){e.v.splice(t,0,n),e.d.splice(t,1,e.d[t]*.6,e.d[t]*.6)}const QM=["miroir","echange","moins","plus","sens","quart","inverse","pentes","plat","deplacee"];function oD(e,t,n){switch(e){case"miroir":{const o=Jl(t,"g");if(!o.length)return null;for(const r of o)t.v[r].a=-t.v[r].a;return t}case"echange":{const o=[...t.v.keys()].slice(0,-1).filter(s=>T2(t.v[s])!==T2(t.v[s+1]));if(!o.length)return null;const r=_d(o,n);return[t.v[r],t.v[r+1]]=[t.v[r+1],t.v[r]],t}case"moins":return t.v.length<=2?null:(wm(t,Math.floor(n()*t.v.length)),t);case"plus":return UM(t,Math.floor(n()*(t.v.length+1)),y6(n)),t;case"sens":{if(t.v.length<2)return null;const o=t.v[Math.floor(n()*t.v.length)];return o.a=-o.a,t}case"quart":{const o=Jl(t,"g");if(!o.length)return null;const r=t.v[_d(o,n)];return r.a=Math.sign(r.a)*(Math.abs(r.a)>1?Sb:Eb),t}case"inverse":return t.v.reverse(),t.d.reverse(),t;case"pentes":{const o=Jl(t,"p");if(!o.length)return null;for(const r of o)t.v[r].a=-t.v[r].a;return t}case"plat":{const o=Jl(t,"p");if(!o.length||t.v.length-o.length<1)return null;for(const r of o.reverse())wm(t,r);return t}case"deplacee":{const o=Jl(t,"p");if(!o.length||t.v.length<2)return null;const r=_d(o,n),s=t.v[r];wm(t,r);let i;do i=Math.floor(n()*(t.v.length+1));while(i===r&&t.v.length>0);return UM(t,i,s),t}}}const rD=e=>({v:e.v.map(t=>({...t})),d:e.d.slice()});function sD(e,t){const n=new Set([OM(e)]),o=[],r=sp([...QM],t);for(let s=0;o.length<5&&s<400;s++){const i=s<r.length?r[s]:_d(QM,t),a=oD(i,rD(e),t);if(!a)continue;const c=OM(a);n.has(c)||p6(Pb(a,.5,!0))||(n.add(c),o.push({chemin:a,par:i}))}return o}const sd=.05;function iD(e){const t=h6(e),n=t.reduce((f,d)=>f+d.len,0),o=Math.floor(n/sd)+2,r=new Float64Array(o),s=new Float64Array(o);let i=0,a=0,c=0,u=0;for(const{len:f,dth:d,dps:h}of t){for(;i<o&&i*sd<=a+f;i++){const p=Math.max(0,i*sd-a);r[i]=c+d*p,s[i]=u+h*p}a+=f,c+=d*f,u+=h*f}for(;i<o;i++)r[i]=c,s[i]=u;return{caps:r,pentes:s,ds:sd,longueur:n}}function b6(e,t,n){if(n<=0)return 0;const o=n/t,r=Math.floor(o);return r>=e.length-1?e[e.length-1]:e[r]+(e[r+1]-e[r])*(o-r)}function D2(e,t){return b6(e.caps,e.ds,t)}function kh(e,t){return b6(e.pentes,e.ds,t)}const x6=Math.PI/180,Am=.05;function aD(e,t){return kh(e,t)-eo.fond*x6}function cD(e,t){const n=U.vitesse,o=eo.allureFond*n,r=eo.gravite*Math.sin(eo.fond*x6)/(o*o);let s=-6*Math.sin(t)-r*e*e;const i=eo.plancher*n,a=eo.plafond*n;return s<0&&(s*=Math.max(0,Math.min(1,(e-i)/(.25*i)))),s>0&&(s*=Math.max(0,Math.min(1,(a-e)/(.15*a)))),s}function lD(e,t,n){const o=t-U.profondeur,r=Math.max(2,Math.ceil(o/Am)+2),s=new Float64Array(r);let i=0,a=U.vitesse,c=0,u=0;for(s[0]=a;c<r-1;){const f=i+a*n,d=Math.max(1e-6,a+cD(a,aD(e,f+U.profondeur-U.entree))*n);for(;c+1<r&&(c+1)*Am<=f;)s[++c]=d;i<o&&u++,i=f,a=d}return{v:s,ds:Am,pas:u}}function ip(e,t){if(!(t>0))return e.v[0];const n=t/e.ds,o=Math.floor(n);return o>=e.v.length-1?e.v[e.v.length-1]:e.v[o]+(e.v[o+1]-e.v[o])*(n-o)}const j=1/60,Ch=Math.PI*2,p0=(e,t)=>(e%t+t)%t,hf=(e,t,n)=>Math.max(t,Math.min(n,e));function uD(e=U.vitesse){const t=e/U.longueur;return U.rotation*U.cases/t*U.marge}function v6(e,t=!1,n=0){const o=nD(e),r=sD(o,e).map(d=>d.chemin),s=sp([o,...r],e),i=iD(o),a=U.entree+i.longueur,c=lD(i,a,j);let u=U.sansTrou;for(let d=Math.round(n/j);d>0;d--)u+=ip(c,u-U.sansTrou)*j;const f={avance:0,vitesse:U.vitesse,tour:0,vitesseTour:0,roulis:0,balle:a6(),age:0,rangees:[],base:0,suivante:0,sure:0,sureCible:0,motifs:[],alea:e,chute:-1,grace:0,eclair:0,chutes:0,peur:0,immortel:t,chemin:o,table:i,fin:a,allure:c,traces:s,iVrai:s.indexOf(o),sortie:-1,sansTrou:u,elan:null};return f.sure=f.sureCible=Math.floor(M6(f)),Tb(f),f}function Zi(e,t){return t<e.base||t>=e.suivante?null:e.rangees[t-e.base]??null}function Wa(e,t,n){const o=Zi(e,t);return!!o&&o.trous[p0(Math.floor(n),U.cases)]===1}function M6(e){return p0(-Math.PI/2+e.roulis-e.tour,Ch)/(Ch/U.cases)}function w6(e){return(e.avance+U.profondeur)/U.longueur}function A6(e){return e.avance+U.profondeur-U.entree}function fD(e,t){const n=U.densite,o=Math.max(2,Math.round(7*(1.3-n))),r=hf(Math.round(1.6-1.2*(n-.5)),0,3),s=e.alea(),i=a=>{e.motifs.push({motif:a,i:0,parti:!1})};if(s<.45)i({type:"calme",n:Math.ceil(o/2)}),i({type:"epars",n:Math.round(6+8*n),demi:1,p:.08+.22*n});else if(s<.6)i({type:"calme",n:Math.ceil(o/2)}),i({type:"spirale",n:10,demi:r+1,pas:(e.alea()<.5?-1:1)*t*.5});else{const a=Math.max(1,Math.floor(t*o*.8));i({type:"calme",n:o,cible:Math.round((e.alea()*2-1)*a)}),i({type:"rangee",n:2+Math.round(e.alea()*2*n),demi:r})}}function dD(e,t){const n=U.cases,o=new Uint8Array(n),r=t*U.longueur;if(r<Math.max(U.entree,e.sansTrou)||r>e.fin-ar.finSansTrou)return{trous:o,sure:Math.round(e.sure),givre:null};const s=uD(ip(e.allure,r-U.profondeur));e.motifs.length||fD(e,s);const i=e.motifs[0];i.parti||(i.parti=!0,i.motif.type==="calme"&&i.motif.cible!==void 0&&(e.sureCible=e.sure+i.motif.cible));const a=Math.round(e.sure);if(i.motif.type==="spirale"&&(e.sureCible=e.sure+i.motif.pas),i.motif.type==="epars"&&e.alea()<.15&&(e.sureCible=e.sure+(e.alea()*2-1)*s*3),e.sure+=hf(e.sureCible-e.sure,-s,s),i.motif.type==="epars")for(let u=0;u<n;u++)e.alea()<i.motif.p&&(o[u]=1);else(i.motif.type==="rangee"||i.motif.type==="spirale")&&o.fill(1);const c=Math.round(e.sure);if(i.motif.type!=="calme"){const u=Math.floor(n/2),f=p0(c-a+u,n)-u;for(let d=Math.min(0,f)-i.motif.demi;d<=Math.max(0,f)+i.motif.demi;d++)o[p0(a+d,n)]=0}return i.i++,i.i>=i.motif.n&&e.motifs.shift(),{trous:o,sure:c,givre:null}}function k6(e,t){const n=Zi(e,t);n&&(n.givre=XT(t,n.trous,Zi(e,t-1)?.trous??null,Zi(e,t+1)?.trous??null))}function Tb(e){const t=U.longueur;for(;e.suivante*t<e.avance+U.loin+t;)e.rangees.push(dD(e,e.suivante)),e.suivante++,k6(e,e.suivante-2);for(;e.rangees.length&&(e.base+3)*t<e.avance+U.proche;)e.rangees.shift(),e.base++}function C6(e,t){t>e.avance&&(e.avance=t,Tb(e))}function hD(e,t=U.roulis){return Math.max(-.5,Math.min(U.roulisMax,e*t))}const To=1-U.boule,pD=Math.round(hr.duree/j),mD=e=>{const t=hf(e,0,1);return t*t*(3-2*t)};function gD(e,t){const n=-Math.PI/2+t*j;e.elan={x:To*Math.cos(n),y:To*Math.sin(n),vx:t*To*Math.sin(n),vy:-t*To*Math.cos(n),pas:0,w:[0,0,0]},e.roulis=n+Math.PI/2}function B2(e){const t=hr,n=mD((e.pas*j-(t.duree-t.guide))/t.guide);return{x:e.x*(1-n),y:e.y+(-To-e.y)*n}}function yD(e,t){const n=hr;e.vy-=n.pesanteur*t,e.x+=e.vx*t,e.y+=e.vy*t;const o=Math.hypot(e.x,e.y)||1;if(o<To)return;const r=e.x/o,s=e.y/o;e.x=r*To,e.y=s*To;const i=e.vx*r+e.vy*s;let a=e.vx-i*r,c=e.vy-i*s;const u=Math.hypot(a,c),f=u>0?Math.max(0,u-n.frottement*t-n.amorti*u*t)/u:0;a*=f,c*=f;const d=i>0?i>n.choc?-.35*i:0:i;e.vx=a+d*r,e.vy=c+d*s}const L6=.03;function bD(e,t){const n=B2(t),o=Math.max(1,Math.round(j/hr.pas));for(let i=0;i<o;i++)yD(t,j/o);t.pas++;const r=B2(t),s=Math.hypot(r.x,r.y);if(e.roulis=p0(Math.atan2(r.y,r.x)+Math.PI/2+Math.PI,Ch)-Math.PI,s>To-L6){const i=(r.x*(r.y-n.y)-r.y*(r.x-n.x))/s/j;t.w=Lb(e.vitesse,-i,e.roulis)}t.pas>=pD&&(e.elan=null,e.roulis=0)}function E6(e){if(!e.elan)return To;const t=B2(e.elan);return Math.hypot(t.x,t.y)}function xD(e){return hf(1-(To-E6(e))/(4*L6),0,1)}function vD(e){return e.elan?e.elan.w:Lb(e.vitesse,e.vitesseTour,e.roulis)}const NM=Math.ceil(U.grace*U.vitesse*eo.plafond*j/U.longueur)+2;function MD(e,t){for(let n=t-1;n<=t+NM;n++)Zi(e,n)?.trous.fill(0);for(let n=t-2;n<=t+NM+1;n++)k6(e,n)}function wD(e,t){const n=hf(t,-1,1);if(e.age++,e.sortie>=0){e.sortie++;return}if(e.vitesse=ip(e.allure,e.avance),e.avance+=e.vitesse*j,Tb(e),e.avance+U.profondeur>=e.fin){e.sortie=0,e.chute=-1,e.vitesseTour=0;return}const o=e.elan,r=o?0:-n*U.rotation*Ch,s=1-Math.exp(-j/U.reponse);e.vitesseTour+=(r-e.vitesseTour)*s,e.tour+=e.vitesseTour*j,o?($M(e.balle,o.w,j,e.age),bD(e,o)):(e.roulis+=(hD(e.vitesseTour)-e.roulis)*(1-Math.exp(-j/.15)),$M(e.balle,Lb(e.vitesse,e.vitesseTour,e.roulis),j,e.age)),e.grace>0&&e.grace--,e.eclair>0&&e.eclair--;const i=w6(e),a=Math.floor(i),c=i-a,u=M6(e),f=Math.floor(u),d=u-f;let h=0;for(let g=1;g<=U.peur;g++)if(Wa(e,a+g,f)){h=1;break}if(e.peur+=(h-e.peur)*(1-Math.exp(-j/.12)),e.elan)return;if(e.chute>=0){++e.chute>=U.chute&&(MD(e,a),e.chute=-1,e.grace=U.grace);return}if(e.grace>0||!Wa(e,a,f))return;const p=U.tolerance;d<p&&!Wa(e,a,f-1)||d>1-p&&!Wa(e,a,f+1)||c<p&&!Wa(e,a-1,f)||c>1-p&&!Wa(e,a+1,f)||(e.chutes++,e.immortel?(e.eclair=U.eclair,e.grace=U.graceImmortel):e.chute=0)}function Db(){return{pieces:[],fils:[],heuresEclats:[],bandeau:[],aCacher:[],restes:[],chiffresNeufs:new Map,heuresCoeurs:new Map,heuresFils:{bleue:Lh($e.fils.bleue),rouge:Lh($e.fils.rouge)},coupe:{bleue:!1,rouge:!1},depart:{bleue:-1,rouge:-1},noirZephyr:new Map,noirYeux:new Map}}function Lh(e){return Math.round(e*te.montee/j)}const Eh=Lh(1)-1;function S6(e){return Math.min(Eh,Lh(e))}function AD(e){const t=$e.eclats,n=[];for(let o=0;o<t.n;o++)n.push(S6(t.de+(t.a-t.de)*e()**(1/t.densite)));return n.sort((o,r)=>o-r)}function kD(e,t,n,o,r){const s=$e.bandeau,i=[],a=c=>{i.push({c,t:S6(s.de+(s.a-s.de)*r()**s.densite),fait:!1})};for(let c=0;c<e;c++)a({sorte:"lettre",rang:c});for(let c=0;c<t;c++)a({sorte:"chiffre",id:"tawScore",rang:c});for(let c=0;c<n;c++)a({sorte:"chiffre",id:"tawSouffle",rang:c});a({sorte:"ferveur"}),a({sorte:"pause"});for(let c=0;c<o;c++)a({sorte:"coeur"});return i}function P6(e,t){const n=[];for(let o=0;o<e;o++)t.has(o)||n.push(o);return n}const CD=["tn","dl","sv"];function Bb(e){return e.tnPhase!=="none"||e.dlPhase!=="none"||e.svPhase!=="none"||e.gcPhase!=="none"||(e.gcOuverture??-1)>=0}function Sh(e){return e.gcPhase==="none"&&e.flightFrames>=e.gcA-s6.garde*Vn}function Rb(e){return Bb(e)||Sh(e)}function LD(e,t){const n=CD.filter(r=>r!==e),o=Math.min(n.length-1,Math.floor(t()*n.length));return n[o]}function ED(e,t=!1){const[n,o]=t?[od.premierMin,od.premierMax]:[od.ecartMin,od.ecartMax],r=n+e()*(o-n);return Math.round(r*60)}function pf(e,t,n=Be){bi("evenement");const o=LD(t,n),r=ED(n,t===null);return e.tnTimer=o==="tn"?r:1/0,e.dlTimer=o==="dl"?r:1/0,e.svTimer=o==="sv"?r:1/0,o}const mf="(hover: none) and (pointer: coarse)";let km=null;function $l(){return km===null&&(km=typeof matchMedia=="function"&&matchMedia(mf).matches),km}function R2(e,t){const n=e/t;return Number.isFinite(n)&&n>0?Math.min(h0.max,Math.max(h0.min,n)):1}function T6(e){return $l()?YA*R2(e,h0.largeur):1}function SD(e,t){return $l()?YA*R2(e,h0.largeur)*R2(t,h0.hauteur):1}function PD(){return $l()?kT:AT}function TD(e){return $l()?1+2*e/Ws:1}const no=3,Fb=4,l=D6();function D6(){const e={width:0,height:0,birdX:0,birdY:0,lookX:0,lookY:0,obs:[],floats:[],coeursPerdus:[],sauveur:null,porteur:null,coups:0,coupsVus:0,coeurApres:0,defisGagnes:0,cueillette:null,peur:{effroi:0,crie:!1,charge:0,nees:0,bulles:[]},avale:{entree:0,aspire:!1,charge:0,dette:0,perdu:0,chiffres:[],rougit:0},happe:{e:0,ev:0,age:0},smoke:[],sillage:{queue:-1,pointe:null,filPointe:-1,fils:0},traineeMult:1,traineeDe:0,traineeAge:0,slowWave:0,slowMotes:[],slowGraine:0,bouParts:[],bouTroph:[],bouChocs:[],eclatsFente:[],score:0,progress:0,souffle:0,gatesPassed:0,couloirsPassed:0,dernierFendu:!1,flightFrames:0,dureePas:0,mult:1,lives:no,spawnTimer:14,smokeTimer:0,couloirCD:0,porteCD:0,serieCD:0,fuseTurn:0,mursDus:[],porteDue:null,fenteDue:null,currentSpeed:2.4,currentGap:130,targetSpeed:2.4,targetGap:130,cycleStep:0,cycleNum:0,inRushPhase:!1,intervalMul:1,slowGauge:0,slowActive:!1,slowTimer:0,slowMul:1,frein:1,wipeGauge:0,wipeFlash:0,invulnTimer:0,stunTimer:0,rebuildT:0,relic:null,relicTimer:ET,motesRejetees:[],ondes:[],braise:null,braiseTimer:MT,tn:null,tnPhase:"none",tnWarn:0,tnTimer:1/0,tnScroll:1,tnAffluxT:0,svPhase:"none",svTimer:1/0,svT:0,gcPhase:"none",gcOuverture:-1,gcT:0,gcTube:null,gcChoix:null,gcRetour:-1,gcA:s6.a*Vn,gcGarde:!1,gcMort:-1,gcDefile:[],gcPremier:Db(),gcCadre:null,dlPhase:"none",dlTimer:1/0,dlT:0,dlCalmT:0,dlPeurT:0,dlLock:!1,dlCompte:0,dlForme:null,dlLab:null,dlPlan:null,dlS:0,dlXG:0,dlBoule:0,dlFils:[],dlGrains:[],dlFilT:0,dlFilD:1,dlRetrait:{bleue:!1,rouge:!1},dlEchelle:1,dlDebris:[],dlVx:0,dlVy:0,dlRot:[1,0,0,0,1,0,0,0,1],dlChrono:0,dlChronoMax:0,dlJeuT:0,nueeBleue:0,nueeRouge:0,nueeBleueT:-1,nueeRougeT:-1,nueeBleuePret:!1,nueeRougePret:!1,nueeBleueC:-1,nueeRougeC:-1,pretBleu:!1,pretRouge:!1,pretBleuAge:-1,pretRougeAge:-1,serieAge:-1,filetGrains:[],coudes:{bleue:{a:0,e:0,v:1},rouge:{a:0,e:0,v:1}},nueeGrains:[],bouOn:!1,bouT:0,bouPh:0,bouVit:1,bouFond:0,bouOnde:-1,bouPop:-1,bouPopX:0,bouPopY:0,bouPopR:0,gaugesHeld:!1,apercu:!1,spectateur:!1,agite:0,penche:0,injecting:!1,injPhase:"none",injT:0,injName:"",rouletteDone:!1,chosenKey:null,tapArm:!1,mise:0,shards:[],pulses:[],phase:"idle",live:!1};return pf(e,null),e}function ap(){l.birdX=l.width/3,l.birdY=l.height*.5}function DD(){const{width:e,height:t}=l;Object.assign(l,D6()),l.width=e,l.height=t,ap(),l.currentSpeed=l.targetSpeed=2.4*T6(e)}function Q(e,t,n){return e<t?t:e>n?n:e}function Ph(e,t,n,o,r,s,i){const a=Q(e,o,o+s),c=Q(t,r,r+i),u=e-a,f=t-c;return u*u+f*f<n*n}function F2(e,t,n,o,r,s,i,a){const c=(e-r)*(o-s)-(n-r)*(t-s),u=(e-i)*(s-a)-(r-i)*(t-a),f=(e-n)*(a-o)-(i-n)*(t-o),d=c<0||u<0||f<0,h=c>0||u>0||f>0;return!(d&&h)}function $b(e){return e.t==="couloir"||e.t==="gate"?e.x+(e.w??me)/2:e.x}function qb(e){return e.t==="couloir"||e.t==="gate"?e.cy??0:e.y??0}function B6(e,t,n){e.x+=t,e.t==="couloir"||e.t==="gate"?e.cy=(e.cy??0)+n:e.y=(e.y??0)+n}function ea(e){const t=e.tnS??1,n=e.tnR??0,o=Math.abs(Math.cos(n)),r=Math.abs(Math.sin(n));let s,i,a,c;if(e.t==="gate"){const d=e.w??me;s=e.x+d/2,i=e.cy??0,a=d/2*t,c=(e.half??0)*t}else s=e.x,i=e.y??0,a=(e.w??e.s??12)/2*t,c=(e.h??e.s??12)/2*t;const u=a*o+c*r,f=a*r+c*o;return[s-u,i-f,s+u,i+f]}function is(e,t){const n=e.cy??0,o=e.gap??0,r=e.w??me,s=[];return e.pan!=="bas"&&s.push({cote:"haut",rect:[e.x,tn,e.x+r,n-o/2]}),e.pan!=="haut"&&s.push({cote:"bas",rect:[e.x,n+o/2,e.x+r,t-tn]}),s}function gf(e,t){return is(e,t).map(n=>n.rect)}function R6(e){const t=(e.w??0)/2,n=(e.h??0)/2,o=e.dir??1,r=e.y??0,s=r-o*n,i=r+o*n;return[e.x-t,s,e.x+t,s,e.x,i]}const F6={couloir:14,coeurRare:60,serie:15,bombe:25,retour:30,fenteRecule:45,gigogne:60,muette:72,carree:85,fenteFonce:100,carreeGigogne:115,carreeMuette:130};function m0(){return l.flightFrames/Vn}function $6(e){return l.flightFrames>=F6[e]*Vn}const Th={paliers:[{a:59,vitesse:1.2},{a:151,vitesse:1.4},{a:238,vitesse:1.6}],montee:30},ore=Math.max(...Object.values(F6),...Th.paliers.map(e=>e.a+Th.montee))*Vn;function BD(e){let t=1;for(const n of Th.paliers){if(e<=n.a)break;const o=Math.min(1,(e-n.a)/Th.montee);t+=(n.vitesse-t)*o}return t}const mo=e=>e*Math.PI/180,$2=[[mo(-60),0,mo(60)],[0,mo(120),mo(240)],[mo(90),mo(180),mo(270)],[0,mo(75),mo(165)],[0,mo(100),mo(195)]],RD=Math.PI*(3-Math.sqrt(5)),FD=7,jM=4;function Dh(e){const t=l.fuseTurn++,n=$2[t%$2.length],o=t%FD*RD,r=$6(e==="bomb"?"muette":"carreeMuette");return{dirs:n.map(s=>s+o),muet:r&&t%jM===jM-1}}function q2(e){return e.dirs??$2[0]}function $D(e,t){const n=t-e;return Math.abs(n)<Fu.seuil?t:e+n*(n<0?Fu.entree:Fu.sortie)}function GM(e){return e>=0&&e<9?Math.abs(e-4.5)/4.5:1}const qD=1.4;function _D(e,t,n){const o=Math.max(0,Math.min(1,t)),r=Math.sin(e*.11)*(.55+.45*Math.sin(e*.013)),s=Math.sin(e*2*Math.PI/80);return{queue:1.1*r*(1-.6*o)-qD*Math.max(-1,Math.min(1,n)),ouv:Math.min(GM(e%197),GM(e%431-14)),sx:1+.03*s,sy:1-.03*s,rot:.16*Math.max(-1,Math.min(1,n))}}function ID(e,t,n,o){return{agite:e+((n?1:0)-e)*.12,penche:t+((n?o:0)-t)*.15}}const cp=.4;function zM(e){const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}function OD(e){if(e<=1)return 0;const t=Math.min(1,(e-2)/(S2-2));return qs.premier+(qs.plafond-qs.premier)*t}function VM(e,t,n){const o=OD(n),r=o>=e?qs.montee:qs.retour;return(e+(o-e)*(r<=0?1:zM(t/r)))*(1-zM((t-qs.tenue)/qs.effacement))}function UD(){return l.mult!==l.traineeMult?(l.traineeDe=VM(l.traineeDe,l.traineeAge,l.traineeMult),l.traineeMult=l.mult,l.traineeAge=0):l.traineeAge++,VM(l.traineeDe,l.traineeAge,l.traineeMult)}const q6=e=>[1,3,5].map(t=>parseInt(e.slice(t,t+2),16)),QD=q6(We),ND=q6(ai);function jD(e){return e<=0?We:`rgb(${_b(e).join(",")})`}function _b(e){const t=Math.max(0,Math.min(1,e));return QD.map((n,o)=>Math.round(n+((ND[o]??n)-n)*t))}function _6(e,t){return`rgba(${_b(e).join(",")},${Math.max(0,Math.min(1,t)).toFixed(3)})`}function I6(e,t){return e*(1+(qs.encre/cp-1)*Math.max(0,Math.min(1,t)))}function GD(e=0){return[-11,.75*e]}const zD={haut:[-3,-10],bas:[-3,10]};function lp(e,t=0){e.beginPath(),e.moveTo(-3,-10),e.ellipse(-3,0,14,10,0,-Math.PI/2,Math.PI/2),e.quadraticCurveTo(-2,3,-9,2+t*.5),e.quadraticCurveTo(-13,t,-9,-2+t*.5),e.quadraticCurveTo(-2,-3,-3,-10),e.closePath()}function VD(e=0){const t=[];for(let o=0;o<=64;o++){const r=-Math.PI/2+o/64*Math.PI;t.push([-3+Math.cos(r)*14,Math.sin(r)*10])}const n=(o,r,s,i,a,c)=>{for(let u=1;u<=14;u++){const f=u/14,d=1-f;t.push([d*d*o+2*d*f*s+f*f*a,d*d*r+2*d*f*i+f*f*c])}};return n(-3,10,-2,3,-9,2+e*.5),n(-9,2+e*.5,-13,e,-9,-2+e*.5),n(-9,-2+e*.5,-2,-3,-3,-10),t}function yf(e,t,n,o,r){const s=1+.75*n,i=1.6*n,a=1.5*(1-.3*n),c=1+1.6*n;for(const u of[-1,1]){const f=2+.8*i,d=u*(5+i),[h,p]=r?r(f,d):[0,0],m=f+h,g=d+p;t>.15?(e.fillStyle=Ie,e.beginPath(),e.ellipse(m,g,3.5*s,3.5*s*t,0,0,7),e.fill(),n>.05&&(e.strokeStyle=J,e.lineWidth=.4,e.stroke()),e.fillStyle=J,e.beginPath(),e.ellipse(m+o[0]*c,g+o[1]*c*t,a,a*t,0,0,7),e.fill()):(e.strokeStyle=Ie,e.lineWidth=1,e.beginPath(),e.moveTo(m-3*s,g),e.lineTo(m+3*s,g),e.stroke())}}function JD(e){e.strokeStyle=Ie,e.lineWidth=1.1,e.lineCap="round";for(const t of[-1,1]){const n=t*5;e.beginPath(),e.moveTo(-.8,n+1.2),e.lineTo(2,n-1.3),e.lineTo(4.8,n+1.2),e.stroke()}}const O6=800,WD=1.3,HD=8,YD=46,U6=54,Q6=36;function JM(e){const t=Q(e,0,1);return t*t*(3-2*t)}function Cm(e,t){let n=(e-t)%6.2832;return n>3.1416&&(n-=6.2832),n<-3.1416&&(n+=6.2832),n}function ne(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function XD(){if(!l.bouOn||l.tnPhase!=="none")return 1;const e=Z.dur-l.bouT-Z.ondeImplo,t=JM(e/Z.vitIn),n=JM((l.bouT-(Z.endWin-Z.vitOut))/Z.vitOut);return 1+(Z.vit-1)*t*n}function Ib(e,t){l.bouChocs.push({an:e,t:0,f:Q(t,0,1)}),l.bouChocs.length>HD&&l.bouChocs.shift()}function KD(e,t,n){let o=0,r=0;for(const s of t){const i=s.an-n,a=s.t<3?s.t/3:Math.exp(-(s.t-3)/9),c=Cm(e,i);o+=s.f*Math.exp(-c*c/.3)*a;const u=s.t*.14,f=s.f*.2*Math.exp(-s.t/16)*Math.min(1,s.t/3),d=Cm(e,i+u),h=Cm(e,i-u);r+=f*(Math.exp(-d*d/.08)+Math.exp(-h*h/.08))}return[Math.min(1,o),r]}function qu(e,t,n,o,r,s,i){l.bouParts.length>=O6||l.bouParts.push({k:e,x:t,y:n,vx:o,vy:r,life:s,max:s,s:i})}function g0(e,t,n,o,r){const s=Math.atan2(o,n),i=Math.round(10+16*r);for(let u=0;u<i;u++){const f=s+(Math.random()-.5)*2.4,d=1.2+Math.random()*3.8*(.6+r*.6);qu("braise",e,t,Math.cos(f)*d,Math.sin(f)*d,26+(Math.random()*30|0),1+Math.random()*1.8)}const a=Math.round(4+8*r);for(let u=0;u<a;u++){const f=s+(Math.random()-.5)*1.8,d=5+Math.random()*5;qu("etincelle",e,t,Math.cos(f)*d,Math.sin(f)*d,10+(Math.random()*8|0),1)}const c=Math.round(3+6*r);for(let u=0;u<c;u++){const f=s+(Math.random()-.5)*3,d=.3+Math.random()*.9;qu("cendre",e,t,Math.cos(f)*d,Math.sin(f)*d,60+(Math.random()*40|0),1.2+Math.random()*1.6)}}function WM(e,t){const n=Math.random()*6.2832,o=.6+Math.random()*1.8;qu("braise",e,t,Math.cos(n)*o,Math.sin(n)*o,20+(Math.random()*26|0),.8+Math.random()*1.4)}function ZD(){const e=Math.random()<.45?2:1;for(let t=0;t<e;t++){const n=Math.PI+(Math.random()-.5)*1.9,o=Z.r*(1+Math.random()*.15);qu("braise",l.birdX+Math.cos(n)*o,l.birdY+Math.sin(n)*o,-.2-Math.random()*.6,(Math.random()-.5)*.5-.15,28+(Math.random()*26|0),.7+Math.random()*1.2)}}function N6(){return Z.dur-l.bouT}function j6(){const e=N6(),t=.6*Math.sin(e*.045)+.4*Math.sin(e*.11+1.3);return Q(.5+.5*t,0,1)}function Ob(){const e=N6(),t=.55*Math.sin(e*.021)+.3*Math.sin(e*.057+2)+.15*Math.sin(e*.13+.7);return Z.penteMin+(Z.penteMax-Z.penteMin)*Q(.5+.5*t,0,1)}function eB(){if(l.bouOnde>=0&&l.bouOnde<Z.ondeImplo)return;const e=j6(),t=Q((l.bouVit-1)/(Z.vit-1),0,1),n=Z.pluie*WD*l.bouFond*(.2+.8*e)*(.6+.4*t),o=Math.floor(n)+(Math.random()<n%1?1:0),r=Math.max(1,l.currentSpeed*l.slowMul),s=Ob(),{width:i,height:a}=l;for(let c=0;c<o;c++){if(l.bouParts.length>=O6)return;const u=r*(2.2+e*2.4+Math.random()*1.6),f=30+(Math.random()*30|0),d=u*f;l.bouParts.push({k:"trait",x:Math.random()*(i+d),y:-30+Math.random()*(a+60),vx:-u,vy:u*(s+(Math.random()-.5)*.12),life:f,max:f,s:14+Math.random()*46+e*50,a:.1+Math.random()*.22,rouge:Math.random()<.25})}}function tB(){const e=l.currentSpeed*l.slowMul,t=Ob();for(const n of l.bouParts){if(n.life--,n.k==="trait"){n.vy+=(-n.vx*t-n.vy)*.08,n.x+=n.vx,n.y+=n.vy,(n.x+n.s<0||n.y>l.height+40||n.y<-60)&&(n.life=0);continue}if(n.k==="etincelle"){n.x+=n.vx,n.y+=n.vy,n.vx*=.86,n.vy*=.86;continue}const o=n.k==="braise"?.85:.7;n.x+=n.vx-e*o,n.y+=n.vy,n.vx*=.93,n.vy*=.93,n.vy-=n.k==="braise"?.02:.012}l.bouParts=l.bouParts.filter(n=>n.life>0)}function Ub(e,t,n){for(let o=0;o<n;o++){if(l.bouTroph.filter(r=>!r.lache).length>=Z.trophMax)return;l.bouTroph.push({x:e,y:t,a:Math.atan2(t-l.birdY,e-l.birdX)+(Math.random()-.5)*.8,r:Z.r*(1.25+Math.random()*.5),va:(Math.random()<.82?1:-1)*(.025+Math.random()*.03),rot:Math.random()*6.2832,om:(Math.random()-.5)*.2,s:1.8+Math.random()*2,forme:Math.random()*3|0,chaud:1,lache:!1,vx:0,vy:0,life:U6})}}function nB(){return l.bouTroph.filter(e=>!e.lache)}function Qb(e){for(const t of l.bouTroph){if(t.lache)continue;const n=Math.atan2(t.y-l.birdY,t.x-l.birdX),o=e*(3.5+Math.random()*4);t.lache=!0,t.vx=Math.cos(n)*o,t.vy=Math.sin(n)*o,t.om*=3,t.chaud=Math.max(t.chaud,e),t.life=U6}}function oB(){const e=l.currentSpeed*l.slowMul;for(const t of l.bouTroph){if(t.rot+=t.om,t.lache){t.x+=t.vx-e*.5,t.y+=t.vy,t.vx*=.96,t.vy*=.96,t.chaud=Math.max(0,t.chaud-.025),t.life--;continue}t.a+=t.va;const n=l.birdX+Math.cos(t.a)*t.r,o=l.birdY+Math.sin(t.a)*t.r*.9;t.x+=(n-t.x)*.14,t.y+=(o-t.y)*.14,t.chaud=Math.max(.28,t.chaud-.02)}l.bouTroph=l.bouTroph.filter(t=>!t.lache||t.life>0)}function rB(){const e=XD();l.bouVit+=(e-l.bouVit)*.15,Math.abs(e-l.bouVit)<.002&&(l.bouVit=e),l.bouOn&&(ZD(),eB()),tB(),oB();for(const n of l.bouChocs)n.t++;l.bouChocs=l.bouChocs.filter(n=>n.t<YD);const t=l.bouOn?1:0;l.bouFond+=(t-l.bouFond)*(l.bouOn?.08:.05),l.bouFond<.002&&(l.bouFond=0),l.bouOnde>=0&&++l.bouOnde>Z.ondeImplo+Z.ondeExplo&&(l.bouOnde=-1),l.bouPop>=0&&++l.bouPop>Q6&&(l.bouPop=-1)}function sB(){l.bouParts=[],l.bouTroph=[],l.bouChocs=[],l.bouVit=1,l.bouFond=0,l.bouOnde=-1,l.bouPop=-1}const iB=(e,t,n)=>[e[0]+(t[0]-e[0])*n,e[1]+(t[1]-e[1])*n,e[2]+(t[2]-e[2])*n],Xc=(e,t=1)=>`rgba(${Math.round(e[0])},${Math.round(e[1])},${Math.round(e[2])},${Math.max(0,Math.min(1,t))})`;function Ys(e){const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}const Nb=e=>Math.max(0,Math.min(1,e)),Bh=(e,t)=>(e%t+t)%t,Rh=[228,233,246],aB=[174,185,224],cB=[185,166,204],Jr=375,lB=[.05,.15],_2={retard:30,duree:300},ya={alea:qa(Lt.graine),presence:0,eclairs:[],calme:1/0,traits:[]};function uB(e){return Ys((e-.3)/.6)}function bf(){return ya.presence*Lt.charge}function fB(e,t){return e<0?0:e<t.monte?Ys((e+1)/(t.monte+1)):Math.exp(-(e-t.monte)/t.tau)}function Id(e,t){let n=0;for(const o of e.eclats)(!t||t(o))&&(n+=o.a*fB(e.age-o.d,o));return n}function up(e){e.fin=0;for(const t of e.eclats)e.fin=Math.max(e.fin,t.d+t.monte+t.tau*7);return e}function HM(e){let t=0;for(const n of e.eclats)t=Math.max(t,n.a);return e.eclats=[{d:0,a:t*.45,monte:14,tau:28}],e.canal=null,e.age=Math.max(e.age,0),up(e)}function dB(e,t){const n=Jr*.27,o=Jr*(t?.82:.68),r=[],s=(i,a,c,u,f,d)=>{let h=i,p=a,m=c,g=f;const y=[[h,p]];for(;p<o&&g>0;){m=Math.max(-.9,Math.min(.9,m+(e()-.5)*.3)),u===0&&(m*=.97);const v=Math.max(-1.35,Math.min(1.35,m+(e()-.5)*1.5)),M=2.5+e()*6.5;if(h+=Math.sin(v)*M,p+=Math.cos(v)*M,g-=M,y.push([h,p]),u<2&&p<o-25&&e()<(u?.035:.075)){const b=e()<.5?-1:1,w=(u?25:45)+e()*(u?40:110);s(h,p,m+b*(.45+e()*.6),u+1,w,d*.5)}}r.push({pts:y,niveau:u,epais:d})};return s(0,n,(e()-.5)*.6,0,1/0,1),{brins:r,y0:n,y1:o}}function hB(e,t,n,o){const r=n==="trait",s={sorte:n,age:r?-6:0,x:t*(.1+.8*e()),y:Jr*.3,r:150+e()*110,dx:0,eclats:[],fin:0,prof:1,canal:null,defile0:o};!r&&e()<.3&&(s.dx=(e()<.5?-1:1)*(90+e()*170)),r&&(s.prof=e()<.45?0:1,s.canal=dB(e,s.prof),s.r*=s.prof?1.1:.85,s.eclats.push({d:-5,a:.1,monte:5,tau:1.2,meneur:!0}));const i=1+Math.floor(e()*Lt.eclats);let a=0;for(let c=0;c<i;c++){let u=c===0?1:.4+e()*.5;r||(u*=.5+e()*.4);let f=r?2.2+e()*2.5:4+e()*6;c>0&&e()<.2&&(f=9+e()*7);const d=r?0:1+Math.floor(e()*2);s.eclats.push({d:a,a:u,monte:d,tau:f,premier:c===0}),a+=d+(r?3+e()*5:5+e()*10)}if(r&&s.prof===0)for(const c of s.eclats)c.a*=.75;return up(s)}function pB(e,t,n){const o={sorte:"loin",age:0,x:t*e(),y:Jr*(.5+e()*.08),r:120+e()*140,dx:0,eclats:[],fin:0,prof:0,canal:null,defile0:n},r=1+Math.floor(e()*2);let s=0;for(let i=0;i<r;i++){const a={d:s,a:.25+e()*.2,monte:1+Math.floor(e()*3),tau:6+e()*8};o.eclats.push(a),s+=a.monte+6+e()*12}return up(o)}function mB(e,t,n){const o={d:0,a:(.05+e()*.1)*(.4+.6*Lt.grondement),monte:3+Math.floor(e()*6),tau:12+e()*16};return up({sorte:"echo",age:Math.min(0,t.age)-15-Math.floor(e()*110),x:t.x+(e()-.5)*440*(n/667),y:Jr*.2,r:200+e()*120,dx:0,eclats:[o],fin:0,prof:1,canal:null,defile0:t.defile0})}function gB(e,t,n,o=!1){const r=ya;r.presence=uB(e);for(const d of r.eclairs)d.age++;r.eclairs.length&&(r.eclairs=r.eclairs.filter(d=>d.age<=d.fin));for(let d=0;d<r.traits.length;d++)r.traits[d]++;r.traits.length&&(r.traits=r.traits.filter(d=>d<_2.retard+_2.duree)),r.calme++;const s=r.presence;if(s<=0)return;const i=r.alea,a=ne(),c=i(),u=i(),f=i();if(!o&&c<Lt.lointains/3600*s){const d=pB(i,t,n);r.eclairs.push(a?HM(d):d)}if(!o&&r.calme>Lt.ecart&&u<Lt.eclairs/3600*s*s*1.6){const d=hB(i,t,f<Lt.traits?"trait":"nuage",n);if(r.calme=0,d.sorte==="trait"&&r.traits.push(Math.min(0,d.age)),a)r.eclairs.push(HM(d));else{r.eclairs.push(d);const h=Math.round(Lt.grondement*5);for(let p=0;p<h;p++)r.eclairs.push(mB(i,d,t))}}}function yB(){let e=0;for(const t of ya.traits){const n=(t-_2.retard)/60;n>0&&(e+=.6*Ys(n/.8)*(1-Ys((n-1.5)/3.5)))}return Lt.pluie*(.8*ya.presence+Math.min(1,e))}function bB(){return ya.eclairs.length>0}function xB(e,t){const n=[];if(e<=0)return n;for(const o of ya.eclairs){const r=Id(o)*Lt.force*e;if(r<.002)continue;const s=o.x+o.dx*t*Ys(o.age/Math.max(1,o.fin*.6));n.push({e:o,lum:r,x:s,y:o.y*t})}return n}function vB(e){let t=0;for(const n of e)n.e.sorte!=="echo"&&(t+=n.lum);return Math.min(1,t*.9)}const jb=[{periode:1800,base:.24,bosse:.06,vit:.06,vent:4,graine:311,part:.7},{periode:2400,base:.33,bosse:.08,vit:.12,vent:9,graine:523,part:.92}];function MB(e){return 1-jb.reduce((t,n)=>t*(1-Math.min(1,e*n.part)),1)}const bc=3;function wB(e,t,n){const o=qa(e),r=Math.max(1,Math.round(t/n)),s=t/r,i=Math.ceil(Jr/n)+2,a=new Float32Array(r*i);for(let c=0;c<a.length;c++)a[c]=o();return(c,u)=>{const f=c/s,d=u/n,h=Math.floor(f),p=Math.max(0,Math.min(i-2,Math.floor(d))),m=f-h,g=Nb(d-p),y=m*m*(3-2*m),v=g*g*(3-2*g),M=Bh(h,r),b=Bh(h+1,r),w=a[p*r+M]+(a[p*r+b]-a[p*r+M])*y,A=a[(p+1)*r+M]+(a[(p+1)*r+b]-a[(p+1)*r+M])*y;return w+(A-w)*v}}function Lm(e,t,n,o){const r=[];let s=1,i=0;for(let a=0;a<o;a++)r.push([wB(e+a*97,t,n/Math.pow(2,a)),s]),i+=s,s*=.5;return(a,c)=>{let u=0;for(const[f,d]of r)u+=f(a,c)*d;return Nb((u/i-.5)*2.4+.5)}}function AB(e,t,n,o){const r=t.corps(n,o),s=t.detail(n,o),i=Jr*(e.base+e.bosse*(t.bord(n,0)-.5)*2)+(s-.5)*34+(r-.5)*26,a=(i-o)/34,c=Ys(a)*Math.min(1,.45+.75*r),u=1-Ys((i-o)/120),f=Ys(a*1.4)*(.2+.8*Math.pow(s,1.3))*(.4+.6*r)*(.5+.9*u);return{d:c,l:Math.min(1,f)}}function kB(e){return{corps:Lm(e.graine,e.periode,260,5),detail:Lm(e.graine+7,e.periode,70,4),bord:Lm(e.graine+13,e.periode,340,3)}}let id=null,YM=!1;function CB(){if(id||YM)return id;const e=[];for(const t of jb){const n=Math.ceil(Jr*(t.base+t.bosse+.12)),o=Math.ceil(t.periode/bc),r=Math.ceil(n/bc),s=()=>{const d=document.createElement("canvas");d.width=o,d.height=r;const h=d.getContext("2d");return h?[d,h]:null},i=s(),a=s();if(!i||!a)return YM=!0,null;const c=i[1].createImageData(o,r),u=a[1].createImageData(o,r),f=kB(t);for(let d=0;d<r;d++)for(let h=0;h<o;h++){const{d:p,l:m}=AB(t,f,h*bc,d*bc),g=(d*o+h)*4;c.data[g+3]=Math.round(255*p),u.data[g+3]=Math.round(255*m)}i[1].putImageData(c,0,0),a[1].putImageData(u,0,0),e.push({sombre:i[0],clair:a[0],haut:n})}return id=e,id}let Ha=null;function G6(e,t){if(Ha&&Ha.W===e&&Ha.H===t)return Ha;const n=()=>{const a=document.createElement("canvas");a.width=Math.ceil(e/bc),a.height=Math.ceil(t/bc);const c=a.getContext("2d");return c?[a,c]:null},o=n(),r=n(),s=n(),i=n();return!o||!r||!s||!i?null:(Ha={W:e,H:t,a:o[0],ax:o[1],b:r[0],bx:r[1],c:s[0],cx:s[1],d:i[0],dx:i[1]},Ha)}function z6(e,t){return e?{x0:Math.min(e.x0,t.x0),y0:Math.min(e.y0,t.y0),x1:Math.max(e.x1,t.x1),y1:Math.max(e.y1,t.y1)}:t}function V6(e,t,n,o,r,s=1){const i=t.width/n,a=t.height/o,c=Math.max(0,Math.floor(r.x0*i)-1),u=Math.max(0,Math.floor(r.y0*a)-1),f=Math.min(t.width,Math.ceil(r.x1*i)+1),d=Math.min(t.height,Math.ceil(r.y1*a)+1);f<=c||d<=u||(e.save(),e.globalCompositeOperation="screen",e.globalAlpha=s,e.drawImage(t,c,u,f-c,d-u,c/i,u/a,(f-c)/i,(d-u)/a),e.restore())}let XM=[];function LB(e,t,n){const o=Xc(n),r=XM[e];if(r&&r.cle===o)return r.toile;const s=r?.toile??document.createElement("canvas");s.width=t.width,s.height=t.height;const i=s.getContext("2d");return i?(i.drawImage(t,0,0),W6(i,t.width,t.height,n),XM[e]={cle:o,toile:s},s):null}let KM=null,Wl=null,ad=0;const EB=.5/255;function I2(e,t,n,o,r,s){if(!o.length)return;const i=G6(t,n);if(i){if(KM!==o){KM=o,Wl=null,ad=0;const a=i.cx;a.setTransform(1,0,0,1,0,0),a.globalCompositeOperation="source-over",a.fillStyle="#000",a.fillRect(0,0,i.c.width,i.c.height),a.globalCompositeOperation="screen";for(const{e:c,lum:u,x:f,y:d}of o){const h=c.sorte==="loin",p=u*(h?.75:c.sorte==="echo"?.5:.55);if(p<.003)continue;const m=h?cB:aB;ad=Math.min(1,ad+p*Math.max(...m)/255);const g=c.r*r*(h?1.3:1.7),y=d+(h?0:40*r),v=g*(h?.5:.8);Wl=z6(Wl,{x0:f-g,y0:y-v,x1:f+g,y1:y+v}),a.setTransform(i.c.width/t,0,0,i.c.height/n,0,0),a.translate(f,y),a.scale(1,h?.5:.8);const M=a.createRadialGradient(0,0,0,0,0,g);for(let b=0;b<=6;b++)M.addColorStop(b/6,Xc(m,p*Math.pow(1-b/6,2)));a.fillStyle=M,a.fillRect(-g,-g,2*g,2*g)}}Wl&&ad*s>=EB&&V6(e,i.c,t,n,Wl,s)}}function SB(e,t,n,o,r,s,i,a){e.setTransform(1,0,0,1,0,0),e.globalCompositeOperation="source-over",e.globalAlpha=1,e.clearRect(0,0,e.canvas.width,e.canvas.height),J6(e,t,n,o,r,s,i,a)}function J6(e,t,n,o,r,s,i,a){e.setTransform(e.canvas.width/t,0,0,e.canvas.height/n,0,0);for(let c=-Bh(i,r);c<t;c+=r)e.drawImage(o,c,a,r,s);e.setTransform(1,0,0,1,0,0)}function W6(e,t,n,o){e.globalCompositeOperation="source-in",e.fillStyle=Xc(o),e.fillRect(0,0,t,n),e.globalCompositeOperation="source-over"}function PB(e,t,n,o,r,s,i,a){if(s<=.005)return;const c=CB(),u=G6(t,n);if(!c||!u)return;const f=n/Jr,d=-(1-ya.presence)*n*.4;let h=null;const p=u.ax;for(const{e:y,lum:v,x:M,y:b}of o){if(y.sorte==="loin")continue;const w=v*(y.sorte==="echo"?.8:1);if(w<.003)continue;h||(p.setTransform(1,0,0,1,0,0),p.globalCompositeOperation="source-over",p.clearRect(0,0,u.a.width,u.a.height),p.setTransform(u.a.width/t,0,0,u.a.height/n,0,0),p.globalCompositeOperation="lighter");const A=b+d*.6,C=y.r*f;h=z6(h,{x0:M-C,y0:A-C,x1:M+C,y1:A+C});const E=p.createRadialGradient(M,A,0,M,A,C);for(let L=0;L<=6;L++)E.addColorStop(L/6,`rgba(255,255,255,${Math.min(1,w*Math.pow(1-L/6,1.6))})`);p.fillStyle=E,p.fillRect(M-C,A-C,2*C,2*C)}const m=d+Math.max(...c.map(y=>y.haut))*f;h&&(h={x0:Math.max(0,h.x0),y0:Math.max(0,h.y0),x1:Math.min(t,h.x1),y1:Math.min(n,m,h.y1)}),h&&(h.x1<=h.x0||h.y1<=h.y0)&&(h=null);const g=u.dx;h&&(g.setTransform(1,0,0,1,0,0),g.globalCompositeOperation="source-over",g.globalAlpha=1,g.fillStyle="#000",g.fillRect(0,0,u.d.width,u.d.height)),jb.forEach((y,v)=>{const M=c[v],b=y.periode*f,w=y.vit*i+y.vent*a*f/60,A=LB(v,M.sombre,r);if(A){e.save(),e.globalAlpha=s*y.part;for(let E=-Bh(w,b);E<t;E+=b)e.drawImage(A,E,d,b,M.haut*f);e.restore()}if(!h)return;v>0&&(g.globalCompositeOperation="source-over",g.globalAlpha=s*y.part,J6(g,t,n,M.sombre,b,M.haut*f,w,d),g.globalAlpha=1),SB(u.bx,t,n,M.clair,b,M.haut*f,w,d);const C=u.bx;C.globalCompositeOperation="source-in",C.drawImage(u.a,0,0),W6(C,u.b.width,u.b.height,Rh),g.globalCompositeOperation="screen",g.drawImage(u.b,0,0),g.globalCompositeOperation="source-over"}),h&&V6(e,u.d,t,n,h)}function TB(e){const t=Id(e,n=>!!n.meneur);return{tronc:Math.min(1,1.5*Id(e,n=>!n.meneur)+3*t),branches:Math.min(1,1.3*Id(e,n=>!!n.premier)+3*t),avance:e.age<0?Nb((e.age+5)/5):1}}const H6=[[9,.05],[4,.13],[1.5,.9]];function Y6(e,t,n,o,r,s,i){e.lineCap="round",e.lineJoin="round";for(const[a,c]of H6)for(const u of n){const f=o(u);if(f<.01)continue;const d=e.createLinearGradient(0,t.y0,0,t.y0+45);d.addColorStop(0,Xc(r,0)),d.addColorStop(1,Xc(r,c*f)),e.strokeStyle=d,e.lineWidth=Math.max(.5,a*u.epais*s);const h=u.pts,p=u.niveau?4:1,m=Math.ceil(h.length/p);for(let g=0;g<p;g++){e.globalAlpha=1-g/p*.85,e.beginPath();let y=!1;for(let v=g*m;v<=Math.min(h.length-1,(g+1)*m);v++){const[M,b]=h[v];if(b>i)break;y?e.lineTo(M,b):(e.moveTo(M,b),y=!0)}e.stroke()}}}let ZM=new WeakMap;function e3(e,t,n,o,r){if(!t.length)return null;let s=1/0,i=1/0,a=-1/0,c=-1/0,u=0;for(const p of t){u=Math.max(u,p.epais);for(const[m,g]of p.pts)s=Math.min(s,m),i=Math.min(i,g),a=Math.max(a,m),c=Math.max(c,g)}const f=H6[0][0]*u*o/2+2;s=Math.floor((s-f)*r)/r,i=Math.floor((i-f)*r)/r;const d=document.createElement("canvas");d.width=Math.max(1,Math.ceil((a+f-s)*r)),d.height=Math.max(1,Math.ceil((c+f-i)*r));const h=d.getContext("2d");return h?(h.setTransform(r,0,0,r,-s*r,-i*r),Y6(h,e,t,()=>1,n,o,e.y1),{toile:d,x0:s,y0:i,k:r}):null}function X6(e,t,n,o,r,s,i){const a=Math.min(1,Lt.force/.6)*i;if(a<=0)return;const c=typeof e.getTransform=="function"?e.getTransform():null,u=c?Math.hypot(c.a,c.b):0;for(const{e:f}of t){if(f.prof!==o||!f.canal)continue;const d=TB(f),h=d.tronc*a,p=d.branches*a;if(h<.01)continue;const m=f.canal,g=o===0?.7:1,y=o===0?iB(Rh,r,.25):Rh;if(e.save(),e.translate(f.x-(s-f.defile0)*lB[o],0),e.scale(n,n),d.avance<1||!(u>0)){const v=m.y0+(m.y1-m.y0)*d.avance;Y6(e,m,m.brins,M=>M.niveau===0?h:p,y,g,v)}else{const v=u*n,M=`${Xc(y)}|${v}|${g}`;let b=ZM.get(f);(!b||b.cle!==M)&&(b={cle:M,tronc:e3(m,m.brins.filter(A=>A.niveau===0),y,g,v),branches:e3(m,m.brins.filter(A=>A.niveau!==0),y,g,v)},ZM.set(f,b));const w=e.getTransform();e.setTransform(1,0,0,1,0,0);for(const[A,C]of[[b.branches,p],[b.tronc,h]])!A||C<.01||(e.globalAlpha=C,e.drawImage(A.toile,Math.round(w.e+w.a*A.x0),Math.round(w.f+w.d*A.y0)))}e.restore()}}const K6={actif:!1};function Gb(){return K6.actif&&l.lives<=1}const Hl=.17,Em=.43,gs=.83,_u=e=>Math.max(0,Math.min(1,e)),ht=e=>{const t=_u(e);return t*t*(3-2*t)},t3=e=>{const t=_u(e);return t<.5?4*t*t*t:1-(-2*t+2)**3/2};function DB(e){const t=ht(e/Hl),n=_u((e-Hl)/(gs-Hl)),o=.8*ht((e-Hl)/(Em-Hl))+.2*ht((e-gs)/((1-gs)*.7)),r=1-ht((e-gs)/((1-gs)*.6)),s=_u((e-Em)/(gs-Em)),i=_u((e-gs)/(1-gs)),c=-.3*t*(1-t3(n*3))+3*Math.PI*t3(n),u=t*(1-o),f=1-.1*o*(1-s);return{tasse:t,tour:n,repli:o,yeux:r,saut:s,rond:i,bond:5*Math.sin(Math.PI*s),rot:c,sx:(1+.16*u)*f,sy:(1-.24*u)*f}}function zb(e,t,n,o=0){const r=(m,g)=>m+(g-m)*t,s=r(-3,0),i=r(14,n),a=r(10,n),c=(m,g,y,v)=>[r(m,y),r(g,v)],u=c(-2,3,-.5*n,n),f=c(-9,2+o*.5,-.92*n,.38*n),d=c(-13,o,-1.02*n,0),h=c(-9,-2+o*.5,-.92*n,-.38*n),p=c(-2,-3,-.5*n,-n);e.beginPath(),e.moveTo(s,-a),e.ellipse(s,0,i,a,0,-Math.PI/2,Math.PI/2),e.quadraticCurveTo(u[0],u[1],f[0],f[1]),e.quadraticCurveTo(d[0],d[1],h[0],h[1]),e.quadraticCurveTo(p[0],p[1],s,-a),e.closePath()}function BB(e,t,n,o,r,s){if(r<=0||r>=1||ne())return;const i=6*r*(1-r),a=Math.sin(Math.PI*r),c=13-5.5*ht(r);e.save(),e.strokeStyle=We,e.lineCap="round",e.lineWidth=.8;for(let u=0;u<3;u++){const f=o+u*2*Math.PI/3,d=(.25+.5*i)*(1-.18*u),h=c+u*1.3,p=5;for(let m=0;m<p;m++){e.globalAlpha=.34*a*(1-m/p),e.beginPath();const g=f-s*d*(m+1)/p,y=f-s*d*m/p;e.arc(t,n,h,Math.min(g,y),Math.max(g,y)),e.stroke()}}e.restore()}const O=Zo,vo=26,Ut=vo,Ir=O.detache+O.elan,xc=O.hisse+O.coups*O.coup,li=xc+O.pose,Z6=li+O.formation,Qo=Z6+O.tient,e8=Qo+O.retrait,Rc=e8,qi=Rc+O.fane,_s={mue:li,mueFin:Z6,lache:Qo,retraitFin:e8,vol:Qo+O.reprise,feuille:qi,fin:qi+O.feuille},RB=(()=>{const e=Array.from({length:O.coups},(o,r)=>r===0?.55:r===O.coups-1?.8:1),t=e.reduce((o,r)=>o+r,0),n=[0];return e.forEach((o,r)=>n.push(n[r]+o/t)),n})(),ge=(e,t)=>e[t];function FB(e,t,n,o,r){const s=1-r,i=s*s*s,a=3*s*s*r,c=3*s*r*r,u=r*r*r;return[i*e[0]+a*t[0]+c*n[0]+u*o[0],i*e[1]+a*t[1]+c*n[1]+u*o[1]]}function t8(e,t){const n=Math.max(0,e)/t;if(n>=1)return null;const o=Math.sqrt(n),r=2*Math.PI*O.vaEtVient*n;return{dx:O.balance*Math.sin(r)*o,dy:O.chute*Math.pow(n,1.3),rot:O.incline*Math.cos(r)*o,a:n<.5?1:1-ht((n-.5)/.5),u:n}}const $B=e=>ht((e-li)/O.efface);function qB(e){return e<Qo||e>=_s.vol?0:-3*Math.sin(Math.PI*(e-Qo)/O.reprise)}function n3(e,t,n,o,r,s){return{t:O.detache-1,e:s/O.cadreRef,x0:e,y0:t,large0:n,xBille:Q(o,40,Math.max(40,r-40)),x:e,y:t,vx:0,vy:0,rot:0,vise:0,tire:0,sx:1,sy:1,largeur:n,a:1,terni:0,relais:-1,bx:o,by:s+60,bvx:0,bvy:0,vuX:o,vuY:s+60,tension:0,tensionAvant:0,vib:0,qx:new Float32Array(Ut),qy:new Float32Array(Ut),qxAvant:new Float32Array(Ut),qyAvant:new Float32Array(Ut),nee:!1,chute:null,glisse:0}}function n8(e,t){const n=O.queue*e,o=O.masse*O.pesanteur*e,r=o/O.raideur,s=t/2-n-O.pointe-o/O.raideurQueue-r;return{L:n,poids:o,bas0:t-O.tenue*e,haut:s}}function _B(e,t,n,o){const{poids:r,bas0:s,haut:i}=n8(e.e,o),a=r/O.raideur,c=C=>{const E=RB[C];return{x:e.xBille+(n/3-e.xBille)*E,y:s+a+(i-s)*E}};if(t<O.hisse)return{x:e.xBille,y:s,k:O.raideur,ecrase:0,effort:0};if(t>=xc){const C=t>=Rc?i+O.descend*ht((t-Rc)/O.fane):i;return{x:n/3,y:C,k:O.raideur,ecrase:0,effort:0}}const u=Math.min(O.coups-1,Math.floor((t-O.hisse)/O.coup)),f=(t-O.hisse-u*O.coup)/O.coup,d=c(u),h=c(u+1),p=C=>C>0&&C<O.coups?O.cede*e.e:0,m=d.y+p(u),g=O.creux*e.e,y=h.y-O.depasse*e.e;let v,M,b,w=0,A=0;if(f<.2)w=ht(f/.2),v=m+g*w,M=d.x,b=O.raideur*.85;else if(f<.74){const C=(f-.2)/.54;A=Math.sin(Math.PI*C),w=1-ht(C/.3);const E=ht(C);v=m+g+(y-m-g)*E,M=d.x+(h.x-d.x)*E,b=O.raideur*1.5}else v=y+(h.y+p(u+1)-y)*ht((f-.74)/.26),M=h.x,b=O.raideur*.8;return{x:M,y:v-r/b,k:b,ecrase:w,effort:A}}function IB(e,t,n,o){const{L:r,poids:s}=n8(e.e,n),i=t>=O.accroche&&t<Qo;e.tension=0;for(let a=0;a<4;a++){let u=o.k*(o.x-e.x)-O.freinCoeur*e.vx,f=o.k*(o.y-e.y)-O.freinCoeur*e.vy;if(i&&t<li){const d=e.bx-(e.x-Math.sin(e.rot)*O.pointe*e.sy),h=e.by-(e.y+Math.cos(e.rot)*O.pointe*e.sy),p=Math.hypot(d,h)||1,m=d/p,g=h/p,y=(e.bvx-e.vx)*m+(e.bvy-e.vy)*g,v=p>r?Math.max(0,O.raideurQueue*(p-r)+O.freinQueue*y):0;u+=v*m,f+=v*g,e.tension=v,e.bvx=(e.bvx-v*m/O.masse*.25)*O.freinBalance,e.bvy=(e.bvy+(-(v*g)/O.masse+O.pesanteur*e.e)*.25)*.9994,e.bx+=e.bvx*.25,e.by+=e.bvy*.25}else i&&(f+=s,e.tension=s);e.vx+=u*.25,e.vy+=f*.25,e.x+=e.vx*.25,e.y+=e.vy*.25,e.y>n-14&&(e.y=n-14,e.vy=Math.min(0,e.vy)),e.y<14&&(e.y=14,e.vy=Math.max(0,e.vy))}}function OB(e,t){return e<O.arret?t*ht((e-Ir)/(O.arret-Ir)):e<Qo?t-7:Math.max(.01,(t-7)*(1-ht((e-Qo)/O.retrait)))}function UB(e,t,n,o,r,s){if(t<O.accroche||t>=Qo)return null;if(t<li){const i=r-e.vuX,a=s-e.vuY,c=Math.hypot(i,a)||1;return[e.vuX+i/c*5,e.vuY+a/c*5]}return[n/3,o/2-5-3*ht((t-li)/O.formation)]}function QB(e,t,n,o,r,s){if(t<Ir)return;const{qx:i,qy:a,qxAvant:c,qyAvant:u}=e;e.nee||(i.fill(r),c.fill(r),a.fill(s),u.fill(s),e.nee=!0);const f=O.queue*e.e,d=OB(t,f)/(Ut-1),h=UB(e,t,n,o,r,s);for(let p=1;p<Ut;p++){const m=(ge(i,p)-ge(c,p))*.985,g=(ge(a,p)-ge(u,p))*.985;c[p]=ge(i,p),u[p]=ge(a,p),i[p]=ge(i,p)+m,a[p]=ge(a,p)+g+.12}if(t>=O.arret-4&&t<O.accroche){const p=e.xBille+10*Math.sin(t/7),m=Math.max(s+f*.82,o+14*e.e);for(let g=Ut-7;g<Ut;g++){const y=(g-(Ut-8))/7;i[g]=ge(i,g)+Q((p-ge(i,g))*.05,-3,3)*y,a[g]=ge(a,g)+Q((m-ge(a,g))*.05,-3,3)*y}}if(i[0]=r,a[0]=s,h)i[Ut-1]=h[0],a[Ut-1]=h[1];else for(let p=1;p<Ut-1;p++)i[p]=ge(i,p)+(ge(i,p-1)+ge(i,p+1)-2*ge(i,p))*.3,a[p]=ge(a,p)+(ge(a,p-1)+ge(a,p+1)-2*ge(a,p))*.3;for(let p=0;p<24;p++)for(let m=0;m<Ut-1;m++){const g=ge(i,m+1)-ge(i,m),y=ge(a,m+1)-ge(a,m),v=Math.hypot(g,y)||1e-4,M=m===0?0:1,b=m+1===Ut-1&&h?0:1,w=M+b;if(!w)continue;const A=(v-d)/v/w;i[m]=ge(i,m)+g*A*M,a[m]=ge(a,m)+y*A*M,i[m+1]=ge(i,m+1)-g*A*b,a[m+1]=ge(a,m+1)-y*A*b}if(!(t<Qo))for(let p=1;p<Ut;p++){const m=ge(i,p)-ge(i,p-1),g=ge(a,p)-ge(a,p-1),y=Math.hypot(m,g)||1e-4;y<=d||(i[p]=ge(i,p-1)+m/y*d,a[p]=ge(a,p-1)+g/y*d)}}function o3(e,t,n){const o=Q((t-Ir)/(O.arret-Ir),0,1),r=n-O.tenue*e.e;return FB([e.x0,e.y0-6*O.gonfle],[e.x0-20,e.y0+110*e.e],[e.xBille+40,r-110*e.e],[e.xBille,r],1-(1-o**1.8)**2.2)}function o8(e,t,n){e.t++;const o=e.t;let r=0,s=0;o===O.accroche&&(e.bx=ge(e.qx,Ut-1),e.by=ge(e.qy,Ut-1),e.bvx=0,e.bvy=3*e.e);let i=null;if(o<Ir){const g=ht((o-O.detache)/O.elan);e.y=e.y0-6*O.gonfle*g,e.largeur=e.large0*(1+O.gonfle*g)}else if(o<O.arret-6){const[g,y]=o3(e,o,n),[v,M]=o3(e,o-1,n);e.vx=g-v,e.vy=y-M,e.x=g,e.y=y,e.vise=Q(Math.atan2(e.vx,Math.max(.01,e.vy))*-.6,-.5,.5);const b=e.large0*(1+O.gonfle);e.largeur=b+(O.largeur-b)*ht((o-Ir)/(O.arret-Ir))}else if(o<qi){const g=_B(e,o,t,n);r=g.ecrase,s=g.effort,IB(e,o,n,g),e.largeur=O.largeur}else e.chute??={x:e.x,y:e.y,rot:e.rot},i=t8(o-qi,O.feuille),e.x=e.chute.x+(i?.dx??0)-e.glisse,e.y=e.chute.y+(i?.dy??0),e.a=i?.a??0;const a=O.masse*O.pesanteur*e.e,c=o>=O.accroche&&o<Qo,u=c?Q((e.tension/a-1)*.12,-.1,.2):0;e.tire+=(u-e.tire)*.35;const f=ht((o-Rc)/O.fane);e.sy=(1+e.tire+.16*s-.14*r)*(1+.04*s),e.sx=(1-.6*e.tire-.1*s+.14*r)*(1+.08*s)*(1-.1*f),o>=Rc&&o<qi&&(e.largeur=O.largeur*(1-.12*f));const d=Q((o-O.hisse)/(xc-O.hisse),0,1)*O.coute;if(o<Rc?e.terni=d:o<qi?e.terni=d+(.7-d)*f:e.terni=.7+.3*(i?.u??1),e.nee&&o>=O.arret-6&&o<qi){const g=-Math.atan2(ge(e.qx,4)-ge(e.qx,0),Math.max(1,ge(e.qy,4)-ge(e.qy,0)))*.7;e.vise+=(Q(g,-.32,.32)-e.vise)*.2}e.rot=e.chute?e.chute.rot+(i?.rot??0):e.vise+O.penche*f;const h=o>=xc?ht((o-xc)/(li-xc)):0;e.vuX=e.bx+(t/3-e.bx)*h,e.vuY=e.by+(n/2-e.by)*h;const p=e.largeur/O.largeur;QB(e,o,t,n,e.x-Math.sin(e.rot)*O.pointe*e.sy*p,e.y+Math.cos(e.rot)*O.pointe*e.sy*p);const m=Math.abs(e.tension-e.tensionAvant)/e.e;e.tensionAvant=e.tension,e.vib=c?Math.max(e.vib*.92,Math.min(3.5,m*.9)):e.vib*.8,e.relais<0&&o>=Ir&&e.y>=O.largeur*.75&&(e.relais=o)}function NB(e,t,n){return e.t<li?[e.vuX,e.vuY]:[t/3,n/2+qB(e.t)]}const ut=Zo;function O2(e,t,n){return Math.max(t,Math.min(n,e))}function U2(e){const t=O2(e,0,1);return t*t*(3-2*t)}function r3(e,t,n,o,r){const s=1-r,i=s*s*s,a=3*s*s*r,c=3*s*r*r,u=r*r*r;return[i*e[0]+a*t[0]+c*n[0]+u*o[0],i*e[1]+a*t[1]+c*n[1]+u*o[1]]}const jB=ut.dessous-ut.detache-ut.elan;function Sm(e,t,n,o){const r=O2((e-ut.elan)/jB,0,1),s=r*r,i=[0,-6*ut.gonfle],a=[-20,110],c=[t+40,n-180],u=[t,n],[f,d]=r3(i,a,c,u,s),[h,p]=r3(i,a,c,u,Math.max(0,s-.03)),m=O2(Math.atan2(f-h,Math.max(.01,d-p))*-.6,-.5,.5),g=1+ut.gonfle+(o-1-ut.gonfle)*U2(r);return{dx:f,dy:d,rot:m,sx:g*(1-.08*r),sy:g*(1+.12*r),a:1,terni:0}}function GB(e,t,n,o){if(e<ut.elan){const m=U2(e/ut.elan),g=1+ut.gonfle*m;return{dx:0,dy:-6*ut.gonfle*m,rot:0,sx:g,sy:g,a:1,terni:0}}const r=ut.flanche-ut.detache;if(e<r)return Sm(e,t,n,o);const s=Sm(r,t,n,o),i=Sm(r-1,t,n,o),a=m=>(1-.85**m)/.15,c=ut.tombeDernier-ut.detache,u=Math.min(e,c)-r,f=U2(u/(c-r)),d=(s.sx+s.sy)/2,h={dx:s.dx+(s.dx-i.dx)*a(u),dy:s.dy+(s.dy-i.dy)*a(u),rot:s.rot+ut.penche*f,sx:d*(1-.12*f)*(1-.1*f),sy:d*(1-.12*f),a:1,terni:.6*f};if(e<c)return h;const p=t8(e-c,ut.feuilleDernier);return p?{...h,dx:h.dx+p.dx,dy:h.dy+p.dy,rot:h.rot+p.rot,a:p.a,terni:.6+.4*p.u}:null}function zB(e){const t=l.porteur;if(!t)return null;const n=t.relais<0?0:(t.t-t.relais)/ut.relais;if(n>=1)return null;const o=t.largeur/e.large;return{dx:e.ox+t.x,dy:e.oy+t.y,rot:t.rot,sx:o*t.sx,sy:o*t.sy,a:1-n,terni:0}}function VB(e,t){if(ne())return;const n=D("tawLives")?.querySelectorAll(".heart"),o=D("tawCanvas"),r=n?.[n.length-l.lives-1],s=r?.getBoundingClientRect();if(!o||!r||!s||!(s.width>0)){e||(l.porteur=n3(l.width-30,-20,ut.largeur,t,l.width,l.height));return}const i=o.getBoundingClientRect(),a=s.left+s.width/2,c=s.top+s.height/2,u=r.classList.contains("rare");l.sauveur={x:s.left,y:s.top,cx:i.left+t-a,cy:i.bottom+ut.sous-c,bas:i.bottom,porte:ut.largeur/s.width,ox:i.left-a,oy:i.top-c,large:s.width,age:0,dernier:e,...u?{rare:u}:{}},e||(l.porteur=n3(a-i.left,c-i.top,s.width,t,l.width,l.height))}let lc=null;function JB(){const e=document.createElement("div");e.className="sauveur-cadre",e.setAttribute("aria-hidden","true");const t=document.createElement("span");t.className="g-lives coeur-sauveur";const n=document.createElement("span");return n.className="heart on",t.appendChild(n),e.appendChild(t),document.body.appendChild(e),e}function r8(e){return e.dernier?GB(e.age,e.cx,e.cy,e.porte):zB(e)}function s8(){const e=l.sauveur,t=e?r8(e):null;if(!e||!t){lc?.remove(),lc=null;return}lc??=JB(),lc.style.height=`${e.bas}px`;const n=lc.firstElementChild,o=n.firstElementChild;o.classList.toggle("rare",e.rare===!0),o.style.filter=t.terni>0?`grayscale(${(.85*t.terni).toFixed(3)})`:"",n.style.left=`${e.x}px`,n.style.top=`${e.y}px`,n.style.opacity=t.a.toFixed(3),n.style.transform=`translate(${t.dx.toFixed(2)}px, ${t.dy.toFixed(2)}px) rotate(${t.rot.toFixed(4)}rad) scale(${t.sx.toFixed(3)}, ${t.sy.toFixed(3)})`}function WB(){const e=l.sauveur;e&&(e.age++,r8(e)||(l.sauveur=null));const t=l.porteur;t&&(l.dlLock||o8(t,l.width,l.height),t.t>_s.feuille&&(t.glisse+=wh.derive*l.currentSpeed*l.slowMul*l.tnScroll),t.t>=_s.fin&&(l.porteur=null)),(lc||l.sauveur)&&s8()}function HB(){l.sauveur=null,l.porteur=null,s8()}const y0=["flottant","porte","couloir","serie","bombe","retour","fenteRecule","gigogne","muette","carree","fenteFonce","carreeGigogne","carreeMuette"],s3=[{a:0,parts:{flottant:90.95,porte:9.05}},{a:14,parts:{flottant:77.43,couloir:13.52,porte:9.05}},{a:15,parts:{flottant:73.43,couloir:15.36,porte:10.21,serie:1}},{a:25,parts:{flottant:60.76,couloir:14.87,porte:9.93,serie:1,bombe:13.44}},{a:30,parts:{flottant:42.78,retour:19.53,couloir:14.38,porte:9.75,serie:1,bombe:12.56}},{a:45,parts:{flottant:33.89,retour:19.12,couloir:14.01,fenteRecule:10.44,porte:9.63,serie:1,bombe:11.91}},{a:60,parts:{flottant:27.3,retour:18.8,couloir:13.6,fenteRecule:8.4,porte:9.55,serie:1,bombe:11.11,gigogne:10.24}},{a:72,parts:{flottant:26.79,retour:17.98,couloir:13.31,fenteRecule:7.86,porte:9.49,serie:1,bombe:10.56,gigogne:9.69,muette:3.32}},{a:85,parts:{flottant:26.28,retour:17.05,couloir:12.97,fenteRecule:7.26,porte:9.44,serie:1,bombe:9.95,gigogne:9.08,muette:3.31,carree:3.66}},{a:100,parts:{flottant:25.7,retour:16.12,couloir:12.62,fenteRecule:6.64,fenteFonce:3.77,porte:9.4,serie:1,bombe:9.32,gigogne:8.47,muette:3.31,carree:3.65}},{a:115,parts:{flottant:24.88,retour:14.76,couloir:12.11,fenteRecule:5.73,fenteFonce:3.76,porte:9.37,serie:1,bombe:8.42,gigogne:7.55,muette:3.3,carree:3.65,carreeGigogne:5.47}},{a:130,parts:{flottant:25.55,retour:13.08,couloir:11.49,fenteRecule:4.63,fenteFonce:3.61,porte:9.29,serie:.94,bombe:7.31,gigogne:6.44,muette:3.16,carree:3.5,carreeGigogne:5.32,carreeMuette:5.68}}];function YB(e){let t=s3[0]?.parts??{};for(const n of s3)e>=n.a&&(t=n.parts);return t}function XB(e,t){const n=y0.reduce((r,s)=>r+(t[s]??0),0);let o=0;for(const r of y0){const s=t[r]??0;if(r===e)return[o/n,(o+s)/n];o+=s}return[1,1]}function i3(e,t){const n=y0.reduce((s,i)=>s+(t[i]??0),0);if(n<=0)return"flottant";let o=0,r="flottant";for(const s of y0){const i=t[s]??0;if(!(i<=0)&&(o+=i/n,r=s,e<o))return s}return r}const Pm=e=>e==="couloir"||e==="fenteRecule"||e==="fenteFonce",a3=e=>e==="porte"||e==="serie";function fp(){return Math.max(l.currentSpeed,l.targetSpeed,.5)*l.bouVit}function i8(e){return Math.max(0,e-At)/2}function KB(e,t){return Math.max(0,e)*Ws*wb.allure+i8(t)}function ZB(e,t){return Math.max(0,e-i8(t))/(Ws*wb.allure)}function eR(e){return e==="haut"?"bas":"haut"}function Q2(e){const t=1-Math.min(1,Math.max(0,e));return 1-t*t*t}function tR(e,t){const n=l.dernierFendu;if(l.dernierFendu=!1,t===null||l.couloirsPassed<Ye.apres||n)return!1;l.dernierFendu=!0;const o=Be()<.5?"haut":"bas",r=t===1?Nn(Ye.distMin,Ye.distMax):Nn(Ye.foncerMin,Ye.foncerMax);return e.fente={etat:"attente",t:0,cote:o,dist:r,sens:t},!0}function nR(e,t){if(e.x-t.dist<=l.birdX+At+Ye.gardeFonce)return!1;const n=e.x-t.dist-Ye.libre;for(const o of l.obs){if(o===e||o.dead||o.t!=="couloir")continue;const r=o.w??me;if(o.x<e.x&&o.x+r>n)return!1}return!0}function oR(e,t){const n=e.x+(e.w??me),o=e.cy??0;let r=1/0;for(const s of l.obs){if(s===e||s.dead||s.t!=="couloir"&&s.t!=="gate"||s.x<=e.x)continue;const i=s.x-n;r=Math.min(r,i-Ye.libre);const a=(s.cy??0)-o;if(t.cote==="haut"?a>=0:a<=0)continue;const c=ZB(Math.abs(a),(s.gap??0)/2);r=Math.min(r,i-2*At-c*fp())}return r}function c3(e,t){return t.sens===-1&&!nR(e,t)&&(t.sens=1,t.dist=Nn(Ye.distMin,Ye.distMax)),t.sens===-1?!0:(t.dist=Math.min(t.dist,oR(e,t)),t.dist>=Ye.reculMin)}function rR(e){const t=e.fente;return t?.etat!=="recul"||t.sens===-1?e.x:e.x+(1-Q2(t.t/Ye.recul))*t.dist}function l3(e){return e.x>l.birdX+At+Ye.garde}function u3(){return!l.injecting&&l.tnPhase==="none"}function sR(e,t){const n=e.w??me,o=(e.cy??0)+(t==="haut"?-1:1)*(e.gap??0)/2;for(let r=0;r<Ye.eclats;r++){const s=Math.random()*Math.PI*2,i=.6+Math.random()*1.6;l.eclatsFente.push({x:e.x+Math.random()*n,y:o,vx:Math.cos(s)*i,vy:Math.sin(s)*i,life:Ye.eclatVie})}}function iR(e,t,n){n.push({t:"couloir",x:e.x,w:e.w??me,cy:e.cy??0,gap:e.gap??0,pan:t.cote,passe:!0,pvx:e.x,pvy:e.cy??0,fente:{...t,etat:"recul",t:0}}),e.pan=eR(t.cote),t.etat="fini",sR(e,t.cote)}function aR(){const e=[];for(const t of l.obs){const n=t.fente;if(!(!n||t.dead||t.t!=="couloir"||n.etat==="fini"))if(n.etat==="attente"){const o=t.w??me,r=n.sens===-1?Ye.declicFonce:Ye.declic;if(t.x+o/2>l.width*r)continue;u3()&&l3(t)&&c3(t,n)?(n.etat="presage",n.t=0):n.etat="fini"}else if(n.etat==="presage"){if(n.t+=l.slowMul,n.t<Ye.presage)continue;u3()&&l3(t)&&c3(t,n)?iR(t,n,e):n.etat="fini"}else{const o=Q2(n.t/Ye.recul);n.t=Math.min(Ye.recul,n.t+l.slowMul),t.x+=(Q2(n.t/Ye.recul)-o)*n.dist*(n.sens??1),n.t>=Ye.recul&&(n.etat="fini")}}for(const t of e)l.obs.push(t);for(const t of l.eclatsFente)t.x+=t.vx*l.slowMul-l.currentSpeed*l.slowMul,t.y+=t.vy*l.slowMul,t.vx*=.94,t.vy*=.94,t.life-=l.slowMul;l.eclatsFente=l.eclatsFente.filter(t=>t.life>0)}const N2=["dot","square","diamond","bar"];function a8(e,t){const n=N2[Be()*N2.length|0];if(n==="bar"){const o=Nn(22,50),r=Nn(8,16);return Be()<.5?{t:n,x:l.width,y:e,w:o,h:r}:{t:n,x:l.width,y:e,w:r,h:o}}return{t:n,x:l.width,y:e,s:t}}function cR(e=!1){const t=8+Math.min(8,l.progress*.015)+Be()*12,n=22,o=a8(n+Be()*(l.height-2*n),t);fR(o,n),e&&(o.ar=!0,o.phase="forward",o.vy=0,o.stuckFrames=0,o.lastX=l.width,o.pauseLeft=0),l.obs.push(o)}function lR(e,t){const{width:n,height:o}=l,r=fp();let s=null,i=0;for(const g of l.obs){if(g.dead||g.t!=="couloir"&&g.t!=="gate"||g.x+(g.w??me)<=l.birdX-At)continue;const y=rR(g);(!s||y>i)&&(s=g,i=y)}const a=Math.max(0,n-(l.birdX+At))/r,c=s?Math.max(0,i+(s.w??me)-(l.birdX-At))/r:0,u=a-Math.max(wb.reaction,c),f=s?s.cy??o/2:l.birdY,d=KB(u,e),h=Math.max(t,f-d),p=Math.min(o-t,f+d);if(h<=p)return[h,p];const m=Q(f,t,o-t);return[m,m]}function j2(e,t,n,o){let r=[[t,n]];for(const[c,u]of o){const f=[];for(const[d,h]of r){if(u<=d||c>=h){f.push([d,h]);continue}c>=d&&f.push([d,c]),u<=h&&f.push([u,h])}r=f}if(!r.length)return null;const s=r.reduce((c,[u,f])=>c+(f-u),0);let i=e*s;for(const[c,u]of r){if(i<=u-c)return c+i;i-=u-c}const a=r[r.length-1];return a?a[1]:null}function c8(e){return!e.dead&&!e.bouncy&&N2.includes(e.t)}function uR(e,t,n){const o=E2.garde;return n>e.x-o&&t<e.x+(e.w??me)+o}function fR(e,t){const[n,o,r,s]=ea(e),i=(s-o)/2,a=[];for(const m of l.obs){if(m.dead||m.t!=="couloir"&&m.t!=="gate"||!uR(m,n,r))continue;const g=m.cy??0,y=m.gap??0;a.push([g-y/2-i-At,g+y/2+i+At])}const c=m0()<P2.jusqua?dR():[];if(!a.length&&!c.length)return;const u=l.height,f=P2.ecart*u,d=((e.y??0)-t)/(u-2*t),h=c.map(m=>[m-f,m+f]),p=j2(d,t,u-t,[...a,...h])??j2(d,t,u-t,a);p!==null&&(e.y=p)}function dR(){const e=[];for(let t=l.obs.length-1;t>=0&&e.length<P2.voisins;t--){const n=l.obs[t];!n||!c8(n)||n.x<=l.birdX||e.push(n.y??0)}return e}function G2(e,t){const[n,o]=lR(e,t),r=Be(),s=l.width,i=l.obs.filter(u=>{if(!c8(u))return!1;const[f,,d]=ea(u);return d>s-E2.garde&&f<s+me+E2.garde}),a=i.map(u=>{const[,f,,d]=ea(u);return[f-e-At,d+e+At]}),c=j2(r,n,o,a)??n+r*(o-n);for(const u of i){const[,f,,d]=ea(u);if(d<=c-e-At||f>=c+e+At)continue;const h=c-e-At-d,p=c+e+At-f,m=f+h>=0,g=d+p<=l.height;u.y=(u.y??0)+(m&&(!g||-h<=p)?h:p)}return c}function hR(e=null){const t=Q(l.currentGap+(Be()-.5)*20,60,180),o=G2(t/2,t/2+8),r={t:"couloir",x:l.width,w:me,cy:o,gap:t},s=tR(r,e);return l.obs.push(r),s}function pR(e=!1){const{width:t,height:n}=l,o=8;if(e){const c={ok:0,total:3},u=110;let f=null;for(let d=0;d<3;d++){const h=Nn(50,100),m=h/2+20,g=f===null?G2(h/2,m+o):Q(f+(Be()<.5?-1:1)*Nn(30,60),m+o,n-m-o);f=g,l.obs.push({t:"gate",x:t+d*u,w:me,cy:g,gap:h,half:m,scored:!1,flash:0,series:c,sLast:d===2})}l.porteCD=$T,l.serieCD=qT;return}let r=130-Math.min(70,l.progress*.05)-Be()*55;r=Q(r,40,130);const i=r/2+20,a=G2(r/2,i+o);l.obs.push({t:"gate",x:t,w:me,cy:a,gap:r,half:i,scored:!1,flash:0})}const l8=2;function u8(){const e=Q(f8(40),50,110),t=Math.max(40,e-60);return Nn(t,e)}function f8(e){return(l.width-(l.birdX+e))/fp()-l8}function f3(e,t){return Math.max(1,Math.min(Nn(45,90),d8(e,t)))}function d8(e,t){const n=fp()+Math.max(0,-t);return(e-(l.birdX+40))/n-l8}function h8(e){const t=Math.max(1,d8(e.x,e.vx0??0));e.fuse=Math.min(e.fuse??0,(e.life??0)+t)}function p8(e,t){const n=e+Be()*(l.height-2*e);return t?t.hauteur(n,e):n}function Od(e="simple",t){const{dirs:o}=Dh("bomb");l.obs.push({t:"bomb",x:l.width,y:p8(22,t),life:0,fuse:t?t.meche():u8(),nested:e==="gigogne",dirs:o,muet:e==="muette"})}function Ud(e="simple",t){const{dirs:o}=Dh("bombsq");l.obs.push({t:"bombsq",x:l.width,y:p8(30,t),life:0,fuse:t?t.meche():u8(),nested:e==="gigogne",dirs:o,muet:e==="muette"})}function d3(e=!1){l.obs.push({t:"heart",x:l.width,y:22+Be()*(l.height-44),s:e?RM*en.taille:RM,...e?{rare:!0,battu:0}:{}})}function mR(){const e=me+10,{relic:t,braise:n,width:o}=l;if(t&&t.x>o-t.s-e||n&&n.x>o-n.s-e)return!0;for(const r of l.obs)if(!(r.dead||r.t!=="couloir"&&r.t!=="gate")&&r.x>o-e)return!0;return!1}const Tm=.02,gR=.03*en.part;function yR(){return l.coups!==l.coupsVus&&(l.coupsVus=l.coups,l.coeurApres=m0()+_T),m0()<l.coeurApres}function bR(){bi("decor");const e=Be(),t=yR();if(e<Tm)return l.lives<no&&!t?d3():l.lives===no&&e<gR&&$6("coeurRare")?d3(!0):m3(p3(e/Tm));m3(p3(m8(e,Tm,1)))}function m8(e,t,n){return n>t?Math.min(.999999,Math.max(0,(e-t)/(n-t))):0}const h3=3;function p3(e){const t=YB(m0()),n=i3(e,t),o=l.couloirCD<=0?l.mursDus.shift():void 0;if(o)return Pm(n)&&l.mursDus.length<h3&&l.mursDus.push(n),o;const r=u=>u==="serie"&&l.serieCD>0;if(l.porteDue&&l.porteCD<=0){const u=l.porteDue;return l.porteDue=a3(n)&&!r(n)?n:null,u}const s=u=>Pm(u)&&l.couloirCD>0||a3(u)&&l.porteCD>0||r(u);if(!s(n))return n;Pm(n)?l.mursDus.length<h3&&l.mursDus.push(n):r(n)||(l.porteDue??=n);const i={};for(const u of y0)!s(u)&&t[u]&&(i[u]=t[u]);const[a,c]=XB(n,t);return i3(m8(e,a,c),i)}function m3(e){switch(e){case"flottant":case"retour":return cR(e==="retour");case"porte":case"serie":return pR(e==="serie");case"couloir":case"fenteRecule":case"fenteFonce":{let t=e==="fenteRecule"?1:e==="fenteFonce"?-1:null;t===null&&(t=l.fenteDue);const n=hR(t);t!==null&&(l.fenteDue=n?null:t),l.couloirCD=70;return}case"bombe":return Od("simple");case"gigogne":return Od("gigogne");case"muette":return Od("muette");case"carree":return Ud("simple");case"carreeGigogne":return Ud("gigogne");case"carreeMuette":return Ud("muette")}}function xR(e){const{tn:t}=l;if(!t)return;bi("afflux");const n=26,o=n+Be()*(l.height-2*n),r=a8(o,e*Nn(.31,.69));r.x=l.width+e*.8,r.bouncy=!0,r.amort=.995,r.tnAff=1;const s=t.x-r.x,i=t.y-(r.y??o),a=(Be()<.5?-1:1)*Nn(.42,.84),c=Math.atan2(i,s)+a,u=Nn(1.9,3.6);r.vx0=Math.cos(c)*u,r.vy0=Math.sin(c)*u,l.obs.push(r)}function z2(e){return e.trem!==void 0}function Vb(e,t=xr){const n=z2(e),o=n?t.affoleVitesse:1,r=n?t.affoleEcart:1,s=e.s*.75,i=e.s*t.portee,a=[];for(let c=0;c<t.motes;c++){const u=(e.bob*.1*o+c/t.motes)%1,f=s+(i-s)*(1-u)*r,d=e.bob*.35*o+u*1.4+c*Math.PI*2/t.motes;a.push({x:e.x+Math.cos(d)*f,y:e.y+Math.sin(d)*f,a:Math.sin(u*Math.PI)*t.motesOpacite,d:t.motesTaille*(.55+.45*(1-u))})}return a}function g8(e,t=xr){const n=t.ampl*(.5+.5*e/Math.max(1,t.tremble));return{dx:n*Math.sin(e*2.9),dy:n*Math.cos(e*3.7+1)}}function Qd(e,t=ga,n=xr){const o=Math.min(1,Math.max(0,e)/n.terniT),r=n.gris*o,s=i=>{const a=parseInt(t.slice(i,i+2),16),c=parseInt(We.slice(i,i+2),16);return Math.round(a+(c-a)*r).toString(16).toUpperCase().padStart(2,"0")};return{couleur:`#${s(1)}${s(3)}${s(5)}`,alpha:1-(1-n.terniOpacite)*o}}function y8(e,t=xr,n=ga){for(const o of Vb(e,t)){const r=o.x-e.x,s=o.y-e.y,i=Math.hypot(r,s)||1,a=t.rejet*(.8+Math.random()*.4);l.motesRejetees.push({x:o.x,y:o.y,vx:r/i*a,vy:s/i*a,a:Math.max(o.a,t.motesOpacite*.6),d:o.d,teinte:n,trainee:t.rejetTrainee,vie:t.rejetVie,age:0})}t.onde>0&&l.ondes.push({x:e.x,y:e.y,r0:e.s*t.ondeDepart,s:e.s,teinte:n,a:t.onde,portee:t.ondePortee,vie:t.ondeVie,age:0})}const vR=Math.max(xr.terniT,ir.terniT);function MR(){const e=l.currentSpeed*l.slowMul*l.tnScroll;if(l.motesRejetees.length){for(const t of l.motesRejetees)t.x+=t.vx-e,t.y+=t.vy,t.vx*=t.trainee,t.vy*=t.trainee,t.age++;l.motesRejetees=l.motesRejetees.filter(t=>t.age<t.vie)}if(l.ondes.length){for(const t of l.ondes)t.x-=e,t.age++;l.ondes=l.ondes.filter(t=>t.age<t.vie)}for(const t of l.obs)t.terni!==void 0&&t.terni<vR&&t.terni++}const wR=[1,1.5,2];let dp=1;function rre(){return dp}function sre(e){wR.includes(e)&&(dp=e)}function b8(e){return e*dp}function AR(e){return e/Math.sqrt(dp)}let x8=Oe.echos;function kR(){return x8}function ire(e){x8=e}const CR={onde:!1,traine:!1,tour:!0,surLeVol:!0,desLaMontee:!0};let V2={...CR};function v8(){return V2}function are(e){V2={...V2,...e}}function jt(e,t,n,o){let r=Math.imul(e^739982445,695872825);return r=Math.imul(r^t+1663821227,2246822507),r=Math.imul(r^n+668265263,3266489909),r=Math.imul(r^o+374761393,2654435761),r^=r>>>16,r=Math.imul(r,2146121005),r^=r>>>15,r=Math.imul(r,2221713035),r^=r>>>16,(r>>>0)/4294967296}const M8=4,Fc=512,Xn=96,w8=1.5,g3=[[2,1],[3,.7],[5,.45],[8,.3],[13,.2]],LR=7,ER=9.4,A8=.9,k8=1.6,y3=Math.PI*2,hp=NT;function SR(e,t){const n=Math.abs(e)+Math.abs(t);if(n===0)return 0;const o=e/n,r=t>=0?1-o:3+o;return r>=4?0:r}function PR(e){const t=e<2?1-e:e-3,n=(e<2?1:-1)*(1-Math.abs(t));return Math.atan2(n,t)}const TR=1+hp.irregulier*(A8+k8),b3=new Map;function DR(e){let t=b3.get(e);if(t)return t;t=new Float32Array(Fc*Xn);const n=g3.map(([s,i],a)=>({m:s,a:i,p:jt(7,e,a,0)*y3,w:(jt(7,e,a,1)-.5)*ER})),o=g3.reduce((s,[,i])=>s+i,0),r=Array.from({length:LR},(s,i)=>({th:jt(7,e,10+i,0)*y3,l:.12+jt(7,e,10+i,1)*.25,u0:jt(7,e,10+i,2),ul:.25+jt(7,e,10+i,3)*.4}));for(let s=0;s<Fc;s++){const i=PR(s/Fc*4);for(let a=0;a<Xn;a++){const c=a/(Xn-1)*w8;let u=0;for(const d of n)u+=d.a*Math.sin(d.m*i+d.p+d.w*c);let f=0;for(const d of r){const h=Math.atan2(Math.sin(i-d.th),Math.cos(i-d.th));f=Math.max(f,Math.exp(-((h/d.l)**2))*Math.exp(-(((c-d.u0)/d.ul)**2)))}t[s*Xn+a]=1+hp.irregulier*(A8*u/o+k8*f)}}return b3.set(e,t),t}function BR(e,t,n,o){const r=DR(e),s=SR(t,n)/4*Fc,i=Math.min(Xn-1.001,Math.max(0,o/w8*(Xn-1))),a=Math.floor(s)%Fc,c=(a+1)%Fc,u=Math.floor(i),f=s-Math.floor(s),d=i-u,h=r[a*Xn+u]+(r[c*Xn+u]-r[a*Xn+u])*f,p=r[a*Xn+u+1]+(r[c*Xn+u+1]-r[a*Xn+u+1])*f;return h+(p-h)*d}function RR(e,t,n,o){return Math.min(1,C8(e,t,n,o))**(1/hp.lent)}function C8(e,t,n,o){const r=Math.sqrt(e*e+t*t);return r<=0?0:r/(BR(o,e,t,r/n)*n)}function FR(e,t){return Math.min(1,Math.max(0,e)/(TR*t))**(1/hp.lent)}const $R=32,b0=4,Ne=Math.round(Oe.de/j),qR=Math.round(Oe.fin/j)-Ne,Is=(()=>{const e=Oe.accelere,t=Math.max(j,e.fin-Ne*j),n=qR*j,o=Math.LN2/e.doublement,r=c=>Oe.elan.part*-Math.expm1(-c/Oe.elan.duree),s=Math.max(0,(n*(1-r(t))-t)/(Math.expm1(o*t)/o-t)),i=c=>(c+s*(Math.expm1(o*c)/o-c))/n+r(c),a=[0];for(let c=1;;c++){const u=i(c*j);if(a.push(Math.min(1,u)),u>=1)break}return Float64Array.from(a)})();function L8(e){const t=Math.min(1,Math.max(0,e));let n=0,o=Is.length-1;for(;o-n>1;){const i=n+o>>1;Is[i]<=t?n=i:o=i}const r=Is[n],s=Is[o];return n+(s>r?Math.min(1,(t-r)/(s-r)):0)}function _R(e){const t=e-Ne;if(t<=0)return 0;const n=Is.length-1;if(t>=n)return 1;const o=Math.floor(t);return Is[o]+(Is[o+1]-Is[o])*(t-o)}function E8(e){return Ne+Math.round(L8(e))}function IR(e){return Ne+Math.floor(L8(e)-1e-6)}function Qr(){return E8(1)}const S8=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)};function P8(e){return Oe.pas*e/375}function T8(e,t,n,o,r){const s=e>0&&e<n?(jt(b0,e,t,0)-.5)*Oe.bouge*r:0,i=t>0&&t<o?(jt(b0,e,t,1)-.5)*Oe.bouge*r:0;return[e*r+s,t*r+i]}function OR(e,t,n){return Math.max(Math.hypot(n.x,n.y),Math.hypot(e-n.x,n.y),Math.hypot(n.x,t-n.y),Math.hypot(e-n.x,t-n.y),1)}const Yl=new Map;function Jb(e,t,n){const o=`${e}|${t}|${n.x}|${n.y}`,r=Yl.get(o);if(r!==void 0)return r;let s=OR(e,t,n);for(let i=0;i<3;i++){let a=0;const c=(u,f)=>{a=Math.max(a,C8(u-n.x,f-n.y,s,M8))};for(let u=0;u<=120;u++){const f=u/120;c(f*e,0),c(f*e,t),c(0,f*t),c(e,f*t)}for(let u=1;u<40;u++)for(let f=1;f<24;f++)c(u/40*e,f/24*t);a>0&&(s*=a)}return Yl.size>=4&&Yl.delete(Yl.keys().next().value),Yl.set(o,s),s}function x3(e,t,n){const o=Math.min(1,e/Oe.elan.part),r=Oe.proche*e+(1-Oe.proche)*o*jt(b0,t,n,2);return E8(r)}function Wb(e){return zt.point.coeur*e/te.ecranRef}function v3(e,t,n,o,r,s,i,a){const c=e.ny,u=Math.min(t,n+r),f=Math.min(c,o+r),d=n*(c+1)+o,h=u*(c+1)+o,p=(e.sx[d]+e.sx[h]+e.sx[h+f-o]+e.sx[d+f-o])/4,m=(e.sy[d]+e.sy[h]+e.sy[h+f-o]+e.sy[d+f-o])/4,g=p-s.x,y=m-s.y,v=Math.hypot(g,y),M=v>a?(v-a)/v:0;return RR(g*M,y*M,i,M8)}function*D8(e,t,n,o,r,s,i=1/0){const a=e.ny,c=Oe.bloc;for(let u=0;u<t;u+=c){u&&u/c%i===0&&(yield);for(let f=0;f<a;f+=c){const d=v3(e,t,u,f,c,n,o,r);if(d>=Oe.morceaux){const h=x3(d,u,f);for(let p=u;p<Math.min(t,u+c);p++)for(let m=f;m<Math.min(a,f+c);m++)s(p,m,h,p===u&&m===f?c:0);continue}for(let h=u;h<Math.min(t,u+c);h++)for(let p=f;p<Math.min(a,f+c);p++)s(h,p,x3(v3(e,t,h,p,1,n,o,r),h,p),1)}}}function UR(e){for(;;){const t=e.next();if(t.done)return t.value}}const Xl=new Map,QR=4;function NR(e,t,n){const o=`${e}|${t}|${n.x}|${n.y}`,r=Xl.get(o);if(r)return r;const s=P8(t),i=Math.max(1,Math.ceil(e/s)),a=Math.max(1,Math.ceil(t/s)),c=Jb(e,t,n),u=new Float64Array((i+1)*(a+1)),f=new Float64Array((i+1)*(a+1));for(let p=0;p<=i;p++)for(let m=0;m<=a;m++){const[g,y]=T8(p,m,i,a,s);u[p*(a+1)+m]=g,f[p*(a+1)+m]=y}const d=new Int32Array(i*a);UR(D8({ny:a,sx:u,sy:f},i,n,c,Wb(t),(p,m,g)=>{d[m*i+p]=g}));const h={pas:s,nx:i,ny:a,tb:d};return Xl.size>=QR&&Xl.delete(Xl.keys().next().value),Xl.set(o,h),h}function jR(e,t,n){const o=Math.max(0,Math.min(e.nx-1,Math.floor(t/e.pas)));return Math.max(0,Math.min(e.ny-1,Math.floor(n/e.pas)))*e.nx+o}function GR(e,t,n,o,r,s=!1){const i=NR(n,o,r),a=jR(i,e,t);if(!s)return i.tb[a];const c=a%i.nx,u=(a-c)/i.nx;let f=1/0;for(let d=Math.max(0,c-1);d<=Math.min(i.nx-1,c+1);d++)for(let h=Math.max(0,u-1);h<=Math.min(i.ny-1,u+1);h++)f=Math.min(f,i.tb[h*i.nx+d]);return f}function*zR(e,t,n,o,r,s=2e3){const i=P8(t),a=Math.max(1,Math.ceil(e/i)),c=Math.max(1,Math.ceil(t/i)),u=a*c,f=new Float32Array((a+1)*(c+1)),d=new Float32Array((a+1)*(c+1)),h=Math.max(1,Math.floor(s/(c+1)));for(let L=0;L<=a;L++){L&&L%h===0&&(yield);for(let S=0;S<=c;S++){const[P,T]=T8(L,S,a,c,i);f[L*(c+1)+S]=P,d[L*(c+1)+S]=T}}const p=Ne,m=Qr()-p,g=Jb(e,t,n),y=new Int32Array(u),v=new Uint8Array(u);yield*D8({ny:c,sx:f,sy:d},a,n,g,Wb(t),(L,S,P,T)=>{y[L*c+S]=P,v[L*c+S]=T},Math.max(1,Math.floor(s/(Oe.bloc*c))));const M=new Uint8Array(u),b=Math.min(1,r);let w=p;for(let L=0;L<u;L++){L&&L%s===0&&(yield);const S=Math.floor(L/c),P=L-S*c,T=S*(c+1)+P,F=(S+1)*(c+1)+P,B=(f[T]+f[F]+f[F+1]+f[T+1])/4;(d[T]+d[F]+d[F+1]+d[T+1])/4;const R=y[L];if(v[L]){const q=v[L]===1?b*Oe.envolFin:b;M[L]=jt(b0,S,P,3)<q?1:0}P===c-1&&Math.abs(B-e/2)<$R+i&&(w=Math.max(w,R))}const A=new Int32Array(m+2);for(let L=0;L<u;L++)A[y[L]-p+1]++;for(let L=1;L<A.length;L++)A[L]+=A[L-1];const C=A.slice(0,m+1),E=new Uint32Array(u);for(let L=0;L<u;L++)E[C[y[L]-p]++]=L;return{W:e,H:t,pas:i,nx:a,ny:c,sx:f,sy:d,tb:y,envol:M,bloc:v,ordre:E,debut:A,basFini:w}}function B8(e,t,n){const o=Math.floor(t/e.ny),r=t-o*e.ny,s=o*(e.ny+1)+r,i=(o+1)*(e.ny+1)+r;n[0]=e.sx[s],n[1]=e.sy[s],n[2]=e.sx[i],n[3]=e.sy[i],n[4]=e.sx[i+1],n[5]=e.sy[i+1],n[6]=e.sx[s+1],n[7]=e.sy[s+1]}function VR(e,t,n){const o=e.bloc[t]||1,r=Math.floor(t/e.ny),s=t-r*e.ny,i=Math.min(e.nx,r+o),a=Math.min(e.ny,s+o),c=r*(e.ny+1)+s,u=i*(e.ny+1)+s,f=a-s;n[0]=e.sx[c],n[1]=e.sy[c],n[2]=e.sx[u],n[3]=e.sy[u],n[4]=e.sx[u+f],n[5]=e.sy[u+f],n[6]=e.sx[c+f],n[7]=e.sy[c+f]}function JR(e,t,n){const o=e.debut.length-2,r=s=>Math.max(0,Math.min(o+1,Math.floor(s)-Ne+1));return{i0:e.debut[r(t)],i1:e.debut[r(n)]}}function WR(e,t){const n=Math.floor(t/e.ny);return Math.floor(jt(b0,n,t-n*e.ny,4)*4294967296)}function HR(e){if(e<Ne)return 0;const t=Math.max(Oe.lisere.min/j,Oe.lisere.part*(Qr()-Ne));return S8((e-Ne)/t)}function R8(e){return e<Ne?0:S8((e-Ne)/(Oe.zephyr/j))}function YR(e,t){return t>=e.basFini}function XR(e,t){if(t.rs<=0&&t.rl<=0)return;const n=new Float32Array(8);for(let o=0;o<e.tb.length;o++){if(e.envol[o]||!e.bloc[o])continue;B8(e,o,n);const r=(n[0]+n[2]+n[4]+n[6])/4,s=(n[1]+n[3]+n[5]+n[7])/4,i=t.rs>0&&Math.hypot(r-t.sx,s-t.sy)<t.rs,a=t.rl>0&&Math.hypot(r-t.mx,s-t.my)<t.rl;(i||a)&&(e.envol[o]=1)}}const Iu=(e,t,n)=>Math.max(t,Math.min(n,e)),Kl=(e,t,n)=>e+(t-e)*n,Fh=e=>{const t=Iu(e,0,1);return t*t*(3-2*t)},as=Math.round(te.montee/j),F8=Math.round((te.montee+te.effondrement)/j);function KR(e){const t=1-te.douceur,n=r=>r<t?r:r-(r-t)**2/(2*(1-t)),o=n(e)/n(1);return(Math.exp(te.accel*o)-1)/(Math.exp(te.accel)-1)}function ZR(e){const t=Math.log(1+e*(Math.exp(te.accel)-1))/te.accel,n=1-te.douceur,o=t*(1-te.douceur/2);return o<=n?o:n+(1-n)*(1-Math.sqrt(Math.max(0,1-2*(o-n)/(1-n))))}const x0=te.effondrement+te.entree;function eF(){const e=te.seuil,t=te.ecranRef,n=xf({x:0,y:0,w:t*667/375,h:t}),o=Math.log(e.r*n/te.rMontee)/Math.log(n/te.rMontee),r=te.montee+x0,s=Math.min(te.montee+ZR(o)*x0,r-e.duree/2-e.marge),i=Math.round((e.duree/Math.sqrt(e.ralenti)-e.duree)/j);return{a:s-e.duree/2,milieu:s,duree:e.duree,horloge:e.duree+i*j,ajout:i}}const Mt=eF(),cs=Math.round((te.montee+x0)/j)+Mt.ajout;function gt(e){const t=e*j;if(t<=Mt.a)return e;const n=t-Mt.a;if(n>=Mt.horloge)return e-Mt.ajout;const o=Mt.duree/Mt.horloge,r=Math.PI*n/Mt.horloge,s=Math.PI/2,i=r===s?s:r<s?Math.atan(Math.tan(r)/o):Math.PI+Math.atan(Math.tan(r)/o);return(Mt.a+Mt.duree*i/Math.PI)/j}const Ya={milieu:Mt.milieu,b:Mt.a+Mt.duree};function tF(e){const t=gt(e)*j-Mt.a;return t>0&&t<Mt.duree?Math.sin(Math.PI*t/Mt.duree)**2:0}const Oa=Math.round((Mt.a+Mt.horloge/2)/j);function $8(e){const t=gt(e)*j;return 1-Fh((t-(Mt.milieu-te.seuil.eteint))/te.seuil.eteint)}const J2=Math.round(Oe.de/j);function q8(e){return Fh((gt(e)*j-te.montee)/x0)}function nF(e){const t=gt(e)*j;if(t<te.montee)return{phase:"montee",part:Math.max(0,t/te.montee)};const n=t-te.montee;if(n<te.effondrement)return{phase:"effondrement",part:n/te.effondrement};const o=n-te.effondrement;return o<te.entree?{phase:"entree",part:o/te.entree}:{phase:"tube",part:0}}function No(e){const t=gt(e)*j;return{montee:Iu(t/te.montee,0,1),effondrement:Iu((t-te.montee)/te.effondrement,0,1),entree:Iu((t-te.montee-te.effondrement)/te.entree,0,1)}}function xf(e,t={x:e.x+e.w/2,y:e.y+e.h/2}){const n=Math.max(Math.hypot(e.x-t.x,e.y-t.y),Math.hypot(e.x+e.w-t.x,e.y-t.y),Math.hypot(e.x-t.x,e.y+e.h-t.y),Math.hypot(e.x+e.w-t.x,e.y+e.h-t.y));return Math.max(Math.hypot(e.w,e.h)/2*1.1,n*1.02)}function oF(e,t,n){const o=No(e).montee,r=t.h/te.ecranRef,s=te.rMontee*r,i=xf(t,n),a=No(J2).montee;let c=e>=J2?Kl(zt.point.coeur*r,s,((o-a)/(1-a))**1.3):0;const u=Iu((gt(e)*j-te.montee)/x0,0,1);u>0&&(c=s*Math.pow(i/s,KR(u)));const f=Fh(_R(e))**2,d=Kl(t.x+t.w*te.x,t.x+t.w/2,f),h=Kl(t.y+t.h*te.y,t.y+t.h/2,f),p=Fh(u);return{x:Kl(d,n.x,p),y:Kl(h,n.y,p),r:c}}const W2=$e.cadre,rF=(e,t,n)=>Math.max(t,Math.min(n,e)),cd=(e,t,n)=>e+(t-e)*n,$c=Ne,_8=cs-Math.round(W2.avance/j),I8=cs-1,sF=1.5;function iF(e,t,n){const{x:o,y:r,w:s,h:i}=e,a=rF(t,0,Math.min(s,i)/2),c=[],u=(d,h,p,m)=>{const g=Math.max(1,Math.round(Math.hypot(p-d,m-h)/n));for(let y=0;y<g;y++)c.push({x0:cd(d,p,y/g),y0:cd(h,m,y/g),x1:cd(d,p,(y+1)/g),y1:cd(h,m,(y+1)/g),arc:null})},f=(d,h,p)=>{if(a<=0)return;const m=Math.max(1,Math.round(Math.PI*a/2/n));for(let g=0;g<m;g++){const y=p+g/m*Math.PI/2,v=p+(g+1)/m*Math.PI/2;c.push({x0:d+a*Math.cos(y),y0:h+a*Math.sin(y),x1:d+a*Math.cos(v),y1:h+a*Math.sin(v),arc:{cx:d,cy:h,r:a,a0:y,a1:v}})}};return u(o+a,r,o+s-a,r),f(o+s-a,r+a,-Math.PI/2),u(o+s,r+a,o+s,r+i-a),f(o+s-a,r+i-a,0),u(o+s-a,r+i,o+a,r+i),f(o+a,r+i-a,Math.PI/2),u(o,r+i-a,o,r+a),f(o+a,r+a,Math.PI),c}function aF(e){return{x:(e.x0+e.x1)/2,y:(e.y0+e.y1)/2}}function cF(e,t,n,o){return e.map((r,s)=>{const i=aF(r);return{...r,tb:Math.min(I8,o,Math.max(n,Math.round(t(i.x,i.y)))),vole:jt(5,s,0,1)<Math.min(1,W2.envol*b8(W2.densite))}})}function lF(e,t,n){if(!e.length)return t.slice();const o=i=>{const a=i.map(d=>Math.hypot(d.x1-d.x0,d.y1-d.y0)),c=a.reduce((d,h)=>d+h,0)||1,u=[];let f=0;for(const d of a)u.push((f+=d)/c);return u},r=o(e),s=o(t);return t.map((i,a)=>{const u=((a?s[a-1]:0)+s[a])/2;let f=0,d=r.length-1;for(;f<d;){const p=f+d>>1;r[p]<u?f=p+1:d=p}const h=e[f];return h.tb<n?{...i,tb:h.tb}:{...i,tb:Math.min(I8,Math.max(i.tb,n))}})}function uF(e,t){const n=Math.hypot(e.x1-e.x0,e.y1-e.y0)/2,o=Math.atan2(e.y1-e.y0,e.x1-e.x0),r=Math.cos(o),s=Math.sin(o),i=t/2;return[-r*n-s*i,-s*n+r*i,r*n-s*i,s*n+r*i,r*n+s*i,s*n-r*i,-r*n+s*i,-s*n-r*i]}const Mi=(e,t,n)=>Math.max(t,Math.min(n,e)),fF=(e,t,n)=>e+(t-e)*n,Vt=e=>{const t=Mi(e,0,1);return t*t*(3-2*t)};function dF(e,t,n,o){const r=(s,i,a)=>3*s*a*(1-a)*(1-a)+3*i*a*a*(1-a)+a*a*a;return s=>{if(s<=0)return 0;if(s>=1)return 1;let i=0,a=1;for(let c=0;c<28;c++){const u=(i+a)/2;r(e,n,u)<s?i=u:a=u}return r(t,o,(i+a)/2)}}const hF=dF(.2,.7,.3,1),Xs=ye.monts,Bn=ye.zephyr,H2=Xs.traversee+Xs.descente,Hb=[0,1,2,3].map(e=>Xs.debut+e*Xs.ecart),Y2=Bn.naissanceDebut,X2=Y2+Bn.naissanceDuree,K2=X2+Bn.voyage,O8=K2+Bn.deroule,ql=O8+Bn.plane,pF=ye.ciel.debut+ye.ciel.duree,er=Math.max(Hb[3]+H2+Xs.sechage,ye.bandeau.debut+ye.bandeau.echelon+ye.bandeau.fondu,ye.cadre.debut+ye.cadre.fondu,ql+.3,pF+ye.page.lavage+ye.page.retardVrai),mF=Mi(ye.reserve.extinction,ql,er-.3),U8={main:ql},gF=Math.round(er*60);function $h(e,t){const n=ye.ciel,o=t/375,r=-Math.max(24*o,n.ondulation*o+2),s=t+Math.max(24*o,(n.ondulation+n.perle+n.traine)*o+2),i=Mi((e-n.debut)/n.duree,0,1),a=.7*i+.3*Vt(i);return{y:r+(s-r)*a,e:a}}function yF(e,t){const n=ye.ciel;let o=n.debut,r=n.debut+n.duree;if($h(r,t).y<=e)return r;for(let s=0;s<40;s++){const i=(o+r)/2;$h(i,t).y<e?o=i:r=i}return r}function Yb(e,t,n,o){let r=Math.imul(e^739982445,695872825);return r=Math.imul(r^t+1663821227,2246822507),r=Math.imul(r^n+668265263,3266489909),r=Math.imul(r^o+374761393,2654435761),r^=r>>>16,r=Math.imul(r,2146121005),r^=r>>>15,r=Math.imul(r,2221713035),r^=r>>>16,(r>>>0)/4294967296}const qh=Math.PI*2,bF=qh*Yb(5,1,2,3),xF=qh*Yb(5,4,5,6);function vF(e,t){return ye.ciel.ondulation*t*(1/3*Math.sin(qh*e/(60*t)+bF)+2/3*Math.sin(qh*e/(220*t)+xF))}function Q8(e){return Vt((e-ye.ciel.debut)/ye.ciel.duree)}function N8(e){return 1-Q8(e)}function MF(e,t,n,o,r){const s=Hb[e];if(t<s)return null;const i=(t-s-H2)/Xs.sechage;if(i>=1-1e-9)return{sec:!0};const a=o-r+10*(o/375),c=Mi((t-s)/H2,0,1),u=a*Xs.traversee/Xs.descente,f={D:(a+u)*(1-Math.pow(1-c,1.6)),K:u/n};return i<0?{sec:!1,front:f,mouille:1,brume:0,seche:!1}:{sec:!1,front:f,mouille:(1-i)*(1-i),brume:Vt(i),seche:!0}}function wF(e,t){return Mi((t-Hb[e])/.5,0,1)}function AF(e,t,n,o){const r=yF(t,n)+(o?ye.page.retardVrai:0);return Mi((e-r)/ye.page.lavage,0,1)}function Z2(e){return 1-Vt((e-.15)/.4)}const kF=10.5;function CF(e){if(e>=er)return null;const t=mF,n=1-Vt((e-t)/(.6*(er-t))),o=1-Vt((e-(t+.3*(er-t)))/(.7*(er-t))),r=ye.reserve;return{lisere:r.lisere*o,liseA:o,fil:r.filAlpha*n}}function LF(e,t,n,o,r=1){if(e<Y2)return null;const s=Bn.naissanceRayon/kF,i=CF(e),a=n,c=Math.hypot(a.x-t.x,a.y-t.y),u={x:(t.x+a.x)/2,y:(t.y+a.y)/2-(Bn.arc*c+20*r)},f=(p,m)=>{const g=a.x-p+.3*(a.x-u.x),y=a.y-m+.3*(a.y-u.y),v=Math.hypot(g,y)||1;return[g/v,y/v]},d={vol:!1,g:0,roule:1,alpha:1,reserve:i};if(e<X2){const p=Vt((e-Y2)/Bn.naissanceDuree),m=s*p;if(m<=.001)return null;const g=Vt(p);return{...d,x:t.x,y:t.y,echelle:m,peur:Bn.peur,regard:f(t.x,t.y),reserve:i&&{lisere:i.lisere,liseA:i.liseA*g,fil:i.fil*g}}}if(e<K2){const p=Vt((e-X2)/Bn.voyage),m=1-p,g=m*m*t.x+2*m*p*u.x+p*p*a.x,y=m*m*t.y+2*m*p*u.y+p*p*a.y;return{...d,x:g,y,echelle:fF(s,1,p),peur:Bn.peur*(1-p),regard:f(g,y)}}if(e<O8){const p=(e-K2)/Bn.deroule,m=Vt(p),g=f(a.x,a.y);return{...d,x:a.x,y:a.y-Bn.souffle*r*Math.sin(Math.PI*Mi(p,0,1)),echelle:1,roule:1-m,g:m,peur:0,regard:[g[0]*(1-m),g[1]*(1-m)]}}const h=e<ql?a:o;return{...d,vol:!0,x:h.x,y:h.y,echelle:1,roule:0,g:1,peur:0,regard:[0,0]}}function EF(e,t,n){const o=Vt((e-.6)/.4);if(o<=0)return null;const r=1-Vt((e-(er-.3))/.3),s=ye.reserve,i=e<ql?t:n;return{x:i.x,y:i.y,vol:!0,echelle:1,roule:0,g:1,peur:0,regard:[0,0],alpha:o,reserve:e>=er?null:{lisere:s.lisere,liseA:r,fil:s.filAlpha*r}}}function SF(e,t,n,o=!1){const r=ye.bandeau;return o?n>=r.debut?1:0:hF((n-(r.debut+e*r.echelon/Math.max(1,t-1)))/r.fondu)}function j8(e,t=!1){const n=ye.cadre;return t?e>=n.debut?1:0:Vt((e-n.debut)/n.fondu)}function PF(e){return Mi((e-ql)/ye.stick,0,1)}function TF(e){return e<ye.rampe?0:Vt((e-ye.rampe)/(er-ye.rampe))}function DF(e){return 1-Vt((e-(er-ye.pluie))/ye.pluie)}function wi(e=l){return e.gcPhase!=="none"}function zi(e=l){return e.gcPhase!=="none"&&e.gcPhase!=="montee"}function BF(e=l){return e.gcPhase==="montee"&&e.gcT>=J2||e.gcPhase==="effondrement"||e.gcPhase==="entree"}function pr(e,t=l){const n=e.gc;return!!n&&(n.palitDes>=0&&t.gcT>=n.palitDes||n.avale>=0||n.cache>=0||n.eclats.length>0)}function ls(e=l){return e.gcPhase==="retour"?Math.max(0,e.gcRetour??0)*j:0}function eg(e=l){return e.gcPhase==="retour"&&ls(e)>=U8.main}const Dm=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)};function Kc(e){const t=No(e),n=Fe.zephyr,o=Math.max(Dm((t.montee-n.peurDe)/(1-n.peurDe))*n.peurMontee,Dm(t.effondrement/n.peurEn));return o+(n.peurTube-o)*Dm((t.entree-n.peurRetombe)/(1-n.peurRetombe))}function RF(e=l){switch(e.gcPhase){case"none":case"montee":return 1;case"retour":return TF(ls(e));case"effondrement":return 1-No(e.gcT).effondrement;default:return 0}}function Wr(e=l){return e.gcPhase==="retour"?Q8(ls(e)):e.gcPhase!=="effondrement"&&e.gcPhase!=="entree"?1:1-q8(e.gcT)}function FF(e=l,t=!1){switch(e.gcPhase){case"none":return!1;case"montee":return e.gcT>=$c+$e.relais;case"retour":return j8(ls(e),t)<1;default:return!0}}function Zc(e,t=l){return zi(t)||wi(t)&&t.gcPremier.coupe[e]}function $F(e,t=l){const n=t.gcPremier.depart[e];if(!wi(t)||n<0)return null;const o=(t.gcT-n)*j/$e.retraitEmbout;return Math.max(0,Math.min(1,1-o))}function el(e,t){const n=Math.max(0,Math.min(1,t)),o=[1,3,5].map(s=>parseInt(Ie.slice(s,s+2),16)),r=e.map((s,i)=>Math.round(o[i]+(s-o[i])*n));return`rgb(${r[0]},${r[1]},${r[2]})`}function pp(){return Math.min(l.width,l.height)}function Gt(){return pp()*nn.coeur/Ab}function qF(){return pp()*.174}function Xb(){return pp()*nn.portee/Ab}function M3(){return pp()*nn.rupture/Ab}function _F(){return l.currentSpeed*(nn.vit/2.4)}function tl(e){const{tn:t,tnScroll:n}=l;if(!t)return n;const o=Q((e-t.x)/qF(),0,1);return n+(1-n)*o}function Hr(e){return!!e.ar&&!e.tnFree&&e.phase==="gone"}function IF(e,t,n){B6(e,t,n)}function G8(e,t,n){const o=Math.random()*6.2832,r=.7+Math.random()*1.8;return{t:Math.random()<.5?"dot":"square",x:e,y:t,s:n,bouncy:!0,amort:.96,vx0:Math.cos(o)*r,vy0:Math.sin(o)*r,tnDeb:1,tnTouche:1}}function tg(e,t){const n=e.w??me,o=gf(e,l.height).map(([,i,,a])=>({y0:i,y1:a}));let r=0;for(const i of o)r+=Math.max(0,i.y1-i.y0);const s=11+(Math.random()*5|0);for(const i of o){const a=i.y1-i.y0;if(a<6)continue;const c=Math.max(1,Math.round(s*a/Math.max(1,r)));for(let u=0;u<c;u++)t.push(G8(e.x+n*(.28+Math.random()*.44),i.y0+(u+.15+Math.random()*.7)*(a/c),n*(.2+Math.random()*.2)))}}function Yr(e){return e.libre=!0,e.vx0=e.vx0??0,e.vy0=e.vy0??0,e.om=e.om??0,e.sens=Math.random()<.5?-1:1,e.tnR=e.tnR??0,e}function w3(e,t,n,o,r,s){const i=e.tnR??0,a=e.tnS??1,c=e.x+(e.w??me)/2,u=e.cy??0,f=Math.cos(i),d=Math.sin(i),h=(t-c)*a,p=(n-u)*a,m=Math.max(.05,l.slowMul);let g=(e.x-(e.pvx??e.x))/m+l.currentSpeed*tl(e.x),y=(u-(e.pvy??u))/m;const v=7;g=Math.max(-v,Math.min(v,g)),y=Math.max(-v,Math.min(v,y));const M=1+Math.random()*.35,b={t:"batt",dir:s,w:o*a,h:r*a,x:c+h*f-p*d,y:u+h*d+p*f,tnR:i,vx0:g+s*d*M+(Math.random()-.5)*.3,vy0:y-s*f*M+(Math.random()-.5)*.3,om:(e.omCur??0)/m+(Math.random()-.5)*.035};return e.tnS!==void 0&&(b.tnS=e.tnS),Yr(b)}function OF(e,t){const n=e.x+(e.w??me)/2,o=e.cy??0,r=e.half??0,s=e.gap??0,i=o-r,a=o-s/2,c=o+s/2,u=o+r;a-i>3&&t.push(w3(e,n,(i+a)/2,e.w??me,a-i,1)),u-c>3&&t.push(w3(e,n,(c+u)/2,e.w??me,u-c,-1))}function mp(){const{braise:e}=l;e&&(ir.tremble>0?e.trem=0:z8())}function z8(){const{braise:e}=l;if(!e)return;const t=ir,n=Math.random()*6.2832,o=Math.cos(n),r=Math.sin(n);for(let s=0;s<4;s++){const i=e.rot+s*Math.PI/2-Math.PI/2,a=t.ecart*(.8+Math.random()*.5);l.obs.push(Yr({t:"betoile",x:e.x,y:e.y,s:e.s*.92*2,rot0:e.rot,branche:s,terni:0,inerte:!0,vx0:Math.cos(i)*a-o*t.ecart*.3,vy0:Math.sin(i)*a-r*t.ecart*.3,om:(Math.random()-.5)*2*t.rotation}))}for(let s=0;s<t.eclats;s++){const i=Math.random()*6.2832,a=t.ecart*(1.1+Math.random()*.9);l.obs.push(Yr({t:"bcercle",grain:!0,x:e.x+Math.cos(i)*2,y:e.y+Math.sin(i)*2,s:1.4+Math.random()*.8,terni:0,inerte:!0,vx0:Math.cos(i)*a,vy0:Math.sin(i)*a}))}y8(e,t,ai),l.braise=null}function UF(e,t){const n=(e.ax??0)*(e.ec??0)*.5,o=(e.ay??0)*(e.ec??0)*.5,r=.9;t.push(Yr({t:"betoile",x:e.x-n,y:(e.y??0)-o,s:(e.rB??0)*2,inerte:!0,rot0:e.rotB??0,vx0:(e.vx0??0)-(e.ax??0)*r,vy0:(e.vy0??0)-(e.ay??0)*r,om:e.omB??0}))}function Ua(){const{relic:e}=l;e&&(xr.tremble>0?e.trem=0:V8())}function V8(){const{relic:e}=l;if(!e)return;const t=xr,n=e.s*.6-op/2,o=6.2832/t.arcs,r=Math.random()*6.2832;for(let s=0;s<t.arcs;s++){const i=r+(s+.5)*o,a=t.ecart*(.8+Math.random()*.5);l.obs.push(Yr({t:"mote",x:e.x,y:e.y,s:n*2,arcA:i-(o-t.fente)/2+(Math.random()-.5)*.1,arcL:o-t.fente,terni:0,inerte:!0,vx0:Math.cos(i)*a,vy0:Math.sin(i)*a,om:(Math.random()-.5)*2*t.rotation}));const c=r+s*o;for(let u=0;u<t.eclats;u++){const f=c+(Math.random()-.5)*.5,d=t.ecart*(1.1+Math.random()*.9);l.obs.push(Yr({t:"mote",x:e.x+Math.cos(f)*n,y:e.y+Math.sin(f)*n,s:1.5+Math.random()*.8,terni:0,inerte:!0,vx0:Math.cos(f)*d,vy0:Math.sin(f)*d}))}}y8(e),l.relic=null}function QF(){const{width:e,height:t}=l;if(l.tnPhase==="none"){!l.injecting&&!Rb(l)&&(l.tnTimer--,l.tnTimer<=0&&(l.tnPhase="warn",l.tnWarn=0,Ua(),mp())),l.tnScroll+=(1-l.tnScroll)*.03;return}if(l.tnPhase==="warn"){l.tnWarn+=l.slowMul;const r=Math.min(1,l.tnWarn/$d),s=e+Gt()+40,i=t*.5,a=s-l.birdX,c=i-l.birdY,u=Math.hypot(a,c)||.001,f=nn.fond*r*l.slowMul;l.birdX=Math.min(e-Se,l.birdX+a/u*f),l.birdY=Q(l.birdY+c/u*f,tn+Se,t-tn-Se);const d=Math.min(1,l.tnWarn/$d);l.tnScroll=1-(1-BM)*(1-(1-d)*(1-d)),l.tnWarn>=$d&&(l.tn={x:e+Gt()+40,y:t*.5,ring:0,fade:1},l.tnPhase="active");return}const n=l.tn;if(!n)return;n.x-=_F()*l.slowMul;const o=(l.birdY-n.y)*.04;n.y+=Q(o,-.5,nn.chase)*l.slowMul,n.y=Q(n.y,Gt(),t-Gt()),n.ring+=.05*l.slowMul,n.x<-Gt()*.5&&(n.fade=Math.max(0,n.fade-l.slowMul/xT)),l.tnScroll=1-(1-BM)*n.fade,n.fade<=0&&(l.tn=null,l.tnPhase="none",pf(l,"tn"))}function NF(e){const{tn:t,width:n,height:o}=l;if(!t)return!1;const r=t.x-l.birdX,s=t.y-l.birdY,i=Math.hypot(r,s)||.001,a=Math.max(0,1-i/Xb()),c=Math.max(0,nn.force-nn.fond),u=(nn.fond+c*Math.pow(a,nn.courbe))*t.fade*l.slowMul;return l.birdX+=r/i*u,l.birdY+=s/i*u,l.birdX=Q(l.birdX,Se,n-Se),l.birdY=Q(l.birdY,tn+Se,o-tn-Se),i<Gt()?l.invulnTimer>0||K6.actif?(l.birdX=Q(l.birdX-r/i*(Gt()+6),Se,n-Se),l.birdY=Q(l.birdY-s/i*(Gt()+6),tn+Se,o-tn-Se),!1):(e(),!0):!1}function A3(e,t,n){B6(e,t,n)}function jF(){const{obs:e,height:t}=l;for(const n of e){if(n.dead||n.t==="couloir"||pr(n)||!(n.libre||n.bouncy||n.tnPris||n.tnTouche||n.t==="batt"||n.t==="gate"))continue;const o=!!n.bouncy&&!n.tnPris,r=n.t==="gate"?n.cy??0:n.y??0,s=n.x-(n.pvx??n.x),i=r-(n.pvy??r);let a=ea(n);for(let c=0;c<2;c++)for(const u of e){if(u.dead||u.t!=="couloir"||pr(u))continue;const f=s-(u.x-(u.pvx??u.x)),d=u.cy??0,h=i-(d-(u.pvy??d));for(const p of gf(u,t)){if(p[3]-p[1]<=0||a[2]<=p[0]||a[0]>=p[2]||a[3]<=p[1]||a[1]>=p[3])continue;const m=a[2]-p[0],g=p[2]-a[0],y=a[3]-p[1],v=p[3]-a[1];let M,b,w,A;f>.001?(M=m,b=-1):f<-.001?(M=g,b=1):m<g?(M=m,b=-1):(M=g,b=1),h>.001?(w=y,A=-1):h<-.001?(w=v,A=1):y<v?(w=y,A=-1):(w=v,A=1),M<=w?(A3(n,b*M,0),o?((n.vx0??0)*b<0&&(n.vx0=-(n.vx0??0)),(n.t==="bomb"||n.t==="bombsq")&&h8(n)):(n.vx0=0,n.plaqX=b,n.plaqY=0,n.plaqT=3)):(A3(n,0,A*w),o?(n.vy0??0)*A<0&&(n.vy0=-(n.vy0??0)):(n.vy0=0,n.plaqX=0,n.plaqY=A,n.plaqT=3)),a=ea(n)}}n.tnPris=0,n.plaqT&&n.plaqT--}}function GF(){const{tn:e}=l;if(!e)return;const t=Xb()*1.1,n=Gt(),o=[];for(const r of l.obs){if(r.dead||Hr(r))continue;const s=e.x-$b(r),i=e.y-qb(r),a=Math.hypot(s,i)||.001;if(r.t==="couloir"&&a>=t){k3(r)&&(tg(r,o),r.dead=!0);continue}if(a>=t)continue;if(r.ar&&!r.tnFree&&(r.tnFree=!0),r.t==="couloir"){r.fat=(r.fat??0)+(1-a/t)*nn.frag*.06*l.slowMul,(a<M3()||r.fat>=1||k3(r))&&(tg(r,o),r.dead=!0);continue}const c=1-a/t,u=6*Math.pow(c,2.2)*e.fade;r.tnPris=1,r.tnTouche=1;let f=s/a,d=i/a;if((r.plaqT??0)>0){const h=f*(r.plaqX??0)+d*(r.plaqY??0);if(h<0){f-=h*(r.plaqX??0),d-=h*(r.plaqY??0);const p=Math.hypot(f,d);p>1e-4?(f/=p,d/=p):(f=0,d=0)}}if(r.libre){const h=Math.min(1,.13*l.slowMul);if(r.vx0=(r.vx0??0)+(f*u-(r.vx0??0))*h,r.vy0=(r.vy0??0)+(d*u-(r.vy0??0))*h,r.om=(r.om??0)+.0017*c*(r.sens??1)*l.slowMul,r.t==="dislo"){const p=r.ec0??0,m=r.ecMax??0,g=p+(m-p)*Math.pow(c,1.4);if(r.ec=(r.ec??0)+(g-(r.ec??0))*.06*l.slowMul,r.s=(r.rA??0)*2+r.ec,r.ec>=m*.94){UF(r,o),r.dead=!0;continue}}}else IF(r,f*u*l.slowMul,d*u*l.slowMul);if(r.t==="gate"&&a<M3()){OF(r,o),r.dead=!0;continue}r.omCur=.1*(1-a/t)*l.slowMul,r.tnR=(r.tnR??0)+r.omCur,a<n*2.2&&(r.tnS=(r.tnS??1)*Math.pow(.82,l.slowMul),r.tnS<.06&&(r.dead=!0))}for(const r of o)l.obs.push(r)}function k3(e){const t=e.w??me;return e.x+t>l.width||e.x<l.birdX+DM.devant?!1:(e.lez=(e.lez??0)+l.slowMul,e.lez>=DM.pas)}function zF(){const{tn:e}=l;l.tnPhase==="active"&&e&&e.fade>=1&&e.x>l.width*.42&&!l.injecting?--l.tnAffluxT<=0&&(xR(Gt()),l.tnAffluxT=bT):l.tnAffluxT=0}const ld=()=>{},Ai={onDeath:ld,onLaunch:ld,onRelicCaptured:ld,onStake:ld};function J8(e){Object.assign(Ai,e)}const W8={relics:!1};function Ou(e){return`Niveau ${e}`}const H8=[1,1.5,2,2.5,3];function v0(e){return H8[e-1]??1}function nl(e){return`×${e.toLocaleString("fr-FR",{maximumFractionDigits:2})}`}const VF=120,Y8=VF+350,JF=600,WF=1e3,HF=Y8+JF+WF,ud=new WeakMap;function YF(e,t,n){if(typeof requestAnimationFrame!="function")return;const o=Date.now(),r=()=>{!t()||Date.now()-o>2e4||(e.getClientRects().length>0?n():requestAnimationFrame(r))};requestAnimationFrame(r)}function XF(e,t,n){let o=e.querySelector(":scope > .g-over-niveau");if(e.classList.remove("teinte"),e instanceof HTMLElement&&ud.set(e,(ud.get(e)??0)+1),t===null){o?.remove(),e.removeAttribute("data-verdict");return}if(!o){o=document.createElement("div"),o.className="g-over-niveau";const c=e.querySelector(":scope > .g-over-title");e.insertBefore(o,c??e.firstChild)}for(;o.firstChild;)o.removeChild(o.firstChild);o.toggleAttribute("data-reussi",n),e.setAttribute("data-verdict",n?"juste":"faux");const r=document.createElement("span");if(r.className="nv-libelle",r.setAttribute("aria-hidden","true"),r.textContent=Ou(t),o.append(r),o.setAttribute("aria-label",n?`${Ou(t)} réussi`:Ou(t)),!(e instanceof HTMLElement))return;const s=e,i=ud.get(s)??0,a=()=>ud.get(s)===i&&s.isConnected;YF(s,a,()=>{setTimeout(()=>{a()&&s.classList.add("teinte")},Y8)})}function KF(e){const t=Array.from(e.querySelectorAll("[data-verdict]"));e instanceof HTMLElement&&e.hasAttribute("data-verdict")&&t.push(e);for(const n of t)n.classList.add("teinte")}function us(e,t,n,o=0){const r=D(e);if(!r)return;const s=Math.max(0,Math.min(n,Math.floor(t))),i=n-s;let a="";for(let c=0;c<n;c++)a+=`<span class="heart${c<i?" off":" on"}${c<o?" rare":""}" aria-hidden="true">♥</span>`;r.innerHTML=a,r.setAttribute("role","img"),r.setAttribute("aria-label",`${s} vie${s>1?"s":""} sur ${n}`)}function Qa(e,t){const n=document.querySelector(`#${e} .g-over-title`);if(!n)return;n.textContent=H.active?t?"Défi réussi":"Défi manqué":"Partie terminée";const o=n.parentElement;o&&XF(o,H.active?H.level:null,t)}let ng=-1,_h=-1,M0=-1,og=null,vc=no;const Le={coeurs:new Set,lettres:new Set,chiffres:new Map,cases:new Set,nom:!1};let oo=null;const ba=()=>D("taw")?.querySelector(".g-head h2")??null;function cr(e,t){const n=D(e);if(!n)return;const o=String(t),r=Le.chiffres.get(e);if(r?.size){oe(n);for(let s=0;s<o.length;s++){const i=document.createElement("span");i.textContent=o[s],r.has(o.length-1-s)&&(i.className="parti"),n.append(i)}}else n.textContent=o;n.style.setProperty("--taw-n",String(o.length))}function ZF(){ng=-1,_h=-1,M0=-1,og=null,vc=no,Zb()}function gp(){const e=Math.floor(l.score);e!==ng&&(ng=e,cr("tawScore",e));const t=Math.floor(l.souffle);t!==_h&&(_h=t,cr("tawSouffle",t));const n=l.avale.rougit>0;n!==og&&(og=n,D("tawSouffle")?.classList.toggle("avale",n));const o=Math.max(0,l.lives);o!==M0&&(M0=o,Xr())}function Xr(){const e=Math.max(0,l.lives);e>no&&(vc=Fb),us("tawLives",e,vc,vc-no),Kb(),vc>no&&e<=no&&o$()}function Kb(){const e=D("tawLives");if(!e||!Le.coeurs.size&&!e.querySelector(".parti"))return;const t=e.querySelectorAll(".heart");t.forEach((n,o)=>n.classList.toggle("parti",Le.coeurs.has(t.length-1-o)))}function X8(){const e=ba();if(!e)return[];if(oo===null){oo=e.textContent??"",e.setAttribute("aria-label",oo),oe(e);for(const t of oo){const n=document.createElement("span");n.textContent=t,e.append(n)}}return[...e.children]}function rg(e){switch(e.sorte){case"coeur":Le.coeurs.add(e.rang),Kb();return;case"lettre":{Le.lettres.add(e.rang),X8()[e.rang]?.classList.add("parti");return}case"chiffre":{const t=Le.chiffres.get(e.id)??new Set;t.add(e.rang),Le.chiffres.set(e.id,t);const n=D(e.id);n&&cr(e.id,n.textContent??"");return}case"case":Le.cases.add(e.id),D(e.id)?.classList.add("parti");return;case"nom":Le.nom=!0,ba()?.classList.add("parti");return}}function K8(){return[...oo??ba()?.textContent??""].length}function e$(e){switch(e.sorte){case"coeur":return Le.coeurs.has(e.rang);case"lettre":return Le.nom||Le.lettres.has(e.rang);case"chiffre":return Le.cases.has(e.id)||!!Le.chiffres.get(e.id)?.has(e.rang);case"case":return Le.cases.has(e.id);case"nom":return Le.nom}}function t$(){return Le.coeurs}function vf(e){const t=D("tawLives")?.querySelectorAll(".heart");return!t||e<0||e>=t.length?null:t[t.length-1-e]??null}function Mf(e){if(e.sorte==="lettre"){const t=ba();if(!t||e.rang<0)return null;if(oo!==null){const s=t.children[e.rang]?.firstChild;return s instanceof Text?{n:s,i:0}:null}const n=t.firstChild;if(!(n instanceof Text))return null;const o=[...n.data];if(e.rang>=o.length)return null;const r=o.slice(0,e.rang).reduce((s,i)=>s+i.length,0);return{n,i:r}}if(e.sorte==="chiffre"){const t=D(e.id),o=(t?.textContent??"").length-1-e.rang;if(!t||o<0)return null;if(Le.chiffres.get(e.id)?.size){const s=t.children[o]?.firstChild;return s instanceof Text?{n:s,i:0}:null}const r=t.firstChild;return r instanceof Text?{n:r,i:o}:null}return null}function n$(e,t=!0){if(!Le.coeurs.delete(e)||(M0=Math.max(0,l.lives),Xr(),!t))return;const n=vf(e);n&&(n.classList.add("rendu"),n.addEventListener("animationend",()=>n.classList.remove("rendu"),{once:!0}))}function C3(e){e&&(e.classList.remove("parti"),e.classList.length||e.removeAttribute("class"))}function Z8(){return Le.coeurs.size>0||Le.lettres.size>0||Le.chiffres.size>0||Le.cases.size>0||Le.nom}function Zb(){if(!Z8())return;const e=Le.coeurs.size>0,t=[...Le.chiffres.keys()];if(Le.coeurs.clear(),Le.lettres.clear(),Le.chiffres.clear(),e&&Kb(),oo!==null){const n=ba();n&&(n.textContent=oo,n.removeAttribute("aria-label")),oo=null}for(const n of t){const o=D(n);o&&cr(n,o.textContent??"")}for(const n of Le.cases)C3(D(n));Le.cases.clear(),Le.nom&&C3(ba()),Le.nom=!1}const Bm=["tawSlowBar","tawSouffle","tawFerveur","tawScore","tawWipeBar","tawLives","tawPauseBtn"];let Rm=!1;function ek(e){if(e===null){if(!Rm)return;Rm=!1;for(const s of Bm)D(s)?.style.removeProperty("opacity");const r=ba();r&&oo!==null&&!Z8()&&(r.textContent=oo,r.removeAttribute("aria-label"),oo=null);return}Rm=!0;const t=X8(),n=t.length+Bm.length,o=(r,s)=>{if(!r)return;const i=Math.max(0,Math.min(1,e(s,n)));i>=1?r.style.removeProperty("opacity"):r.style.opacity=i.toFixed(3)};t.forEach((r,s)=>o(r,s)),Bm.forEach((r,s)=>o(D(r),t.length+s))}function o$(){const e=D("tawLives")?.querySelector(".heart");e&&(e.classList.add("ferme"),e.addEventListener("animationend",()=>{vc=no,Xr()},{once:!0}))}function r$(){M0=Math.max(0,l.lives),Xr();const e=D("tawLives")?.querySelectorAll(".heart"),t=e?.[e.length-l.lives];if(!t)return;const n=l.lives>no?"ouvre":"rendu";t.classList.add(n),t.addEventListener("animationend",()=>t.classList.remove(n),{once:!0})}function mu(e){_h=e,cr("tawSouffle",e)}function s$(){const e=D("tawSouffle");e&&(pa(e,"serie"),e.addEventListener("animationend",()=>e.classList.remove("serie"),{once:!0}))}function wf(e){const t=D("tawFerveur");t&&(t.textContent=`×${l.mult}`,t.classList.toggle("on",l.mult>1),e&&pa(t,"bump"))}function tk(){if(l.gaugesHeld)return;const e=l.dlPhase!=="none"||zi(),t=D("tawSlowFill");t&&(t.style.width=`${l.slowGauge*100}%`);const n=l.slowGauge>=1&&!l.slowActive&&!e&&!Zc("bleue");D("tawSlowBar")?.classList.toggle("ready",n);const r=D("tawWipeFill");r&&(r.style.width=`${l.wipeGauge*100}%`);const s=l.wipeGauge>=1&&!l.bouOn&&!e&&!Zc("rouge");D("tawWipeBar")?.classList.toggle("ready",s)}const i$=60;function a$(){const e=bf(),t=hL(ul(_.heure,{trou:0,defi:_.etats.defi},0,e),e);return{jour:Bg(t,pL),gris:Bg(t,qQ),nuit:t.nuit,teinte:mL(t.nuit)}}let w0=1;function fs(){return w0}function ex(e,t=1){const n=e.canvas;w0>=1||t<=0||!n||(e.save(),e.setTransform(1,0,0,1,0,0),e.globalCompositeOperation="source-atop",e.globalAlpha=(1-w0)*t,e.fillStyle="#000",e.fillRect(0,0,n.width,n.height),e.restore())}let L3=-1;function c$(e=document.documentElement){const t=a$(),n=["--jour","--jour-gris","--papier-nuit","--teinte-nuit"],o=Math.round((1-t.jour)*i$),r=t.nuit>0;if(o===L3&&r===e.classList.contains("nuit"))return;if(L3=o,e.classList.toggle("nuit",r),o<=0){for(const i of n)e.style.removeProperty(i);w0=1;return}const s=ul(_.heure,{trou:0,defi:_.etats.defi},0,bf()).bas;e.style.setProperty("--papier-nuit",`rgb(${s.map(i=>Math.round(i)).join(" ")})`),e.style.setProperty("--jour",`${(t.jour*100).toFixed(1)}%`),e.style.setProperty("--jour-gris",`${(t.gris*100).toFixed(1)}%`),e.style.setProperty("--teinte-nuit",`${(t.teinte*100).toFixed(1)}%`),w0=Number((t.teinte*100).toFixed(1))/100}const Ih=new Map;function tx(e,t=fs()){const n=Math.min(1,t6.teinte/(t||1)),o=`${e}|${n.toFixed(3)}`;let r=Ih.get(o);return r||(r=`#${[1,3,5].map(i=>Math.round(parseInt(e.slice(i,i+2),16)*n)).map(i=>i.toString(16).padStart(2,"0")).join("")}`,Ih.set(o,r)),r}function yp(e,t=fs()){const n=1/(t||1);return e.map(o=>Math.min(255,Math.round(o*n)))}function fn(e,t=fs()){const n=`fixe|${e}|${t.toFixed(3)}`;let o=Ih.get(n);return o||(o=`#${yp([1,3,5].map(s=>parseInt(e.slice(s,s+2),16)),t).map(s=>s.toString(16).padStart(2,"0")).join("")}`,Ih.set(n,o)),o}function nx(){return l.live&&!l.injecting&&l.slowGauge>=1&&!l.slowActive&&l.dlPhase==="none"&&!Zc("bleue")}function ox(){return l.live&&!l.injecting&&l.wipeGauge>=1&&!l.bouOn&&l.tnPhase==="none"&&l.dlPhase==="none"&&!Zc("rouge")}function Oh(e,t,n){return e&&l.live&&!l.injecting&&!l.dlLock&&t>=1&&!n}function fd(e,t){return e+Math.random()*(t-e)}function l$(e){if(e<0||e>=ot.duree)return 0;if(e<ot.montee)return e/ot.montee;const t=(e-ot.montee)/(ot.duree-ot.montee);return 1-t*t*(3-2*t)}function u$(e){const t=Math.round(fd(ot.vieMin,ot.vieMax)),n=fd(ot.elanMin,ot.elanMax),o=Math.random()*6;return{x:e==="bleue"?o:l.width-o,y:Math.random()*l.height,vx:e==="bleue"?n:-n,vy:fd(-.15,.15),vie:t,vieMax:t,r:fd(ot.rMin,ot.rMax),cote:e}}function qc(e){if(e<0)return 0;const t=Math.min(1,e/ot.course);return(1-Math.cos(Math.PI*t))/2}function E3(e,t){let{presence:n,t:o,c:r}=e;return t&&!e.pret&&(r=0,o=-1),t?r>=0?(r++,r>=ot.course&&(r=-1,o=0)):o>=0&&(o++,n=l$(o),o>=ot.duree&&(o=-1)):(o=-1,r=-1,n=Math.max(0,n-ot.tombe)),{presence:n,t:o,pret:t,c:r}}function S3(e,t){if(!(t<0||t>=ot.emission))for(let n=0;n<ot.debit;n++)l.nueeGrains.push(u$(e))}function f$(){const e=$l(),t=E3({presence:l.nueeBleue,t:l.nueeBleueT,pret:l.nueeBleuePret,c:l.nueeBleueC},e&&(nx()||Oh(l.nueeBleuePret,l.slowGauge,l.slowActive))),n=E3({presence:l.nueeRouge,t:l.nueeRougeT,pret:l.nueeRougePret,c:l.nueeRougeC},e&&(ox()||Oh(l.nueeRougePret,l.wipeGauge,l.bouOn)));l.nueeBleue=t.presence,l.nueeBleueT=t.t,l.nueeBleuePret=t.pret,l.nueeRouge=n.presence,l.nueeRougeT=n.t,l.nueeRougePret=n.pret,l.nueeBleueC=t.c,l.nueeRougeC=n.c,S3("bleue",l.nueeBleueT),S3("rouge",l.nueeRougeT);const o=l.nueeGrains;for(let r=o.length-1;r>=0;r--){const s=o[r];s.x+=s.vx,s.y+=s.vy,s.vx*=ot.frein,s.vy=Math.max(-.35,Math.min(ot.erranceMax,s.vy+(Math.random()-.5)*ot.errance)),s.vie--,s.vie<=0&&o.splice(r,1)}}const P3=e=>[parseInt(e.slice(1,3),16),parseInt(e.slice(3,5),16),parseInt(e.slice(5,7),16)],d$={bleue:P3(ci),rouge:P3(Rl)};function _i(e,t=1){const[n,o,r]=yp(d$[e]);return`rgba(${n},${o},${r},${Math.min(1,Math.max(0,t)).toFixed(3)})`}const sg=Je.coudeTrait,Zl=sg*.9;function Fm(e,t,n,o){t.length<2||(e.strokeStyle=n,e.lineWidth=o,e.beginPath(),t.forEach(([r,s],i)=>i===0?e.moveTo(r,s):e.lineTo(r,s)),e.stroke())}function T3(e,t,n,o){const r=[];if(n<=t)return r;const s=Math.max(1,Math.ceil((n-t)/2));for(let i=0;i<=s;i++)r.push(xa(e,t+(n-t)*i/s,o));return r}function h$(e,t,n){const o=rx(t),r=i=>t.pts[i],s=t.pts.length-1;if(t.lache<0&&(Fm(e,T3(t,Math.max(0,t.sHaut),Math.min(t.sBas,t.long),o),_i(t.cote),sg),t.cote==="rouge")){let i=-1;for(let a=t.iM+1;a<=s;a++)n<r(a).chute&&(i=Math.max(i,r(a).s));Fm(e,T3(t,t.sBas,i,o),_i(t.cote),sg)}for(let i=0;i<s;i++){const a=r(i);if(a.coupe<=n||a.mort<=n)continue;const c=Mc(t,i,n),u=Mc(t,i+1,n);if(c&&u)continue;const f=r(i+1),d=c?xa(t,t.sBas,o):[a.x,a.y],h=u?xa(t,t.sHaut,o):[f.x,f.y];let p=_i(t.cote),m=Zl;if(n>=a.chute){const g=Number.isFinite(a.mort)?(n-a.chute)/Math.max(1,a.mort-a.chute):0;p=_i(t.cote,1-.75*Math.min(1,g)),m=Zl+(.5-Zl)*Math.min(1,g)}else{const g=ak(t,i,n);g>0&&(p=_i(t.cote,1-.5*g),m=Zl+(.6-Zl)*g)}Fm(e,[d,h],p,m)}}function p$(e,t,n){if(l.dlFils.length===0&&l.dlGrains.length===0)return;const o=l.dlFilT;e.save(),e.translate(t,n),e.lineCap="round",e.lineJoin="round";for(const r of l.dlFils)h$(e,r,o);for(const r of l.dlGrains){const s=r.vie/r.vieMax;r.k==="fibre"?(e.strokeStyle=_i(r.cote),e.globalAlpha=.85*s,e.lineWidth=.8,e.beginPath(),e.moveTo(r.x,r.y),e.lineTo(r.x-Math.sign(r.vx||1)*r.r,r.y+.8),e.stroke()):(e.fillStyle=_i(r.cote),e.globalAlpha=r.k==="miette"?.85*s:.6*s,e.beginPath(),e.arc(r.x,r.y,r.r*(r.k==="cendre"?.5+.5*s:1),0,6.2832),e.fill())}e.globalAlpha=1,e.restore()}function nt(e,t){return e+Math.random()*(t-e)}const Xe={w:Je.ref,bord:0,r:Je.coudeR,cote:Je.coudeCote,rb:Je.coinBas,bas:Je.basLong};function m$(e){Object.assign(Xe,e)}function Af(e){const t=Math.max(0,e.w/2-e.bord-e.r),n=Math.PI/2*e.r,o=Math.max(0,e.cote),r=Math.PI/2*Math.max(0,e.rb),s=Math.max(0,e.bas);return{droit:t,arc:n,cote:o,coin:r,bas:s,total:t+n+o+r+s}}function nk(e=Xe){const t=Af(e);return t.total>0?t.droit/t.total:1}function g$(e=Xe){const t=Af(e);return t.total>0?(t.droit+t.arc)/t.total:1}function y$(e,t=Xe){const n=Af(t),o=n.droit+n.arc+n.cote*Je.fonduDepuis;if(n.total<=o)return e>=1?1:0;const r=(Math.max(0,Math.min(1,e))*n.total-o)/(n.total-o);return Math.max(0,Math.min(1,r))}function ta(e,t,n=Xe){const o=Af(n);let r=Math.max(0,Math.min(1,t))*o.total,s,i;if(r<=o.droit)s=n.w/2-r,i=0;else if((r-=o.droit)<=o.arc){const a=n.r>0?r/n.r:0;s=n.bord+n.r-n.r*Math.sin(a),i=n.r-n.r*Math.cos(a)}else if((r-=o.arc)<=o.cote)s=n.bord,i=n.r+r;else if((r-=o.cote)<=o.coin){const a=n.rb>0?r/n.rb:0;s=n.bord+n.rb-n.rb*Math.cos(a),i=n.r+o.cote+n.rb*Math.sin(a)}else s=n.bord+n.rb+Math.min(r-o.coin,o.bas),i=n.r+o.cote+n.rb;return{x:e==="bleue"?s:n.w-s,y:i}}function b$(e,t){return ta(e,qc(t)).x/Xe.w}function x$(e,t){return ta(e,qc(t)).y}function bp(e){l.filetGrains.length<Je.max&&l.filetGrains.push(e)}function v$(e,t){const n=b$(e,t),o=x$(e,t),r=e==="bleue"?1:-1;for(let s=0;s<Je.traineeDebit;s++){const i=Math.round(nt(22,46));bp({cote:e,u:n,y:o+nt(-1,1),vx:r*nt(0,.35),vy:nt(-.25,.45),vie:i,vieMax:i,r:nt(.6,1.5)})}}function M$(e){const t=ta(e,1),n=t.x/Xe.w,o=e==="bleue"?1:-1;for(let r=0;r<Je.bris;r++){const s=Math.round(nt(20,40));bp({cote:e,u:n,y:t.y,vx:o*nt(.2,1.4),vy:nt(-.8,1.4),vie:s,vieMax:s,r:nt(.8,1.8)})}}function w$(e){if(k$(e),Math.random()>Je.fumee)return;const t=Math.round(nt(50,95)),n=nt(.01,.49);bp({cote:e,u:e==="bleue"?n:1-n,y:nt(-1,1),vx:nt(-.12,.12),vy:nt(-.22,.22),vie:t,vieMax:t,r:nt(.6,1.7)})}function A$(e,t){const n=Xe.bord+t;return{u:(e==="bleue"?n:Xe.w-n)/Xe.w,y:Xe.r+Math.random()*Xe.cote}}function k$(e){if(Xe.cote<=0||Math.random()>Je.fumeeCote)return;const t=Math.random()<.5,n=A$(e,t?-nt(1,3):nt(1,4)),o=Math.round(nt(50,95)),r=e==="bleue"?1:-1;bp({cote:e,u:n.u,y:n.y,vx:r*(t?-nt(.02,.1):nt(.05,.3)),vy:nt(-.15,.15),vie:o,vieMax:o,r:nt(.6,1.7),pale:t?1:Je.dedans})}function C$(e,t,n,o){const r=l.coudes[e];n?(r.a=1,r.v=1,r.e=t>=0?Math.max(r.e,qc(t)):r.e>0?1:0):o!==null&&r.e>0&&r.a>=1?(r.v=Math.max(0,Math.min(r.v,o)),r.v<=0&&(r.a=0,r.e=0)):(r.a=Math.max(0,r.a-Je.coudeTombe),r.a===0&&(r.e=0))}function L$(e){if(l.injecting)return null;const t=$F(e);return t!==null?t:e==="bleue"?l.slowActive?l.slowGauge:null:l.bouOn?l.wipeGauge:null}function E$(){const e=ne();for(const n of["bleue","rouge"]){const o=n==="bleue"?l.nueeBleueC:l.nueeRougeC,r=n==="bleue"?l.nueeBleuePret:l.nueeRougePret;if(C$(n,o,r,L$(n)),e)continue;o>0&&v$(n,o);const s=n==="bleue"?l.nueeBleueT:l.nueeRougeT;o<0&&s===0&&M$(n),r&&o<0&&w$(n)}const t=l.filetGrains;for(let n=t.length-1;n>=0;n--){const o=t[n];o.u+=o.vx/Je.ref,o.y+=o.vy,o.vx*=.96,o.vy=o.vy*.97+(Math.random()-.5)*.05,o.vie--,o.vie<=0&&t.splice(n,1)}}const D3=e=>[1,3,5].map(t=>parseInt(e.slice(t,t+2),16)),S$={bleue:D3(ci),rouge:D3(Rl)};function Vi(e,t){const[n,o,r]=yp(S$[e]);return`rgba(${n},${o},${r},${t.toFixed(3)})`}let B3=null,ok=0,Dr=null,Uh=!1;function P$(){if(!Dr)return null;const e=Dr.y0-Dr.oy;return{yF:e,r:Xe.r,haut:e+Xe.r,bas:e+Xe.r+Xe.cote,xG:Xe.bord-Dr.ox,xD:Xe.w-Xe.bord-Dr.ox}}let dd=null;function T$(e,t,n){const o=e.closest("#taw")?.querySelector(".g-cadre"),r=D("tawSlowBar");if(!o||!r)return n/2;const s=e.getBoundingClientRect(),i=o.getBoundingClientRect(),a=r.getBoundingClientRect(),c=getComputedStyle(o),u=parseFloat(c.borderLeftWidth)||0,f=parseFloat(c.borderTopLeftRadius)||0,d=a.top+a.height/2-s.top,h=i.top-s.top+f;ok=a.left-s.left;const p=D("tawCanvas")?.getBoundingClientRect();p&&(Dr={y0:d,ox:p.left-s.left,oy:p.top-s.top});const m=i.left-s.left+u/2;return m$({w:t,bord:m,r:Math.max(0,h-d),cote:Math.max(0,i.height-2*f),rb:f,bas:Math.max(0,Math.min(Je.basLong,(t/2-m-f)/2))}),d}function D$(){const e=D("tawFiletFx");if(!(e instanceof HTMLCanvasElement))return null;const t=e.clientWidth,n=e.clientHeight;if(!(t>0&&n>0))return null;const o=T$(e,t,n);if(e!==B3&&(B3=e,dd=e.getContext("2d"),Uh=!1),!dd)return null;const r=window.devicePixelRatio||1,s=Math.round(t*r),i=Math.round(n*r);return(e.width!==s||e.height!==i)&&(e.width=s,e.height=i,Uh=!1),dd.setTransform(r,0,0,r,0,0),{c:dd,w:t,h:n,y0:o}}function R3(e,t,n,o){const r=ta(t,qc(n)),s=r.x,i=o+r.y,a=qc(n),c=qc(Math.max(0,n-Je.traineePas)),u=10;e.lineCap="round",e.lineWidth=2.6;for(let y=0;y<u;y++){const v=ta(t,c+(a-c)*y/u),M=ta(t,c+(a-c)*(y+1)/u),b=(y+1)/u;e.strokeStyle=Vi(t,b<.6?.45*b/.6:.45+(b-.6)/.4*.5),e.beginPath(),e.moveTo(v.x,o+v.y),e.lineTo(M.x,o+M.y),e.stroke()}const d=6.5*(1+.28*Math.sin(n*.55)+.12*Math.sin(n*1.7)),h=e.createRadialGradient(s,i,0,s,i,d),[p,m,g]=mr();h.addColorStop(0,`rgba(${p},${m},${g},0.95)`),h.addColorStop(.16,Vi(t,1)),h.addColorStop(.45,Vi(t,.55)),h.addColorStop(1,Vi(t,0)),e.fillStyle=h,e.beginPath(),e.arc(s,i,d,0,6.2832),e.fill()}function Qh(e){const t=l.coudes[e];return t.a>0&&t.e>nk()}function B$(){return!Qh("bleue")&&!Qh("rouge")&&l.filetGrains.length===0&&l.nueeBleueC<0&&l.nueeRougeC<0&&l.dlFils.length===0&&l.dlGrains.length===0}function F3(e,t,n){const o=l.coudes[t],r=nk();if(!Qh(t))return;const s=o.a,i=Math.min(o.e,r+(1-r)*o.v);if(i<=r)return;const a=g$(),c=Af(Xe),u=(c.droit+c.arc+c.cote*Je.fonduDepuis)/c.total,f=(w,A,C)=>{const E=Math.max(2,Math.ceil((A-w)*c.total/C)),L=[];for(let S=0;S<=E;S++){const P=ta(t,w+(A-w)*S/E);L.push({x:P.x,y:n+P.y})}return L},d=w=>{e.beginPath(),w.forEach((A,C)=>C===0?e.moveTo(A.x,A.y):e.lineTo(A.x,A.y))},[h,p,m]=mr(),g=w=>`rgba(${h},${p},${m},${w.toFixed(3)})`,y=Math.min(i,u),v=f(r,Math.min(y,a),1.5),M=y>a?f(a,y,1.5):[];if(M.length&&(e.lineCap="butt",e.strokeStyle=g(o.a),e.lineWidth=Je.coudeGomme,d(M),e.stroke()),e.lineCap="round",e.lineJoin="round",e.strokeStyle=Vi(t,s),e.lineWidth=Je.coudeTrait,d(v.concat(M.slice(1))),e.stroke(),i<=u)return;const b=f(u,i,3);e.lineCap="butt";for(let w=0;w+1<b.length;w++){const A=u+(i-u)*(w+.5)/(b.length-1),C=1-y$(A),E=[b[w],b[w+1]];e.strokeStyle=g(o.a*C),e.lineWidth=Je.coudeGomme,d(E),e.stroke(),e.strokeStyle=Vi(t,s*C),e.lineWidth=Je.coudeTrait,d(E),e.stroke()}}function $3(e,t){if(!e)return;const n=Qh(t)||l.dlRetrait[t];n&&e.style.setProperty("--coude",`${(Xe.bord+Xe.r-ok).toFixed(2)}px`),e.classList.contains("coude")!==n&&e.classList.toggle("coude",n)}function q3(){const e=D$();if(!e)return;const{c:t,w:n,h:o,y0:r}=e,s=D("tawSlowBar"),i=D("tawWipeBar");$3(s,"bleue"),$3(i,"rouge");const a=B$()||zi();if(!(a&&!Uh)&&(t.clearRect(0,0,n,o),Uh=!a,!a)){F3(t,"bleue",r),F3(t,"rouge",r);for(const c of l.filetGrains){const u=c.u*n,f=r+c.y,d=c.vie/c.vieMax,h=Math.min(1,(1-d)*6)*d*Je.grainAlpha*(c.pale??1);t.fillStyle=Vi(c.cote,h),t.beginPath(),t.arc(u,f,c.r,0,6.2832),t.fill()}l.nueeBleueC>=0&&R3(t,"bleue",l.nueeBleueC,r),l.nueeRougeC>=0&&R3(t,"rouge",l.nueeRougeC,r),Dr&&p$(t,Dr.ox,Dr.oy),ex(t)}}function R$(e){const{cols:t,rows:n,cote:o,x0:r,y0:s}=e,i=[];for(let u=0;u<n;u++)for(let f=0;f<t;f++){const d=u*t+f,h=r+f*o,p=s+u*o;i.push({x:r+(f+.5)*o,y:s+(u+.5)*o,poly:[[h,p],[h+o,p],[h+o,p+o],[h,p+o]],nb:[u>0?d-t:-1,f<t-1?d+1:-1,u<n-1?d+t:-1,f>0?d-1:-1]})}const a=r+t*o,c=s+n*o;return{cases:i,cote:o,entree:(n-1)/2*t,xEntree:e.xEntree,fixes:[],bouche:[[r,e.milieu-e.g],[r,e.milieu+e.g]],contour:[{base:[[r,s],[a,s]],graine:.31,chute:.2,rebours:!1},{base:[[a,s],[a,c]],graine:.83,chute:.37,rebours:!1},{base:[[r,c],[a,c]],graine:.71,chute:.54,rebours:!0},{base:[[r,s],[r,c]],graine:.18,chute:.71,rebours:!0}],grille:{cols:t,rows:n,x0:r,y0:s}}}function ig(e,t){const n=e.length-1,[o,r]=t,s=(o[0]+r[0])/2,i=(o[1]+r[1])/2;let a=0,c=1/0;for(let v=0;v<n;v++){const[M,b]=e[v],[w,A]=e[v+1],[C,E]=kf(M,b,w,A,s,i),L=Math.hypot(C-s,E-i);L<c&&(c=L,a=v)}const[u,f]=e[a],[d,h]=e[a+1],p=([v,M])=>(v-u)*(d-u)+(M-f)*(h-f),m=p(o)>=p(r);let g=0;for(let v=1;v<n;v++){const[M,b]=e[v],[w,A]=e[g];(M>w+1e-6||M>w-1e-6&&Math.abs(b-i)<Math.abs(A-i))&&(g=v)}const y=(v,M)=>{const b=[v];let w=M>0?(a+1)%n:a;for(let A=0;A<n;A++){const C=e[w],E=b[b.length-1];if((C[0]!==E[0]||C[1]!==E[1])&&b.push(C),w===g)break;w=(w+M+n)%n}return b};return{haut:y(o,m?1:-1),bas:y(r,m?-1:1)}}function xp(e){let t=0;for(let n=1;n<e.length;n++){const[o,r]=e[n-1],[s,i]=e[n];t+=Math.hypot(s-o,i-r)}return t}function ag(e,t){const n=[];return e.forEach((o,r)=>{const s=t[r]?[...o].reverse():[...o];n.push(...n.length?s.slice(1):s)}),n}function A0(e,t,n){let o=!1;for(let r=0,s=e.length-1;r<e.length;s=r++){const[i,a]=e[r],[c,u]=e[s];a>n!=u>n&&t<(c-i)*(n-a)/(u-a)+i&&(o=!o)}return o}function kf(e,t,n,o,r,s){if(e===n)return[e,Math.min(Math.max(s,Math.min(t,o)),Math.max(t,o))];if(t===o)return[Math.min(Math.max(r,Math.min(e,n)),Math.max(e,n)),t];const i=n-e,a=o-t,c=Math.min(1,Math.max(0,((r-e)*i+(s-t)*a)/(i*i+a*a)));return[e+c*i,t+c*a]}function $m(e,t,n,o){const r=t.x0-o,s=t.y0-o,i=Math.max(1,Math.ceil((t.x1+o-r)/n)),a=Math.max(1,Math.ceil((t.y1+o-s)/n)),c=Array.from({length:i*a},()=>[]),u=(f,d)=>Math.min(d-1,Math.max(0,f));return e.forEach(([f,d,h,p],m)=>{const g=u(Math.floor((f-o-r)/n),i),y=u(Math.floor((h+o-r)/n),i),v=u(Math.floor((d-o-s)/n),a),M=u(Math.floor((p+o-s)/n),a);for(let b=v;b<=M;b++)for(let w=g;w<=y;w++)c[b*i+w].push(m)}),{x0:r,y0:s,pas:n,cols:i,rows:a,listes:c}}const F$=[];function rk(e,t,n){const o=Math.floor((t-e.x0)/e.pas),r=Math.floor((n-e.y0)/e.pas);return o>=0&&r>=0&&o<e.cols&&r<e.rows?e.listes[r*e.cols+o]:F$}function Uu(e){let t=1/0,n=1/0,o=-1/0,r=-1/0;for(const[s,i]of e)t=Math.min(t,s),n=Math.min(n,i),o=Math.max(o,s),r=Math.max(r,i);return[t,n,o,r]}function $$(e,t,n){const o=e/2,r=t/2;let s=t*Nt.hauteur/2,i=s*Nt.rapport;i>e*Nt.largeur/2&&(i=e*Nt.largeur/2,s=i/Nt.rapport);const a=[];for(let p=2;p<=Nt.lobes+1;p++)a.push({k:p,p:n()*Math.PI*2,w:n()*.6+.4/(p-1)});const c=a.reduce((p,m)=>p+m.w,0)||1,u=p=>1+Nt.bosses*a.reduce((m,g)=>m+g.w*Math.sin(g.k*p+g.p),0)/c;let f=1;for(let p=0;p<360;p++)f=Math.max(f,u(p/360*Math.PI*2));const d=i/f,h=s/f;return{dedans:(p,m)=>{const g=(p-o)/d,y=(m-r)/h;return Math.hypot(g,y)<u(Math.atan2(y,g))},x0:o-i*1.05,x1:o+i*1.05,y0:r-s*1.05,y1:r+s*1.05}}function q$(e,t,n,o){const r=Math.floor((e.x1-e.x0)/o),s=Math.floor((e.y1-e.y0)/o),i=Math.round(t/2-r*o/2),a=Math.round(n/2-s*o/2),c=[];for(let u=0;u<s;u++)for(let f=0;f<r;f++){const d=i+f*o,h=a+u*o,p=u*r+f;c.push({x:d+o/2,y:h+o/2,poly:[[d,h],[d+o,h],[d+o,h+o],[d,h+o]],nb:[u>0?p-r:-1,f<r-1?p+1:-1,u<s-1?p+r:-1,f>0?p-1:-1]})}return c}function _$(e,t,n,o,r){const s=(n[0]+o[0])/2,i=(n[1]+o[1])/2,a=o[0]-n[0],c=o[1]-n[1],u=[],f=[],d=e.length;let h=e[0],p=(h[0]-s)*a+(h[1]-i)*c;const m=p;for(let g=0;g<d;g++){const y=e[g+1<d?g+1:0],v=g+1<d?(y[0]-s)*a+(y[1]-i)*c:m,M=t[g];if(p<=0&&v<=0)u.push(h),f.push(M);else if(p<=0){const b=p/(p-v);u.push(h,[h[0]+(y[0]-h[0])*b,h[1]+(y[1]-h[1])*b]),f.push(M,r)}else if(v<=0){const b=p/(p-v);u.push([h[0]+(y[0]-h[0])*b,h[1]+(y[1]-h[1])*b]),f.push(M)}h=y,p=v}return[u,f]}function _3(e,t){let n=0;for(const o of e){const r=o[0]-t[0],s=o[1]-t[1];n=Math.max(n,r*r+s*s)}return n}const I3=(e,t)=>(e+1048576)*2097152+(t+1048576);function I$(e){let t=0,n=0,o=0;for(let r=0;r<e.length;r++){const[s,i]=e[r],[a,c]=e[(r+1)%e.length],u=s*c-a*i;t+=u,n+=(s+a)*u,o+=(i+c)*u}return t?[n/(3*t),o/(3*t)]:e[0]}function O$(e,t,n){const o=2*t,r=e.x0-o,s=e.x1+o,i=e.y0-o,a=e.y1+o,c=Math.ceil((s-r)/t),u=Math.ceil((a-i)/t);let f=[];for(let y=0;y<u;y++)for(let v=0;v<c;v++){const M=y%2?.5:0;f.push([r+(v+.5+M+(n()-.5)*Nt.desordre)*t,i+(y+.5+(n()-.5)*Nt.desordre)*t])}const d=Nt.portee*t,h=()=>{let y=1/0,v=1/0,M=-1/0,b=-1/0;for(const[L,S]of f)y=Math.min(y,Math.floor(L/d)),v=Math.min(v,Math.floor(S/d)),M=Math.max(M,Math.floor(L/d)),b=Math.max(b,Math.floor(S/d));const w=M-y+1,A=b-v+1,C=Array.from({length:w*A},()=>[]);f.forEach(([L,S],P)=>{C[(Math.floor(S/d)-v)*w+Math.floor(L/d)-y].push(P)});const E=[];return f.map((L,S)=>{let P=[[r,i],[s,i],[s,a],[r,a]],T=[-1,-1,-1,-1];const F=Math.floor(L[0]/d),B=Math.floor(L[1]/d);E.length=0;for(let q=-1;q<=1;q++)for(let $=-1;$<=1;$++){const z=F+q-y,I=B+$-v;if(z<0||I<0||z>=w||I>=A)continue;const Y=C[I*w+z];for(const N of Y){const W=f[N];N!==S&&Math.abs(W[0]-L[0])<=d&&Math.abs(W[1]-L[1])<=d&&E.push(N)}}E.sort((q,$)=>q-$);let R=_3(P,L);for(const q of E){const $=f[q];if(P.length<3||Math.hypot($[0]-L[0],$[1]-L[1])<1e-6)continue;const z=$[0]-L[0],I=$[1]-L[1];z*z+I*I>4*R*(1+1e-9)+1e-6||([P,T]=_$(P,T,L,$,q),R=_3(P,L))}return{x:L[0],y:L[1],poly:P,nb:T}})};let p=h();for(let y=0;y<Nt.detente;y++)f=p.map((v,M)=>v.poly.length>=3?I$(v.poly):f[M]),p=h();const m=new Map,g=([y,v])=>{const M=Math.round(y*100),b=Math.round(v*100);for(let A=-1;A<=1;A++)for(let C=-1;C<=1;C++){const E=m.get(I3(M+A,b+C));if(E&&Math.hypot(E[0]-y,E[1]-v)<.01)return E}const w=[y,v];return m.set(I3(M,b),w),w};for(const y of p){const v=[],M=[];for(y.poly.forEach((b,w)=>{const A=g(b);if(v.length&&v[v.length-1]===A){M[M.length-1]=y.nb[w];return}v.push(A),M.push(y.nb[w])});v.length>1&&v[0]===v[v.length-1];)v.pop(),M.pop();y.poly=v,y.nb=M}return p}function U$(e,t){const[n,o]=e.poly[t],[r,s]=e.poly[(t+1)%e.poly.length];return Math.hypot(r-n,s-o)}function sk(e,t){return Math.max(Nt.passage*e,2*t+1+2*Nt.ploieMin)}const ik=e=>e/2-1,hd=3;function O3(e,t,n,o,r){let s=0,i=1;const a=t[0]-e[0],c=t[1]-e[1],u=(f,d)=>{if(Math.abs(f)<1e-12)return d>=0;const h=d/f;return f<0?s=Math.max(s,h):i=Math.min(i,h),s<=i};return u(a,n-e[0])&&u(-c,e[1]-o)&&u(c,r-e[1])}function Q$(e,t,n,o,r,s,i,a=Nt.voronoi){const c=$$(e,t,r),u=o==="voronoi"?O$(c,n*a,r):q$(c,e,t,n),f=u.map(V=>V.poly.length>=3&&c.dedans(V.x,V.y)),d=sk(o==="voronoi"?n*a:n,s),h=(V,G)=>{const X=u[V],K=X.nb[G];return K>=0&&!!f[K]&&U$(X,G)>=d},p=(V,G)=>{const X=u[V].nb[G];return X<0||!f[X]},m=new Int32Array(u.length).fill(-1),g=[];u.forEach((V,G)=>{if(!f[G]||m[G]>=0)return;const X=g.length;let K=0;m[G]=X;for(const fe=[G];fe.length;K++){const ae=fe.pop();u[ae].nb.forEach((be,re)=>{h(ae,re)&&m[be]<0&&(m[be]=X,fe.push(be))})}g.push(K)});const y=g.indexOf(Math.max(...g));let v=-1,M=-1,b=-1,w=1/0,A=[[0,0],[0,0]],C=0;if(u.forEach((V,G)=>{if(!f[G]||m[G]!==y)return;const X=V.poly.length,K=fe=>{const[ae,be]=V.poly[fe],[re,yt]=V.poly[(fe+1)%X];return p(G,fe)&&be-yt>=Math.abs(re-ae)&&be>yt};for(let fe=0;fe<X;fe++){if(!K(fe)||K((fe-1+X)%X))continue;let ae=fe;for(;K((ae+1)%X)&&(ae+1)%X!==fe;)ae=(ae+1)%X;const be=V.poly[fe],re=V.poly[(ae+1)%X],yt=be[1]-re[1],ke=ik(n);if(ke<i+2||yt<2*ke+2||Math.abs(re[0]-be[0])>.6*yt)continue;const ms=Math.min(Math.max(V.y,re[1]+ke+1),be[1]-ke-1),hM=(be[0]+re[0])/2+Math.abs(ms-t/2)*3;if(hM>=w)continue;const pM=gM=>[be[0]+(re[0]-be[0])*(be[1]-gM)/yt,gM],td=pM(ms-ke),nd=pM(ms+ke),mM=Math.max(td[0],nd[0])+ke+1;T(V.poly,mM,td[1],nd[1])&&P(G,fe,ae,Math.min(td[0],nd[0])-.5,ms-ke-hd,ms+ke+hd)&&(w=hM,v=G,M=fe,b=ae,A=[td,nd],C=mM)}}),v<0)return null;{const V=u[v],G=V.poly.length;if(b!==M){const X=[];for(let ae=0;ae<G;ae++)(M<=b?ae>M&&ae<=b:ae>M||ae<=b)||X.push(ae);const K=X.map(ae=>V.poly[ae]),fe=X.map(ae=>ae===M?-1:V.nb[ae]);M=X.indexOf(M),V.poly=K,V.nb=fe}}const E=new Uint8Array(u.length);E[v]=1;for(const V=[v];V.length;){const G=V.pop();u[G].nb.forEach((K,fe)=>{h(G,fe)&&!E[K]&&(E[K]=1,V.push(K))})}u.forEach((V,G)=>{E[G]||(f[G]=!1)});const L=new Int32Array(u.length).fill(-1),S=[];u.forEach((V,G)=>{f[G]&&(L[G]=S.length,S.push({x:V.x,y:V.y,poly:V.poly,nb:[]}))});function P(V,G,X,K,fe,ae){for(let be=0;be<u.length;be++){if(!f[be]||m[be]!==y)continue;const re=u[be],yt=re.poly.length;for(let ke=0;ke<yt;ke++)if(!h(be,ke)&&!(be===V&&(G<=X?ke>=G&&ke<=X:ke>=G||ke<=X))&&O3(re.poly[ke],re.poly[(ke+1)%yt],K,fe,ae))return!1}return!0}function T(V,G,X,K){return[X+s,(X+K)/2,K-s].every(fe=>A0(V,G,fe)&&j$(V,G,fe)>=s)}const F=[];u.forEach((V,G)=>{if(!f[G])return;const X=L[G];S[X].nb=V.nb.map((K,fe)=>h(G,fe)?L[K]:(K>=0&&f[K]&&K>G&&F.push({base:[V.poly[fe],V.poly[(fe+1)%V.poly.length]],cases:[X,L[K]]}),-1))});const B=[],R=u[v],q=R.poly[M],$=R.poly[(M+1)%R.poly.length];u.forEach((V,G)=>{f[G]&&V.poly.forEach((X,K)=>{!p(G,K)||G===v&&K===M||B.push({a:X,b:V.poly[(K+1)%V.poly.length],i:L[G],pris:!1})})});const z=(V,G)=>Math.abs(V[0]-G[0])<.01&&Math.abs(V[1]-G[1])<.01,I=[q,$];let Y=$,N=[$[0]-q[0],$[1]-q[1]];for(let V=0;V<=B.length&&!z(Y,q);V++){let G=null,X=1/0;for(const K of B){if(K.pris||!z(K.a,Y))continue;const fe=[K.b[0]-K.a[0],K.b[1]-K.a[1]],ae=Math.atan2(N[0]*fe[1]-N[1]*fe[0],N[0]*fe[0]+N[1]*fe[1]);ae<X&&(X=ae,G=K)}if(!G)return null;G.pris=!0,I.push(G.b),Y=G.b,N=[G.b[0]-G.a[0],G.b[1]-G.a[1]]}if(!z(Y,q))return null;I[I.length-1]=q;for(const V of B)V.pris||F.push({base:[V.a,V.b],cases:[V.i,V.i]});const{haut:W,bas:ie}=ig(I,A),Ae=[W,ie].map(V=>{const[G,X,K]=V,fe=Math.hypot(X[0]-G[0],X[1]-G[1])<Nt.recolle,[ae,be]=fe?[X,K]:[G,X];return be&&be[0]-ae[0]<-.5*Math.abs(be[1]-ae[1])?null:ae});if(!Ae[0]||!Ae[1]||(A=[Ae[0],Ae[1]],!T(R.poly,C,A[0][1],A[1][1])))return null;{const V=Math.min(A[0][0],A[1][0])-.5,G=A[0][1]-hd,X=A[1][1]+hd;for(let K=1;K<I.length;K++)if(O3(I[K-1],I[K],V,G,X))return null}return{cases:S,cote:n,entree:L[v],contour:G$(I,r),bouche:A,xEntree:C,fixes:F,grille:null,creusage:{suite:Nt.suite,porte:Nt.porte}}}function N$(e,t,n,o,r,s){const i=n,a=ik(n);if(a<r+2)return null;const c=sk(n,o),u=Math.min(t*Ei.hauteur/2,e*Ei.largeur/2),f=Math.max(2,Math.floor(u/i-Ei.coeur)),d=$=>(Ei.coeur+$-1)*i,h=[1,Ei.premier];for(let $=2;$<=f;$++){const z=h[$-1],I=2*Math.PI*(d($)+i/2)/z,Y=2*d($)*Math.sin(Math.PI/(2*z));h.push(I>Ei.dedouble*i&&Y>=c?z*2:z)}const p=[0];for(let $=1;$<=f;$++)p.push(p[$-1]+h[$-1]);const m=h[f],g=($,z)=>{const I=h[$];return p[$]+(z%I+I)%I},y=$=>m/h[$],v=e/2,M=t/2,b=2*Math.PI/m,w=Math.PI-b/2,A=$=>w+($%m+m)%m*b,C=($,z)=>{const I=A(z);return[v+$*Math.cos(I),M+$*Math.sin(I)]},E=($,z)=>[v+$*Math.cos(z),M+$*Math.sin(z)],L=($,z,I)=>{const Y=Math.max(2,Math.ceil((I-z)*b*$/4)),N=A(z),W=[C($,z)];for(let ie=1;ie<Y;ie++)W.push(E($,N+(I-z)*b*ie/Y));return W.push(C($,I)),W},S=d(f+1),P=Math.asin(a/S),T=E(S,Math.PI-P),F=E(S,Math.PI+P),B=()=>{const $=Math.max(1,Math.ceil((b/2-P)*S/4)),z=A(0),I=A(1),Y=[C(S,0)];for(let N=1;N<$;N++)Y.push(E(S,z+(Math.PI-P-z)*N/$));Y.push(T,F);for(let N=1;N<$;N++)Y.push(E(S,Math.PI+P+(I-Math.PI-P)*N/$));return Y.push(C(S,1)),Y},R=[];{const $=d(1),z=y(1),I=Array.from({length:Ei.premier},(Y,N)=>L($,N*z,(N+1)*z));R.push({x:v,y:M,poly:I.map(Y=>Y[0]),nb:I.map((Y,N)=>g(1,N)),arcs:I,fin:I.flatMap(Y=>Y.slice(0,-1))})}for(let $=1;$<=f;$++){const z=h[$],I=y($),Y=d($),N=d($+1);for(let W=0;W<z;W++){const ie=W*I,Ae=ie+I,V=[],G=[],X=[];if($===f){const re=$===f&&W===0?B():L(N,ie,Ae);V.push(re[0]),G.push(-1),X.push(re)}else{const re=h[$+1]/z,yt=y($+1);for(let ke=0;ke<re;ke++){const ms=L(N,ie+ke*yt,ie+(ke+1)*yt);V.push(ms[0]),G.push(g($+1,W*re+ke)),X.push(ms)}}V.push(C(N,Ae)),G.push(g($,W+1)),X.push(null),V.push(C(Y,Ae)),G.push($===1?0:g($-1,Math.floor(W*h[$-1]/z))),X.push(L(Y,ie,Ae).reverse()),V.push(C(Y,ie)),G.push(g($,W-1)),X.push(null);const K=[];V.forEach((re,yt)=>{const ke=X[yt];ke?K.push(...ke.slice(0,-1)):K.push(re)});const fe=A(ie)+I*b/2,[ae,be]=E((Y+N)/2,fe);R.push({x:ae,y:be,poly:V,nb:G,arcs:X,fin:K})}}const q=[];for(let $=0;$<m;$++){const z=R[g(f,$)].arcs?.[0];q.push({base:z,graine:s(),chute:s(),rebours:!1})}return{cases:R,cote:n,entree:g(f,0),contour:q,bouche:[F,T],xEntree:Math.max(F[0],T[0])+a+1,fixes:[],grille:null}}function j$(e,t,n){let o=1/0;for(let r=0;r<e.length;r++){const[s,i]=e[r],[a,c]=e[(r+1)%e.length],[u,f]=kf(s,i,a,c,t,n);o=Math.min(o,Math.hypot(u-t,f-n))}return o}function G$(e,t){const n=e.length-1,o=a=>{const c=e[(a-1+n)%n],u=e[a],f=e[(a+1)%n],d=(u[0]-c[0])*(f[1]-u[1])-(u[1]-c[1])*(f[0]-u[0]),h=(u[0]-c[0])*(f[0]-u[0])+(u[1]-c[1])*(f[1]-u[1]);return Math.abs(d)<1e-6*Math.hypot(u[0]-c[0],u[1]-c[1])*Math.hypot(f[0]-u[0],f[1]-u[1])&&h>0};let r=0;for(;r<n&&o(r);)r++;const s=[];let i=[e[r%n]];for(let a=1;a<=n;a++){const c=(r+a)%n;i.push(e[c]),(a===n||!o(c))&&(s.push({base:[i[0],i[i.length-1]],graine:t(),chute:t(),rebours:!1}),i=[e[c]])}return s}function z$(){const e=P$();if(e)return e;const t=l.width,n=l.height,o=Je.coudeR;return{yF:6-o,r:o,haut:6,bas:n-6,xG:-Qe,xD:t+Qe}}let Nh=0;const cg=(e,t,n)=>e+(t-e)*n,V$=(e,t,n)=>{const o=Q((n-e)/(t-e),0,1);return o*o*(3-2*o)},pt=(e,t)=>e+Math.random()*(t-e),pe=(e,t)=>e.pts[t],ol=e=>e.cote==="bleue"?-1:1;function J$(e){const t=Q(e,0,1);return Q(t+.012*Math.sin(2*Math.PI*10*t),0,1)}function W$(e){let t=rl(e);const n=ax(t,l.currentSpeed);let o=0;for(;t>0&&o<4e3;)t=cx(t,n),o++;return Math.max(1,o)}function rx(e){if(e.cote==="bleue")return e.bord0+l.dlXG+Qe;const t=l.dlLab,n=l.width+Qe;return t?e.bord0-Math.max(0,n-Math.min(n,t.boite.x1+l.dlS)):e.bord0}function xa(e,t,n){if(t<e.arc){const o=-Math.PI/2+ol(e)*Math.PI*t/(2*e.arc);return[e.ax+e.r*Math.cos(o)+(n-e.bord0),e.yF+e.r+e.r*Math.sin(o)]}return[n,e.haut+t-e.arc]}function Mc(e,t,n){const o=pe(e,t);return e.cote==="rouge"&&t>e.iM?n<o.chute:e.lache<0&&o.s>e.sHaut&&o.s<e.sBas}function H$(e,t){return V$(e.necrose,e.cede,t)}function ak(e,t,n){return t>=Ce.jonction||n>=e.cede?0:H$(e,n)*(1-t/Ce.jonction*.6)}function Y$(e,t,n){const o=e==="bleue"?-1:1,r=o<0?t.xG:t.xD,s=Math.PI/2*t.r,i=s+Math.max(0,t.bas-t.haut),a=Ce.points,c=l.dlFilD,u=Math.round((o<0?Ce.cedeBleue:Ce.cedeRouge)*c),f={cote:e,pts:[],long:i,arc:s,ax:r-o*t.r,ay:t.yF,bord0:r,haut:t.haut,r:t.r,yF:t.yF,sHaut:0,sBas:1/0,iM:a,fin:a,lache:-1,necrose:u-Ce.necrose,cede:u,bouts:[]};for(let d=0;d<=a;d++){const h=d*i/a,[p,m]=xa(f,h,r);f.pts.push({x:p,y:m,px:p,py:m,s:h,chute:1/0,mort:1/0,coupe:1/0,ph:[d*.4+Math.random(),d*.27+2*Math.random(),6*Math.random()]})}if(e==="rouge"){const d=s+(n.milieu-t.haut);f.iM=Q(Math.round(d/i*a),2,a-2),f.fin=f.iM;const h=i/a;let p=a;for(;p>f.iM+1;){const m=Math.max(1,Math.round(pt(Ce.boutMin,Ce.boutMax)/h)),g=p-m<=f.iM+2?f.iM+1:p-m;f.bouts.push([g,p]),g-1>f.iM&&(pe(f,g-1).coupe=0),p=g-1}}return f}function X$(e){if(l.dlFils=[],l.dlGrains=[],l.dlFilT=0,l.dlFilD=W$(e),l.dlRetrait={bleue:!1,rouge:!1},Nh=l.dlS,ne())return;const t=z$();for(const n of["bleue","rouge"]){const o=l.coudes[n];o.a<1||o.e<1||(l.dlFils.push(Y$(n,t,e)),l.dlRetrait[n]=!0,l.coudes[n]={a:0,e:0,v:1})}}function K$(){l.dlFils=[],l.dlGrains=[],l.dlRetrait={bleue:!1,rouge:!1}}function vp(e){l.dlGrains.length<Ce.grains&&l.dlGrains.push(e)}function U3(e,t,n){vp({k:"fibre",cote:e.cote,x:t-ol(e),y:n,vx:-ol(e)*pt(15,65)/60,vy:pt(-50,22)/60,g:.07,vie:27,vieMax:27,r:2.2})}function ck(e,t,n,o,r){const s=Math.round(pt(30,42));vp({k:"miette",cote:e.cote,x:t,y:n,vx:o,vy:r,g:.21,vie:s,vieMax:s,r:pt(.6,1.3)})}function lg(e,t,n,o){vp({k:"cendre",cote:e.cote,x:t,y:n,vx:pt(o?-30:-18,o?30:18)/60,vy:(pt(o?-30:-22,o?0:7)+130)/60,g:.024,vie:48,vieMax:48,r:pt(.45,1)})}function Z$(e,t,n,o){const r=Math.round(pt(Ce.poussiereTientMin,Ce.poussiereTientMax)),s=r+36;vp({k:"cendre",cote:e.cote,x:t,y:n,vx:pt(-6,6)/60,vy:(pt(-10,5)+110)/60,g:.024,vie:s,vieMax:s,r:pt(.5,1.1),tient:r,suit:o})}function ug(e,t){if(e.lache>=0)return;e.lache=t;for(const[r,s]of e.bouts)lk(e,r,s,t);e.cote==="rouge"&&(pe(e,e.iM).coupe=Math.min(pe(e,e.iM).coupe,t));const n=1/(60*Ce.sous),o=pe(e,e.iM).s;for(let r=1;r<=e.iM;r++){const s=pe(e,r),i=(s.s/o)**2,a=e.cote==="bleue"?ol(e):-ol(e);s.px=s.x-a*Ce.fouet*i*n}}function lk(e,t,n,o){if(pe(e,t).chute===1/0){for(let r=t;r<=n;r++)pe(e,r).chute=o;for(let r=t;r<n;r++)pe(e,r).mort=o+pt(Ce.boutVieMin,Ce.boutVieMax);t-1===e.iM&&(pe(e,e.iM).coupe=Math.min(pe(e,e.iM).coupe,o))}}function eq(e,t,n){const o=l.height,r=l.dlS,s=rx(e),i=t.xPente-Ef(t)+r;if(i>s){e.sHaut=Math.max(e.sHaut,e.arc*Q(1-(i-s)/(2*e.r),0,1));return}const a=s-r,c=Q((a-t.xGoulot)/Math.max(1,t.xBouche-t.xGoulot),0,1),u=a>=t.xBouche?t.milieu:cg(Cf(t,o,a)??t.milieu,t.milieu,c),f=a>=t.xBouche?t.milieu:cg(Lf(t,o,a)??t.milieu,t.milieu,c),d=1.8*Math.sin(n*1.05);e.sHaut=Math.max(e.sHaut,Q(e.arc+u-e.haut+d,0,e.long)),e.sBas=Math.min(e.sBas,Q(e.arc+f-e.haut,0,e.long));for(const[h,p]of e.bouts)e.sBas<=pe(e,h).s&&lk(e,h,p,n);e.sHaut>=e.sBas-.5&&(e.sHaut=e.sBas=pe(e,e.iM).s,ug(e,n))}function tq(e,t){for(let s=0;s<=e.fin;s++)pe(e,s).chute=Math.min(pe(e,s).chute,t);const n=[],o=2+Math.floor(Math.random()*2);for(let s=0;s<o&&e.fin>8;s++){const i=Math.floor(pt(3,e.fin-3));pe(e,i).coupe=Math.min(pe(e,i).coupe,t+Math.round(pt(6,24))),n.push(i)}const r=[0,e.fin,...n,...n.map(s=>s+1)];for(let s=0;s<e.fin;s++){const i=Math.min(...r.map(a=>Math.abs(s+.5-a)))/7;pe(e,s).mort=t+cg(Ce.defaitMin,Ce.defaitMax,Q(i,0,1))*pt(.85,1)}}function nq(e,t){const n=l.dlS,o=l.dlXG,r=l.width+Qe,s=[],i=[];if(t){const{haut:u,bas:f}=t.enroule;for(const p of[u,f])for(let m=1;m<p.length;m++)i.push([p[m-1],p[m]]);const d=u[u.length-1],h=f[f.length-1];(d[0]!==h[0]||d[1]!==h[1])&&i.push([d,h])}const a=l.height,c=e.xPente-Ef(e)-4;for(let u=c;u<e.xBouche;u+=4){const f=Math.min(u+4,e.xBouche);for(const d of[Cf,Lf]){const h=d(e,a,u),p=d(e,a,f);h!==null&&p!==null&&i.push([[u,h],[f,p]])}}for(const[u,f]of i){let[d,h]=[u[0]+n,u[1]],[p,m]=[f[0]+n,f[1]];if(!(Math.max(d,p)<o||Math.min(d,p)>r)){if(d!==p){const g=(Math.max(o,Math.min(d,p))-d)/(p-d),y=(Math.min(r,Math.max(d,p))-d)/(p-d);[d,h,p,m]=[d+(p-d)*g,h+(m-h)*g,d+(p-d)*y,h+(m-h)*y]}s.push([[d,h],[p,m],!0])}}return s}function oq(e,t,n,o){const r=t[0]-e[0],s=t[1]-e[1],i=o[0]-n[0],a=o[1]-n[1],c=r*a-s*i;if(Math.abs(c)<1e-9)return-1;const u=((n[0]-e[0])*a-(n[1]-e[1])*i)/c,f=((n[0]-e[0])*s-(n[1]-e[1])*r)/c;return u>=0&&u<=1&&f>=0&&f<=1?u:-1}function rq(e,t,n,o){if(e.lache<0||o<=e.lache||o>=e.cede||e.fin<=3)return;const r=Nh-l.dlS;let s=-1,i=[0,0],a=!0;const c=l.dlLab,u=l.width+Qe;for(let f=3;c&&f<=e.fin;f++){const d=pe(e,f);if(d.x<u&&A0(c.tour,d.x-l.dlS,d.y)){s=f,i=[d.x,d.y];break}}for(const[f,d,h]of nq(t,c))for(let p=3;p<=e.fin;p++){const m=pe(e,p),g=n[p];if(oq([g[0]-(h?r:0),g[1]],[m.x,m.y],f,d)>=0){(s<0||p<s)&&(s=p,i=[m.x,m.y],a=h);break}}if(!(s<0)){pe(e,s-1).coupe=o;for(let f=s;f<=e.fin;f++)pe(e,f).chute=o;for(let f=s-1;f<e.fin;f++){const d=pe(e,f),h=pe(e,f+1);f>=s&&(d.mort=o);const p=f-s<Ce.poussiereColle-1;for(let m=0;m<(p?3:2);m++){const g=Math.random(),y=d.x+(h.x-d.x)*g,v=d.y+(h.y-d.y)*g;p?Z$(e,y+pt(-1.2,1.2),v+pt(-1.2,1.2),a):lg(e,y,v,!0)}}for(let f=Math.max(1,s-8);f<s;f++){const d=pe(e,f);d.px=d.x+(d.x-d.px)*.5,d.py=d.y+(d.y-d.py)*.5}for(let f=0;f<14;f++){const d=Math.random()*2*Math.PI,h=pt(10,50)/60;ck(e,i[0],i[1],Math.cos(d)*h,Math.sin(d)*h-.3)}e.fin=s-1}}function sq(e,t,n){const o=e.pts.length-1,r=ol(e),s=1/(60*Ce.sous),i=s*s,a=t<e.cede,c=e.long/o,u=t/60;for(let f=0;f<Ce.sous;f++){for(let d=0;d<=o;d++){if(Mc(e,d,t))continue;const h=pe(e,d),p=t>=h.chute,m=e.cote==="bleue"?r*Ce.bombe:-r*Ce.pend;let g=e.lache<0&&!p&&d<=e.iM?m:0,y=0;if(p){const[w,A,C]=h.ph;g+=Ce.tord*(Math.sin(7.3*u+w)+.7*Math.sin(12.9*u+A)),y+=Ce.tordY*Math.sin(9.1*u+C)}const v=p?Ce.amortiChute:Ce.amorti,M=(h.x-h.px)*v,b=(h.y-h.py)*v;h.px=h.x,h.py=h.y,h.x+=M+g*i,h.y+=b+(Ce.g+y)*i}for(let d=0;d<Ce.iterations;d++){if(a){const h=pe(e,0);h.x=e.ax,h.y=e.ay}for(let h=0;h<o;h++){const p=pe(e,h);if(p.coupe<=t)continue;const m=pe(e,h+1),g=c*(1+.9*ak(e,h,t)),y=m.x-p.x,v=m.y-p.y,M=Math.hypot(y,v)||1e-6,b=(M-g)/M*Ce.raideur;h===0&&a?(m.x-=y*b,m.y-=v*b):(p.x+=y*b/2,p.y+=v*b/2,m.x-=y*b/2,m.y-=v*b/2)}for(let h=1;h<=o;h++){const p=pe(e,h);Mc(e,h,t)?[p.x,p.y]=xa(e,p.s,n):r<0&&t<p.chute&&p.x>n-1.5&&p.y>e.haut&&p.y<e.haut+e.long&&(p.x=n-1.5)}}}for(let f=1;f<o;f++){if(Mc(e,f,t)||pe(e,f-1).coupe<=t||pe(e,f).coupe<=t)continue;const d=pe(e,f-1),h=pe(e,f),p=pe(e,f+1),m=((d.x+p.x)/2-h.x)*Ce.lisse,g=((d.y+p.y)/2-h.y)*Ce.lisse;h.x+=m,h.y+=g,h.px+=m,h.py+=g}for(let f=0;f<=o;f++){const d=pe(e,f);Mc(e,f,t)&&(d.px=d.x,d.py=d.y)}if(a){const f=pe(e,0);f.x=f.px=e.ax,f.y=f.py=e.ay}}function iq(e,t,n){const o=rx(e);if(e.lache<0&&(e.cote==="bleue"?(e.sHaut=e.long*J$(t/Math.max(1,Ce.decolle*l.dlFilD)),e.sHaut>=e.long&&ug(e,t)):n?eq(e,n,t):ug(e,t),e.lache<0)){const[s,i]=xa(e,e.sHaut,o);if(e.sHaut>0&&U3(e,s,i),e.sBas<e.long){const[a,c]=xa(e,e.sBas,o);U3(e,a,c)}}t>=e.cede&&pe(e,0).chute===1/0&&tq(e,t);const r=e.pts.map(s=>[s.x,s.y]);if(sq(e,t,o),e.cote==="rouge"&&n&&rq(e,n,r,t),t>=e.necrose&&t<e.cede+7&&t%3===0){const s=pe(e,Math.floor(Math.random()*Ce.jonction));ck(e,s.x,s.y,pt(-18,18)/60,pt(-7,22)/60)}for(let s=0;s<e.pts.length-1;s++){const i=pe(e,s);if(t<i.chute||i.coupe<=t)continue;const a=pe(e,s+1),c=(i.x+a.x)/2,u=(i.y+a.y)/2;if(t<i.mort&&Math.random()<.19&&lg(e,c,u,!1),t===Math.ceil(i.mort))for(let f=0;f<3;f++)lg(e,c,u,!0)}}function aq(e,t){for(let n=0;n<e.pts.length-1;n++){const o=pe(e,n);if(t<o.chute||o.coupe>t&&o.mort>t)return!1}return!0}function cq(){if(l.dlFils.length===0&&l.dlGrains.length===0)return;l.dlFilT++;const e=l.dlFilT,t=l.dlPlan;for(const r of l.dlFils)iq(r,e,t);l.dlFils=l.dlFils.filter(r=>!aq(r,e));const n=l.dlS-Nh;Nh=l.dlS;const o=l.dlGrains;for(let r=o.length-1;r>=0;r--){const s=o[r];if(s.tient!==void 0&&s.tient>0){s.tient--,s.suit&&(s.x+=n),s.vie--;continue}s.x+=s.vx,s.y+=s.vy,s.vy+=s.g,s.vx*=.985,s.vie--,s.vie<=0&&o.splice(r,1)}}const Mp=6,uk=Math.PI/6,Q3=(e,t)=>Math.hypot(e[0]-t[0],e[1]-t[1])<=1e-6;function Nd(e){const t=[0];for(let n=1;n<e.length;n++){const[o,r]=e[n-1],[s,i]=e[n];t.push(t[n-1]+Math.hypot(s-o,i-r))}return t}function N3(e,t,n){let o=1;for(;o<t.length-1&&t[o]<n;)o++;const r=t[o-1],s=(n-r)/(t[o]-r||1),[i,a]=e[o-1],[c,u]=e[o];return[i+(c-i)*s,a+(u-a)*s]}function j3(e,t,n){let o=1;for(;o<t.length-1&&t[o]<n;)o++;const[r,s]=e[o-1],[i,a]=e[o],c=Math.hypot(i-r,a-s)||1;return[(i-r)/c,(a-s)/c]}function fk(e,t,n,o,r){const s=N3(e,t,n),i=N3(e,t,o),a=j3(e,t,n),c=j3(e,t,o),u=a[0]*c[1]-a[1]*c[0],f=i[0]-s[0],d=i[1]-s[1],h=(f*c[1]-d*c[0])/u,p=(f*a[1]-d*a[0])/u,m=3*(o-n),g=Math.abs(u)>1e-6&&h>0&&p>0&&h<m&&p<m?[s[0]+a[0]*h,s[1]+a[1]*h]:r,y=Math.abs(Math.atan2(u,a[0]*c[0]+a[1]*c[1])),v=2*Math.max(4,Math.ceil(y/(Math.PI/36)/2)),M=[];for(let b=0;b<=v;b++){const w=b/v,A=1-w;M.push([A*A*s[0]+2*A*w*g[0]+w*w*i[0],A*A*s[1]+2*A*w*g[1]+w*w*i[1]])}return M}function sx(e,t,n){const o=t[0]-e[0],r=t[1]-e[1],s=n[0]-t[0],i=n[1]-t[1];return Math.abs(Math.atan2(o*i-r*s,o*s+r*i))}const lq=Math.PI/9;function jh(e,t,n,o){let r=0,s=0;for(let i=t;;i+=n){const a=i+n;if(a<0||a>=e.length)break;const[c,u]=e[i],[f,d]=e[a];if(r+=Math.hypot(f-c,d-u),a===0||a===e.length-1||o.has(a)||(s+=sx(e[a-n],e[a],e[a+n]),s>lq))break}return r}function G3(e,t,n,o,r){const s=[],i=[];for(let h=1;h<e.length-1;h++){const p=sx(e[h-1],e[h],e[h+1])>n&&!o(e[h]);p&&s.push(h),(p||r(e[h]))&&i.push(h)}if(!s.length)return[...e];const a=Nd(e),c=a[a.length-1],u=[];let f=0;const d=new Set(i);for(s.forEach(h=>{const p=i.indexOf(h),m=a[h],g=Math.min(jh(e,h,-1,d),p>0?(m-a[i[p-1]])/2:m),y=Math.min(jh(e,h,1,d),p<i.length-1?(a[i[p+1]]-m)/2:c-m),v=Math.min(t,g,y);for(;f<e.length&&a[f]<m-v;)u.push(e[f++]);for(u.push(...fk(e,a,m-v,m+v,e[h]));f<e.length&&a[f]<=m+v;)f++});f<e.length;)u.push(e[f++]);return u}function z3(e,t,n=Mp){const o=Nd(e),r=Nd(t),s=o[o.length-1],i=r[r.length-1],a=[...e,...t.slice(1)],c=e.length-1,u=new Set([c]),f=Math.min(n,s/2,i/2,jh(a,c,-1,u),jh(a,c,1,u));if(!(f>0))return[[...e],[...t]];const d=Nd(a),h=fk(a,d,s-f,s+f,e[e.length-1]),p=(h.length-1)/2,m=e.filter((y,v)=>o[v]<s-f),g=t.filter((y,v)=>r[v]>f);return[[...m,...h.slice(0,p+1)],[...h.slice(p),...g]]}const V3=()=>!1;function uq(e,t=Mp,n=!1,o=uk,r=V3,s=V3){const i=[];for(const a of e){const c=i[i.length-1];(!c||!Q3(c,a))&&i.push(a)}if(n){for(;i.length>2&&Q3(i[0],i[i.length-1]);)i.pop();if(i.length<3)return[...e];let a=0,c=-1;for(let p=0;p<i.length;p++){const[m,g]=i[p],[y,v]=i[(p+1)%i.length],M=Math.hypot(y-m,v-g);M>c&&(c=M,a=p)}const u=i[a],f=i[(a+1)%i.length],d=[(u[0]+f[0])/2,(u[1]+f[1])/2],h=[...i.slice(a+1),...i.slice(0,a+1)];return G3([d,...h,d],t,o,r,s)}return i.length<3?i:G3(i,t,o,r,s)}const fq=.12,J3=.14;function W3(e,t){const n=e.reduce((i,a)=>i+a[0],0)/e.length,o=e.reduce((i,a)=>i+a[1],0)/e.length,r=e.map(([i,a])=>[i-n,a-o]),s=r.reduce((i,[a,c])=>i+a*a+c*c,0)/r.length||1;return{forme:r,x:n,y:o,a:0,vx:(t-.5)*1.4,vy:0,va:(t-.5)*.05,pesanteur:.3*(.75+.5*t),inertie:s,g:t}}function dk(e){const t=Math.cos(e.a),n=Math.sin(e.a);return e.forme.map(([o,r])=>[e.x+o*t-r*n,e.y+o*n+r*t])}function dq(e,t,n){let o=e[0],r=1/0;for(let s=0;s+1<e.length;s++){const[i,a]=e[s],[c,u]=e[s+1],f=c-i,d=u-a,h=f*f+d*d||1,p=Math.max(0,Math.min(1,((t-i)*f+(n-a)*d)/h)),m=i+f*p,g=a+d*p,y=Math.hypot(m-t,g-n);y<r&&(r=y,o=[m,g])}return[o,r]}function hq(e,t){if(e.vy+=e.pesanteur,e.x+=e.vx,e.y+=e.vy,e.a+=e.va,!(!t||t.r<=0))for(let n=0;n<3;n++){const[[o,r],s]=dq(dk(e),t.x,t.y);if(s>=t.r)return;let i=0,a=-1;s>1e-6&&(i=(o-t.x)/s,a=(r-t.y)/s);const c=t.r-s;e.x+=i*c,e.y+=a*c;const u=o+i*c-e.x,f=r+a*c-e.y,d=e.vx-e.va*f,h=e.vy+e.va*u,p=d*i+h*a;if(p<0){const m=u*a-f*i,g=-1.2*p/(1+m*m/e.inertie);e.vx+=g*i,e.vy+=g*a,e.va=Math.max(-J3,Math.min(J3,e.va+g*m/e.inertie))}if(a<-.8){const m=Math.sign(e.x-t.x)||(e.g<.5?-1:1);e.vx+=m*fq}}}const Qe=.75,jo=e=>{const t=Q(e,0,1);return t*t*(3-2*t)};function va(){return ee.boule+.75}function pq(e){return Math.max(0,(e-2*va()-1)/2)}function mq(e,t,n){let o=Math.max(5,Math.floor(t*ee.hauteur/n));o%2===0&&o--;const r=o*n,s=Math.max(5,Math.floor(Math.min(e*ee.largeur,r*ee.rapport)/n)),i=s*n,a=Math.round((e-i)/2),c=Math.round((t-r)/2),u=a-ee.goulot;return{cote:n,cols:s,rows:o,x0:a,y0:c,x1:a+i,y1:c+r,milieu:c+r/2,demi:t/2+Qe,xPente:Math.min(u-n,Math.max(n,e*ee.pente)),xGoulot:u,g:n/2-1,xBouche:a,xEntree:a+n*.5}}function H3(e,t,n){const[o,r]=n.bouche,[s,i,a,c]=Uu(n.contour.flatMap(d=>d.base)),u=Math.min(o[0],r[0]),f=Math.min(u,s)-ee.goulot;return{cote:n.cote,cols:0,rows:0,x0:s,y0:i,x1:a,y1:c,milieu:(o[1]+r[1])/2,demi:t/2+Qe,xPente:Math.min(f-n.cote,Math.max(n.cote,e*ee.pente)),xGoulot:f,g:(r[1]-o[1])/2,xBouche:u,xEntree:n.xEntree}}const gq=["rectangle","grille","voronoi","rond"];function yq(e,t=Be){const n=gq.filter(o=>o!==e);return n[Math.min(n.length-1,Math.floor(t()*n.length))]}function*bq(e,t,n,o,r){if(o==="rond"){const i=N$(e,t,n,va(),Se,r);if(i)return{plan:H3(e,t,i),forme:i}}else if(o!=="rectangle")for(let i=0;i<20;i++){const a=Q$(e,t,n,o,r,va(),Se);if(a)return{plan:H3(e,t,a),forme:a};yield}const s=mq(e,t,n);return{plan:s,forme:R$(s)}}let hk=null;function cre(e){hk=e}function Cf(e,t,n){return n>=e.xBouche?null:pk(e,n,t/2-e.demi,e.milieu-e.g)}function Lf(e,t,n){return n>=e.xBouche?null:pk(e,n,t/2+e.demi,e.milieu+e.g)}function Ef(e){return Math.min(14,(e.xGoulot-e.xPente)/3)}function pk(e,t,n,o){const r=Ef(e),s=(o-n)/(e.xGoulot-e.xPente),i=(a,c,u,f)=>c+u*(t-a)+(f-u)*(t-a+r)**2/(4*r);return t<=e.xPente-r?n:t<e.xPente+r?i(e.xPente,n,0,s):t<=e.xGoulot-r?n+s*(t-e.xPente):t<e.xGoulot+r?i(e.xGoulot,o,s,0):o}const _c=e=>1<<e;function ix(e,t){const n=[];return e.cases[t].nb.forEach((o,r)=>{o>=0&&n.push([o,r])}),n}function Y3(e,t){const n=new Int16Array(e.cases.length).fill(-1);n[t]=0;const o=[t];for(let r=0;r<o.length;r++){const s=o[r];for(const[i,a]of ix(e,s))e.ouvert[s]&_c(a)&&n[i]===-1&&(n[i]=n[s]+1,o.push(i))}return n}function Ma(e,t){const n=e.cases[t];return[n.x,n.y]}function xq(e,t){return ix(e,t).filter(([,n])=>e.ouvert[t]&_c(n)).length}function vq(e,t=Math.random,n={}){const o=n.suite??e.creusage?.suite??.5,r=n.porte??e.creusage?.porte??1/6,{cases:s,entree:i}=e,a=s.length,c=new Uint32Array(a),u=new Uint8Array(a),f=[i];for(u[i]=1;f.length;){const L=t()<o?f.length-1:Math.floor(t()*f.length),S=f[L],P=ix(e,S).filter(([B])=>!u[B]);if(!P.length){f.splice(L,1);continue}const[T,F]=P[Math.floor(t()*P.length)];c[S]=c[S]|_c(F),c[T]=c[T]|_c(s[T].nb.indexOf(S)),u[T]=1,f.push(T)}const d=Y3({cases:s,ouvert:c},i),h=Array.from({length:a},(L,S)=>S).filter(L=>L!==i&&xq({cases:s,ouvert:c},L)===1).sort((L,S)=>d[S]-d[L]),p=h[Math.floor(h.length*r)]??a-1,m=Y3({cases:s,ouvert:c},p),g=ag(e.contour.map(L=>L.base),e.contour.map(L=>L.rebours)),[y,v,M,b]=Uu(g),w={x0:y,y0:v,x1:M,y1:b},A=ig(g,e.bouche);let C=e.cote;s.forEach((L,S)=>{L.poly.forEach((P,T)=>{if(!(c[S]&_c(T)))return;const F=L.poly[(T+1)%L.poly.length];C=Math.min(C,Math.hypot(F[0]-P[0],F[1]-P[1]))})});const E={cases:s,cote:e.cote,ploie:pq(C),ouvert:c,dist:d,distSortie:m,entree:i,sortie:p,murs:[],contour:e.contour,tour:g,boite:w,enroule:A,seauxCases:$m(s.map(L=>Uu(L.fin??L.poly)),w,e.cote,0),seauxMurs:$m([],w,e.cote,0),grille:e.grille,joints:[]};return E.murs=kq(E,e.fixes,t),E.joints=Mq(E.murs,g),e.grille||(E.contour=Aq(e.contour,E.joints),E.enroule=ig(ag(E.contour.map(L=>L.base),E.contour.map(L=>L.rebours)),e.bouche)),E.seauxMurs=$m(E.murs.map(L=>Uu(L.base)),w,e.cote,2*va()+E.ploie),E}function Mq(e,t){const n=[];for(const o of e)for(const r of[o.base[0],o.base[o.base.length-1]])if(!n.some(([s,i])=>s===r[0]&&i===r[1]))for(let s=1;s<t.length;s++){const[i,a]=t[s-1],[c,u]=t[s],[f,d]=kf(i,a,c,u,r[0],r[1]);if(Math.hypot(f-r[0],d-r[1])<1e-6){n.push(r);break}}return n}function wq(e,t,n){for(const o of e.contour)for(const[r,s]of[o.base[0],o.base[o.base.length-1]])if(Math.abs(r-t)<1e-6&&Math.abs(s-n)<1e-6)return!0;return!1}function mk(e,t,n){for(const[o,r]of e.joints)if(Math.abs(o-t)<1e-6&&Math.abs(r-n)<1e-6)return!0;return!1}function Aq(e,t){const n=[];for(const o of e){if(o.base.length!==2){n.push(o);continue}const[r,s]=o.base,i=s[0]-r[0],a=s[1]-r[1],c=i*i+a*a||1,u=[];for(const h of t){const p=((h[0]-r[0])*i+(h[1]-r[1])*a)/c;Math.hypot(r[0]+i*p-h[0],r[1]+a*p-h[1])<1e-6&&p>1e-9&&p<1-1e-9&&u.push([p,h])}if(!u.length){n.push(o);continue}u.sort((h,p)=>h[0]-p[0]);const f=[r,...u.map(([,h])=>h),s],d=[];for(let h=1;h<f.length;h++){const p=h-1;d.push({base:[f[h-1],f[h]],graine:p?(o.graine+.618034*p)%1:o.graine,chute:p?(o.chute+.381966*p)%1:o.chute,rebours:o.rebours})}n.push(...o.rebours?d.reverse():d)}return n}function kq(e,t,n){const{cases:o,ouvert:r,dist:s,distSortie:i}=e;let a=1,c=1;for(let g=0;g<s.length;g++)a=Math.max(a,s[g]),c=Math.max(c,i[g]);const[u,f]=Ma(e,e.entree),[d,h]=Ma(e,e.sortie),p=[],m=(g,y,v)=>{const[M,b]=v[0],[w,A]=v[v.length-1],E=Math.hypot(M-u,b-f)<=Math.hypot(w-u,A-f)?v:[...v].reverse(),[L,S]=E[0],[P,T]=E[E.length-1];p.push({base:E,rang:Math.min(s[g],s[y])/a,rangSortie:Math.min(i[g],i[y])/c,versSortie:Math.hypot(L-d,S-h)<=Math.hypot(P-d,T-h)?1:2,graine:n()})};o.forEach((g,y)=>{g.nb.forEach((v,M)=>{if(v<=y||r[y]&_c(M))return;const b=g.poly[M],w=g.poly[(M+1)%g.poly.length],A=g.arcs?.[M]??[b,w];m(y,v,b[0]<w[0]||b[0]===w[0]&&b[1]<=w[1]?[...A]:[...A].reverse())})});for(const{base:g,cases:[y,v]}of t)m(y,v,[...g]);return p}function wa(e,t,n,o,r,s=8){const[i,a]=e[0],[c,u]=e[e.length-1],f=c-i,d=u-a,h=Math.hypot(f,d)||1,p=-d/h,m=f/h,g=Math.abs(d)<1e-6,y=(i+c)/2,v=(a+u)/2,M=Math.sin(.018*y+.011*v+o*.006),b=g?(Math.sign(m)||1)*(.65+.35*M):(Math.sign(p)||1)*M,w=S=>{const P=Math.pow(Math.sin(Math.PI*S),1.3),T=Math.sin(Math.PI*S+o*.03+t*6);return r*n*P*(.8*b+.2*T)},A=[];if(e.length===2){for(let S=0;S<=s;S++){const P=S/s,T=w(P);A.push([i+f*P+p*T,a+d*P+m*T])}return A}const C=[0];for(let S=1;S<e.length;S++){const[P,T]=e[S-1],[F,B]=e[S];C.push(C[S-1]+Math.hypot(F-P,B-T))}const E=C[C.length-1];let L=1;for(let S=0;S<=s;S++){const P=S/s,T=P*E;for(;L<e.length-1&&C[L]<T;)L++;const[F,B]=e[L-1],[R,q]=e[L],$=Math.hypot(R-F,q-B)||1,z=S===s?1:(T-C[L-1])/$,I=w(P);A.push([F+(R-F)*z-(q-B)/$*I,B+(q-B)*z+(R-F)/$*I])}return A}function Sf(){if(l.dlChronoMax<=0)return 0;const e=1-l.dlChrono/l.dlChronoMax;return Math.pow(Q((e-ee.mouDebut)/(1-ee.mouDebut),0,1),1.2)}function gk(e,t,n,o,r,s){const i=r-n,a=s-o,c=i*i+a*a||1,u=Q(((e.x-n)*i+(e.y-o)*a)/c,0,1),f=n+u*i,d=o+u*a,h=e.x-f,p=e.y-d,m=Math.hypot(h,p);if(m>=t)return null;let g,y;if(m>1e-6)g=h/m,y=p/m;else{const v=Math.hypot(i,a)||1;g=-a/v,y=i/v}return e.x=f+g*t,e.y=d+y*t,[g,y]}function X3(e,t,n,o){for(let r=0;r+1<n.length;r++){const[s,i]=n[r],[a,c]=n[r+1],u=gk(e,t,s,i,a,c);u&&o(u)}}function yk(e){return Math.ceil(xp(e)/4)}function Cq(e,t,n,o,r){const s=va(),i=e.ploie,a=rk(e.seauxMurs,t.x,t.y);for(const c of e.contour)X3(t,s,wa(c.base,c.graine,n,o,i,yk(c.base)),r);for(const c of a){const u=e.murs[c];X3(t,s,wa(u.base,u.graine,n,o,i),r)}Lq(e,t,s)}function Lq(e,t,n){const o=e.tour;for(let r=0;r<2;r++){let s=o[0],i=1/0,a=[0,0];for(let d=0;d+1<o.length;d++){const[h,p]=o[d],[m,g]=o[d+1],y=kf(h,p,m,g,t.x,t.y),v=Math.hypot(t.x-y[0],t.y-y[1]);if(v<i){i=v,s=y;const M=Math.hypot(m-h,g-p)||1;a=[-(g-p)/M,(m-h)/M]}}const c=A0(o,t.x,t.y);if(c&&i>=n)return;const[u,f]=c&&i>1e-9?[(t.x-s[0])/i,(t.y-s[1])/i]:a;t.x=s[0]+u*n,t.y=s[1]+f*n}}function Eq(e,t,n,o,r=0,s=0){const i={...t};i.vx=(i.vx+n*ee.elan)*(1-ee.frottement),i.vy=(i.vy+o*ee.elan)*(1-ee.frottement);const a=Math.hypot(i.vx,i.vy);a>ee.vMax&&(i.vx*=ee.vMax/a,i.vy*=ee.vMax/a);for(let c=0;c<2;c++)i.x+=i.vx/2,i.y+=i.vy/2,Cq(e,i,r,s,([u,f])=>{const d=i.vx*u+i.vy*f;d>=0||(i.vx-=(1+ee.rebond)*d*u,i.vy-=(1+ee.rebond)*d*f)});return i}function na(e){return e.cote*.42}function Sq(e,t,n){const[o,r]=Ma(e,e.sortie);return Math.hypot(t-o,n-r)<na(e)}function Gh(e,t,n){const o=e.ploie,r=e.contour,s=r.map(u=>wa(u.base,u.graine,t,n,o,yk(u.base))),i=s.length,a=(u,f)=>f?[...u].reverse():u,c=u=>u.rebours?[...u.base].reverse():u.base;for(let u=0;i>1&&u<i;u++){const f=(u+1)%i,d=r[u],h=r[f],p=c(d),m=c(h),g=p[p.length-1];if(mk(e,g[0],g[1])||sx(p[p.length-2],g,m[1])<=uk)continue;if(d.rebours&&h.rebours){[s[f],s[u]]=z3(s[f],s[u]);continue}const[y,v]=z3(a(s[u],d.rebours),a([...s[f]],h.rebours));s[u]=a(y,d.rebours),s[f]=a(v,h.rebours)}return s}function bk(e,t,n){return ag(Gh(e,t,n),e.contour.map(o=>o.rebours))}function xk(e,t,n){const o=ee.sortie,r=na(e);if(n<o.effaceFin){const[a,c]=Ma(e,e.sortie),u=Q((n-o.efface)/(o.effaceFin-o.efface),0,1);return{x:a,y:c,r:r*(1-u*u*u),tourne:n*.06+u*u*u*9,ici:!0}}if(n<o.revient)return null;let s;if(n<o.revientFin){const a=Q((n-o.revient)/(o.revientFin-o.revient),0,1)-1;s=r*(1+2.4*a*a*a+1.4*a*a)}else if(n<o.crache)s=r*(1-.14*jo((n-o.revientFin)/(o.crache-o.revientFin)));else if(n<o.crache+6){const a=Q((n-o.crache)/6,0,1);s=r*(.86+.32*(1-(1-a)**3))}else{const a=Q((n-o.crache-6)/20,0,1);s=r*1.18*(1-a*a*a)}if(s<=.01)return null;const i=Q((n-o.crache)/12,0,1);return{x:r+6,y:t/2,r:Math.max(0,s),tourne:n*.09+(1-(1-i)**3)*4,ici:!1}}function wp(e,t,n,o){const r=Math.hypot(t,n);if(r<1e-9)return e;const s=r/o,i=-n/r,a=t/r,c=Math.cos(s),u=Math.sin(s),f=1-c,d=[f*i*i+c,f*i*a,u*a,f*i*a,f*a*a+c,-u*i,-u*a,u*i,c],h=new Array(9);for(let p=0;p<3;p++)for(let m=0;m<3;m++){let g=0;for(let y=0;y<3;y++)g+=d[p*3+y]*e[y*3+m];h[p*3+m]=g}return Pq(h)}function Pq(e){const t=u=>e[u],n=Math.hypot(t(0),t(3),t(6))||1,o=[t(0)/n,t(3)/n,t(6)/n],r=o[0]*t(1)+o[1]*t(4)+o[2]*t(7),s=[t(1)-r*o[0],t(4)-r*o[1],t(7)-r*o[2]],i=Math.hypot(s[0],s[1],s[2])||1,a=[s[0]/i,s[1]/i,s[2]/i],c=[o[1]*a[2]-o[2]*a[1],o[2]*a[0]-o[0]*a[2],o[0]*a[1]-o[1]*a[0]];return[o[0],a[0],c[0],o[1],a[1],c[1],o[2],a[2],c[2]]}function Tq(e,t,n){return t+n>=e.xGoulot}function Dq(){if(l.dlPhase==="calme"||l.dlPhase==="arrivee"){const e=l.dlCalmT+(l.dlPhase==="arrivee"?l.dlT:0);return jo(Math.min(1,e/ee.paniqueMonte))}return 0}function Bq(e){return e.xEntree-va()+.5}function vk(e,t,n,o,r,s,i){const c=(Math.abs(s-e.milieu)<=e.g-i+.01?e.xEntree:e.xBouche-i)+n,u=Math.max(Math.min(r,c),o+i),f=u-n;let d=-1/0,h=1/0;for(const m of[-i,0,i]){const g=Cf(e,t,f+m),y=Lf(e,t,f+m);f+m>=e.xBouche?(d=Math.max(d,e.milieu-e.g),h=Math.min(h,e.milieu+e.g)):g!==null&&y!==null&&(d=Math.max(d,g),h=Math.min(h,y))}const p=Q(s,d+i,Math.max(d+i,h-i));return[u,p]}function ax(e,t){const n=e/(ee.arriveeMax-ee.freinage/2);return Math.max(.5,t,n)}function cx(e,t){const n=Math.max(.5,t),o=n*ee.freinage/2,r=e>o?n:n*Math.sqrt(e/o);return Math.max(0,e-Math.max(r,.05))}function Pf(e){const t=1-l.dlS/rl(e);return Q((t-.45)/.5,0,1)}function Mk(e,t){return jo((e-.1-.6*t)/.3)}function Rq(){l.dlPhase="calme",l.dlT=0,l.dlCalmT=0,cn=null,Ua(),mp()}let cn=null;function Fq(){const e=l.width,t=l.height;if(cn&&(cn.W!==e||cn.H!==t)&&(cn=null),!cn){const n=bh("formeDedale"),o=hk??yq(l.dlForme,n),r=bh("dedale");cn={W:e,H:t,forme:o,rng:r,essais:bq(e,t,wk(ee.cases),o,r),trace:null}}if(!cn.trace){const n=cn.essais.next();return n.done&&(cn.trace=n.value),!1}return!0}function wk(e){return e[Math.min(l.dlCompte,e.length-1)]}function $q(){const e=Fq(),t=l.width;let n=!!l.relic||!!l.braise||l.slowActive||l.bouOn||l.bouPop>=0||l.rebuildT>0;for(const s of l.obs)s.ar&&(s.x<-30||s.x>t+30)?s.dead=!0:n=!0;if(n){l.dlCalmT=0;return}if(l.dlCalmT++,l.dlCalmT<ee.blanc||!e||!cn?.trace)return;const{plan:o,forme:r}=cn.trace;l.dlForme=cn.forme,l.dlPlan=o,l.dlLab=vq(r,cn.rng),cn=null,l.dlPhase="arrivee",l.dlT=0,l.dlLock=!0,l.dlS=rl(o),l.dlXG=-Qe,l.dlBoule=0,l.dlEchelle=1,l.dlVx=0,l.dlVy=0,l.dlJeuT=0,l.dlChronoMax=Math.round(wk(ee.chrono)*60),l.dlChrono=l.dlChronoMax,X$(o)}function rl(e){return l.width+Qe-e.xPente+Ef(e)+10}function Tf(e){const t=l.dlLab;l.dlPhase="none",l.dlLock=!1,l.dlLab=null,K$(),l.dlPlan=null,l.dlBoule=0,l.dlEchelle=1,l.dlDebris=[],l.dlVx=0,l.dlVy=0,l.dlChrono=0,l.dlChronoMax=0,l.dlCompte++,pf(l,"dl"),l.spawnTimer=Math.max(l.spawnTimer,60),l.lookX=1,l.lookY=0,(!e||!t)&&(l.birdX=l.width/3,l.birdY=l.height/2,l.rebuildT=XA,l.invulnTimer=90)}function qq(e){(l.dlBoule>0||_q(l.dlS,ax(rl(e),l.currentSpeed))<=ee.mue+ee.roulade||Tq(e,l.birdX-l.dlS,Se))&&Ak()}function _q(e,t){let n=0;for(;e>0&&n<1e4;)e=cx(e,t),n++;return n}function Ak(){const e=l.dlBoule+1/ee.mue;l.dlBoule=e>1-1e-9?1:e}function Iq(){return Se+(va()-Se)*l.dlBoule}function Oq(e,t,n,o,r,s){const i=[],a=Math.max(o-n,r-n-3*s),c=Math.min(e.xEntree+e.cote*.5,r-n+3*s),u=d=>d>=e.xBouche?e.milieu-e.g:Cf(e,t,d),f=d=>d>=e.xBouche?e.milieu+e.g:Lf(e,t,d);for(let d=a;d<c;d+=2){const h=Math.min(d+2,c);i.push([d+n,u(d),h+n,u(h)]),i.push([d+n,f(d),h+n,f(h)])}return i.push([o,-t,o,2*t]),i}function Uq(e,t,n,o,r,s,i,a){const c={...r};c.vx=(c.vx+s*ee.elan)*(1-ee.frottement),c.vy=(c.vy+i*ee.elan)*(1-ee.frottement);const u=Math.hypot(c.vx,c.vy);u>ee.vMax&&(c.vx*=ee.vMax/u,c.vy*=ee.vMax/u);const f=([d,h])=>{const p=c.vx*d+c.vy*h;p>=0||(c.vx-=(1+ee.rebond)*p*d,c.vy-=(1+ee.rebond)*p*h)};for(let d=0;d<2;d++){c.x+=c.vx/2,c.y+=c.vy/2;for(const[v,M,b,w]of Oq(e,t,n,o,c.x,a)){const A=gk(c,a,v,M,b,w);A&&f(A)}const[h,p]=vk(e,t,n,o,c.x,c.y,a),m=h-c.x,g=p-c.y,y=Math.hypot(m,g);y>1e-9&&f([m/y,g/y]),c.x=h,c.y=p}return c}function Qq(e,t,n,o){const r=l.birdX,s=l.birdY;qq(e);const i=Iq();if(l.dlBoule>0){const a=o>1?1/o:1,c=Uq(e,l.height,l.dlS,l.dlXG,{x:r,y:s,vx:l.dlVx,vy:l.dlVy},t*a,n*a,i);l.birdX=c.x,l.birdY=c.y,l.dlVx=c.vx,l.dlVy=c.vy,l.dlRot=wp(l.dlRot,c.x-r,c.y-s,ee.boule);return}if(o>.001){const a=Ws*Math.min(1,o);l.birdX+=t/o*a,l.birdY+=n/o*a}[l.birdX,l.birdY]=vk(e,l.height,l.dlS,l.dlXG,l.birdX,l.birdY,i),l.dlVx=l.birdX-r,l.dlVy=l.birdY-s}function Nq(e,t,n){if(l.dlPhase==="none"){!l.injecting&&!Rb(l)&&(l.dlTimer--,l.dlTimer<=0&&Rq());return}if(l.dlPeurT++,l.dlPhase==="calme"){$q();return}const o=l.dlPlan,r=l.dlLab;if(!o||!r){Tf(!1);return}l.dlT++;const s=l.dlT;if(l.dlPhase==="arrivee"){l.dlS=cx(l.dlS,ax(rl(o),l.currentSpeed));const i=1-l.dlS/rl(o);l.dlXG=-Qe+(Bq(o)+Qe)*i,Qq(o,e,t,n),l.dlS<=0&&(l.birdX=Math.max(l.birdX,o.xEntree),l.dlPhase="jeu",l.dlT=0,l.dlJeuT=0,l.dlBoule=Math.max(l.dlBoule,1/ee.mue));return}if(l.dlJeuT++,l.dlPhase==="jeu"){Ak(),l.dlChrono=Math.max(0,l.dlChrono-1);const i=n>1?1/n:1,a=l.birdX,c=l.birdY,u=Eq(r,{x:a,y:c,vx:l.dlVx,vy:l.dlVy},e*i,t*i,Sf(),l.dlJeuT);if(l.birdX=u.x,l.birdY=u.y,l.dlVx=u.vx,l.dlVy=u.vy,l.dlRot=wp(l.dlRot,u.x-a,u.y-c,ee.boule),Sq(r,l.birdX,l.birdY)){const d=Math.ceil(l.dlChrono/60)*ee.prime;l.souffle+=d,d>0&&l.floats.push({x:l.birdX,y:l.birdY-16,t:`◇ +${d}`,life:60,col:""}),l.dlPhase="porte",l.dlT=0,l.dlVx=0,l.dlVy=0}else l.dlChrono<=0&&(l.dlPhase="effondre",l.dlT=0,l.dlVx=0,l.dlVy=0);return}if(l.dlPhase==="porte"){const[i,a]=Ma(r,r.sortie);l.birdX+=(i-l.birdX)*.25,l.birdY+=(a-l.birdY)*.25,l.dlEchelle=1-jo((s/ee.porte-.05)/.4),s>=ee.porte&&(l.dlPhase="teleporte",l.dlT=0,l.dlBoule=1,l.dlEchelle=0,l.birdX=i,l.birdY=a,Vq(r));return}if(l.dlPhase==="teleporte"){Jq(r,s);return}jq(s)}function jq(e){const t=Zo;if(e===t.detache&&(Gb()||(l.lives--,l.lives>0&&l.coups++),VB(l.lives<=0,l.birdX)),!(e<t.detache||l.lives>0)){lx(e),e>=t.finPartie&&(l.lives=0,Xr(),Tf(!1),Ai.onDeath());return}e>=t.detache&&!ne()&&l.porteur?Gq(e):zq(e)}function Gq(e){const t=Zo,n=l.porteur;if(!n)return;const{width:o,height:r}=l;for(;n.t<e;)o8(n,o,r);if(e<t.accroche){lx(e);return}const[s,i]=NB(n,o,r);e>t.accroche&&(l.dlRot=wp(l.dlRot,s-l.birdX,i-l.birdY,ee.boule)),l.birdX=s,l.birdY=i,l.dlVy=0,l.dlEchelle=i>r+ee.boule*3?0:1,e>=_s.mue&&(l.dlBoule=Math.max(0,1-(e-_s.mue)/t.formation)),e>=_s.mueFin&&(l.lookX=0,l.lookY=-1),e>=_s.vol&&Tf(!0)}function zq(e){const t=Zo.repli;if(e<t.remonte){lx(e);return}l.dlEchelle=1,ap(),e>=t.mue&&(l.dlBoule=Math.max(0,1-(e-t.mue)/(t.fin-t.mue))),e>=t.fin&&Tf(!0)}function lx(e){e<=ee.effondre||l.dlEchelle===0||(l.dlVy+=.28,l.birdY+=l.dlVy,l.birdY>l.height+ee.boule*3&&(l.dlEchelle=0,l.dlVy=0))}function Vq(e){const t=Sf(),n=l.dlJeuT,o=e.ploie;l.dlDebris=[...Gh(e,t,n).map((r,s)=>W3(r,e.contour[s].chute)),...e.murs.map(r=>W3(wa(r.base,r.graine,t,n,o,10),r.graine))]}function Jq(e,t){const n=ee.sortie,o=xk(e,l.height,t),r=o?.ici?{x:o.x,y:o.y,r:o.r+Qe+.5}:null;for(const a of l.dlDebris)hq(a,r);l.dlDebris=l.dlDebris.filter(a=>a.y<l.height+400);const s=na(e)+6,i=l.height/2;if(t<n.crache)l.dlEchelle=0,t>=n.revient&&(l.birdX=s,l.birdY=i);else if(t<n.mue){const a=Q((t-n.crache)/(n.atterrit-n.crache),0,1),c=s+n.portee*(1-(1-a)**3);let u=i-n.hauteur*Math.sin(Math.PI*a);t>=n.atterrit&&(u-=4*Math.sin(Math.PI*(t-n.atterrit)/(n.mue-n.atterrit))),l.dlRot=wp(l.dlRot,c-l.birdX,0,ee.boule),l.birdX=c,l.birdY=u,l.dlEchelle=.35+.65*(1-(1-Q(a/.35,0,1))**3)}else l.birdX=s+n.portee,l.birdY=i,l.dlEchelle=1,l.dlBoule=Math.max(0,1-(t-n.mue)/(n.fin-n.mue));t>=n.fin&&Tf(!0)}const Ap=-1,kk=-2,K3=new WeakMap;function ui(e,t){return e.arcs?.[t]??[e.poly[t],e.poly[(t+1)%e.poly.length]]}function Wq(e){if(e.length>2)return e[Math.floor(e.length/2)];const[t,n]=e;return[(t[0]+n[0])/2,(t[1]+n[1])/2]}const pd=(e,t)=>Math.abs(e[0]-t[0])<.01&&Math.abs(e[1]-t[1])<.01;function Hq(e,[t,n]){let o=1/0;for(let r=1;r<e.length;r++){const[s,i]=e[r-1],[a,c]=e[r],[u,f]=kf(s,i,a,c,t,n);o=Math.min(o,Math.hypot(u-t,f-n))}return o}function Yq(e,t){const n=t[0],o=t[t.length-1],r=Wq(t);for(const a of rk(e.seauxMurs,r[0],r[1])){const c=e.murs[a].base,u=c[0],f=c[c.length-1];if(pd(u,n)&&pd(f,o)||pd(u,o)&&pd(f,n))return a}let s=kk,i=.05;return e.contour.forEach((a,c)=>{const u=Hq(a.base,r);u<i&&(i=u,s=e.murs.length+c)}),s}function Xq(e,t){const n=xp(e),o=Math.min(t,n/4),r=a=>{let c=a;for(let u=1;u<e.length;u++){const[f,d]=e[u-1],[h,p]=e[u],m=Math.hypot(h-f,p-d);if(c<=m||u===e.length-1){const g=m>0?c/m:0;return[f+(h-f)*g,d+(p-d)*g]}c-=m}return e[0]},s=[r(o)];let i=0;for(let a=1;a<e.length-1;a++){const[c,u]=e[a-1],[f,d]=e[a];i+=Math.hypot(f-c,d-u),i>o&&i<n-o&&s.push(e[a])}return s.push(r(n-o)),s}function Ck(e,t){const n=[];for(let o=0;o<e.poly.length;o++){const r=ui(e,o);for(let s=1;s<r.length;s++){const[i,a]=r[s-1],[c,u]=r[s];i<=t!=c<=t&&n.push({k:o,y:a+(u-a)*(t-i)/(c-i)})}}return n.sort((o,r)=>o.y-r.y)}function Lk(e,t,n,o){const r=Ck(e,t);let s=null;for(let i=0;i+1<r.length&&(s=[r[i],r[i+1]],!(n<=s[1].y+o));i+=2);return s}function Ek(e,t){for(let r=1;r<e.length;r++){const[s,i]=e[r-1],[a,c]=e[r];if(s<=t!=a<=t)return i+(c-i)*(t-s)/(a-s)}const n=e[0],o=e[e.length-1];return Math.abs(n[0]-t)<=Math.abs(o[0]-t)?n[1]:o[1]}function Sk(e){let t=1/0,n=-1/0;for(const[o]of e)t=Math.min(t,o),n=Math.max(n,o);return[t,n]}function Z3(e,t,n){const o=ui(e,t);return n*(o[o.length-1][0]-o[0][0])<-1e-9}const Kq=.7;function e5(e,t,n){const o=ui(e,t),[r,s]=o[0],[i,a]=o[o.length-1];return((n<0?r<i:r>i)?a-s:s-a)>Kq*Math.abs(i-r)}function Df(e){const t=K3.get(e);if(t)return t;const{cases:n,ouvert:o}=e,r=n.length,s=e.murs.map(u=>({base:u.base,graine:u.graine,rang:u.rang,bord:!1,n:10}));for(const u of e.contour)s.push({base:u.base,graine:u.graine,rang:0,bord:!0,n:Math.ceil(xp(u.base)/4)});const i=e.boite,a={traits:s,bords:[],sens:new Int8Array(r),gauche:new Float64Array(r),droite:new Float64Array(r),couches:[],debout:[],impasses:[],droit:e.tour.every(([u,f])=>(u===i.x0||u===i.x1)&&(f===i.y0||f===i.y1))};n.forEach((u,f)=>{const d=u.poly.length,h=new Int32Array(d);for(let v=0;v<d;v++)h[v]=o[f]&1<<v?Ap:Yq(e,ui(u,v));a.bords.push(h);const p=u.fin??u.poly;let m=0;p.forEach(([v,M],b)=>{const[w,A]=p[(b+1)%p.length];m+=v*A-w*M}),a.sens[f]=m>=0?1:-1;const[g,,y]=Uu(p);a.gauche[f]=g,a.droite[f]=y});const c=u=>{const[f,d]=u[0],[h,p]=u[u.length-1];return Math.abs(p-d)<=Math.abs(h-f)};return e.murs.forEach((u,f)=>(c(u.base)?a.couches:a.debout).push(s[f])),e.contour.forEach((u,f)=>{const d=s[e.murs.length+f],[h,p]=u.base[0],[m,g]=u.base[u.base.length-1],y=u.rebours?h-m:m-h,v=u.rebours?p-g:g-p;Math.abs(v)<=Math.abs(y)?y>0&&a.couches.push(d):v>0&&a.debout.push(d)}),n.forEach((u,f)=>{const d=o[f];if(!d||d&d-1||f===e.entree||f===e.sortie)return;const h=Lk(u,u.x,u.y,0);if(!h)return;const p=a.bords[f]?.[h[1].k];p<0||a.impasses.push({i:f,t:s[p],sol:Xq(ui(u,h[1].k),1.5),yc:h[1].y})}),K3.set(e,a),a}function Bf(){return l.dlPhase==="teleporte"?l.dlT:l.dlPhase==="effondre"?Math.max(0,l.dlT-ee.effondre):0}function t5(){const e=l.dlPlan;if(!e||!l.dlLab)return!1;switch(l.dlPhase){case"arrivee":return Pf(e)>0;case"jeu":case"porte":return!0;case"effondre":return Bf()===0;default:return!1}}function kp(){const e=l.dlPlan;if(!e||!l.dlLab)return 0;switch(l.dlPhase){case"arrivee":return jo(Pf(e));case"jeu":case"porte":return 1;case"teleporte":case"effondre":return 1-jo(Bf()/(hn.retombee*60));default:return 0}}function Zq(){const e=l.dlLab,t=kp();if(!e||t<=0)return null;const n=l.dlPhase==="arrivee"?l.dlS:0,o=e.boite,r=o.x0+n,s=o.x1+n,{y0:i,y1:a}=o,{droit:c}=Df(e),u=e.tour;return{x0:r,y0:i,x1:s,y1:a,k:t,dedans:(f,d,h)=>f>r&&f<s&&d>i&&d<a+h&&(c||A0(u,f-n,d)||A0(u,f-n,d-h))}}const md=0,fg=1,gu=2,Ic=3,Ho=hn.gouttes*2,e_=169,n5=1.2,t_=.035;function Pk(e){let t=e|0;return()=>{t=t+1831565813|0;let n=Math.imul(t^t>>>15,1|t);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}}const Tk=(()=>{const e=Pk(53);return Array.from({length:Ho},()=>({l:4+e()*5,v:e()}))})();function n_(){return{lab:null,alea:Pk(4321),x:new Float32Array(Ho),y:new Float32Array(Ho),al:new Float32Array(Ho),mode:new Uint8Array(Ho).fill(Ic),dir:new Int8Array(Ho),cible:new Float32Array(Ho),ici:new Int16Array(Ho),bord:new Int16Array(Ho)}}function Dk(e){return Math.min(Ho,Math.round(hn.gouttes*e.cases.length/e_))}function Bk(e,t,n,o){return wa(e.base,e.graine,t,n,o,e.n)}function Rk(e,t,n,o,r,s,i){const[a,c]=e.base[0],[u,f]=e.base[e.base.length-1],d=e.base.length===2&&c===f;if(o<=0)return d?c:n;let h=i.get(e);if(h||(h=Bk(e,o,r,s),i.set(e,h)),d){const g=h.length-1,y=Math.max(0,Math.min(1,(t-a)/(u-a)))*g,v=Math.min(g-1,Math.floor(y)),M=h[v][1],b=h[v+1][1];return M+(b-M)*(y-v)}let p=NaN,m=1/0;for(let g=1;g<h.length;g++){const[y,v]=h[g-1],[M,b]=h[g];if(y<=t==M<=t)continue;const w=v+(b-v)*(t-y)/(M-y);Math.abs(w-n)<m&&(m=Math.abs(w-n),p=w)}return m<1/0?p:Ek(h,t)}function Fk(e,t,n,o,r){const s=e.cases[n],i=t.sens[n],a=s.poly.length,c=(o+(r<0?i:-i)+a)%a;if(Z3(s,c,i))return{i:n,k:c,passe:!1};if(t.bords[n]?.[c]!==Ap)return null;const u=s.nb[c],f=e.cases[u],d=t.sens[u],h=f.poly.length,p=(f.nb.indexOf(n)+(r<0?d:-d)+h)%h;return Z3(f,p,d)?{i:u,k:p,passe:!0}:null}function o_(e,t,n,o,r){const s=e.cases.length*4+8,i=g=>{if(e5(e.cases[n],o,g))return null;let y={i:n,k:o},v=0;for(let M=0;M<s;M++){const b=Fk(e,t,y.i,y.k,g);if(!b)return null;const w=e.cases[b.i];if(e5(w,b.k,g))return null;b.passe&&v++;const A=t.bords[b.i]?.[b.k];if(A===Ap)return{d:v,ligne:ui(w,b.k)};if(A===kk)return null;y=b}return null},a=i(-1),c=i(1);if(!a&&!c)return null;const u=!!a&&(!c||a.d<c.d||a.d===c.d&&r()<.5),f=u?a:c,[d,h]=r_(f.ligne,u?-1:1),p=h-d,m=Math.min(4,p/4);return{dir:u?-1:1,x:d+m+r()*(p-2*m)}}const o5=1.5;function r_(e,t){const[n,o]=Sk(e),r=e[0][0]<e[e.length-1][0]==t>0?e:[...e].reverse(),[s,i]=r[0];let a=s;for(let c=1;c<r.length;c++){const[u,f]=r[c-1],[d,h]=r[c];if(h>=i-o5){a=d;continue}a=f===h?u:u+(d-u)*(i-o5-f)/(h-f);break}return t>0?[s,Math.min(o,Math.max(s,a))]:[Math.max(n,Math.min(s,a)),s]}function r5(e){e.lab=null,e.mode.fill(Ic),e.al.fill(0)}function s_(e){const t=l.dlLab;if(!t){e.lab&&r5(e);return}e.lab!==t&&(r5(e),e.lab=t);const n=kp(),o=Bf()>0,r=Df(t),{cases:s}=t,i=Dk(t),a=Sf(),c=l.dlJeuT,u=t.ploie,f=u+2,d=new Map,h=(p,m,g)=>Rk(r.traits[p],m,g,a,c,u,d);for(let p=0;p<i;p++){const m=e.mode[p],y=(1+Tk[p].v*.8)*hn.chute;if(m===Ic){if(n<=0||o||e.alea()>t_)continue;const M=Math.floor(e.alea()*s.length),b=r.gauche[M],w=r.droite[M]-b,A=Math.min(3,w/4),C=b+A+e.alea()*(w-2*A),E=Ck(s[M],C)[0];if(!E)continue;const L=r.bords[M]?.[E.k];e.ici[p]=M,e.x[p]=C,e.y[p]=(L>=0?h(L,C,E.y):E.y)+2,e.mode[p]=md,e.al[p]=0;continue}const v=e.ici[p];if(o){const M=e.al[p]-.03;e.y[p]=e.y[p]+y,e.al[p]=Math.max(0,M),e.mode[p]=M<=0?Ic:md;continue}if(m===md){const M=e.x[p];let b=e.y[p]+y;const w=Lk(s[v],M,e.y[p],f)?.[1];if(!w)e.mode[p]=gu;else{const A=r.bords[v]?.[w.k];if(A>=0){const C=h(A,M,w.y)-n5;if(b>=C){b=C;const E=o_(t,r,v,w.k,e.alea);E?(e.mode[p]=fg,e.dir[p]=E.dir,e.cible[p]=E.x,e.bord[p]=w.k):e.mode[p]=gu}}else b>=w.y&&(A===Ap?e.ici[p]=s[v].nb[w.k]:e.mode[p]=gu)}e.y[p]=b,e.al[p]=Math.min(1,e.al[p]+.08)}else if(m===fg){const M=e.dir[p],b=e.x[p]+M*hn.glisse;let w=v,A=e.bord[p],C=!1;for(let E=0;E<32;E++){const[L,S]=Sk(ui(s[w],A));if(M<0?b>=L:b<S)break;const P=Fk(t,r,w,A,M);if(!P){C=!0;break}w=P.i,A=P.k}if(e.ici[p]=w,e.bord[p]=A,e.x[p]=b,C)e.mode[p]=gu;else{const E=r.bords[w]?.[A];E>=0&&(e.y[p]=h(E,b,Ek(ui(s[w],A),b))-n5);const L=e.cible[p];(M>0?b>=L:b<=L)&&(e.mode[p]=md)}e.al[p]=Math.min(1,e.al[p]+.08)}else{const M=e.al[p]-.05;e.al[p]=Math.max(0,M),M<=0&&(e.mode[p]=Ic)}}}function i_(e){const t=l.dlPhase==="arrivee";return{arrive:t,f:t?Pf(e):1,s:t?l.dlS:0,tau:Bf(),mol:Sf(),q:l.dlJeuT,reduit:ne()}}const s5=14;function a_(e,t){const[n,o]=e[0];if(e.length===2){const[i,a]=e[1];return[[n,o],[n+(i-n)*t,o+(a-o)*t]]}if(t>=1)return[...e];let r=t*xp(e);const s=[[n,o]];for(let i=1;i<e.length;i++){const[a,c]=e[i-1],[u,f]=e[i],d=Math.hypot(u-a,f-c);if(r<=d){const h=d>0?r/d:0;return s.push([a+(u-a)*h,c+(f-c)*h]),s}s.push([u,f]),r-=d}return s}function c_(e,t){const n=Df(e),o=e.ploie,r=s=>{const i=[];for(const a of s){if(t.arrive){const d=a.bord||t.reduit?1:Mk(t.f,a.rang);d>.001&&i.push(a_(a.base,d));continue}const c=Bk(a,t.mol,t.q,o);if(t.tau<=0){i.push(c);continue}const u=.5*.3*(.75+.5*a.graine)*t.tau*t.tau,f=s5*(1-Math.exp(-u/s5));i.push(c.map(([d,h])=>[d,h+f]))}return i};return{couches:r(n.couches),debout:r(n.debout)}}const $k=5;function l_(e,t,n,o){const r=Df(e),s=new Map;return r.impasses.map(({i,t:a,sol:c,yc:u})=>{const f=e.cases[i],d=t.tau>0?u:Rk(a,f.x,u,t.mol,t.q,e.ploie,s),h=t.reduit?1:1+hn.respire*.35*Math.sin(n*.021+i*1.7),p=hn.brumeHaut*e.cote*h*(1-o/$k),m=d-u;return[...c.map(([g,y])=>[g,y+m]),...[...c].reverse().map(([g,y])=>[g,y+m-p])]})}function u_(e,t){if(t.tau>0){const n=e.boite,o=(n.x0+n.x1)/2,r=(n.y0+n.y1)/2,s=n.x1-n.x0,i=n.y1-n.y0;return[-7,-2.5,2.5,7].map(a=>{const c=(s-2*a)/s,u=(i-2*a)/i;return e.tour.map(([f,d])=>[o+(f-o)*c,r+(d-r)*u])})}return t.arrive?[e.tour.map(([n,o])=>[n+t.s,o])]:[bk(e,t.mol,t.q)]}const gn=16,qm=8,_m=4;let kr=null;function f_(e,t){if(!kr){const n=document.createElement("canvas"),o=n.getContext("2d");if(!o)return null;kr={c:n,x:o}}return(kr.c.width!==e||kr.c.height!==t)&&(kr.c.width=e,kr.c.height=t),kr.x}function eu(e,t,n=0,o=0){e.beginPath();for(const r of t){const[s,i]=r[0];e.moveTo(s+n,i+o);for(let a=1;a<r.length;a++){const[c,u]=r[a];e.lineTo(c+n,u+o)}}}function d_(e,t){const n=l.dlLab,o=l.dlPlan,r=kp();if(!n||!o||r<=.001)return;const s=Df(n),i=i_(o),{arrive:a,tau:c,reduit:u}=i,{x0:f,y0:d}=n.boite,h=n.boite.x1-f,p=n.boite.y1-d,{ox:m,oy:g}=t,y=!a&&c<=0?bk(n,i.mol,i.q):null;e.fillStyle=t.ciel,e.globalAlpha=c>0?1-Math.pow(1-r,.25):r;for(const B of y?[y]:u_(n,i))eu(e,[B],m,g),e.fill();e.globalAlpha=1;const v=c>0?jo(c/(hn.retombee*60)):0,M=u?1:1+(hn.resserre-1)*(1-r),b=hn.portee*n.cote*(a?M:1)*(1+1.2*v),w=a?.35+.65*r:1-v,A=2/hn.flou,C=Math.ceil((h+2*gn)*A),E=Math.ceil((p+2*gn)*A),L=f_(C,E);if(!L||!kr)return;L.setTransform(1,0,0,1,0,0),L.globalCompositeOperation="source-over",L.globalAlpha=1,L.clearRect(0,0,C,E),L.setTransform(A,0,0,A,(gn-f)*A,(gn-d)*A);const S=s.droit||c>0?null:y??n.tour;S&&(L.save(),eu(L,[S]),L.clip()),L.strokeStyle="#000",L.fillStyle="#000",L.lineCap="butt",L.lineJoin="round";const{couches:P,debout:T}=c_(n,i);for(let B=0;B<qm;B++){const R=(B+1)*b/qm;L.globalAlpha=.04+.42*(1-B/qm),L.lineWidth=R,eu(L,P,0,R/2),L.stroke()}for(let B=0;B<_m;B++){const R=(B+1)*b*.5/_m;L.globalAlpha=(.06+.5*(1-B/_m))*hn.debout,L.lineWidth=R,eu(L,T,-R/2,0),L.stroke()}for(let B=0;B<$k;B++)L.globalAlpha=hn.brume*.24*(a?r:1),eu(L,l_(n,i,t.image,B)),L.fill();S&&L.restore();const F=L.createLinearGradient(0,d,0,d+p);t.teintes.forEach((B,R)=>F.addColorStop(R/Math.max(1,t.teintes.length-1),B)),L.globalCompositeOperation="source-in",L.globalAlpha=1,L.fillStyle=F,L.fillRect(f-gn,d-gn,h+2*gn,p+2*gn),e.globalAlpha=w,e.drawImage(kr.c,0,0,(h+2*gn)*A,(p+2*gn)*A,m+f-gn+i.s,g+d-gn,h+2*gn,p+2*gn),e.globalAlpha=1}function h_(e,t,n,o,r){const s=t.lab;if(!s)return;const a=Bf()>0?1:kp();if(a<=0)return;const c=Dk(s),u=n+(l.dlPhase==="arrivee"?l.dlS:0);e.lineCap="round",e.lineWidth=.7;const f=10;for(let d=1;d<=f;d++){let h=!0;e.beginPath();for(let p=0;p<c;p++){const m=t.al[p];if(t.mode[p]===Ic||m<=.01||Math.ceil(m*f)!==d)continue;const g=t.x[p]+u,y=t.y[p]+o,v=Tk[p].l;e.moveTo(g,y),t.mode[p]===fg?e.lineTo(g-t.dir[p]*v*.8,y):t.mode[p]===gu?e.lineTo(g+.5,y):e.lineTo(g,y-v),h=!1}h||(e.strokeStyle=r(hn.encreGouttes*a*d/f),e.stroke())}}const p_=2026,m_=7e3,g_=2200,gd=1500,i5=10,Oc=.4,y_=2,b_=8e6;function x_(e,t,n){return n*Oc+n*.45+Math.sin(e/t*Math.PI*2)*n*.35}function v_(e,t,n){const o=e*2*t*(1+2*Oc),r=Math.min(y_,Math.max(1,n));return o>0?Math.min(r,Math.sqrt(b_/o)):r}function*M_(e,t,n,o){const r=Math.max(1,t*2),s=n*(1+2*Oc),i=v_(t,n,o),a=document.createElement("canvas");a.width=Math.max(1,Math.round(r*i)),a.height=Math.max(1,Math.round(s*i));const c=a.getContext("2d");if(!c)return null;c.scale(i,i);const u=qa(p_),f=()=>(u()+u()+u()+u()-2)/2;c.fillStyle=Ht.fond,c.fillRect(0,0,r,s);const d=(M,b,w,A,C)=>{for(const E of[0,-s,s])if(!(E&&(b+E+w<=0||b+E-w>=s)))for(const L of[-r,0,r]){const S=c.createRadialGradient(M+L,b+E,0,M+L,b+E,w);S.addColorStop(0,`rgba(${A},${C})`),S.addColorStop(1,`rgba(${A},0)`),c.fillStyle=S,c.fillRect(M+L-w,b+E-w,2*w,2*w)}},h=M=>x_(M,r,n);for(let M=0;M<6;M++)d(u()*r,u()*s,(.2+u()*.3)*n,u()<.5?Ht.nebuleuses[0]:Ht.nebuleuses[1],.12);yield;for(let M=0;M<90;M++){const b=u()*r;d(b,h(b)+f()*n*.12,(.1+u()*.2)*n,u()<.7?Ht.lueurs[0]:Ht.lueurs[1],.07),M%i5===i5-1&&(yield)}for(let M=0;M<m_;M++){const b=u()*r,w=h(b)+f()*n*.16;c.fillStyle=`rgba(${u()<.8?Ht.etoiles[0]:Ht.etoiles[1]},${.25+u()*.6})`,c.fillRect(b,w,u()<.94?.8:1.5,u()<.94?.8:1.5),M%gd===gd-1&&(yield)}for(let M=0;M<40;M++){const b=u()*r;d(b,h(b)+f()*n*.04,(.04+u()*.08)*n,Ht.poussiere,.5)}yield;for(let M=0;M<g_;M++){c.fillStyle=`rgba(${Ht.etoiles[0]},${.2+u()*.55})`;const b=u()<.92?.8:1.6;c.fillRect(u()*r,u()*s,b,b),M%gd===gd-1&&(yield)}const p=r*.3,m=n*Oc+n*.22,g=n*.07;c.beginPath(),c.arc(p,m,g,0,Math.PI*2),c.fillStyle=Ht.planete,c.fill();const y=c.createRadialGradient(p+g*.5,m-g*.3,g*.2,p+g*.2,m,g*1.3);y.addColorStop(0,`rgba(${Ht.fondRgb.join(",")},0)`),y.addColorStop(1,`rgba(${Ht.fondRgb.join(",")},0.85)`),c.fillStyle=y,c.fill();const v=e.createPattern(a,"repeat");return v?{motif:v,periode:r,marge:n*Oc,densite:i}:null}const dg=375,w_=(e,t,n)=>e+(t-e)*n,A_=(e,t)=>(e%t+t)%t,zh=4;function qk(){return{debut:Ne,fin:Qr()}}const k_=Array.from({length:zh},qk);function ux(e){return k_[e]??qk()}function C_(e,t){const{debut:n,fin:o}=ux(e);return Math.max(0,Math.min(1,(t-n)/(o-n)))}function L_(e,t){return t>=ux(e).fin}function _k(e,t){if(!e.length)return 0;const n=Math.max(0,Math.min(e.length-1,Math.floor(t)));return e[n]}function E_(e,t,n,o,r){return r.vit[e]*(n.d0+_k(o,t))/n.s0}function S_(e,t,n){const o=e.cretes[t],r=A_(n,e.periode[t])/2,s=Math.min(o.length-2,Math.floor(r));return w_(o[s],o[s+1],r-s)}function P_(e,t){let n=1/0;for(const o of e.cretes[t])n=Math.min(n,o);return n}function _l(e){const t=e.y+e.h*U.horizon,n=e.y+e.h*U.bas,o=U.profondeur;return{cx:e.x+e.w/2,cy:t,f:(n-t)*o/(1-U.boule),zb:o}}function Im(e,t){const n=(t-e.za)/U.longueur;return[e.xa+(e.xb-e.xa)*n,e.ya+(e.yb-e.ya)*n]}function T_(e,t){const n=U.longueur,o=Math.floor((e+U.proche)/n-1)+1,r=Math.ceil((e+U.loin)/n),s=new Float64Array(r-o+2),i=new Float64Array(r-o+2);if(t){const{table:u}=t,f=e+U.profondeur,d=A6({avance:e}),h=D2(u,d),p=kh(u,d),m=Math.max(o,Math.min(r,Math.floor(f/n))),g=b=>b*n+n/2-U.entree,y=b=>ar.courbe*(D2(u,g(b))-h),v=b=>ar.courbe*(kh(u,g(b))-p),M=b=>b-o;s[M(m)]=-y(m)*(f-m*n),i[M(m)]=-v(m)*(f-m*n);for(let b=m+1;b<=r+1;b++)s[M(b)]=s[M(b-1)]+y(b-1)*n,i[M(b)]=i[M(b-1)]+v(b-1)*n;for(let b=m-1;b>=o;b--)s[M(b)]=s[M(b+1)]-y(b)*n,i[M(b)]=i[M(b+1)]-v(b)*n}const a=t?t.fin+1:1/0,c=[];for(let u=r;u>=o;u--){if(u*n>a)continue;const f=u*n-e,d=Math.max(U.proche,f),h=Math.min(U.loin,f+n);if(h<=d)continue;const p=Math.pow(Math.max(0,1-(d+h)/2/U.loin),1.2),m=u-o;c.push({k:u,z0:d,z1:h,fondu:p,za:f,xa:s[m],xb:s[m+1],ya:i[m],yb:i[m+1]})}return c}function D_(e,t){const n=A6(e),o=-(D2(e.table,n)/(Math.PI/2)*t.w*ar.glisse),r=kh(e.table,n)/(Math.PI/4)*t.h*ar.leve*ar.glisse,s=Oc*t.h;return{x:o,y:Math.max(-s,Math.min(s,r))}}function Cp(e){return e.sortie<0?0:Math.min(1,e.sortie*j/xe.blanc)}function Ik(e,t){const n=-Math.PI/2+e.roulis,o=e.chute>=0?e.chute*j:0,r=E6(e)+2.4*o*o;return{x:t.cx+t.f*r*Math.cos(n)/t.zb,y:t.cy-t.f*r*Math.sin(n)/t.zb,r:t.f*U.boule/t.zb}}function B_(e,t=!1){return e.chute>=0?Math.max(0,1-1.8*e.chute*j):e.grace>0&&!e.immortel?t?.5:Math.floor(e.grace/6)%2?.3:1:1}const He=(e,t)=>`rgba(${e.join(",")},${t})`,a5=4,c5=.03,tu=3,R_=.012,hg=(e,t)=>(e%t+t)%t,Kr=10.5,fx=1.6,Ok=e=>[parseInt(e.slice(1,3),16),parseInt(e.slice(3,5),16),parseInt(e.slice(5,7),16)],dx=Ok(J),Ii=Ok(Ie),F_=dx.map((e,t)=>Math.round(e+(Ii[t]-e)*.42)),$_=dx.map((e,t)=>Math.round(e+(Ii[t]-e)*.21));function Uk(e,t,n,o,r){const s=ne(),{dx:i,dy:a}=r.contact;e.save(),e.translate(t,n);{const y=Math.atan2(a,i);e.translate(i*o,a*o),e.rotate(y),e.scale(1-Ot.ecrase,1+Ot.ecrase*.5),e.rotate(-y),e.translate(-i*o,-a*o)}const c=y=>{e.fillStyle=y,e.beginPath(),e.arc(0,0,o,0,Math.PI*2),e.fill()};c(J);let u=e.createRadialGradient(-.38*o,-.42*o,0,-.2*o,-.2*o,o*1.25);u.addColorStop(0,He(F_,.85*Ot.volume)),u.addColorStop(.45,He($_,.5*Ot.volume)),u.addColorStop(1,He(dx,0)),c(u);const f=s?1:3;e.lineCap="round";for(let y=0;y<f;y++){const v=y?VT(r.balle,r.w,j*Ot.flou*y):r.balle,M=Ot.couture.force*(y?.4:1)/(f>1?1.25:1);WT(v,o).forEach((b,w)=>{if(b.length){e.lineWidth=Ot.couture.large*o*[.55,.8,1][w],e.strokeStyle=He(Ii,M*[.35,.7,1][w]),e.beginPath();for(let A=0;A+3<b.length;A+=4)e.moveTo(b[A],b[A+1]),e.lineTo(b[A+2],b[A+3]);e.stroke()}})}u=e.createRadialGradient(-.12*o,-.14*o,o*.45,0,0,o*1.02),u.addColorStop(0,He(U.sombre,0)),u.addColorStop(1,He(U.sombre,.85*Ot.bord)),c(u);const d=i*o*1.55,h=a*o*1.55;u=e.createRadialGradient(d,h,o*.62,d,h,o*1.05),u.addColorStop(0,He(U.lumiere,.55*Ot.verre)),u.addColorStop(1,He(U.lumiere,0)),c(u);const p=-.4*o,m=-.45*o;u=e.createRadialGradient(p,m,0,p,m,.42*o),u.addColorStop(0,He(Ii,.35*Ot.reflet)),u.addColorStop(1,He(Ii,0)),c(u),u=e.createRadialGradient(p,m,0,p,m,.12*o),u.addColorStop(0,He(Ii,.9*Ot.reflet)),u.addColorStop(1,He(Ii,0)),c(u);const g=r.liseA??1;if(g>.004){const y=e.globalAlpha;e.globalAlpha=y*g,e.beginPath(),e.arc(0,0,o,0,Math.PI*2),e.lineWidth=fx,e.strokeStyle=r.lisere,e.stroke(),e.globalAlpha=y}e.restore()}function q_(e,t,n=!1){if(n)return{x:0,y:0};const{dx:o,dy:r}=u6(e.roulis),s=w6(e)%1*U.longueur/e.vitesse,i=Math.max(0,1-9*s),a=Ot.cahots*t*Math.sin(Math.PI*i),c=Ot.tremble*t*e.peur;return{x:-o*a+c*Math.sin(e.age*1.9),y:-r*a+c*Math.cos(e.age*2.3)}}function __(e,t,n){return new DOMMatrix().translateSelf(t.x+hg(n.x,e.periode),t.y-e.marge+n.y).scaleSelf(1/e.densite,1/e.densite)}function I_(e,t,n,o=Ie){const r=Cp(t);if(r<=0)return;const s=e.globalAlpha;e.globalAlpha=s*r,e.fillStyle=o,e.fillRect(n.x,n.y,n.w,n.h),e.globalAlpha=s}function pg(e,t,n,o){const r=_l(n),{cx:s,cy:i,f:a}=r,c=U.cases,u=U.longueur,f=Math.PI*2/c,d=o?.rogne??n;e.save(),e.beginPath(),e.rect(d.x,d.y,d.w,d.h),e.clip();const h=(b,w,A,C=1)=>s+a*(C*Math.cos(b)+A)/w,p=(b,w,A,C=1)=>i-a*(C*Math.sin(b)+A)/w,m=[];for(const b of T_(t.avance,t)){const{k:w,z0:A,z1:C,fondu:E}=b;if(o&&a/C>o.rayonMax)continue;const[L,S]=Im(b,A),[P,T]=Im(b,C),F=Zi(t,w),B=Zi(t,w-1),R=N=>!!F&&F.trous[hg(N,c)]===1,q=N=>!!B&&B.trous[hg(N,c)]===1,$=N=>{const W=N*f+t.tour,ie=W+f;e.moveTo(h(W,A,L),p(W,A,S)),e.lineTo(h(ie,A,L),p(ie,A,S)),e.lineTo(h(ie,C,P),p(ie,C,T)),e.lineTo(h(W,C,P),p(W,C,T)),e.closePath()};for(const N of[0,1]){e.beginPath();for(let W=0;W<c;W++)!R(W)&&(W+w&1)===N&&$(W);e.fillStyle=He(U.verre,U.voile*(N?1:.55)*E),e.fill()}const z=w*u-t.avance,I=(A+C)/2;if(F?.givre&&z>U.proche&&I<U.givre){const N=Math.min(1,(U.givre-I)/2)*E,W=1/z,ie=1/(z+u),Ae=(b.xb-b.xa)/u,V=(b.yb-b.ya)/u,G=b.xa-Ae*b.za,X=b.ya-V*b.za,K=(re,yt)=>s+a*Ae+a*(Math.cos(re*f+t.tour)+G)*(W+(ie-W)*yt),fe=(re,yt)=>i-a*V-a*(Math.sin(re*f+t.tour)+X)*(W+(ie-W)*yt),{pointes:ae,cristaux:be}=F.givre;e.beginPath();for(let re=0;re+5<ae.length;re+=6)e.moveTo(K(ae[re],ae[re+1]),fe(ae[re],ae[re+1])),e.lineTo(K(ae[re+2],ae[re+3]),fe(ae[re+2],ae[re+3])),e.lineTo(K(ae[re+4],ae[re+5]),fe(ae[re+4],ae[re+5])),e.closePath();e.fillStyle=He(U.pointe,.18*N),e.fill(),e.lineWidth=.8,e.strokeStyle=He(U.pointeTrait,.6*N),e.stroke(),e.beginPath();for(let re=0;re+3<be.length;re+=4)e.moveTo(K(be[re],be[re+1]),fe(be[re],be[re+1])),e.lineTo(K(be[re+2],be[re+3]),fe(be[re+2],be[re+3]));if(e.strokeStyle=He(U.cristal,.85*N),e.stroke(),I>.5){const[re,yt]=Im(b,I);for(let ke=0;ke<c;ke++)R(ke)&&m.push([w,ke,I,re,yt])}}e.beginPath();for(let N=0;N<c;N++){const W=N*f+t.tour;R(N)&&R(N-1)||(e.moveTo(h(W,A,L),p(W,A,S)),e.lineTo(h(W,C,P),p(W,C,T))),R(N)&&q(N)||(e.moveTo(h(W,A,L),p(W,A,S)),e.lineTo(h(W+f,A,L),p(W+f,A,S)))}const Y=Math.max(.3,Math.min(2.4,1.4/A));e.lineWidth=Y+1.4,e.strokeStyle=He(U.clair,U.lisere*E),e.stroke(),e.lineWidth=Y,e.strokeStyle=He(U.sombre,.95*E),e.stroke()}if(m.length&&!ne()){const b=t.age*j,w=Array.from({length:a5*tu},()=>[]);let A=0,C=0;const E=(S,P,T,F)=>{const B=Math.max(U.proche,P);F.push(h(S,B,A,T),p(S,B,C,T))};for(const[S,P,T,F,B]of m){A=F,C=B;const R=(P+.5)*f+t.tour,q=Math.pow(Math.max(0,1-T/U.loin),1.2)*.45*U.brume;for(let $=0;$<U.filets;$++){const z=Er(S,P,20,$),I=Er(S,P,21,$),Y=Er(S,P,22,$),N=(b*.42+$/U.filets+Y)%1,W=.42*Math.sin(Math.PI*N)*q*Math.min(1,T/3);if(W<R_)continue;const ie=Math.max(.8,Math.min(3.5,5/T))*(.6+I),Ae=[];for(const X of[Math.max(0,N-.05),N])if(X<.72){const K=ht(X/.72);E(R+(z-.5)*f*5*(1-K),T+(I*1.6-.3)*u*5*(1-K),.97,Ae)}else{const K=(X-.72)/.28;E(R+(Y-.5)*f*.8*K,T+(Y-.5)*u*K,1+K*.9,Ae)}if(Math.hypot(Ae[2]-Ae[0],Ae[3]-Ae[1])<1)continue;const V=Math.min(a5-1,Math.floor(W/c5)),G=Math.min(tu-1,Math.floor(ie/1.4));w[V*tu+G].push(...Ae)}}e.lineCap="round",e.strokeStyle=He(U.brumeTeinte,1);const L=e.globalAlpha;w.forEach((S,P)=>{if(S.length){e.globalAlpha=L*(Math.floor(P/tu)+.5)*c5,e.lineWidth=(P%tu+.5)*1.4,e.beginPath();for(let T=0;T+3<S.length;T+=4)e.moveTo(S[T],S[T+1]),e.lineTo(S[T+2],S[T+3]);e.stroke()}}),e.globalAlpha=L,e.lineCap="butt"}const g=Ik(t,r),y=B_(t,ne()),v=e.globalAlpha;e.globalAlpha=v*y;const M=xD(t);if(t.chute<0&&y>0&&(o?.lueur??1)>0&&M>0){e.globalAlpha=v*y*(o?.lueur??1)*M;const b=-Math.PI/2+t.roulis,w=s+a*Math.cos(b)/r.zb,A=i-a*Math.sin(b)/r.zb,C=g.r*2.4,E=e.createRadialGradient(w,A,0,w,A,C);E.addColorStop(0,He(U.lumiere,U.eclaire)),E.addColorStop(1,He(U.lumiere,0)),e.fillStyle=E,e.beginPath(),e.ellipse(w,A,C,C*.35,-t.roulis,0,Math.PI*2),e.fill();const L=e.createRadialGradient(w,A,0,w,A,g.r*1.1);L.addColorStop(0,He(U.sombre,.75*Ot.ombre)),L.addColorStop(1,He(U.sombre,0)),e.fillStyle=L,e.beginPath(),e.ellipse(w,A,g.r*1.1,g.r*.3,-t.roulis,0,Math.PI*2),e.fill()}if(e.globalAlpha=v*y,y>0&&(o?.zephyr??!0)){const b=ne(),w=q_(t,g.r,b||t.chute>=0||t.sortie>=0),A=g.x+w.x,C=g.y+w.y,E=()=>Uk(e,A,C,g.r,{balle:t.balle,w:t.sortie>=0?[0,0,0]:vD(t),contact:u6(t.roulis),lisere:t.eclair>0?np:Ie});o?.balle?o.balle(e,A,C,g.r,E):E()}e.globalAlpha=v,e.restore()}const k0=Math.PI*2,Qk=(e,t,n)=>Math.max(t,Math.min(n,e)),mg=e=>{const t=Qk(e,0,1);return t*t*(3-2*t)};function O_(e,t){return Math.max(Math.hypot(t.x-e.x,t.y-e.y),Math.hypot(t.x+t.w-e.x,t.y-e.y),Math.hypot(t.x-e.x,t.y+t.h-e.y),Math.hypot(t.x+t.w-e.x,t.y+t.h-e.y))<=e.r-1}function Nk(e,t,n,o=!1){const r=_l(n);return oF(o?Math.min(e,F8):e,t,{x:r.cx,y:r.cy})}function U_(e,t,n,o,r=0){if(e.gcPhase==="none")return null;const s=_l(n),i={x:s.cx,y:s.cy},a={sphere:null,fond:i,echelle:1,couvre:!1,fondu:0,anneau:0,largeur:0,fil:0,papier:0,decal:{x:0,y:0}};switch(e.gcPhase){case"tube":case"choix":{const c=e.gcTube,u=c?D_(c,n):{x:0,y:0},f=o?0:-Math.max(0,e.gcT-cs)*j*U.derive;return{...a,couvre:!0,papier:c?Cp(c):0,decal:{x:f+u.x,y:u.y}}}case"retour":return a;default:{const c=No(e.gcT),u=Nk(e.gcT,t,n,o),f=o?c.entree:0,d=Math.hypot(t.w,t.h)/2,h=u.r>0?(1-mg((u.r-.85*d)/(.25*d)))*$8(e.gcT)*(1-c.entree):0;return{...a,sphere:u.r>0?u:null,echelle:u.r/xf(t,i),couvre:f>=1||u.r>0&&O_(u,t),fondu:f,anneau:Math.min(1,Tr.anneau*h*(1+r)),largeur:Math.max(Tr.anneauMin,Math.min(Tr.anneauPart*u.r,Tr.anneauLargeur*t.h/te.ecranRef)+1),fil:Tr.fil*(1-mg(c.entree/.6))}}}}function jk(e=l){switch(e.gcPhase){case"none":return 0;case"montee":{const[t,n]=Tr.pluie;return mg((e.gcT*j-t)/(n-t))}case"retour":return DF(Math.max(0,e.gcRetour)*j);default:return 1}}function hx(e=l){return e.gcPhase!=="none"}const nu=3;function Q_(e=l,t=null){const n=o=>Math.round(Qk(o,0,1)*8)*nu;switch(e.gcPhase){case"montee":case"effondrement":case"entree":return t?[4*nu]:L_(zh-1,e.gcT)?[3*nu]:[];case"tube":case"choix":return[nu,n(e.gcTube?Cp(e.gcTube):0)];case"retour":return[2*nu,n(N8(Math.max(0,e.gcRetour)*j))];default:return[]}}const Gk=[1024,512,256,128,64];let lr=null,yu=null,Vh="",sl=[],jd="",uc=null;function px(e,t,n,o,r){e.motif.setTransform(new DOMMatrix().translateSelf(t.x,t.y).scaleSelf(n,n).translateSelf(-o.x,-o.y).multiplySelf(__(e,{x:0,y:0},r)))}function*N_(e,t,n){const o=[];let r=null;for(const s of Gk){const i=document.createElement("canvas");i.width=s,i.height=s;const a=i.getContext("2d");if(!a)return;if(r)a.imageSmoothingEnabled=!0,a.imageSmoothingQuality="high",a.drawImage(r,0,0,s,s);else{const c=s/(2*n);px(e,{x:s/2,y:s/2},c,t,{x:0,y:0}),a.fillStyle=e.motif,a.fillRect(0,0,s,s)}a.globalCompositeOperation="destination-in",a.beginPath(),a.arc(s/2,s/2,s/2,0,k0),a.fill(),r=i,o.unshift(i),yield}zk(sl),sl=o}function zk(e){for(const t of e)t.width=0}function j_(e,t,n){const o=window.devicePixelRatio||1,r=`${t.w}x${t.h}x${o}`;if(r!==Vh&&(Vh=r,jd="",uc=null,yu=M_(e,t.w,t.h,o)),yu){const a=yu.next();a.done&&(lr=a.value,yu=null);return}if(!lr||!n.sphere)return;const s=xf(t,n.fond),i=`${Math.round(n.fond.x)},${Math.round(n.fond.y)},${Math.round(s)}`;i!==jd&&(jd=i,uc=N_(lr,n.fond,s)),uc&&uc.next().done&&(uc=null)}function G_(){lr=null,yu=null,Vh="",zk(sl),sl=[],jd="",uc=null}function z_(e,t,n,o,r=0){if(l.gcPhase==="none")return Vh&&G_(),null;const s={x:0,y:0,w:t,h:n},i={x:o.x,y:o.y,w:l.width,h:l.height},a=U_(l,s,i,ne(),r);return a&&j_(e,s,a),a}function Vk(e,t,n,o,r,s,i,a){lr?(px(lr,n,o,t.fond,t.decal),e.fillStyle=lr.motif):e.fillStyle=Ht.fond,e.fillRect(r,s,i,a)}function V_(e,t,n){e.fillStyle=Ht.fond,e.fillRect(0,0,t,n)}function J_(e,t,n,o){if(t.papier<1){const r=t.sphere;Vk(e,t,r??t.fond,r?t.echelle:1,0,0,n,o)}Jk(e,t,n,o)}function W_(e,t,n,o,r){const s=t.sphere;if(s){const i=2*s.r*(window.devicePixelRatio||1),a=sl.find(c=>c.width>=i);if(a)e.drawImage(a,s.x-s.r,s.y-s.r,2*s.r,2*s.r);else{const c=i<=Gk[0]&&!sl.length;e.beginPath(),e.arc(s.x,s.y,s.r,0,k0),lr&&!c?(px(lr,s,t.echelle,t.fond,t.decal),e.fillStyle=lr.motif):e.fillStyle=Ht.fond,e.fill()}if(t.anneau>.004&&H_(e,s,t.anneau,t.largeur),t.fil>.004){const c=t.anneau>.004?t.largeur+Tr.filLargeur/2:0;e.beginPath(),e.arc(s.x,s.y,Math.max(.5,s.r+c),0,k0),e.lineWidth=Tr.filLargeur,e.strokeStyle=r;const u=e.globalAlpha;e.globalAlpha=u*t.fil,e.stroke(),e.globalAlpha=u}}if(t.fondu>0){const i=e.globalAlpha;e.globalAlpha=i*t.fondu,Vk(e,t,t.fond,1,0,0,n,o),e.globalAlpha=i}}function H_(e,t,n,o){const[r,s,i]=Tr.lumiere;e.beginPath(),e.arc(t.x,t.y,t.r+o,0,k0),e.arc(t.x,t.y,t.r,0,k0,!0),e.fillStyle=`rgba(${r},${s},${i},${Math.min(1,n).toFixed(4)})`,e.fill()}function Jk(e,t,n,o){if(t.papier<=0)return;const r=e.globalAlpha;e.globalAlpha=r*t.papier,e.fillStyle=Ie,e.fillRect(0,0,n,o),e.globalAlpha=r}const l5=Math.PI*2,Gd=(e,t,n)=>Math.max(t,Math.min(n,e)),u5=(e,t,n)=>[e[0]+(t[0]-e[0])*n,e[1]+(t[1]-e[1])*n,e[2]+(t[2]-e[2])*n],fc=(e,t=1)=>`rgba(${Math.round(Gd(e[0],0,255))},${Math.round(Gd(e[1],0,255))},${Math.round(Gd(e[2],0,255))},${t})`,Kt=4,Om=3;function Y_(e,t,n,o){let r=0;return[[150,.5],[70,.33],[33,.17]].forEach(([i,a],c)=>{const u=l5*Math.max(1,Math.round(n/(i*o)))/n;r+=a*Math.sin(u*t+l5*Yb(e,c,31,7))}),r*ye.monts.ondulation*o}function X_(e,t,n,o,r){const s=n/375,{D:i,K:a}=r.front,c=[];for(let f=-Kt;f<=t+Kt;f+=Kt){const d=f+o.dec;c.push(o.crete(d)+Y_(o.i,d,o.per,s)+i-a*f)}const u=(f,d)=>{e.beginPath(),d&&e.moveTo(-Kt,n+20),c.forEach((h,p)=>e.lineTo(-Kt+p*Kt,h+f)),d&&(e.lineTo(t+Kt,n+20),e.closePath())};if(e.setTransform(1,0,0,1,0,0),!r.seche){const f=ye.monts.douceur*s;e.globalCompositeOperation="destination-out",e.fillStyle="#000";let d=1;for(let h=0;h<Om;h++){const p=1-(h+1)/Om;e.globalAlpha=d>0?1-p/d:1,d=p,u(f*(h/(Om-1)-.5),!0),e.fill()}e.globalAlpha=1}if(r.mouille>.004){const f=ye.monts.perleLarg*s,d=ye.monts.traine*s;e.globalCompositeOperation="source-atop",e.strokeStyle=fc(o.perle),e.lineJoin="round";for(const[h,p,m]of[[-f/2,f,1],[-f-d/4,d/2,.5],[-f-d/2,d,.25]])e.globalAlpha=r.mouille*m,e.lineWidth=p,u(h,!1),e.stroke();o.grain&&ye.monts.granulation>0&&(e.globalAlpha=ye.monts.granulation*r.mouille,e.fillStyle=o.grain,e.fillRect(0,0,t,n)),e.globalAlpha=1}e.globalCompositeOperation="source-over"}function K_(e,t,n,o,r,s,i,a){const c=e.globalAlpha;if(a){const A=N8(o);if(A<=0)return;e.globalAlpha=c*A,e.fillStyle=fc(i),e.fillRect(0,0,t,n),e.globalAlpha=c;return}const u=n/375,f=$h(o,n),d=ye.ciel,h=d.perle*u,p=d.traine*u;if(f.y-(h+p+d.ondulation*u)>=n)return;const m=A=>{const C=[];for(let E=-Kt;E<=t+Kt;E+=Kt)C.push(f.y+vF(E,u)+A);return C},g=(A,C)=>{if(e.beginPath(),A.forEach((E,L)=>e.lineTo(-Kt+L*Kt,E)),C)for(let E=C.length-1;E>=0;E--)e.lineTo(-Kt+E*Kt,C[E]);else e.lineTo(t+Kt,n+2),e.lineTo(-Kt,n+2);e.closePath()},y=u5(r,s,Gd(f.y/n,0,1)),v=u5(y,i,-.6),M=m(-h),b=e.createLinearGradient(0,f.y-h-p,0,f.y-h);b.addColorStop(0,fc(v,0)),b.addColorStop(1,fc(v,1)),e.fillStyle=b,g(m(-h-p),M),e.fill();const w=m(0);e.fillStyle=fc(v),g(M,w),e.fill(),e.fillStyle=fc(i),g(w,null),e.fill()}const f5=Math.PI*2,Z_=(e,t,n)=>Math.max(t,Math.min(n,e)),Xa=e=>{const t=Z_(e,0,1);return t*t*(3-2*t)},yd=te.montee+te.effondrement+te.entree;function eI(e,t=!1){const n=gt(e)*j,o=te.montee,r=No(e).montee,s=tF(e),i=n>=0&&n<yd,a=1-Xa((n-Ya.b)/Math.max(.05,yd-Ya.b)),c=Xa((n-o)/Math.max(.1,Ya.milieu-o)),u=(.25*Xa((r-.3)/.7)+.75*c)*a,f=i?ct.noircit*(1-$8(e)):0,d=i?ct.sombre*c:0;if(t||!i)return{t:n,sombre:d,noir:f,ondule:0,tire:0,tourne:0,allonge:0,angle:0,vit:0};const h=Math.min(1,ct.ondule/3),p=yd-ct.tourDuree,m=(n-p)/ct.tourDuree,g=m>0&&m<1&&ct.tours>0,y=te.seuil.eteint;return{t:n,sombre:d,noir:f,ondule:ct.ondule*(.12*r**2+.88*u+.8*s)*a,tire:.02*(u+s)*a*h,tourne:.012*Math.sin(n*2.3)*(u+s)*a*h,allonge:ct.allonge*Xa((n-(Ya.milieu-y))/y)*(1-Xa((n-Ya.milieu)/Math.max(.1,yd-Ya.milieu))),angle:g?ct.tours*f5*Xa(m):0,vit:g?ct.tours*f5*6*m*(1-m)/ct.tourDuree:0}}function tI(e,t,n,o,r=ct.bandes){const s=e/r,i=new Float64Array(r);for(let a=0;a<r;a++){const c=a*s,u=1-Math.min(1,Math.abs(c+s/2-t)/(e*.8));i[a]=n*(.35+.65*u)*Math.sin(c*.05+o*9)+n*.4*Math.sin(c*.13-o*5)}return i}function nI(e,t,n,o,r){const s=Math.cos(-e),i=Math.sin(-e),a=f=>[[0,0],[o,0],[0,r],[o,r]].every(([d,h])=>{const p=d-t,m=h-n,g=t+(p*s-m*i)/f,y=n+(p*i+m*s)/f;return g>=-1e-6&&g<=o+1e-6&&y>=-1e-6&&y<=r+1e-6});if(a(1))return 1;let c=1,u=4;for(let f=0;f<24;f++){const d=(c+u)/2;a(d)?u=d:c=d}return u}function oI(){return{x:0,y:0,w:_.largeur,h:_.hauteur}}function rI(){return{x:_.origine.x,y:_.origine.y,w:l.width,h:l.height}}function Il(e=l.gcT,t=ne()){const n=_.origine,o=`${e}|${+t}|${_.largeur}|${_.hauteur}|${n.x}|${n.y}|${l.width}|${l.height}`,r=ou.get(o);if(r)return r;const s=Nk(e,oI(),rI(),t);return ou.size>=sI&&ou.delete(ou.keys().next().value),ou.set(o,s),s}const sI=8,ou=new Map;function il(e=l.gcT,t=ne()){const n=Il(e,t);return{x:n.x-_.origine.x,y:n.y-_.origine.y,r:n.r}}const iI=2;function Lp(){return{x:-_.origine.x,y:-_.origine.y,w:_.largeur,h:_.hauteur}}function Wk(){const e=_l({x:0,y:0,w:l.width,h:l.height});return xf(Lp(),{x:e.cx,y:e.cy})}function mx(e=ne()){return{sphere:t=>il(t,e),rFin:Wk(),cadre:{x:0,y:0,w:l.width,h:l.height}}}function aI(){const e=_.origine;return`${_.largeur}|${_.hauteur}|${e.x}|${e.y}|${l.width}|${l.height}`}const cI=Math.PI*2,Ka=Ht.fondRgb.join(","),lI=e=>e.gcPhase==="montee"||e.gcPhase==="effondrement"||e.gcPhase==="entree";function gx(e=l,t=ne()){if(!lI(e))return null;const n=eI(e.gcT,t),o=v8(),r=Math.max(0,Math.min(1,(n.t-te.montee)/.5)),s=o.desLaMontee?1:r*r*(3-2*r);return{...n,ondule:o.onde?n.ondule*s:0,tire:o.onde?n.tire*s:0,tourne:o.onde?n.tourne*s:0,allonge:o.traine?n.allonge:0,angle:o.tour?n.angle:0,vit:o.tour?n.vit:0}}const Jh={copie:0,pose:0,appels:0};function Ep(e,t,n){Jh.pose+=Math.min(e.width*e.height,Math.max(0,t)*Math.max(0,n)),Jh.appels++}const d5=new WeakMap;function Hk(e){const t=e.canvas;if(!t||!t.width||!t.height)return null;let n=d5.get(t);n||(n=document.createElement("canvas"),d5.set(t,n)),(n.width!==t.width||n.height!==t.height)&&(n.width=t.width,n.height=t.height);const o=n.getContext("2d");return o?(o.setTransform(1,0,0,1,0,0),o.globalCompositeOperation="source-over",o.clearRect(0,0,n.width,n.height),o.drawImage(t,0,0),Jh.copie+=n.width*n.height,n):null}function Yk(e,t,n,o,r){e.translate(t,n),e.rotate(o),e.scale(r,r),e.translate(-t,-n)}const Xk=()=>(_.hauteur||375)/te.ecranRef;function Kk(e,t,n,o,r,s,i){const a=Xk();if(s.ondule*a<.1&&s.tire<5e-4)return;const c=Hk(e);if(!c)return;const u=c.height/n,f=_.hauteur||n,d=s.ondule*a,h=tI(f,o.y+r,d,s.t,d<ct.onduleFine?ct.bandes/2:ct.bandes),p=f/h.length;e.save(),i&&e.clearRect(0,0,t,n),Yk(e,o.x,o.y,s.tourne,1+s.tire);for(let m=0;m<h.length;m++){const g=Math.max(0,m*p-r),y=Math.min(n,(m+1)*p-r);if(y<=g)continue;const v=g*u,M=Math.min(c.height-v,(y-g)*u+1);M<=0||(e.drawImage(c,0,v,c.width,M,h[m],g,t,M/u),Ep(e.canvas,c.width,M))}e.restore()}const h5=new WeakMap;function Zk(e,t,n,o,r){const s=e.canvas;if(!s||!s.width||!s.height)return;let i=h5.get(s);if(r.allonge<.002){i&&(i.vive=!1);return}i||(i={a:document.createElement("canvas"),b:document.createElement("canvas"),vive:!1},h5.set(s,i));const a=Math.max(1,Math.round(s.width*ct.traineReduite)),c=Math.max(1,Math.round(s.height*ct.traineReduite));for(const f of[i.a,i.b])(f.width!==a||f.height!==c)&&(f.width=a,f.height=c,i.vive=!1);const u=i.a.getContext("2d");u&&(u.setTransform(1,0,0,1,0,0),u.globalCompositeOperation="source-over",u.globalAlpha=1,u.clearRect(0,0,a,c),u.setTransform(a/t,0,0,c/n,0,0),Yk(u,o.x,o.y,-r.vit*.025,1+r.allonge/ct.echos),u.globalAlpha=.24*(1-1/(ct.echos+1)),u.drawImage(s,0,0,s.width,s.height,0,0,t,n),i.vive&&(u.globalAlpha=ct.traineGarde,u.drawImage(i.b,0,0,a,c,0,0,t,n)),Jh.copie+=2*a*c,e.save(),e.globalAlpha=1,e.drawImage(i.a,0,0,a,c,0,0,t,n),Ep(s,s.width,s.height),e.restore(),[i.a,i.b]=[i.b,i.a],i.vive=!0)}function p5(e,t,n,o,r){const s=Math.max(0,o.x-r),i=Math.max(0,o.y-r),a=Math.min(t,o.x+r),c=Math.min(n,o.y+r);a>s&&c>i&&e.fillRect(s,i,a-s,c-i)}function uI(e,t,n,o,r){if(!o||!r||o.r<=0)return;const s=Xk();if(r.sombre>.01&&o.r>=1){const i=o.r+Math.hypot(t,n)*.9*r.sombre+30*s,a=e.createRadialGradient(o.x,o.y,o.r,o.x,o.y,i);a.addColorStop(0,`rgba(${Ka},${.6*r.sombre})`),a.addColorStop(.45,`rgba(${Ka},${.25*r.sombre*r.sombre})`),a.addColorStop(1,`rgba(${Ka},0)`),e.fillStyle=a,p5(e,t,n,o,i)}if(r.noir>.01){const i=r.noir,a=o.r*(1.15+.9*i)+30*i*s,c=e.createRadialGradient(o.x,o.y,o.r,o.x,o.y,a);c.addColorStop(0,`rgba(${Ka},${i})`),c.addColorStop(.6,`rgba(${Ka},${.6*i})`),c.addColorStop(1,`rgba(${Ka},0)`),e.fillStyle=c,p5(e,t,n,o,a)}}function fI(e,t,n,o,r){!o||!r||o.r<=0||(Kk(e,t,n,o,0,r,!1),Zk(e,t,n,o,r))}function dI(e,t,n){const o=gx();if(!o||!v8().surLeVol)return;const r=Il();if(r.r<=0)return;const s=_.origine,i={x:r.x-s.x,y:r.y-s.y,r:r.r};e.save(),e.globalAlpha=1,Kk(e,t,n,i,s.y,o,!0),Zk(e,t,n,i,o),e.restore()}let bu=!1;function hI(){return bu}function pI(e=document.body){const t=gx(),n=t?.angle??0;if(!e)return;if(!t||Math.abs(n)<1e-4||Math.abs(n-cI*ct.tours)<1e-4){bu&&(e.style.removeProperty("transform"),e.style.removeProperty("transform-origin"),e.style.removeProperty("will-change"),bu=!1);return}const o=Il(),r=_.largeur,s=_.hauteur,i=nI(n,o.x,o.y,r,s);bu||(e.style.willChange="transform"),e.style.transformOrigin="0 0",e.style.transform=`translate(${o.x}px, ${o.y}px) rotate(${n}rad) scale(${i}) translate(${-o.x}px, ${-o.y}px)`,bu=!0}let gg=null,zd=null;function m5(){gg=null,zd=null}const mI=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)};function gI(e,t,n,o){const r=l.gcPhase;if(r!=="montee"&&r!=="effondrement"&&r!=="entree")return zd&&m5(),null;const s=l.gcDefile;zd!==s&&(m5(),zd=s);const i=l.gcT,a=n();gg??={d0:t-_k(s,i),s0:e/dg};const c=gg,u=e/dg,f=Array.from({length:zh},(h,p)=>E_(p,i,c,s,a)*u),d=i>=ux(zh-1).fin;return{dec:f,parti:f.map(()=>d),opacite:f.map((h,p)=>o?1-mI(C_(p,i)):1)}}const yI="nom-juste",Zr=1200,Aa=1e3,eC=Math.round(Oe.de*Vn),tC=Math.round(zt.duree*Vn)-eC,Ds=[0,1,2].map(e=>zt.calme+e*(zt.onde.fin+zt.entre)-(e===2?zt.point.monte:0));function nC(e){for(let t=0;t<Ds.length-1;t++)if(e<Ds[t]+zt.onde.fin)return Ds[t];return Ds[Ds.length-1]}function bI(e){if(e.gcOuverture<0)return-1;const t=e.gcOuverture*j;return t-nC(t)}const g5=Math.atan(Math.PI)/Math.PI,xI=1/(Math.sin(Math.PI*g5)*Math.exp(-g5));function vI(e,t,n){const o=zt.onde;if(!(e>=0)||e>=o.fin||t<=0)return null;const r=o.longueur*n,s=e/o.fin,i=(t+o.queue*r)*s,a=Math.min(1,e/.08),c=o.creux*n*a*(1-(1-o.garde)*s);return{R:i,creux:c,longueur:r}}function Vd(e,t){const n=(e.R-t)/e.longueur;if(n<=0||n>=zt.onde.queue||t<=0)return 0;const o=e.creux*xI*Math.sin(Math.PI*n)*Math.exp(-n);return Math.max(-.45*t,Math.min(.45*t,o))}function MI(e,t,n=zt.onde.couture){const o=[],r=Math.max(0,e.R-zt.onde.queue*e.longueur),s=Math.min(e.R,t);if(s<=r)return o;const i=.5;let a=r,c=Vd(e,r),u=c,f=r;const d=g=>{g>a&&o.push({a,b:g,d:(c+u)/2})};for(let g=r+i;;g+=i){const y=Math.min(g,s),v=Vd(e,y);if(Math.max(u,v)-Math.min(c,v)>n&&f>a){d(f),a=f;const M=Vd(e,f);c=Math.min(M,v),u=Math.max(M,v)}else c=Math.min(c,v),u=Math.max(u,v);if(f=y,y>=s)break}d(s);const h=g=>Math.abs(g.d)>=.1,p=o.findIndex(h);if(p<0)return[];let m=o.length-1;for(;!h(o[m]);)m--;return o.slice(p,m+1)}const Qu=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)};Ds[1]+zt.onde.fin;function wI(e,t=zt.point.coeurAcoup){const n=zt.point,o=-e;return o>n.tenue+n.serreEn?1:o>n.tenue?1+(n.serre-1)*Qu((n.tenue+n.serreEn-o)/n.serreEn):e<0?n.serre:e<n.monte?n.serre+(t-n.serre)*Qu(e/n.monte):t+(1-t)*Qu((e-n.monte)/n.retombe)}function AI(e,t,n=!1){const o=zt.point,r=e.gcOuverture>=0?e.gcOuverture:e.gcPhase==="montee"&&(e.gcT??1/0)<eC?tC+(e.gcT??0):-1;if(r<0)return null;const s=r*j,i=Qu(s/o.parait);if(i<=.002)return null;if(n)return{force:i,coeur:o.coeur*t};const a=o.naissance+(1-o.naissance)*Qu(s/o.grandit),c=nC(s),u=c===Ds[Ds.length-1]?1:o.coeurAcoup;return{force:i,coeur:o.coeur*t*a*wI(s-c,u)}}const Sp=(e,t,n)=>Math.max(t,Math.min(n,e)),Oi=(e,t,n)=>e+(t-e)*n,C0=e=>{const t=Sp(e,0,1);return t*t*(3-2*t)},Um=Math.PI*2,kI=(e,t)=>(e%t+t)%t,ka=as+Math.round(Fe.zephyr.spirale*te.effondrement/j);function oC(e){return 1-(1-Sp((gt(e)-ka)/(gt(cs)-ka),0,1))**2}function CI(e){const t=No(e).effondrement,n=Fe.zephyr;return C0((t-n.rouleDe)/n.rouleEn)}function Qm(e,t,n,o){if(n<=t)return e;if(o<=0)return Math.max(t,Math.min(n,e));const r=Math.min(o,(n-t)/2);return e<t+r?t+r+r*Math.tanh((e-t-r)/r):e>n-r?n-r+r*Math.tanh((e-n+r)/r):e}function rC(e){const t=_l(e);return{...Ik({roulis:0,chute:-1},t),fond:{x:t.cx,y:t.cy}}}function LI(e,t){const n=t.sphere(e),o=rC(t.cadre),r=n.r/t.rFin;return{x:n.x+(o.x-o.fond.x)*r,y:n.y+(o.y-o.fond.y)*r,echelle:o.r*r/Kr,s:n}}function EI(e,t,n){const o=Fe.zephyr,r=rC(n.cadre).r/Kr,s=C0((gt(e)-ka)*j/o.retrecit),i=n.sphere(as).r,a=i>0&&n.rFin>i&&t.r>0?Sp(Math.log(t.r/i)/Math.log(n.rFin/i),0,1):0;return Oi(Oi(1,o.fond,s),r,C0((a-.25)/.75))}function sC(e,t){const n=Fe.zephyr,o=t.sphere(ka),r=e.x-o.x,s=(e.y-o.y)/n.plat,i=Math.atan2(s,r),a=Math.hypot(r,s),c=kI(Math.PI/2-i,Um)+Um*n.tours,u=SI,f=Math.min(n.prise,u),[d,h]=iC(f,u,u);let p=2*Um*hr.elan/hr.elanEn,m=(c-p*h)/d;return m<0&&(m=0,p=c/h),{a0:i,d0:a,angle:c,duree:u,w0:m,we:p}}const SI=Math.max(.1,(gt(cs)-gt(ka))*j);function iC(e,t,n){const o=Math.min(n,e),r=o*o/2/e,s=o*o*o/3/e/t;let i=r-s,a=s;if(n>e){const c=n-e,u=(n*n-e*e)/2/t;i+=c-u,a+=u}return[i,a]}function PI(e,t){const n=Sp((gt(t)-gt(ka))*j,0,e.duree),[o,r]=iC(Math.min(Fe.zephyr.prise,e.duree),e.duree,n);return e.w0*o+e.we*r}function y5(e,t,n,o,r,s,i){if(!(e.x>o&&e.x<r&&e.y>s&&e.y<i))return 1/0;const a=t>0?t/(r-e.x):t/(e.x-o),c=n>0?n/(i-e.y):n/(e.y-s),u=Math.hypot(a,c);return u>0?1/u:1/0}function yx(e,t,n,o=!1){const r=No(e);if(e<as||r.entree>=1)return null;const s=Fe.zephyr,i=CI(e);if(o){const R=n.sphere(e);return{x:t.x,y:t.y,echelle:1,roule:i,lisere:R8(e),regard:1,alpha:1-r.entree,croise:!0,sx:R.x,sy:R.y}}const a=oC(e),c=n.sphere(e),u=C0((a-s.lisereDe)/s.lisereEn);if(a<=0)return{x:t.x,y:t.y,echelle:1,roule:i,lisere:u,regard:1,alpha:1,croise:!1,sx:c.x,sy:c.y};const f=sC(t,n),d=LI(e,n),h=Oi(s.plat,1,a),p=Oi(f.d0,Math.hypot(d.x-c.x,d.y-c.y),a),m=f.a0+PI(f,e),g=Math.cos(m),y=Math.sin(m)*h,v=EI(e,c,n),M=C0(a/s.borneEn),b=s.marge*v+1,w=n.cadre,A=R=>Oi(Math.min(Math.max(0,R),b),b,M),C=w.x+A(t.x-w.x),E=w.x+w.w-A(w.x+w.w-t.x),L=w.y+A(t.y-w.y),S=w.y+w.h-A(w.y+w.h-t.y);let P=p;if(c.x>C&&c.x<E&&c.y>L&&c.y<S){const R=y5(c,g,y,C,E,L,S),q=n.sphere(ka),$=Math.min(Math.max(0,t.x-w.x),b),z=Math.min(Math.max(0,w.x+w.w-t.x),b),I=Math.min(Math.max(0,t.y-w.y),b),Y=Math.min(Math.max(0,w.y+w.h-t.y),b),N=y5(q,Math.cos(f.a0),Math.sin(f.a0),w.x+$,w.x+w.w-z,w.y+I,w.y+w.h-Y),W=Oi(Math.max(1,f.d0/N),1,M);P=Math.max(0,Qm(p,-1e9,R*W,s.borneDouce*M))}const T=Qm(c.x+g*P,C,E,s.borneDouce*M),F=Qm(c.y+y*P,L,S,s.borneDouce*M),B=Oi(1,s.regardTube,r.entree);return{x:T,y:F,echelle:v,roule:i,lisere:u,regard:B,alpha:1,croise:!1,sx:c.x,sy:c.y}}const b5=new WeakMap,aC=()=>({beta:xe.vue,el:xe.regard}),es=(e,t,n)=>Math.max(t,Math.min(n,e));function TI(e){const t=e.traces.map(n=>Pb(n,.5,!0));return{pts:t,sols:t.map(n=>Math.min(...n.map(o=>o.z))),iVrai:e.iVrai,vues:t.map(aC),zooms:t.map(()=>1),sel:-1,coche:-1,choisi:-1,grand:-1,verdict:-1}}function DI(e,t=!1){if(e.sortie<0)return 0;const n=(e.sortie*j-xe.parait)/xe.paraitEn;return t?n>=1?1:0:es(n,0,1)}function BI(e){return e.sortie>=0&&e.sortie*j>=xe.parait+xe.paraitEn}function x5(e,t,n,o){return cC(o)(e,t,n)}function cC(e){const t=e.beta*Math.PI/180,n=e.el*Math.PI/180,[o,r,s,i]=[Math.cos(t),Math.sin(t),Math.cos(n),Math.sin(n)];return(a,c,u)=>{const f=-a.y,d=a.x*o+f*r,h=-a.x*r+f*o;return[d,-(h*i+(c-u)*s)]}}function v5(e,t,n,o){let r=0,s=0,i=0;const a=aC();for(const u of t){const f=e.pts[u],d=e.sols[u],h=x5(f[0],f[0].z,d,a);for(const p of f)for(const m of[p.z,d]){const g=x5(p,m,d,a),y=g[0]-h[0],v=g[1]-h[1];i=Math.max(i,Math.abs(y)),r=Math.max(r,-v),s=Math.max(s,v)}}const c=Math.min((n/2-6)/Math.max(i,1),(o-12)/Math.max(r+s,1));return{e:c,ax:n/2,ay:6+r*c+(o-12-(r+s)*c)/2}}function RI(e,t){const n=(t.h-xe.haut-6)/2;return{x:t.x+e%3*t.w/3,y:t.y+xe.haut+Math.floor(e/3)*n,w:t.w/3,h:n}}function bx(e,t,n){const o=e.zooms[t];if(e.grand===t){const i=n.h-xe.haut-6,a=v5(e,[t],n.w-40,i-xe.caseH-4);return{cx:n.x+n.w/2,caseY:n.y+xe.haut+2,boite:{x:n.x,y:n.y+xe.haut+xe.caseH,w:n.w,h:i-xe.caseH},ax:n.x+n.w/2,ay:n.y+xe.haut+xe.caseH+a.ay,e:a.e*o}}const r=RI(t,n);let s=b5.get(e);if(!s||s.w!==n.w||s.h!==n.h){const i=e.pts.map((c,u)=>u),a=v5(e,i,r.w-16,r.h-xe.caseH-4);s={w:n.w,h:n.h,e:a.e,dy:a.ay+xe.caseH},b5.set(e,s)}return{cx:r.x+r.w/2,caseY:r.y+2,boite:{x:r.x+2,y:r.y+xe.caseH,w:r.w-4,h:r.h-xe.caseH},ax:r.x+r.w/2,ay:r.y+s.dy,e:s.e*o}}function lC(e,t,n){const o=e.pts[t],r=e.sols[t],s=cC(e.vues[t]),i=s(o[0],o[0].z,r);return(a,c)=>{const u=s(a,c,r);return[n.ax+(u[0]-i[0])*n.e,n.ay+(u[1]-i[1])*n.e]}}function M5(e,t,n,o){if(o<t.y+xe.haut-4)return-1;if(e.grand>=0)return e.grand;const r=(t.h-xe.haut-6)/2;return es(Math.floor((o-t.y-xe.haut)/r),0,1)*3+es(Math.floor((n-t.x)/t.w*3),0,2)}function FI(e,t,n,o){if(e.grand>=0)return o<=t.y+xe.haut+26&&Math.abs(n-t.x-t.w/2)<=20;const r=(t.h-xe.haut-6)/2,s=es(Math.floor((o-t.y-xe.haut)/r),0,1),i=t.y+xe.haut+s*r+2;return o>=i-8&&o<=i+24}const Ol=(e,t)=>e.verdict<0&&t>=0&&t<e.pts.length;function w5(e,t){Ol(e,t)&&(e.sel=t)}function xx(e,t){Ol(e,t)&&(e.sel=t,e.coche=e.coche===t?-1:t)}function uC(e){return e.verdict<0&&e.coche>=0}function fC(e){return uC(e)?(e.choisi=e.coche,e.grand=-1,e.verdict=0,!0):!1}function Pp(e){return e.choisi>=0&&e.choisi===e.iVrai}function $I(e,t,n,o){if(!Ol(e,t))return;const r=e.vues[t];r.beta=es(r.beta+n*xe.tourParLargeur,-180,180),r.el=es(r.el+o*xe.regardParHauteur,0,89)}function qI(e,t,n){Ol(e,t)&&(e.zooms[t]=es(e.zooms[t]*n,xe.zoomMin,xe.zoomMax))}function _I(e,t,n){Ol(e,t)&&(e.zooms[t]=es(n,xe.zoomMin,xe.zoomMax))}function dC(e,t){Ol(e,t)&&(e.sel=t,e.grand=e.grand===t?-1:t)}function II(e,t){if(e.verdict>=0)return;const n=e.pts.length;e.sel=e.sel<0?t>0?0:n-1:es(e.sel+t,0,n-1)}function OI(e){e.verdict>=0||(e.coche>=0?fC(e):e.sel>=0&&xx(e,e.sel))}function UI(e){e.verdict>=0&&e.verdict++}function QI(e,t=!1){return e.verdict<0?0:t?1:Math.min(1,e.verdict*j/xe.encre)}function NI(e,t){return e.verdict>=0?{alpha:t===e.choisi||t===e.iVrai?1:.25,faux:t===e.choisi&&!Pp(e),tenu:e.sel===t}:{alpha:e.sel<0||e.sel===t?1:.5,faux:!1,tenu:e.sel===t}}const Lo={seuil:.02,memoire:260,trainee:26,halo:6,max:48,debit:1.6,vieMin:9,vieMax:22};function jI(e,t,n){const o=e-t<Lo.memoire,r=e-n<Lo.memoire;return o&&(!r||t>=n)?"monte":r?"meche":null}const GI=[{id:"tawSlowFill",bout:"droite",largeur:null,haut:-1e9,bas:-1e9,point:0,meche:0},{id:"tawWipeFill",bout:"gauche",largeur:null,haut:-1e9,bas:-1e9,point:0,meche:0}],Br=[];let Wo=null,A5=!1;function zI(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function VI(){Wo||(Wo=document.createElement("canvas"),Wo.className="etincelles",Wo.setAttribute("aria-hidden","true"),document.body.appendChild(Wo));const e=window.devicePixelRatio||1,t=window.innerWidth,n=window.innerHeight;(Wo.width!==Math.round(t*e)||Wo.height!==Math.round(n*e))&&(Wo.width=Math.round(t*e),Wo.height=Math.round(n*e));const o=Wo.getContext("2d");return o?.setTransform(e,0,0,e,0,0),o?.clearRect(0,0,t,n),o}function JI(e,t){if(!(t.height>0))return!1;for(let n=e;n;n=n.parentElement){const o=getComputedStyle(n);if(o.display==="none"||o.visibility==="hidden"||parseFloat(o.opacity)<.05)return!1;if(n===document.body)break}return!0}function Xt(e,t){return e+Math.random()*(t-e)}function dn(e,t){const[n,o,r]=hC(e)??[22,22,15];return`rgba(${n}, ${o}, ${r}, ${t.toFixed(3)})`}function hC(e){const t=/^color\(srgb\s+([\d.]+)\s+([\d.]+)\s+([\d.]+)/.exec(e),n=t?t.slice(1,4).map(o=>Math.round(Number(o)*255)):/^rgba?\(\s*(\d+)\D+(\d+)\D+(\d+)/.exec(e)?.slice(1,4).map(Number);return n?[n[0],n[1],n[2]]:null}function WI(e,t,n,o,r,s,i){const a=.82+.18*Math.sin(s/260),c=Lo.trainee*a,u=e.createLinearGradient(t,n,t+i*c,n);u.addColorStop(0,dn(o,.85*r)),u.addColorStop(.35,dn(o,.35*r)),u.addColorStop(1,dn(o,0)),e.fillStyle=u;const f=2.4;e.fillRect(Math.min(t,t+i*c),n-f/2,c,f);const d=Lo.halo*a,h=e.createRadialGradient(t,n,0,t,n,d);h.addColorStop(0,dn(o,.45*r)),h.addColorStop(1,dn(o,0)),e.fillStyle=h,e.beginPath(),e.arc(t,n,d,0,6.2832),e.fill();const p=e.createRadialGradient(t,n,0,t,n,2.2);p.addColorStop(0,`rgba(255, 255, 255, ${(.95*r).toFixed(3)})`),p.addColorStop(.55,dn(o,.9*r)),p.addColorStop(1,dn(o,0)),e.fillStyle=p,e.beginPath(),e.arc(t,n,2.2,0,6.2832),e.fill()}function HI(e,t,n,o){const r=.7+.3*Math.random(),s=8.5*r,i=e.createRadialGradient(t,n,0,t,n,s);i.addColorStop(0,`rgba(242, 190, 140, ${(.75*o).toFixed(3)})`),i.addColorStop(.45,`rgba(226, 140, 98, ${(.32*o).toFixed(3)})`),i.addColorStop(1,"rgba(210, 120, 80, 0)"),e.fillStyle=i,e.beginPath(),e.arc(t,n,s,0,6.2832),e.fill(),e.globalAlpha=o,e.fillStyle="#fcf2e4",e.beginPath(),e.arc(t+Xt(-.4,.4),n+Xt(-.4,.4),1.5+.7*r,0,6.2832),e.fill(),e.globalAlpha=1}function k5(e){return e>.75?"#fbead6":e>.5?"#f2c29c":e>.25?"#de9a72":"#b8664a"}function YI(e,t,n,o){const r=n?1:-1,s=Math.floor(Lo.debit*o+Math.random());for(let i=0;i<s&&Br.length<Lo.max;i++){const a=Math.random(),c=a<.12?"braise":a<.3?"gerbe":"trait",u=Math.round(c==="braise"?Xt(30,48):c==="gerbe"?Xt(16,26):Xt(Lo.vieMin,Lo.vieMax)),f=c==="gerbe"?1.5:c==="braise"?.55:1,d=Math.random()<.2,h=Math.random()<.5?-1:1;Br.push({x:e,y:t,vx:d?Xt(-.4,.9)*r:Xt(1.2,3.4)*r*f,vy:d?h*Xt(1.1,2.3)*f:Xt(-1.1,1.1)*f,vie:u,vieMax:u,genre:c})}if(Math.random()<.35*o&&Br.length<Lo.max+8){const i=Math.round(Xt(34,56));Br.push({x:e,y:t-1,vx:Xt(.15,.35)*r,vy:Xt(-.12,-.04),vie:i,vieMax:i,genre:"fumee"})}}function XI(e){e.lineCap="round";const t=[];for(let n=Br.length-1;n>=0;n--){const o=Br[n],r=o.x,s=o.y;if(o.x+=o.vx,o.y+=o.vy,o.genre==="fumee"?o.vx+=Xt(-.03,.03):(o.vy+=o.genre==="braise"?.03:.05,o.vx*=.97),o.vie--,o.vie<=0){Br.splice(n,1);continue}const i=o.vie/o.vieMax;if(o.genre==="fumee"){const a=1.5+(1-i)*4;e.globalAlpha=.07*Math.sin(Math.PI*i),e.fillStyle="#717166",e.beginPath(),e.arc(o.x,o.y,a,0,6.2832),e.fill();continue}if(o.genre==="braise"){e.globalAlpha=.9*i*(.75+.25*Math.random()),e.fillStyle=k5(i*.8),e.beginPath(),e.arc(o.x,o.y,.9,0,6.2832),e.fill();continue}if(o.genre==="gerbe"&&o.vie===Math.round(o.vieMax/2)){const a=2+Math.floor(Math.random()*2);for(let c=0;c<a;c++){const u=Math.round(Xt(6,12));t.push({x:o.x,y:o.y,vx:o.vx*.7+Xt(-.5,.5),vy:o.vy*.5+Xt(-.5,.5),vie:u,vieMax:u,genre:"trait"})}}e.globalAlpha=Math.min(1,1.1*i),e.strokeStyle=k5(i),e.lineWidth=o.genre==="gerbe"?1.1:.85,e.beginPath(),e.moveTo(r-o.vx*.6,s-o.vy*.6),e.lineTo(o.x,o.y),e.stroke()}for(const n of t)Br.length<Lo.max+12&&Br.push(n);e.globalAlpha=1}function pC(e){requestAnimationFrame(pC);const t=VI();if(!t)return;const n=document.body.classList.contains("zbascule");for(const o of GI){const r=D(o.id),s=r?.getBoundingClientRect(),i=!!r&&!!s&&JI(r,s);if(!r||!s||!i||n){o.largeur=null,o.point=Math.max(0,o.point-.2),o.meche=Math.max(0,o.meche-.2);continue}if(o.largeur!==null){const d=s.width-o.largeur;d>Lo.seuil?o.haut=e:d<-.02&&(o.bas=e)}o.largeur=s.width;const a=jI(e,o.haut,o.bas),c=s.width<.5;o.point+=((a==="monte"&&!c?1:0)-o.point)*.18,o.meche+=((a==="meche"&&!c?1:0)-o.meche)*.25;const u=o.bout==="droite"?s.right:s.left,f=s.top+s.height/2;if(o.point>.02){const d=o.bout==="droite"?-1:1;WI(t,u,f,getComputedStyle(r).backgroundColor,o.point,e,d)}o.meche>.02&&(HI(t,u,f,o.meche),YI(u,f,o.bout==="droite",o.meche))}XI(t)}function KI(){A5||zI()||typeof requestAnimationFrame!="function"||(A5=!0,requestAnimationFrame(pC))}function ZI(e){const t=[];for(const n of[...e].sort((o,r)=>o.haut-r.haut)){const o=t[t.length-1];o&&n.haut<o.bas?o.bas=Math.max(o.bas,n.bas):t.push({haut:n.haut,bas:n.bas})}return t}function mC(e,t){const n=t.textTransform;return n==="uppercase"?e.toUpperCase():n==="lowercase"?e.toLowerCase():e}function vx(e){return`${e.fontStyle} ${e.fontWeight} ${e.fontSize} ${e.fontFamily}`}function eO(e){return e.letterSpacing==="normal"?"0px":e.letterSpacing}function gC(e,t,n,o){const r=e.fontBoundingBoxAscent||t*.8,s=e.fontBoundingBoxDescent||t*.2;return n+(o-r-s)/2+r}function tO(e){const t=[],n=document.createTreeWalker(e,NodeFilter.SHOW_TEXT);for(let o=n.nextNode();o;o=n.nextNode()){const r=o.textContent??"",s=o.parentElement;if(!r.trim()||!s)continue;const i=getComputedStyle(s);if(i.visibility==="hidden"||i.display==="none"||Number(i.opacity)===0)continue;const a=document.createRange();if(a.selectNodeContents(o),typeof a.getBoundingClientRect!="function")continue;const c=a.getBoundingClientRect();c.width>0&&t.push({mot:mC(r,i).trim(),boite:c,st:i})}return t}function Tp(e,t){const n=e.data.slice(t,t+1),o=e.parentElement;if(!n||!o)return null;const r=document.createRange();if(r.setStart(e,t),r.setEnd(e,t+1),typeof r.getBoundingClientRect!="function")return null;const s=r.getBoundingClientRect();if(!(s.width>0)||!(s.height>0))return null;const i=getComputedStyle(o);return{ch:mC(n,i),boite:s,st:i}}function yC(e,t){if(typeof requestAnimationFrame!="function")return null;const n=tO(e);if(!n.length)return null;const o=Math.min(...n.map(T=>T.boite.left)),r=Math.max(...n.map(T=>T.boite.right)),s=Math.min(...n.map(T=>T.boite.top)),i=Math.max(...n.map(T=>T.boite.bottom)),a=Math.min(3,window.devicePixelRatio||1),c=Math.floor((o-t.cote)*a),u=Math.floor((s-t.haut)*a),f=Math.ceil((r+t.cote)*a)-c,d=Math.ceil((i+t.bas)*a)-u,h=c/a,p=u/a,m=f/a,g=d/a,y=document.createElement("canvas"),v=y.getContext("2d"),M=document.createElement("canvas").getContext("2d");if(!v||!M||typeof M.getImageData!="function")return null;for(const T of[y,M.canvas])T.width=f,T.height=d;M.setTransform(a,0,0,a,-h*a,-p*a),M.textBaseline="alphabetic";for(const{mot:T,boite:F,st:B}of n){M.font=vx(B),"letterSpacing"in M&&(M.letterSpacing=eO(B)),M.fillStyle=B.color;const R=M.measureText(T),q=parseFloat(B.fontSize)||16;M.fillText(T,F.left,gC(R,q,F.top,F.height))}const b=M.getImageData(0,0,f,d).data,w=[],A=[];let C=1/0,E=-1/0,L=1/0,S=-1/0;for(let T=0;T<d;T++)for(let F=0;F<f;F++)(b[(T*f+F)*4+3]??0)<=8||(w.push(F),A.push(T),T<C&&(C=T),T>E&&(E=T),F<L&&(L=F),F>S&&(S=F));if(!w.length)return null;const P=ZI(n.map(({boite:T})=>({haut:(T.top-p)*a,bas:(T.bottom-p)*a})));return{cv:y,c:v,textes:M.canvas,dpr:a,cw:f,ch:d,ox:h,oy:p,L:m,H:g,lu:b,xs:w,ys:A,haut:C,bas:E,gauche:L,droite:S,lignes:P}}function bC(e,t){e.cv.className=t,e.cv.setAttribute("aria-hidden","true"),Object.assign(e.cv.style,{position:"fixed",left:`${e.ox}px`,top:`${e.oy}px`,width:`${e.L}px`,height:`${e.H}px`,zIndex:"9996",pointerEvents:"none"}),document.body.appendChild(e.cv)}const al=$e.fil;function nO(e,t,n,o,r,s,i,a,c,u){const f=al.points,d=[];for(let g=0;g<f;g++)d.push(t+(n-t)*g/(f-1),o);const h=Math.hypot(t-i.x,o-i.y),p=Math.hypot(n-i.x,o-i.y),m=Array.from({length:f},(g,y)=>p<h?f-1-y:y);return{cote:e,tb:s,couleur:c,larg:r,s:a,L0:Math.abs(n-t)/(f-1),repos:d,pts:[...d],prev:[...d],rang:m,heures:u?Array.from({length:f},(g,y)=>Math.max(s,u(d[2*y],o))):[],manges:new Array(f).fill(!1)}}function oO(e){const t=al.effrite;return t.de+e/Math.max(1,al.points-1)*t.duree}function rO(e,t){const n=(t-1-e.tb)*j;if(n<0)return[];const o=[];for(let r=0;r<al.points;r++)e.manges[r]||(e.heures.length?t-1<e.heures[r]:n<oO(e.rang[r]))||(e.manges[r]=!0,o.push(r));return o}function C5(e){return e.manges.every(Boolean)}function xC(e,t){const n=Math.min(1,Math.max(0,(t-e.tb)*j/al.minceEn));return e.larg*(1+(al.mince-1)*n)}const vC=Math.PI*2;function Mx(e){let t=0;const n=e.length/2;for(let o=0;o<n;o++){const r=(o+1)%n;t+=e[2*o]*e[2*r+1]-e[2*r]*e[2*o+1]}return t/2}function ki(e){return Math.abs(Mx(e))}function Na(e){if(Mx(e)>=0)return e;const t=[];for(let n=e.length-2;n>=0;n-=2)t.push(e[n],e[n+1]);return t}function wx(e){return Math.max(Fe.pointsRond,Math.ceil(Math.PI/Math.acos(1-.1/Math.max(.2,e))))}function Ax(e){let t=0,n=0,o=0;const r=e.length/2;for(let s=0;s<r;s++){const i=(s+1)%r,a=e[2*s],c=e[2*s+1],u=e[2*i],f=e[2*i+1],d=a*f-u*c;t+=d,n+=(a+u)*d,o+=(c+f)*d}if(Math.abs(t)<1e-9){let s=0,i=0;for(let a=0;a<r;a++)s+=e[2*a],i+=e[2*a+1];return[s/r,i/r]}return[n/(3*t),o/(3*t)]}function sO(e,t,n,o,r){let s=e;const i=[[a=>a-t],[a=>o-a],[(a,c)=>c-n],[(a,c)=>r-c]];for(const[a]of i){const c=s.length/2;if(!c)break;const u=[];for(let f=0;f<c;f++){const d=s[2*f],h=s[2*f+1],p=(f+1)%c,m=s[2*p],g=s[2*p+1],y=a(d,h),v=a(m,g);if(y>=0&&u.push(d,h),y>=0!=v>=0){const M=y/(y-v);u.push(d+(m-d)*M,h+(g-h)*M)}}s=u}return s.length>=6?s:[]}function MC(e){let t=1/0,n=1/0,o=-1/0,r=-1/0;for(let s=0;s<e.length;s+=2)t=Math.min(t,e[s]),o=Math.max(o,e[s]),n=Math.min(n,e[s+1]),r=Math.max(r,e[s+1]);return[t,n,o,r]}function kx(e,t,n,o,r=0){const s=[];for(let i=0;i<o;i++){const a=r+i/o*vC;s.push(e+Math.cos(a)*n,t+Math.sin(a)*n)}return s}function Wh(e,t,n,o,r,s){const i=Math.max(0,Math.min(r,n/2,o/2)),a=[[e+n-i,t+i,-Math.PI/2],[e+n-i,t+o-i,0],[e+i,t+o-i,Math.PI/2],[e+i,t+i,Math.PI]],c=[];for(const[u,f,d]of a)for(let h=0;h<=s;h++){const p=d+h/s*(Math.PI/2);c.push(u+Math.cos(p)*i,f+Math.sin(p)*i)}return c}function iO(e){return AR(Fe.pas)*e}function wC(e,t){return{parts:Math.max(Fe.partsMin.rond,Math.round(vC*e/t)),anneaux:Math.max(Fe.anneauxMin,Math.round(e/t))}}function aO(e,t,n,o){const{parts:r}=wC(n,o);return kx(e,t,n,Math.max(wx(n),3*r))}function AC(e,t,n,o,r,s,i){const a=(n-e)/r,c=(o-t)/s,u=[];for(let d=0;d<=r;d++){u[d]=[];for(let h=0;h<=s;h++){const p=d%r?(i()-.5)*Fe.bougeX*a:0,m=h%s?(i()-.5)*Fe.bougeY*c:0;u[d][h]=[e+d*a+p,t+h*c+m]}}const f=[];for(let d=0;d<r;d++)for(let h=0;h<s;h++){const p=u[d][h],m=u[d+1][h],g=u[d+1][h+1],y=u[d][h+1];f.push([p[0],p[1],m[0],m[1],g[0],g[1],y[0],y[1]])}return f}function kC(e,t,n,o,r,s){const i=n.length/2,a=Math.max(1,Math.min(o,i)),c=Math.floor(s()*i),u=(d,h,p)=>{const m=(d+c)%i;p.push(e+(n[2*m]-e)*h,t+(n[2*m+1]-t)*h)},f=[];for(let d=0;d<a;d++){const h=Math.round(d*i/a),p=Math.round((d+1)*i/a);for(let m=0;m<r;m++){const g=[];for(let y=h;y<=p;y++)u(y,(m+1)/r,g);if(m===0)g.push(e,t);else for(let y=p;y>=h;y--)u(y,m/r,g);f.push(g)}}return f}function cO(e){const t=e.length/2;let n=0;for(let o=0;o<t;o++){const r=(o+1)%t,s=(o+2)%t,i=(e[2*r]-e[2*o])*(e[2*s+1]-e[2*r+1])-(e[2*r+1]-e[2*o+1])*(e[2*s]-e[2*r]);if(!(Math.abs(i)<1e-9)){if(n===0)n=Math.sign(i);else if(Math.sign(i)!==n)return!1}}return!0}const lO=1e-6;function uO(e,t){const n=t.length/2,o=Mx(t)>=0?1:-1;let r=e;for(let s=0;s<n&&r.length;s++){const i=t[2*s],a=t[2*s+1],c=t[2*((s+1)%n)]-i,u=t[2*((s+1)%n)+1]-a;if(Math.hypot(c,u)<lO)continue;const f=(p,m)=>o*(c*(m-a)-u*(p-i)),d=r.length/2,h=[];for(let p=0;p<d;p++){const m=r[2*p],g=r[2*p+1],y=(p+1)%d,v=r[2*y],M=r[2*y+1],b=f(m,g),w=f(v,M);if(b>=0&&h.push(m,g),b>=0!=w>=0){const A=b/(b-w);h.push(m+(v-m)*A,g+(M-g)*A)}}r=h}return r.length>=6?r:[]}const fO=1e-6,dO=64;function yg(e,t,n,o){const[r,s,i,a]=MC(e);let c=Math.max(2,Math.round((i-r)/t)),u=Math.max(2,Math.round((a-s)/t));for(;;){const f=[];for(const d of AC(r,s,i,a,c,u,o)){const h=uO(d,e);h.length&&ki(h)>fO&&f.push(h)}if(f.length>=n||c*u>=dO)return f;c++,u++}}function hO(e){const t=e.length/2;let n=0;for(let o=0;o<t;o++){const r=(o+1)%t;n+=Math.hypot(e[2*r]-e[2*o],e[2*r+1]-e[2*o+1])}return n}function L5(e,t,n,o){if(cO(e))return yg(e,t,n,o);const[r,s]=Ax(e),i=Math.max(n,Math.round(hO(e)/t)),a=Math.max(Fe.anneauxMin,Math.round(Math.sqrt(ki(e)/Math.PI)/t));return kC(r,s,e,i,a,o)}function E5(e,t,n,o,r){const{parts:s,anneaux:i}=wC(n,o);return kC(e,t,aO(e,t,n,o),s,i,r)}function Dp(e){return e.t==="dot"||e.t==="square"||e.t==="diamond"||e.t==="bar"}function pO(e){return e.t==="couloir"||e.t==="gate"||e.t==="bomb"||e.t==="bombsq"||Dp(e)&&!e.ar}function mO(e){return Dp(e)&&!!e.ar||e.t==="heart"}const Cx=2;function Hh(e){const t=e.life??0;return Math.floor(t/(e.t==="bombsq"?4:6))%2===1}function Rf(e){const t=e.life??0;return e.nested?7+2*Math.sin(t*.26):7}function Ff(e){const t=e.life??0;return e.nested?8+2*Math.sin(t*.26):8}function gO(e,t,n,o){return yO(e,t,iO(n),o).map(Na)}function yO(e,t,n,o){const r=e.y??0,s=Fe.partsMin;if(e.t==="dot"&&!e.ar)return E5(e.x,r,(e.s??0)*.5,n,o);if(Dp(e)&&!e.ar)return L5(CC(e),n,s.forme,o);switch(e.t){case"couloir":{const i=[];for(const{rect:a}of is(e,t)){const[c,u,f,d]=a;if(!(d-u>.5)||!(f-c>.5))continue;const h=Math.max(2,Math.round((f-c)/n)),p=Math.max(2,Math.round((d-u)/n));i.push(...AC(c,u,f,d,h,p,o))}return i}case"gate":{const i=e.cy??0,a=e.half??0,c=e.gap??0,u=e.w??me,f=[e.x,i-a,e.x+u,i-a,e.x+u/2,i-c/2],d=[e.x,i+a,e.x+u,i+a,e.x+u/2,i+c/2];return[...yg(f,n,s.forme,o),...yg(d,n,s.forme,o)]}case"bomb":return E5(e.x,r,Rf(e),n,o);case"bombsq":{const i=Ff(e),a=Wh(e.x-i,r-i,2*i,2*i,3,Fe.pointsCoin);return L5(a,n,s.carre,o)}default:return[]}}function CC(e){return Na(LC(e))}function LC(e){const t=e.y??0,n=e.s??0;switch(e.t){case"dot":return kx(e.x,t,n*.5,wx(n*.5));case"square":return Wh(e.x-n/2,t-n/2,n,n,4,Fe.pointsCoin);case"diamond":{const o=n*.62;return[e.x,t-o,e.x+o,t,e.x,t+o,e.x-o,t]}case"bar":{const o=e.w??0,r=e.h??0;return Wh(e.x-o/2,t-r/2,o,r,Math.min(o,r)/2,Fe.pointsCoin)}default:return[]}}function bO(e,t){const n=e.y??0;if(Dp(e))return[LC(e)];switch(e.t){case"couloir":{const o=[];for(const{cote:r,rect:s}of is(e,t)){const[i,a,c,u]=s;if(!(u-a>.5)||!(c-i>.5))continue;const f=EC(e,r);o.push([i+f,a,c+f,a,c+f,u,i+f,u])}return o}case"gate":{const o=e.cy??0,r=e.half??0,s=e.gap??0,i=e.w??me;return[[e.x,o-r,e.x+i,o-r,e.x+i/2,o-s/2],[e.x,o+r,e.x+i,o+r,e.x+i/2,o+s/2]]}case"bomb":{const o=Rf(e);return[kx(e.x,n,o,wx(o))]}case"bombsq":{const o=Ff(e);return[Wh(e.x-o,n-o,2*o,2*o,3,Fe.pointsCoin)]}default:return[]}}function EC(e,t){const n=e.fente,o=n?.etat==="presage"?Math.sin(n.t*1.9)*1.4:0,r=e.bouFis?Math.sin(e.bouFis.t*2.7)*1.1:0;return(n&&t===n.cote?o:0)+r}const S5=24,xO=22,bg=[12,21],SC=[[[7.5,16.5],[1.5,12.6],[1.5,7.4]],[[1.5,4.3],[3.9,2],[6.8,2]],[[9.6,2],[11.6,5.2],[12,8.6]],[[12.4,5.2],[14.4,2],[17.2,2]],[[20.1,2],[22.5,4.3],[22.5,7.4]],[[22.5,12.6],[16.5,16.5],[12,21]]];`${bg.join(" ")}${SC.map(e=>`C${e.map(t=>t.join(" ")).join(" ")}`).join("")}`;function PC(e,t,n,o){const r=o/S5,s=a=>t+(a[0]-S5/2)*r,i=a=>n+(a[1]-xO/2)*r;e.moveTo(s(bg),i(bg));for(const[a,c,u]of SC)e.bezierCurveTo(s(a),i(a),s(c),i(c),s(u),i(u));e.closePath()}const Lx=1.2;function L0(e,t){const n=parseInt(e.slice(1,3),16),o=parseInt(e.slice(3,5),16),r=parseInt(e.slice(5,7),16);return`rgba(${n},${o},${r},${t})`}function $f(e,t){const n=o=>{const r=parseInt(e.slice(o,o+2),16),s=parseInt(J.slice(o,o+2),16);return Math.round(r+(s-r)*t)};return`rgb(${n(1)},${n(3)},${n(5)})`}function TC(e,t,n,o,r,s,i=rp.lavis,a=Hs.large){const c=o/24,u=e.globalAlpha,f=e.createRadialGradient(t,n-2*c,0,t,n-1.5*c,13*c);f.addColorStop(0,L0(r,i.centre)),f.addColorStop(.75,L0(r,i.milieu)),f.addColorStop(1,r),e.globalAlpha=u*s,e.fillStyle=f,e.beginPath(),PC(e,t,n,o),e.fill(),e.globalAlpha=u*s*Hs.opacite,e.strokeStyle=$f(r,Hs.encre),e.lineWidth=a,e.stroke(),e.globalAlpha=u}const vO=(e,t,n)=>e+(t-e)*n,MO=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)};function po(e,t,n,o,r,s,i){const a=bo.duree/j*(.7+.6*r())*(o.sorte==="obstacle"?bo.obstacle:1),c=(r()-.5)*2*bo.ecart,u=bo.loin*s*(.4+.6*r()),f=(r()-.5)*2*bo.tourne,d=n*j/bo.grandit,h=i===void 0?1:bo.grain*vO(bo.petit,1,MO(d)),p={x:e,y:t,tb:n,T:a,rot:f,eclat:{dev:c,loin:u,e0:h},aire:i??1/0,poids:0};return o.sorte==="montagne"?{...p,couche:o.couche}:p}function DC(e){return!1}function BC(e,t,n,o,r){const s=(t-e.tb)/e.T;if(!(s>=0&&s<1))return null;const i=e.eclat,a=Math.atan2(e.y-o,e.x-n)+i.dev,c=i.loin*(1-(1-s)**2),u=r??{x:0,y:0,e:0,rot:0,u:0,vers:0};return u.x=e.x+Math.cos(a)*c,u.y=e.y+Math.sin(a)*c,u.e=i.e0*(1-s)**bo.fonte,u.rot=e.rot*s,u.u=0,u.vers=0,u}function wO(e,t){return 0}function P5(e,t){return 0}function Jn(e){return e/te.ecranRef}const Os=Fe.obstacles;function Ks(e){return e.t==="couloir"||e.t==="gate"?e.cy??0:e.y??0}function Ul(e,t){if(e.t==="couloir")return is(e,t).map(r=>r.rect);if(e.t==="gate"){const r=e.cy??0,s=e.half??0,i=e.gap??0,a=e.w??me;return[[e.x,r-s,e.x+a,r-i/2],[e.x,r+i/2,e.x+a,r+s]]}const n=e.y??0,o=Math.max(e.s??0,e.w??0,e.h??0,18)/2+2;return[[e.x-o,n-o,e.x+o,n+o]]}function RC(e,t,n){return Ul(e,n).some(([o,r,s,i])=>s>0&&o<t&&i>0&&r<n)}function AO(e,t){let n=1/0;for(const[o,r,s,i]of Ul(e,t)){const a=Math.max(o-l.birdX,0,l.birdX-s),c=Math.max(r-l.birdY,0,l.birdY-i);n=Math.min(n,Math.hypot(a,c))}return n}function T5(e,t,n){let o=n?1/0:-1/0;for(const r of Ul(e,t))o=n?Math.min(o,r[0]):Math.max(o,r[2]);return o}function kO(e,t,n){return Ul(e,n).every(o=>o[2]<=t)}function vr(){const e=il(Ne,!1),t=_.origine,n=_.largeur||l.width,o=_.hauteur||l.height;return{ox:t.x,oy:t.y,W:n,H:o,x:e.x,y:e.y,dmax:Jb(n,o,{x:e.x+t.x,y:e.y+t.y})}}function Ca(e,t,n){return La(e,t+e.ox,n+e.oy)}function La(e,t,n){return GR(t,n,e.W,e.H,{x:e.x+e.ox,y:e.y+e.oy})}const xg=3;let bd=null;function CO(e,t=l.width,n=l.height){const o=`${e.ox}|${e.oy}|${e.W}|${e.H}|${e.x}|${e.y}|${t}|${n}`;if(bd&&bd.cle===o)return bd.t;const r=Math.max(1,Math.ceil(n/xg)),s=[];for(let a=0;a<=r;a++)s.push(Ca(e,t-1,Math.min(n-1,n*a/r)));s.sort((a,c)=>a-c);const i=s[Math.min(s.length-1,Math.ceil(Fe.bordNoir*s.length)-1)];return bd={cle:o,t:i},i}function D5(){return l.gcPhase!=="montee"||l.gcT<Ne?!1:l.gcT>=CO(vr())}function LO(e,t,n){const o=[];for(const[r,s,i,a]of Ul(e,n)){const c=Math.max(0,r),u=Math.max(0,s),f=Math.min(t,i),d=Math.min(n,a);if(f<c||d<u)continue;const h=Math.max(1,Math.ceil((f-c)/xg)),p=Math.max(1,Math.ceil((d-u)/xg));for(let m=0;m<=h;m++){const g=c+(f-c)*m/h;o.push(g,u,g,d)}for(let m=1;m<p;m++){const g=u+(d-u)*m/p;o.push(c,g,f,g)}}return o}function EO(e,t){let n=1/0;for(const[r,s,i,a]of Ul(e,l.height)){const c=Math.max(r-t.x,0,t.x-i),u=Math.max(s-t.y,0,t.y-a);n=Math.min(n,Math.hypot(c,u))}const o=Oe.proche*FR(n-Wb(t.H),t.dmax);return IR(o)}function SO(e,t,n=l.gcT,o=!1,r=0){const s=EO(e,t);if(s>n+r)return s;const i=LO(e,l.width,l.height);let a=1/0;for(let c=0;c<i.length;c+=2){const u=Ca(t,i[c],i[c+1]);if(u<a&&(a=u,o&&a<=n))return a}return a}function wc(e,t,n,o=-1,r=!1){return{sorte:t,tb:n,tb0:n,des:l.gcT,x0:e.x,y0:Ks(e),px:r?e.pvx??e.x:e.x,py:r?e.pvy??Ks(e):Ks(e),eclats:[],cache:-1,palitDes:o,avale:-1}}function FC(e,t,n){e.fente&&(e.fente.etat==="attente"||e.fente.etat==="presage")&&(e.fente.etat="fini"),delete e.bouFis;let o=1/0;return(e.t==="bomb"||e.t==="bombsq")&&(o=Math.max(t+1,t+(e.fuse??0)-(e.life??0)-1)),ne()?wc(e,"palit",o,o,n):pO(e)?wc(e,"fendu",o,-1,n):mO(e)&&!(e.t==="heart"&&e.rare)?wc(e,"entier",o,-1,n):wc(e,"palit",o,o,n)}function $C(e){if((e.t==="bomb"||e.t==="bombsq")&&Hh(e)){const t=e.t==="bombsq"?4:6;e.life=(e.life??0)+t-(e.life??0)%t}}function PO(){const e=l.width,t=l.height,n=l.gcT;for(const o of l.obs)if(!o.dead&&(o.gc?.eclats.length||$C(o),!o.gc)){if(!RC(o,e,t)){o.dead=!0;continue}o.gc=FC(o,n,!1)}}function TO(e,t,n){$C(e),t.x0=e.x,t.y0=Ks(e);for(const o of gO(e,l.height,Jn(l.height),n))t.eclats.push({poly:o,tb:1/0,h:0,cache:-1,avale:-1})}function qC(){return 1-(1-fs())*Wr()}function vg(e,t){return[1,3,5].map(n=>parseInt(e.slice(n,n+2),16)*t)}function DO(e){return e.t==="gate"?(e.flash??0)>0?ma:We:J}function Mg(e,t){const n=il(l.gcT,!1);return n.r>Os.margeSphere&&Math.hypot(e-n.x,t-n.y)<n.r-Os.margeSphere}function _C(e,t,n,o,r,s,i=0){const a=l.height,c=IC(t,-o,-r),u=i?c:sO(c,0,0,l.width,a);if(!u.length)return!1;const[f,d]=Ax(u),h=qC();return l.gcPremier.pieces.push({sorte:"eclat",p:po(f+_.origine.x,d+_.origine.y,n,{sorte:"obstacle"},s,Jn(a),ki(u)),poly:u.map((p,m)=>p-(m%2?d:f)),v:$e.elan*o,encre:vg(DO(e),h),terne:vg(We,h),trait:i}),!0}function BO(e,t,n,o,r){const s=qC(),i=vg(Fl,s).map(a=>Math.max(0,Math.min(255,Math.round(a))));l.gcPremier.pieces.push({sorte:"coeur",p:po(n+_.origine.x,o+_.origine.y,t,{sorte:"obstacle"},r,Jn(l.height)),rang:-1,larg:(e.s??0)*Lx,couleur:`#${i.map(a=>a.toString(16).padStart(2,"0")).join("")}`,bord:Hs.large})}function RO(e){const[t,n,o,r]=MC(e);return t>=0&&n>=0&&o<=l.width&&r<=l.height}function IC(e,t,n){return e.map((o,r)=>o+(r%2?n:t))}function FO(e=Math.random){const t=l.gcT,n=l.width,o=l.height,r=l.gcPhase==="montee",s=l.gcPhase==="effondrement",i=r||s,a=vr();for(const c of l.obs){if(c.dead)continue;if(!c.gc)if(!r)c.gc=wc(c,"palit",t,t);else if(RC(c,n,o)&&kO(c,n,o))c.gc=FC(c,t,!0);else continue;const u=c.gc,f=u.px-c.x,d=u.py-Ks(c);if(u.px=c.x,u.py=Ks(c),r&&(c.t==="bomb"||c.t==="bombsq")&&u.des<t&&!pr(c)&&t<u.tb){const m=Math.max(t,t+(c.fuse??0)-(c.life??0)-1);m<u.tb&&(u.palitDes===u.tb&&(u.palitDes=m),u.tb=m,u.tb0=Math.min(u.tb0,m))}if(c.ar&&c.phase==="gone"){c.dead=!0;continue}if(i&&t<u.tb){const m=c.t==="bomb"||c.t==="bombsq",g=SO(c,a,t,!m,m?Fe.fleches/j:0);m?g-t<=Fe.fleches/j&&(u.tb0=Math.min(u.tb0,Math.max(g,t+Math.round(Fe.fleches/j)))):u.tb0=Math.min(u.tb0,g),(m?t>=u.tb0:t>=g)&&(u.tb=t)}const h=T5(c,o,u.sorte==="entier"),p=s&&(AO(c,o)<Os.pres||f>0&&h<Os.bord);if(p&&t<u.tb&&(u.tb=t),u.palitDes>t&&t>=u.tb&&(u.palitDes=t),u.palitDes>=0){(t-u.palitDes)*j>=$e.palit&&(c.dead=!0);continue}if(u.avale>=0){(t-u.avale)*j>=Os.avale&&(c.dead=!0);continue}if(u.sorte==="fendu"){i&&!u.eclats.length&&t>=u.tb&&TO(c,u,e);const m=c.x-u.x0,g=Ks(c)-u.y0;let y=0;const v=!r||p||c.t==="bomb"||c.t==="bombsq";for(const M of u.eclats){if(i&&M.cache<0&&M.avale<0){const w=IC(M.poly,m,g),[A,C]=Ax(w);if(M.tb===1/0&&t>=u.tb&&(v||Ca(a,A,C)<=t)&&(M.tb=t),t<M.tb){(M.cache<0||M.cache>t)&&y++;continue}if(Mg(A,C))M.avale=t;else{const E=_C(c,w,t,f,d,e);M.cache=E?t+$e.relais:t}}!(M.avale>=0&&(t-M.avale)*j>=Os.avale)&&(M.cache<0||M.cache>t)&&y++}u.eclats.length&&!y&&(c.dead=!0)}else u.sorte==="entier"&&(i&&u.cache<0&&t>=u.tb&&!$O(c,u,t,f,d,e)&&f>0&&T5(c,o,!0)<0&&(u.palitDes=t),u.cache>=0&&t>=u.cache&&(c.dead=!0))}for(const c of l.obs)!c.dead&&(c.flash??0)>0&&(!r||pr(c))&&(c.flash=(c.flash??0)-1)}function $O(e,t,n,o,r,s){const i=e.y??0;if(e.t==="heart"){const c=(e.s??0)*Lx/2+2;return e.x-c<0||e.x+c>l.width||i-c<0||i+c>l.height?!1:(Mg(e.x,i)?t.avale=n:(BO(e,n,e.x-o,i-r,s),t.cache=n+$e.relais),!0)}const a=CC(e);return RO(a)?(Mg(e.x,i)?t.avale=n:(_C(e,a,n,o,r,s,e.ar?Cx:0),t.cache=n+$e.relais),!0):!1}function qO(){const e=l.gcT;for(const t of l.obs){if(t.dead)continue;const n=t.gc??(t.gc=wc(t,"palit",e));n.sorte==="entier"&&n.cache>=0||(n.palitDes<0||n.palitDes>e)&&n.avale<0&&(n.palitDes=e)}}function _O(){for(const e of l.obs)e.gc&&(pr(e)?e.dead=!0:delete e.gc)}function IO(){l.obs=[],l.eclatsFente=[],l.floats=[],l.braise=null}function Ex(e,t=l.gcT){const n=e.gc;return n?n.avale>=0?Math.max(0,Math.min(1,1-(t-n.avale)*j/Os.avale)):n.palitDes<0?1:Math.max(0,Math.min(1,1-(t-n.palitDes)*j/$e.palit)):1}function OO(e,t=l.gcT){return e.avale<0?1:Math.max(0,Math.min(1,1-(t-e.avale)*j/Os.avale))}function OC(e,t=l.gcT){const n=e.gc;if(!n)return 1;if(t>=n.tb)return 0;const o=Math.max(1,Math.min(Fe.fleches/j,n.tb0-n.des));return Math.max(0,Math.min(1,(n.tb0-t)/o))}const E0=(e,t,n)=>Math.max(t,Math.min(n,e)),Ac=(e,t,n)=>e+(t-e)*n,Sx=e=>{const t=E0(e,0,1);return t*t*(3-2*t)},UO=Math.PI*2,Jd=6,oa=.001,S0=.999,QO=Ne,ra=gt(Oa),Px=gt(cs)+tt.reforme/j,NO=Math.ceil(cs+tt.reforme/j);function P0(e,t=!1){if(t)return 0;const n=gt(e);return n<ra?n>=Qr()?1:0:(1-E0((n-ra)/(Px-ra),0,1))**2}function B5(e,t=!1){return t?0:e>=Oa?1:P0(e)}function UC(e,t,n){let o=e,r=t;if(n(o))return o;for(;r-o>1;){const s=o+r>>1;n(s)?r=s:o=s}return r}const Bp=(()=>{const{x0:e,x1:t,y0:n,y1:o}=tt.boite,r=tt.pas,{queue:s,bec:i}=tt.corps,a=[];let c=0;for(let u=0;e+u*r<t;u++)for(let f=0;n+f*r<o;f++){const d=e+(u+.5)*r,h=n+(f+.5)*r,p=E0((d-s)/(i-s),0,1),m=E0(tt.hasard*jt(Jd,u,f,0)+(1-tt.hasard)*p,.001,.999),g=UC(QO,Oa,v=>P0(v)>=m),y=ra+(1-Math.sqrt(m))*(Px-ra);a.push({i:c++,x:d,y:h,s:r,h:m,tb:g,boule:Math.hypot(d,h)<=Kr,tr:y,an:UO*jt(Jd,u,f,1),loin:tt.loin+tt.plusLoin*jt(Jd,u,f,2)})}return a})(),jO=(()=>{const e=new Map;for(const t of Bp){const n=e.get(t.tb);n?n.push(t):e.set(t.tb,[t])}return e})();function GO(e){return jO.get(e)??[]}const Tx=[0,1].map(e=>{const t=tt.oeil,n=[];for(let o=0;o<t;o++)for(let r=0;r<t;r++)n.push({u:-1+(o+.5)*2/t,v:-1+(r+.5)*2/t,h:tt.oeilDe+tt.oeilEn*jt(Jd,100+e,o,r)});return n});function Rp(e){const t=1.6*e,n=2+.8*t;return[[n,-(5+t)],[n,5+t]]}const Us=2/tt.oeil;function zO(e,t=0){const n=(m,g)=>m+(g-m)*e,o=Kr,r=n(-3,0),s=n(14,o),i=n(10,o),a=[];for(let m=0;m<=32;m++){const g=-Math.PI/2+m/32*Math.PI;a.push([r+Math.cos(g)*s,Math.sin(g)*i])}const c=[n(-2,-.5*o),n(3,o)],u=[n(-9,-.92*o),n(2+t*.5,.38*o)],f=[n(-13,-1.02*o),n(t,0)],d=[n(-9,-.92*o),n(-2+t*.5,-.38*o)],h=[n(-2,-.5*o),n(-3,-o)],p=(m,g,y)=>{for(let v=1;v<=8;v++){const M=v/8,b=1-M;a.push([b*b*m[0]+2*b*M*g[0]+M*M*y[0],b*b*m[1]+2*b*M*g[1]+M*M*y[1]])}};return p([r,i],c,u),p(u,f,d),p(d,h,[r,-i]),a}function VO(e,t,n){let o=!1;for(let r=0,s=n.length-1;r<n.length;s=r++){const[i,a]=n[r],[c,u]=n[s];a>t!=u>t&&e<(c-i)*(t-a)/(u-a)+i&&(o=!o)}return o}function JO(e,t=!1){if(t)return[];const n=gt(e),o=tt.revient/j;if(n<ra-o||n>=Px)return[];const r=[];for(const s of Bp){if(!s.boule)continue;const i=(n-(s.tr-o))/o;i>0&&i<1&&r.push({q:s,k:1-i*i})}return r}function Dx(e){const t=No(e).effondrement;return Sx((t-Fe.zephyr.rouleDe-tt.detacheApres)/tt.detacheEn)}function WO(e){const t=tt.rentre/j;return Sx((gt(e)-(ra-t))/t)}const wg=UC(as,Oa,e=>Dx(e)>0);function HO(e,t){const n=Oa-wg+1,o=new Float64Array(n),r=new Float64Array(n),s=new Float64Array(n);for(let i=0;i<n;i++){const a=yx(wg+i,e,t);o[i]=a?a.x:i?o[i-1]:e.x,r[i]=a?a.y:i?r[i-1]:e.y,s[i]=i?s[i-1]+Math.hypot(o[i]-o[i-1],r[i]-r[i-1]):0}return{xs:o,ys:r,long:s}}function YO(e,t){const n=E0(t-wg,0,e.long.length-1);return e.long[Math.floor(n)]}function XO(e,t){const n=e.long,o=n.length-1;if(t<=0||o<=0)return{x:e.xs[0],y:e.ys[0]};if(t>=n[o])return{x:e.xs[o],y:e.ys[o]};let r=0,s=o;for(;s-r>1;){const a=r+s>>1;n[a]<t?r=a:s=a}const i=(t-n[r])/Math.max(1e-6,n[s]-n[r]);return{x:Ac(e.xs[r],e.xs[s],i),y:Ac(e.ys[r],e.ys[s],i)}}const qf=e=>3.5*(1+.75*e);function KO(e,t,n,o){const r=Dx(e),s=WO(e);if(r<=.01||s>=S0)return null;const i=YO(o,e),a=Kr*t.echelle,c=qf(t.peur)*t.echelle,u=tt.chevauche,f=1-Sx(r*1.5),d=h=>{const p=(a+c)*(1-u)+h*2*c*(1-.5*u),m=i-p*r*(1-s),g=XO(o,m),[y,v]=n[h];return{x:Ac(Ac(g.x,y,f),t.x,s),y:Ac(Ac(g.y,v,f),t.y,s),echelle:t.echelle*(1-s),tour:m/Math.max(1e-6,c)+h}};return[d(0),d(1)]}function R5(e){const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}const QC=2*Ee.aller+Ee.tenue,ZO=Math.max(QC,Ee.retard+1);function eU(e){return e<0||e>=QC?0:e<Ee.aller?R5(e/Ee.aller):e<Ee.aller+Ee.tenue?1:1-R5((e-Ee.aller-Ee.tenue)/Ee.aller)}function tU(e){const t=Math.hypot(1,Ee.haut);return[e*Ee.portee/t,-.35*Ee.portee/t]}function Yh(e,t){const n=l.pretBleuAge,o=l.pretRougeAge;let r,s;if(o>=0&&(n<0||o<=n))r=1,s=o;else if(n>=0)r=-1,s=n;else return[e,t];const i=eU(s),[a,c]=tU(r);return[e+(a-e)*i,t+(c-t)*i]}function NC(e){return e<0?ci:Rl}const nU=9;function oU(e){l.smoke.push({x:l.birdX+e*nU,y:l.birdY-2,vx:e*Ee.elan,vy:-1.6*Ee.monte,life:Ee.vie,maxLife:Ee.vie,r0:Ee.taille,a:Ee.encre,derive:Ee.emporte,gonfle:Ee.taille*Ee.gonfle,pouvoir:e})}function F5(e,t){return e<0?-1:(e===Ee.retard&&oU(t),e+1>=ZO?-1:e+1)}function rU(){if(l.apercu)return;const e=nx()||Oh(l.pretBleu,l.slowGauge,l.slowActive),t=ox()||Oh(l.pretRouge,l.wipeGauge,l.bouOn);l.pretBleuAge=e&&!l.pretBleu?0:F5(l.pretBleuAge,-1),l.pretRougeAge=t&&!l.pretRouge?0:F5(l.pretRougeAge,1),l.pretBleu=e,l.pretRouge=t}function Bx(){return l.gcPhase==="montee"&&l.gcT>=Ne}const T0=e=>[1,3,5].map(t=>parseInt(e.slice(t,t+2),16)),Ag=(e,t)=>[(e[0]??0)*t,(e[1]??0)*t,(e[2]??0)*t];function jC(){return 1-(1-fs())*Wr()}function GC(e,t,n,o,r,s,i,a){const c=o/2,u=Na([-c,-c,c,-c,c,c,-c,c]);e.pieces.push({sorte:"eclat",p:po(t+_.origine.x,n+_.origine.y,r,{sorte:"vol"},a,Jn(l.height),ki(u)),poly:u,v:0,encre:s,terne:i})}function $5(e,t,n,o=0){for(let r=0;r<8;r++){const s=r<4,i=s?r*Math.PI/2-Math.PI/2:(r-4)*Math.PI/2-Math.PI/4,a=Math.cos(i),c=Math.sin(i),u=(s?1.1:.5)*n,f=e*a+t*c;if(f<-o||f>u+o)continue;const d=Math.max(0,Math.min(1,f/u)),h=-e*c+t*a-(s?Math.sin(d*3)*1.2:0),p=s?(n*.38*Math.pow(1-d,.8)+.4)/2:(n*.14*(1-d)+.3)/2;if(Math.abs(h)<=p+o)return!0}return!1}const q5=new Map;function zC(e){const t=q5.get(e);if(t)return t;const n=qd.braise*e,o=Math.ceil(1.15*e/n),r=[];for(let i=-o;i<o;i++)for(let a=-o;a<o;a++){const c=(i+.5)*n,u=(a+.5)*n;$5(c,u,e,n*.75)&&r.push({x:c,y:u,encre:$5(c,u,e)})}const s={pas:n,c:r};return q5.set(e,s),s}function sU(e,t,n=l.gcT,o=vr(),r=Math.random){const{pas:s,c:i}=zC(e.s),a=Math.cos(e.rot),c=Math.sin(e.rot),u=ne(),f=T0(ai),d=Ag(T0(We),jC());for(let h=0;h<i.length;h++){if(e.noir&&e.noir[h]>=0)continue;const p=i[h],m=e.x+p.x*a-p.y*c,g=e.y+p.x*c+p.y*a;Ca(o,m,g)>n||(e.noir||(e.noir=new Int32Array(i.length).fill(-1)),e.noir[h]=n,p.encre&&!u&&GC(l.gcPremier,m-t,g,s,n,f,d,r))}return!!e.noir}function VC(e,t,n=l.gcT){const o=e.noir?.[t]??-1;return o>=0&&n-o>=$e.relais}function iU(e,t=l.gcT){if(!e.noir)return!1;for(let n=0;n<e.noir.length;n++)if(!VC(e,n,t))return!1;return!0}function aU(e){return e.porte?T0(ma):e.pouvoir!==void 0?T0(NC(e.pouvoir)):_b(e.glycine??0)}function cU(e,t,n,o,r){if(t.maxLife-t.life<=1||t.fil!==void 0&&(t.ne??0)%qd.fil!==0)return;const s=t.fil!==void 0?zx(t):2*((t.r0??3)+(1-t.life/t.maxLife)*(t.gonfle??2)),i=aU(t),a=t.pouvoir!==void 0||!!t.porte;GC(e,t.x,t.y,Math.max(qd.grainMin,Math.min(qd.grainMax,s)),n,a?i:Ag(i,o),Ag(T0(We),o),r)}let ru=new Uint8Array(64);function lU(e,t=l.gcT,n=vr(),o=Math.random){const r=l.smoke;if(!r.length)return;ru.length<r.length&&(ru=new Uint8Array(r.length*2));let s=0;for(let f=0;f<r.length;f++){const d=r[f],h=Ca(n,d.x,d.y)<=t?1:0;ru[f]=h,s+=h}if(!s)return;const i=ne(),a=jC(),c=l.sillage,u=new Map;for(let f=r.length-1;f>=0;f--){const d=r[f],h=ru[f]===1;if(h&&!i&&cU(e,d,t,a,o),d.fil===void 0)continue;let p=u.get(d.fil);if(p||u.set(d.fil,p={vu:!1,trou:!1,neuf:d.fil}),h){p.vu&&(p.trou=!0);continue}p.trou&&(p.neuf=++c.fils,p.trou=!1),p.vu=!0,d.fil=p.neuf}l.smoke=r.filter((f,d)=>ru[d]!==1)}const uU=$u.bouchee/j;function fU(e=Math.random){l.gcPremier=Db(),l.gcPremier.heuresEclats=AD(e),l.gcPremier.bandeau=kD(K8(),String(Math.floor(l.score)).length,String(Math.floor(l.souffle)).length,Fb,e),dU(l.gcPremier)}function dU(e){const t=vr(),n=ds(),o=s=>{if(!s||!(s.width>0)||!(s.height>0))return null;const i=La(t,s.left-n.x+s.width/2,s.top-n.y+s.height/2);return i>Eh?1/0:i};for(const s of e.bandeau){const i=s.c;let a=null;if(i.sorte==="lettre"||i.sorte==="chiffre"){const c=Mf(i.sorte==="lettre"?{sorte:"lettre",rang:i.rang}:{sorte:"chiffre",id:i.id,rang:i.rang});a=c?o(Tp(c.n,c.i)?.boite):null}else i.sorte==="ferveur"?a=o(D("tawFerveur")?.getBoundingClientRect()):i.sorte==="pause"&&(a=o(D("tawPauseBtn")?.getBoundingClientRect()));a!==null&&(s.t=a)}const r=D("tawLives")?.querySelectorAll(".heart").length??0;for(let s=0;s<r;s++){const i=o(vf(s)?.getBoundingClientRect());i!==null&&e.heuresCoeurs.set(s,i)}if(e.heuresCoeurs.size)for(const s of e.bandeau)s.c.sorte==="coeur"&&(s.fait=!0);for(const s of["bleue","rouge"]){const i=D(s==="bleue"?"tawSlowBar":"tawWipeBar")?.getBoundingClientRect();if(!i||!(i.width>0))continue;const a=i.top-n.y+i.height/2,c=Math.max(1,Math.ceil(i.width/3));let u=1/0;for(let f=0;f<=c;f++)u=Math.min(u,La(t,i.left-n.x+i.width*f/c,a));e.heuresFils[s]=u>Eh?1/0:u}}function JC(){l.gcPremier=Db()}function hU(e=Math.random){const t=l.gcPremier,n=l.gcT;if(l.gcPhase==="montee"?pU(t,n,e):l.gcPhase==="effondrement"&&PU(t,n,e),l.gcPhase==="montee"&&BU(t),wU(t,n),Bx()&&lU(t,n),DU(t,n),kU(t,n,e),t.fils.length){for(const s of t.fils){const i=[...s.pts];for(const a of rO(s,n))vU(t,s,a,i,n,e)}t.fils.some(C5)&&(t.fils=t.fils.filter(s=>!C5(s)))}const o=t.pieces;let r=0;for(let s=0;s<o.length;s++){const i=o[s];i.p.tb+i.p.T+uU>=n&&(o[r++]=i)}o.length=r}function pU(e,t,n){for(const o of e.bandeau){if(o.fait)continue;const r=o.c;if(r.sorte==="coeur"){t>=o.t&&(o.fait=bU(e,t,n));continue}if(o.t===t)if(o.fait=!0,r.sorte==="lettre"){const s={sorte:"lettre",rang:r.rang};cl(e,s)||kg(e,t,n,s)}else if(r.sorte==="chiffre"){const s={sorte:"chiffre",id:r.id,rang:r.rang};!cl(e,s)&&Mf(s)&&kg(e,t,n,s)}else if(r.sorte==="ferveur"){const s=D("tawFerveur");s&&s.classList.contains("on")&&!s.classList.contains("cedee")&&_5(e,t,n,"tawFerveur")}else _5(e,t,n,"tawPauseBtn")}mU(e,t,n),gU(e,t,n);for(const o of["bleue","rouge"])e.heuresFils[o]===t&&HC(e,t,o);for(const o of e.heuresEclats)o===t&&MU(e,t,n)}function mU(e,t,n){for(const o of["tawScore","tawSouffle"]){const r=(D(o)?.textContent??"").length;for(let s=0;s<r;s++){if(e.bandeau.some(u=>u.c.sorte==="chiffre"&&u.c.id===o&&u.c.rang===s))continue;const i={sorte:"chiffre",id:o,rang:s},a=`${o}:${s}`;let c=e.chiffresNeufs.get(a);if(c===void 0){const u=Mf(i),f=u?Tp(u.n,u.i)?.boite:null,d=ds();c=f&&f.width>0?La(vr(),f.left-d.x+f.width/2,f.top-d.y+f.height/2):1/0,e.chiffresNeufs.set(a,c)}c<=t&&!cl(e,i)&&kg(e,t,n,i)}}}function gU(e,t,n){if(e.heuresCoeurs.size)for(const o of P6(Math.max(0,l.lives),Rx(e))){let r=e.heuresCoeurs.get(o);if(r===void 0){const s=vf(o)?.getBoundingClientRect(),i=ds();r=s&&s.width>0?La(vr(),s.left-i.x+s.width/2,s.top-i.y+s.height/2):1/0,e.heuresCoeurs.set(o,r)}r<=t&&WC(e,t,n,o)}}function _5(e,t,n,o){const r={sorte:"case",id:o};if(!cl(e,r)){e.aCacher.push({piece:r,des:t});for(const s of XC(r,ds())){const{x:i,y:a,...c}=s;e.pieces.push({...c,p:po(i,a,t,{sorte:"bandeau"},n,Jn(l.height))})}}}function ds(){const e=D("lavisFond")?.getBoundingClientRect();return{x:e?.left??0,y:e?.top??0}}function yU(){return Il(l.gcT,!1)}function Rx(e){const t=new Set(t$());for(const n of e.aCacher)n.piece.sorte==="coeur"&&t.add(n.piece.rang);return t}function bU(e,t,n){const o=P6(Math.max(0,l.lives),Rx(e));return o.length?(WC(e,t,n,o[0]),!0):!1}function WC(e,t,n,o){e.aCacher.push({piece:{sorte:"coeur",rang:o},des:t});const r=vf(o),s=r?.getBoundingClientRect();if(!r||!s||!(s.width>0))return;const i=ds();e.pieces.push({sorte:"coeur",p:po(s.left-i.x+s.width/2,s.top-i.y+s.height/2,t,{sorte:"bandeau"},n,Jn(l.height)),rang:o,larg:s.width,couleur:KC(getComputedStyle(r).color)??Fl})}function kg(e,t,n,o){const r=Mf(o);e.aCacher.push({piece:o,des:t});const s=r?Tp(r.n,r.i):null;if(!s)return;const i=ds(),a=parseFloat(s.st.letterSpacing)||0;e.pieces.push({sorte:"texte",p:po(s.boite.left-i.x+(s.boite.width-a)/2,s.boite.top-i.y+s.boite.height/2,t,{sorte:"bandeau"},n,Jn(l.height)),ch:s.ch,police:vx(s.st),couleur:D0(fi(s.st.color)??jn(J)),corps:parseFloat(s.st.fontSize)||16,h:s.boite.height,efface:o.sorte==="chiffre"})}function HC(e,t,n){const o=n==="bleue"?"tawSlowBar":"tawWipeBar";e.coupe[n]=!0,e.depart[n]=t,n==="bleue"?(l.nueeBleuePret=!1,l.pretBleu=!1,l.nueeBleueC=-1):(l.nueeRougePret=!1,l.pretRouge=!1,l.nueeRougeC=-1),l.filetGrains.some(p=>p.cote===n)&&(l.filetGrains=l.filetGrains.filter(p=>p.cote!==n)),e.aCacher.push({piece:{sorte:"case",id:o},des:t});const r=D(o),s=r?.getBoundingClientRect();if(!r||!s||!(s.width>0))return;const i=Math.max(0,Math.min(1,n==="bleue"?l.slowGauge:l.wipeGauge)),a=D(n==="bleue"?"tawSlowFill":"tawWipeFill")?.getBoundingClientRect(),c=r.classList.contains("coude")&&parseFloat(r.style.getPropertyValue("--coude"))||0,u=Math.min(s.width,a&&a.height>0?a.width:s.width*i);if(u-c<$e.fil.vide)return;const f=ds(),[d,h]=n==="bleue"?[s.left+c,s.left+u]:[s.right-u,s.right-c];e.fils.push(nO(n,d-f.x,h-f.x,s.top-f.y+s.height/2,Math.min(3,Math.max(1,s.height)),t,yU(),Jn(_.hauteur),n==="bleue"?ci:Rl,_.largeur>0?xU(vr()):void 0))}const xU=e=>(t,n)=>Math.min(Eh,La(e,t,n));function vU(e,t,n,o,r,s){const i=o.length/2,a=o[2*n],c=o[2*n+1],u=n+1<i?n+1:n-1,f=o[2*u]-a,d=o[2*u+1]-c,h=Math.hypot(f,d)||1,p=f/h,m=d/h,g=t.L0/2,y=xC(t,r)*$e.fil.effrite.grain/2,v=[-p*g-m*y,-m*g+p*y,p*g-m*y,m*g+p*y,p*g+m*y,m*g-p*y,-p*g+m*y,-m*g-p*y];e.pieces.push({sorte:"eclat",p:po(a,c,r,{sorte:"cadre"},s,t.s,ki(v)),poly:Na(v),v:0,encre:fi(t.couleur)??jn(t.couleur),terne:jn(We)})}function I5(e,t){return pr(e)||!!e.gc&&t>=e.gc.tb}function MU(e,t,n){const o=$e.eclats,r=me/o.mur,s=o.bout*r,i=Jn(l.height),a=[],c=b=>b>o.marge&&b<l.width-o.marge;for(const b of l.obs)if(!(b.t!=="couloir"||b.dead||Hr(b)||I5(b,t)))for(const w of is(b,l.height)){const[A,C,E,L]=w.rect;(c(A)||c(E))&&L-C>=2*s&&a.push({sorte:"pan",o:b,r:w.rect})}for(const b of l.obs)b.t!=="bomb"&&b.t!=="bombsq"||b.dead||Hr(b)||b.bouncy||b.libre||I5(b,t)||!c(b.x)||a.push({sorte:"bombe",o:b});if(!a.length)return;const u=a[Math.floor(n()*a.length)],f=u.o;let d,h,p,m;if(u.sorte==="pan"){const[b,w,A,C]=u.r;m=(l.currentSpeed*l.tnScroll-(f.vx0??0))*l.slowMul;const E=n()<.5;d=(c(b)&&(E||!c(A))?b:A)-m,h=w+s+n()*Math.max(1,C-w-2*s),p=(o.taille+o.tailleEnPlus*n())*r*i}else{m=(l.currentSpeed*tl(f.x)-(f.vx0??0))*l.slowMul;const b=f.y??0;if(f.t==="bomb"){const w=n()*2*Math.PI,A=Rf(f);d=f.x+Math.cos(w)*A-m,h=b+Math.sin(w)*A}else{const w=Ff(f),A=Math.floor(n()*4),C=(2*n()-1)*w;d=f.x-m+(A===0?-w:A===1?w:C),h=b+(A===2?-w:A===3?w:C)}p=(o.taille+o.tailleEnPlus*n())*i}const g=Na([d,h,d+(n()-.5)*p*2,h+p,d+(n()-.5)*p*2,h-p]),y=(g[0]+g[2]+g[4])/3,v=(g[1]+g[3]+g[5])/3,M=fs();e.pieces.push({sorte:"eclat",p:po(y+_.origine.x,v+_.origine.y,t,{sorte:"bordDeMur"},n,i,ki(g)),poly:g.map((b,w)=>b-(w%2?v:y)),v:$e.elan*m,encre:Uc(jn(J),M),terne:Uc(jn(We),M)})}function wU(e,t){const n=GO(t),o=Bx();if(!n.length&&!o||ne())return;const r=l.gcPhase;if(r!=="montee"&&r!=="effondrement"&&r!=="entree")return;let s=l.birdX,i=l.birdY,a=1,c=0;if(r!=="montee"){const S=yx(t,{x:l.birdX,y:l.birdY},mx(!1));if(!S)return;s=S.x,i=S.y,a=S.echelle,c=S.roule}const u=Ql(),f=1-c,d=Math.cos(u.rot*f),h=Math.sin(u.rot*f),p=(1+(u.sx-1)*f)*a,m=(1+(u.sy-1)*f)*a,g=zO(c,u.queue),y=Wr(),v=1-(1-fs())*y,M=Uc(jn(J),v),b=Uc(jn(We),v),w=fi(el(mr(),y))??jn(J),A=D0(Uc(w,v)),C=Jn(l.height),E=(S,P)=>{const T=S*p,F=P*m;return[s+T*d-F*h,i+T*h+F*d]},L=S=>{if(!VO(S.x,S.y,g))return;const[P,T]=E(S.x,S.y),F=P+_.origine.x,B=T+_.origine.y,R=S.s*a/2,q=Na([-R,-R,R,-R,R,R,-R,R]);let $=0;const z=()=>jt(6,S.i,50,$++);e.pieces.push({sorte:"miette",p:po(F,B,t,{sorte:"zephyr"},z,C,ki(q)),poly:q,encre:M,terne:b,lisere:A})};for(const S of n)e.noirZephyr.has(S.i)||L(S);o&&AU(e,t,E,L)}function AU(e,t,n,o){const r=vr();for(const c of Bp){if(c.tb<=t||e.noirZephyr.has(c.i))continue;const[u,f]=n(c.x,c.y);Ca(r,u,f)>t||(e.noirZephyr.set(c.i,t),o(c))}const s=Kc(t),i=Rp(s),a=qf(s);for(let c=0;c<2;c++){const[u,f]=i[c],d=Tx[c];for(let h=0;h<d.length;h++){const p=100*c+h;if(e.noirYeux.has(p))continue;const[m,g]=n(u+d[h].u*a,f+d[h].v*a);Ca(r,m,g)<=t&&e.noirYeux.set(p,t)}}}function kU(e,t,n){const o=YC(t);if(!(!o||ne()))for(const r of o.segs)r.vole&&r.tb===t&&LU(e,t,n,r,o)}function YC(e=l.gcT){const t=l.gcPhase;if(t!=="montee"&&t!=="effondrement"&&t!=="entree"||e<$c-1)return null;const n=l.gcCadre,o=_.origine;return n&&n.taille.W===l.width&&n.taille.H===l.height&&n.taille.coinX===o.x&&n.taille.coinY===o.y?n:l.gcCadre=CU(n,e)}function CU(e,t){const n=_.origine,o={W:l.width,H:l.height,coinX:n.x,coinY:n.y},r=D("taw")?.querySelector(".g-cadre")??null,s=r?getComputedStyle(r):null,i=parseFloat(s?.borderTopWidth??""),a=e?.largeur??(i>0?i:sF),c=e?.encre??(s&&fi(s.borderTopColor))??jn(J),u=Uc(jn(We),fs()),f=r?.getBoundingClientRect();let d=[];if(f&&f.width>a&&f.height>a){const h=ds(),p=parseFloat(s?.borderTopLeftRadius??"")||0,m={x:f.left-h.x+a/2,y:f.top-h.y+a/2,w:f.width-a,h:f.height-a},g=iF(m,Math.max(0,p-a/2),$e.cadre.pas),y=vr();d=cF(g,(v,M)=>La(y,v,M),$c,_8),e&&(d=lF(e.segs,d,t))}return{segs:d,largeur:a,encre:c,terne:u,taille:o}}function LU(e,t,n,o,r){const s=Na(uF(o,r.largeur));e.pieces.push({sorte:"eclat",p:po((o.x0+o.x1)/2,(o.y0+o.y1)/2,t,{sorte:"cadre"},n,Jn(l.height),ki(s)),poly:s,v:0,encre:r.encre,terne:r.terne})}function EU(e,t){switch(e.sorte){case"coeur":case"lettre":return t.sorte===e.sorte&&t.rang===e.rang;case"chiffre":return t.sorte==="chiffre"&&t.id===e.id&&t.rang===e.rang;case"case":return t.sorte==="case"&&t.id===e.id;case"nom":return t.sorte==="nom"}}function cl(e,t){return e$(t)||e.aCacher.some(n=>EU(n.piece,t))}function O5(e,t){return{x:e.left-t.x+e.width/2,y:e.top-t.y+e.height/2}}function U5(e,t,n){const o=Tp(e,t);if(!o||!o.ch.trim())return null;const r=parseFloat(o.st.letterSpacing)||0;return{sorte:"texte",x:o.boite.left-n.x+(o.boite.width-r)/2,y:o.boite.top-n.y+o.boite.height/2,ch:o.ch,police:vx(o.st),couleur:D0(fi(o.st.color)??jn(J)),corps:parseFloat(o.st.fontSize)||16,h:o.boite.height}}function XC(e,t){switch(e.sorte){case"lettre":case"chiffre":{const n=Mf(e),o=n?U5(n.n,n.i,t):null;return o?[o]:[]}case"coeur":{const n=vf(e.rang),o=n?.getBoundingClientRect();return!n||!o||!(o.width>0)?[]:[{sorte:"coeur",...O5(o,t),rang:e.rang,larg:o.width,couleur:KC(getComputedStyle(n).color)??Fl}]}case"case":{const n=D(e.id);if(!n)return[];if(e.id==="tawFerveur"){const s=n.firstChild;if(!(s instanceof Text))return[];const i=[];for(let a=0;a<s.data.length;a++){const c=U5(s,a,t);c&&i.push(c)}return i}const o=n.getBoundingClientRect();if(!(o.width>0))return[];const r=getComputedStyle(n);return[{sorte:"pause",...O5(o,t),l:o.width,h:o.height,rayon:parseFloat(r.borderTopLeftRadius)||0,bord:D0(fi(r.borderTopColor)??jn(J)),barres:D0(fi(r.color)??jn(J))}]}default:return[]}}function SU(e=Math.random){gp();const t=l.gcPremier,n=ds(),o=[],r=d=>{if(cl(t,d))return;const h=XC(d,n),p=h.length?h.reduce((m,g)=>m+g.x,0)/h.length:1/0;o.push({r:{sorte:"piece",cacher:d,copies:h},x:p})},s=K8();for(let d=0;d<s;d++)r({sorte:"lettre",rang:d});const i=Math.max(0,l.lives),a=D("tawLives")?.querySelectorAll(".heart").length??0;for(let d=0;d<Math.min(a,i);d++)r({sorte:"coeur",rang:d});for(const d of["tawScore","tawSouffle"]){const h=(D(d)?.textContent??"").length;for(let p=0;p<h;p++)r({sorte:"chiffre",id:d,rang:p})}const c=D("tawFerveur");c&&c.classList.contains("on")&&!c.classList.contains("cedee")&&r({sorte:"case",id:"tawFerveur"}),r({sorte:"case",id:"tawPauseBtn"});for(const d of["bleue","rouge"]){if(t.coupe[d])continue;const h=D(d==="bleue"?"tawSlowBar":"tawWipeBar")?.getBoundingClientRect();o.push({r:{sorte:"jauge",cote:d},x:h?h.left-n.x+h.width/2:1/0})}o.sort((d,h)=>d.x-h.x);const u=Fe.bandeau,f=o.length;t.restes=o.map(({r:d},h)=>({r:d,tb:as+Math.round((u.de+(f>1?u.fenetre*h/(f-1):0)+u.hasard*e())*te.effondrement/j),fait:!1}))}function PU(e,t,n){for(const o of e.restes){if(o.fait||t<o.tb)continue;o.fait=!0;const r=o.r;if(r.sorte==="jauge"){e.coupe[r.cote]||HC(e,t,r.cote);continue}if(!cl(e,r.cacher)){e.aCacher.push({piece:r.cacher,des:t});for(const s of r.copies){const{x:i,y:a,...c}=s;e.pieces.push({...c,p:po(i,a,t,{sorte:"bandeau"},n,Jn(l.height))})}}}}function TU(){for(const e of l.gcPremier.restes)e.fait=!0}function DU(e,t){if(!e.aCacher.length)return;const n=e.aCacher.filter(o=>t<o.des+$e.relais?!0:(rg(o.piece),!1));n.length!==e.aCacher.length&&(e.aCacher=n)}function BU(e){const t=Math.max(0,l.lives);for(const n of Rx(e))n>=t&&RU(e,n,!1)}function RU(e,t,n){const o=e.aCacher.findIndex(r=>r.piece.sorte==="coeur"&&r.piece.rang===t);o>=0?e.aCacher.splice(o,1):n$(t,n),e.pieces=e.pieces.filter(r=>!(r.sorte==="coeur"&&r.rang===t))}function fi(e){return hC(e)}function KC(e){const t=fi(e);return t?`#${t.map(n=>Math.max(0,Math.min(255,n)).toString(16).padStart(2,"0")).join("")}`:null}function jn(e){return[1,3,5].map(t=>parseInt(e.slice(t,t+2),16))}function Uc(e,t){return[e[0]*t,e[1]*t,e[2]*t]}function D0(e){return`rgb(${Math.round(e[0])},${Math.round(e[1])},${Math.round(e[2])})`}const ZC=["montee","effondrement","entree","tube","choix","retour"],sa=e=>ZC.indexOf(e),FU=["tawSouffle","tawFerveur","tawScore","tawLives","tawPauseBtn","tawSlowBar","tawWipeBar"];function $U(){if(!wi()){if(l.gcOuverture>=0){++l.gcOuverture>=tC&&_U();return}!l.gcGarde&&Sh(l)&&(l.gcGarde=!0,l.relic&&l.relic.trem===void 0&&Ua()),l.flightFrames>=l.gcA&&!Bb(l)&&qU()}}function qU(){wi()||l.gcOuverture>=0||(l.gcA=1/0,l.gcGarde=!0,l.gcOuverture=0,l.relic&&l.relic.trem===void 0&&Ua())}function _U(){wi()||(l.gcA=1/0,l.gcGarde=!0,l.gcOuverture=-1,l.gcMort=-1,l.gcPhase="montee",l.gcT=0,l.gcTube=v6(bh("tube"),!1,hr.duree),l.gcTube.avance=nL(as),l.gcChoix=null,l.gcRetour=-1,l.gcDefile=[0],l.gcCadre=null,fU(),Ua())}const IU={effondrement:as,entree:F8,tube:cs};function OU(e){l.gcPhase=e;const t=IU[e];switch(t!==void 0&&(l.gcT=Math.max(l.gcT,t)),e){case"effondrement":{PO(),SU(),l.braise&&l.braise.trem===void 0&&!l.braise.noir&&mp(),l.relic&&l.relic.trem===void 0&&Ua(),l.slowActive&&(l.slowActive=!1,l.slowTimer=0),l.bouOn&&(l.bouOn=!1,l.bouT=0,Qb(.4));break}case"entree":qO(),TU();for(const n of FU)rg({sorte:"case",id:n});rg({sorte:"nom"});break;case"tube":{JC(),IO();const n=l.gcTube??(l.gcTube=v6(bh("tube"),!1,hr.duree));if(C6(n,0),n.peur=Fe.zephyr.peurTube,!ne()){const o={x:l.birdX,y:l.birdY};gD(n,sC(o,mx(!1)).we)}break}case"choix":l.gcTube&&(l.gcChoix=TI(l.gcTube)),D("tawStick")?.classList.remove("on");break;case"retour":l.gcRetour=0,ap(),Zb(),D("tawStick")?.classList.add("on");break}}function eL(e){D("taw")?.classList.toggle("cadre-casse",e)}function tL(){return D("taw")?.querySelector(".g-cadre")??null}let kc=-1;function UU(e){const t=tL();if(e>=1){kc>=0&&t?.style.removeProperty("border-color"),kc=-1;return}const n=Math.round(Math.max(0,e)*100);n!==kc&&(kc=n,t?.style.setProperty("border-color",`color-mix(in srgb, var(--ink) ${n}%, transparent)`))}function Cg(){const e=ne();l.gcPhase==="retour"&&UU(j8(ls(),e)),eL(FF(l,e))}function QU(){eL(!1),kc>=0&&tL()?.style.removeProperty("border-color"),kc=-1}function Nu(e){for(;sa(l.gcPhase)<sa(e);)OU(ZC[sa(l.gcPhase)+1])}function NU(){const e=l.gcChoix;if(!e||e.verdict<0)return!1;const t=(Pp(e)?Aa:Zr)/1e3;return e.verdict*j>=xe.encre+t}function jU(){Fp();const e=KA*60;l.tnTimer=Math.max(l.tnTimer,e),l.dlTimer=Math.max(l.dlTimer,e),l.svTimer=Math.max(l.svTimer,e),l.spawnTimer=Math.max(l.spawnTimer,60),l.invulnTimer=Math.max(l.invulnTimer,60)}const GU=as;function nL(e){return(gt(e)+1-gt(cs))*U.vitesse*j}function zU(){const e=l.gcDefile;l.gcT!==e.length||l.gcT>GU||e.push(e[e.length-1]+l.currentSpeed*l.slowMul*l.tnScroll)}function VU(){if(!Gb()){if(l.lives--,l.lives>0){l.coups++;return}l.gcMort=U.chute-1}}function JU(){l.gcMort=-1,l.lives=0,Xr(),Ai.onDeath()}function WU(){const e=l.gcChoix;if(!e||!Pp(e))return;const t=xe.prime;l.souffle+=t,l.floats.push({x:l.birdX,y:l.birdY-16,t:`◇ +${t}`,life:60,col:""})}function HU(e){if(!wi())return!1;l.gcT++,zU(),sa(l.gcPhase)<sa("tube")&&(Nu(nF(l.gcT).phase),hU(),l.gcTube&&(l.gcPhase==="effondrement"||l.gcPhase==="entree")&&(C6(l.gcTube,nL(l.gcT)),l.gcTube.peur=Kc(l.gcT)));const t=l.gcTube;if(t&&(l.gcPhase==="tube"||l.gcPhase==="choix")){const n=t.chutes;if(wD(t,e),t.chutes>n&&VU(),l.gcMort>=0)return l.gcMort--===0?(JU(),!0):!1;t.sortie>=0&&Nu("choix"),l.gcChoix&&UI(l.gcChoix),NU()&&Nu("retour")}if(l.gcPhase==="retour"){const n=eg();if(++l.gcRetour,!n&&eg()&&WU(),l.gcRetour>=gF)return jU(),!1}return Cg(),!1}function lre(e){if(!(!wi()||sa(l.gcPhase)>=sa(e)||l.gcMort>=0)){if(e==="choix"){Nu("tube"),Cg();const t=l.gcTube;t.avance=Math.max(t.avance,t.fin-U.profondeur-ip(t.allure,t.fin)*j/2);return}Nu(e),YC(),Cg()}}function Fp(){_O(),l.braise?.noir&&(l.braise=null),l.gcPhase="none",l.gcOuverture=-1,l.gcT=0,l.gcTube=null,l.gcChoix=null,l.gcRetour=-1,l.gcMort=-1,l.gcDefile=[],l.gcCadre=null,JC(),Zb(),ek(null),D("tawStick")?.style.removeProperty("opacity"),QU();for(const e of Lg)e()}const Lg=[];function _f(e){Lg.includes(e)||Lg.push(e)}const Eg=Math.PI*2,Wd=()=>(_.hauteur||te.ecranRef)/te.ecranRef;function oL(e){const t=Il(0,e);return{x:t.x,y:t.y}}function YU(e,t){const n=_.largeur,o=_.hauteur;return Math.max(Math.hypot(e,t),Math.hypot(n-e,t),Math.hypot(e,o-t),Math.hypot(n-e,o-t))}function Fx(e){if(e)return null;const t=bI(l);if(t<0||!_.largeur||!_.hauteur)return null;const n=oL(e),o=YU(n.x,n.y),r=vI(t,o,Wd());return r?{o:r,x:n.x,y:n.y,anneaux:MI(r,o)}:null}function Nm(e,t,n,o,r,s){const i=Math.max(0,n*Math.SQRT1_2-1),a=i<2?[[e-o,t-o,e+o,t+o]]:[[e-o,t-o,e+o,t-i],[e-o,t+i,e+o,t+o],[e-o,t-i,e-i,t+i],[e+i,t-i,e+o,t+i]],c=[];for(const[u,f,d,h]of a){const p=[Math.max(0,u),Math.max(0,f),Math.min(r,d),Math.min(s,h)];p[2]-p[0]>=.5&&p[3]-p[1]>=.5&&c.push(p)}return c}const Q5=new WeakMap;function XU(e){let t=Q5.get(e);return t||(t=document.createElement("canvas"),Q5.set(e,t)),(t.width!==e.width||t.height!==e.height)&&(t.width=e.width,t.height=e.height),t.getContext("2d")}function rL(e,t,n,o,r){e.beginPath(),e.arc(t,n,r,0,Eg),o>0&&e.arc(t,n,o,0,Eg,!0)}function N5(e,t,n,o,r,s,i,a,c){const{b:u,d:f}=i,d=(i.a+u)/2;if(d-f<=0||!c.length)return;const h=d/(d-f),p=t.width/n,m=t.height/o,g=r-r*h,y=s-s*h,v=r+(n-r)*h,M=s+(o-s)*h;e.save(),rL(e,r,s,a,u),e.clip();for(const[b,w,A,C]of c){const E=Math.max(b,g),L=Math.max(w,y),S=Math.min(A,v),P=Math.min(C,M);if(S-E<.5||P-L<.5)continue;const T=r+(E-r)/h,F=s+(L-s)/h;e.drawImage(t,T*p,F*m,(S-E)/h*p,(P-L)/h*m,E,L,S-E,P-L),Ep(e.canvas,(S-E)*p,(P-L)*m)}e.restore()}function sL(e,t,n,o,r,s,i){if(!s.length)return;const a=Hk(e);if(!a)return;if(e.save(),e.globalAlpha=1,e.globalCompositeOperation="source-over",!i){for(let m=s.length-1;m>=0;m--){const g=s[m];N5(e,a,t,n,o,r,g,0,Nm(o,r,g.a,g.b,t,n))}e.restore();return}const c=XU(e.canvas);if(!c){e.restore();return}const u=s[0].a,f=s[s.length-1].b,d=Nm(o,r,u,f,t,n);c.setTransform(e.getTransform()),c.globalAlpha=1,c.globalCompositeOperation="source-over";for(const[m,g,y,v]of d)c.clearRect(m,g,y-m,v-g);c.globalCompositeOperation="lighter";for(const m of s)N5(c,a,t,n,o,r,m,m.a,Nm(o,r,m.a,m.b,t,n));e.globalCompositeOperation="destination-out",rL(e,o,r,u,f),e.fill(),e.globalCompositeOperation="lighter";const h=a.width/t,p=a.height/n;for(const[m,g,y,v]of d)e.drawImage(c.canvas,m*h,g*p,(y-m)*h,(v-g)*p,m,g,y-m,v-g),Ep(e.canvas,(y-m)*h,(v-g)*p);e.restore()}function KU(e,t,n,o){const r=zt.point,s=AI(l,Wd(),o);if(!s)return;e.save(),e.globalCompositeOperation="source-over",e.globalAlpha=s.force,e.beginPath(),e.arc(t,n,s.coeur,0,Eg);const i=Math.min(1,s.coeur/(r.coeur*Wd()));e.lineWidth=2*r.contour*Wd()*i,e.strokeStyle=`rgba(20,22,28,${r.encre})`,e.stroke(),e.fillStyle="#fff",e.fill(),e.restore()}function ZU(e,t,n,o=ne()){if(l.gcOuverture<0)return;const r=Fx(o);r&&sL(e,t,n,r.x,r.y,r.anneaux,!1)}function eQ(e,t,n){if(l.gcOuverture<0)return;const o=Fx(ne());if(!o)return;const r=_.origine;sL(e,t,n,o.x-r.x,o.y-r.y,o.anneaux,!0)}const tQ="#taw .g-head h2, #tawSouffle, #tawFerveur, #tawScore, #tawLives .heart, #tawPauseBtn",ju=new Map;function j5(){for(const e of ju.keys())e.style.removeProperty("translate");ju.clear()}function nQ(){const e=l.gcOuverture>=0?Fx(ne()):null,t=e?D("lavisFond"):null;if(!e||!t){ju.size&&j5();return}const n=t.getBoundingClientRect();for(const o of zn(tQ)){let r=ju.get(o);if(!r){const f=o.getBoundingClientRect();if(!f.width&&!f.height)continue;r={x:f.left+f.width/2-n.left,y:f.top+f.height/2-n.top,ecrit:""},ju.set(o,r),_f(j5)}const s=r.x-e.x,i=r.y-e.y,a=Math.hypot(s,i),c=a>0?Vd(e.o,a):0,u=Math.abs(c)<.05?"":`${(s/a*c).toFixed(2)}px ${(i/a*c).toFixed(2)}px`;u!==r.ecrit&&(r.ecrit=u,u?o.style.setProperty("translate",u):o.style.removeProperty("translate"))}}function oQ(e){if(l.gcOuverture<0&&l.gcPhase!=="montee")return;const t=ne(),n=oL(t);KU(e,n.x-_.origine.x,n.y-_.origine.y,t)}const rQ=60,sQ=5e3;let $x="",Sg=null,dc=null,tr=null,Ke=null,qx=null,B0=null,_x="",ll=-1/0,Pg=-1/0,ia=null,R0=!1,G5=0,z5=0,V5=!1;const ro=[],Cc=[];function Tg(){Ke&&(Ke.width=0),Ke=null,qx=null,B0=null,_x="",tr=null,dc=null,$x="",Sg=null,ll=-1/0,Pg=-1/0,ia=null,ro.length=0,Cc.length=0}const iQ=()=>l.gcPhase==="montee"||l.gcPhase==="effondrement"||l.gcPhase==="entree";function aQ(){return iQ()&&l.gcT>=Ne-rQ?!0:($x&&Tg(),!1)}const cQ=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)};function iL(e){const t=n=>Math.min(255,Math.round(n/4)*4);return`rgb(${t(e[0])},${t(e[1])},${t(e[2])})`}function J5(e,t,n){Ke||(Ke=document.createElement("canvas"));const o=Math.min(window.devicePixelRatio||1,2);Ke.width=Math.max(1,Math.ceil(e*o)),Ke.height=Math.max(1,Math.ceil(t*o));const r=Ke.getContext("2d");if(!r){Ke=null;return}r.setTransform(o,0,0,o,0,0),qx=n.peindre(r),B0=n.teinte,_x=iL(B0(e/2,t/2)),tr&&XR(tr,n.astres),ll=Ne-1,ro.length=0,Cc.length=0}const Wt=new Float32Array(8),lQ={};function uQ(e,t){const n=tr,{i0:o,i1:r}=JR(n,ll,e);if(ll=e,r<=o||!Ke)return;const s=Ke.getContext("2d");if(!s)return;s.save(),s.globalAlpha=1,s.fillStyle="#000",s.strokeStyle="#000",s.globalCompositeOperation="destination-out",s.beginPath();const i=Jn(t);for(let a=o;a<r;a++){const c=n.ordre[a];B8(n,c,Wt),s.moveTo(Wt[0],Wt[1]);for(let y=2;y<8;y+=2)s.lineTo(Wt[y],Wt[y+1]);if(s.closePath(),!n.envol[c])continue;VR(n,c,Wt);const u=(Wt[0]+Wt[2]+Wt[4]+Wt[6])/4,f=(Wt[1]+Wt[3]+Wt[5]+Wt[7])/4,d=n.tb[c],h=new Float32Array(8);let p=0;for(let y=0;y<8;y+=2)h[y]=Wt[y]-u,h[y+1]=Wt[y+1]-f;for(let y=0;y<8;y+=2){const v=(y+2)%8;p+=h[y]*h[v+1]-h[v]*h[y+1]}const m=po(u,f,d,{sorte:"ciel"},qa(WR(n,c)),i,Math.abs(p)/2),g=d+m.T;g<=e||ro.push({p:m,poly:h,couleur:iL(B0?B0(u,f):[0,0,0]),fin:g})}s.fill(),s.lineWidth=1,s.stroke(),s.restore()}function fQ(e){let t=0;for(const r of ro)r.fin>e?ro[t++]=r:Cc.push(r.p);ro.length=t;const n=$u.bouchee/j;let o=0;for(const r of Cc)r.tb+r.T>e-n&&(Cc[o++]=r);Cc.length=o}function dQ(e,t,n,o){V5||(_f(Tg),V5=!0);const r=l.gcT;if((Sg!==l.gcDefile||e!==G5||t!==z5)&&(Tg(),Sg=l.gcDefile,G5=e,z5=t,$x=`${e}x${t}`),!tr){if(dc||(dc=zR(e,t,Il(Ne),lQ,b8(Oe.envol*Oe.densite),sQ)),r>=Ne){for(let i=dc.next();;i=dc.next())if(i.done){tr=i.value;break}}else if(r!==Pg){Pg=r;const i=dc.next();i.done&&(tr=i.value)}}return ia=r,R0=o,r<Ne||!tr?{pouls:0,peint:!1}:r>Qr()&&!ro.length?(Ke&&(Ke.width=0),Ke=null,{pouls:P5(),peint:!0}):((!Ke&&r<=Qr()||Ke&&r<ll)&&J5(e,t,n()),!o&&Ke&&r>ll&&uQ(Math.min(r,Qr()),t),fQ(r),{pouls:P5(),peint:!0})}const hQ=[...Vr.echos,[0,bo.opacite]],pQ={x:0,y:0,e:0,rot:0,u:0,vers:0},Za=new Map;function mQ(e,t,n,o,r){const s=o.e*(1+Vr.etire*o.u*o.u)*n,i=o.e*(1-Vr.mince*o.u)*n,a=Math.cos(o.vers),c=Math.sin(o.vers),u=Math.cos(o.rot-o.vers),f=Math.sin(o.rot-o.vers),d=o.x+r;for(let h=0;h<t.length;h+=2){const p=t[h],m=t[h+1],g=(p*u-m*f)*s,y=(p*f+m*u)*i,v=d+g*a-y*c,M=o.y+g*c+y*a;h?e.lineTo(v,M):e.moveTo(v,M)}e.closePath()}function W5(e,t,n,o){const r=ia;let s=0;for(const i of t){if(o&&(r-i.p.tb<Vr.echoDes*i.p.T||!DC(i.p)))continue;const a=BC(i.p,r-o*i.p.T,n.x,n.y,pQ);a&&(s||e.beginPath(),mQ(e,i.poly,1,a,0),s++)}return s>0}function H5(){return!R0&&Ke?Ke:null}function gQ(e,t,n,o){const r=ia??l.gcT;if(V_(e,t,n),Ke){const s=e.globalAlpha;R0&&(e.globalAlpha=s*(1-cQ((r-Ne)/(Qr()-Ne)))),e.drawImage(Ke,0,0,Ke.width,Ke.height,0,0,t,n),e.globalAlpha=s}return o&&!R0&&ro.length&&yQ(e,o),qx}function yQ(e,t){for(const s of Za.values())s.length=0;for(const s of ro){let i=Za.get(s.couleur);i||(i=[],Za.set(s.couleur,i)),i.push(s)}for(const[s,i]of Za)i.length||Za.delete(s);const n=_x||ro[ro.length>>1].couleur,o=e.globalAlpha,r=kR();for(const[s,i]of hQ)if(!(s&&!r)){if(e.globalAlpha=o*i,s){W5(e,ro,t,s)&&(e.fillStyle=n,e.fill());continue}for(const[a,c]of Za)W5(e,c,t,0)&&(e.fillStyle=a,e.fill())}e.globalAlpha=o}function bQ(){return!tr||ia===null?null:R0?ia>=Qr():YR(tr,ia)}const xQ={x:0,y:0,e:0,rot:0,u:0,vers:0},F0=[...Vr.echos,[0,bo.opacite]],Y5=new WeakMap;function vQ(e,t){const n=l.gcPremier.pieces;if(t||l.gcPhase==="none"||!n.length)return Math.min($u.poulsMax,e);l.gcT;let o=0;for(let r=0;r<n.length;r++){const s=n[r];s.sorte==="texte"&&s.efface||(o+=wO(s.p))}return Math.min($u.poulsMax,e+o*$u.pouls)}function MQ(e,t,n){const o=l.gcPremier;if(!o.fils.length&&!o.pieces.length)return;const r=l.gcT;e.save();for(const s of o.fils)PQ(e,s,r,n);if(n)for(const s of o.pieces){if(s.sorte==="eclat"||s.sorte==="miette")continue;const i=1-(r-s.p.tb)*j/$e.palit;i<=0||(e.globalAlpha=i,jm(e,s,{x:s.p.x,y:s.p.y,e:1,rot:0,u:0,vers:0},0))}else if(t){AQ();for(const s of o.pieces){if(s.sorte==="texte"&&s.efface){const i=1-Vt((r-s.p.tb)*j/$e.efface);if(i<=0)continue;e.globalAlpha=i,jm(e,s,{x:s.p.x,y:s.p.y,e:1,rot:0,u:0,vers:0},0);continue}DC(s.p);for(let i=0;i<F0.length;i++){const[a,c]=F0[i];if(a)continue;const u=BC(s.p,r-a*s.p.T,t.x,t.y,xQ);if(!u)continue;let f=0;if(s.sorte==="eclat"&&s.v&&(f=-s.v*(r-a*s.p.T-s.p.tb)),s.sorte==="eclat"||s.sorte==="miette"){kQ(i,a>0,s,u,f);continue}e.globalAlpha=c,jm(e,s,u,f)}}CQ(e)}e.restore()}function wQ(e,t){const n=l.gcCadre,o=l.gcT,r=l.gcPhase;if(!n||!n.segs.length||o<$c||r!=="montee"&&r!=="effondrement"&&r!=="entree")return;const s=t?1-Vt((o-$c)/(_8-$c)):1;if(s<=0)return;let i=0,a=!1;for(const c of n.segs){if(!t&&c.tb<=o){a=!1;continue}i||e.beginPath(),a||e.moveTo(c.x0,c.y0),c.arc?e.arc(c.arc.cx,c.arc.cy,c.arc.r,c.arc.a0,c.arc.a1):e.lineTo(c.x1,c.y1),a=!0,i++}i&&(e.save(),e.globalAlpha=s,e.lineCap="butt",e.lineJoin="round",e.lineWidth=n.largeur,e.strokeStyle=`rgb(${n.encre.map(Math.round).join(",")})`,e.stroke(),e.restore())}const Ix=F0.map(()=>[new Map,new Map,new Map]),aL=new WeakMap;function AQ(){for(const e of Ix)for(const t of e)for(const[n,o]of t)o.pts.length?(o.pts.length=0,o.teintes.length=0):t.delete(n)}function kQ(e,t,n,o,r){const s=EQ(n),i=SQ(n,s,Math.min(1,Math.max(0,(l.gcT-n.p.tb)/n.p.T))),a=t?s.encre:i,c=Ix[e][n.sorte==="miette"?2:n.trait?1:0];let u=c.get(a);u||(u={teinte:t?"":i,pts:[],teintes:[]},c.set(a,u)),n.sorte==="miette"&&!u.pts.length&&aL.set(u,n.lisere),t&&u.teintes.push(i);const f=o.e*(1+Vr.etire*o.u*o.u),d=o.e*(1-Vr.mince*o.u),h=Math.cos(o.rot-o.vers),p=Math.sin(o.rot-o.vers),m=Math.cos(o.vers),g=Math.sin(o.vers),y=n.poly;u.pts.push(y.length/2);for(let v=0;v<y.length;v+=2){const M=(y[v]*h-y[v+1]*p)*f,b=(y[v]*p+y[v+1]*h)*d;u.pts.push(M*m-b*g+o.x+r,M*g+b*m+o.y)}}function CQ(e){for(let t=0;t<F0.length;t++){const n=F0[t][1],o=Ix[t];for(let r=0;r<o.length;r++)for(const s of o[r].values()){const i=s.pts;if(!i.length)continue;const a=s.teinte||s.teintes[s.teintes.length>>1];e.globalAlpha=n,e.beginPath();let c=0;for(;c<i.length;){const u=i[c];e.moveTo(i[c+1],i[c+2]);for(let f=1;f<u;f++)e.lineTo(i[c+1+2*f],i[c+2+2*f]);e.closePath(),c+=1+2*u}if(r===1)e.lineWidth=Cx,e.strokeStyle=a,e.stroke();else{e.fillStyle=a,e.fill();const u=r===2?aL.get(s):void 0;u&&(e.globalAlpha=n*tt.lisereA,e.lineWidth=tt.lisere,e.strokeStyle=u,e.stroke())}}}}function jm(e,t,n,o){const r=n.e*(1+Vr.etire*n.u*n.u),s=n.e*(1-Vr.mince*n.u);switch(e.save(),t.sorte==="pause"||t.sorte,e.translate(n.x+o,n.y),e.rotate(n.vers),e.scale(r,s),e.rotate(n.rot-n.vers),t.sorte){case"texte":{e.font=t.police,"letterSpacing"in e&&(e.letterSpacing="0px"),e.textAlign="center",e.textBaseline="alphabetic",e.fillStyle=t.couleur;let i=Y5.get(t);i===void 0&&(i=gC(e.measureText(t.ch),t.corps,-t.h/2,t.h),Y5.set(t,i)),e.fillText(t.ch,0,i);break}case"coeur":TC(e,0,0,t.larg,t.couleur,1,rp.cueilli,t.bord??$e.bordCoeur);break;case"pause":{const i=-t.l/2+.5,a=-t.h/2+.5,c=t.l-1,u=t.h-1,f=Math.max(0,Math.min(t.rayon-.5,c/2,u/2));e.beginPath(),e.moveTo(i+f,a),e.arcTo(i+c,a,i+c,a+u,f),e.arcTo(i+c,a+u,i,a+u,f),e.arcTo(i,a+u,i,a,f),e.arcTo(i,a,i+c,a,f),e.closePath(),e.lineWidth=1,e.strokeStyle=t.bord,e.stroke(),e.fillStyle=t.barres,e.fillRect(-3,-4,2,8),e.fillRect(1,-4,2,8);break}}e.restore()}const Gm=8,X5=new WeakMap,xd=new Map,LQ=512;function EQ(e){let t=X5.get(e);return t||(t={encre:`${e.encre.join(",")}|${e.terne.join(",")}`,crans:[]},X5.set(e,t)),t}function SQ(e,t,n){const o=Math.max(0,Math.min(Gm-1,Math.floor(n*Gm)));let r=t.crans[o];if(r===void 0){const s=`${t.encre}|${o}`;if(r=xd.get(s),r===void 0){const i=o/(Gm-1),a=e.encre.map((c,u)=>Math.round(c+(e.terne[u]-c)*i));r=`rgb(${a[0]},${a[1]},${a[2]})`,xd.size>=LQ&&xd.clear(),xd.set(s,r)}t.crans[o]=r}return r}function PQ(e,t,n,o){const r=o?t.repos:t.pts;if(o){const a=1-(n-t.tb)*j/$e.palit;if(a<=0)return;e.globalAlpha=a}else e.globalAlpha=1;e.lineCap="butt",e.lineJoin="round",e.strokeStyle=t.couleur,e.lineWidth=xC(t,n),e.beginPath();const s=t.manges.length;let i=0;for(;i<s;){if(!o&&t.manges[i]){i++;continue}let a=i;for(;a+1<s&&(o||!t.manges[a+1]);)a++;e.moveTo(r[2*i],r[2*i+1]);for(let c=i+1;c<a;c++){const u=(r[2*c]+r[2*c+2])/2,f=(r[2*c+1]+r[2*c+3])/2;e.quadraticCurveTo(r[2*c],r[2*c+1],u,f)}a>i&&e.lineTo(r[2*a],r[2*a+1]),i=a+1}e.stroke()}const bt=e=>[parseInt(e.slice(1,3),16),parseInt(e.slice(3,5),16),parseInt(e.slice(5,7),16)],he=(e,t,n)=>[e[0]+(t[0]-e[0])*n,e[1]+(t[1]-e[1])*n,e[2]+(t[2]-e[2])*n],wt=(e,t=1)=>`rgba(${Math.round(e[0])},${Math.round(e[1])},${Math.round(e[2])},${t})`;function $o(e){const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}function di(e){let t=e|0;return()=>{t=t+1831565813|0;let n=Math.imul(t^t>>>15,1|t);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}}const Qc=1-qt.part,K5=Math.min(qt.passage,qt.part/2),Xh={midi:Qc/2,crepuscule:Qc,minuit:Qc+qt.part/2},vd=[{h:0,haut:"#EFE6E6",bas:"#F8EFE6",encre:"#3A2F42",soleil:"#E7B3A0"},{h:Xh.midi,haut:"#F6F6F2",bas:"#FBFBF9",encre:"#16160F",soleil:"#E9E5D8"},{h:Xh.crepuscule,haut:"#F1E2CF",bas:"#FAF0E2",encre:"#3A2717",soleil:"#E39A62"},{h:1,haut:"#EFE6E6",bas:"#F8EFE6",encre:"#3A2F42",soleil:"#E7B3A0"}].map(e=>({h:e.h,haut:bt(e.haut),bas:bt(e.bas),encre:bt(e.encre),soleil:bt(e.soleil)}));function cL(e){let t=0;for(;t<vd.length-2&&e>vd[t+1].h;)t++;const n=vd[t],o=vd[t+1],r=$o((e-n.h)/(o.h-n.h));return{haut:he(n.haut,o.haut,r),bas:he(n.bas,o.bas,r),encre:he(n.encre,o.encre,r),soleil:he(n.soleil,o.soleil,r)}}function If(e){return e<=Qc?0:Math.min($o((e-Qc)/K5),$o((1-e)/K5))}const lL=bt("#EEF1F5"),uL=bt("#1E2947"),TQ=he(lL,uL,qt.haut),DQ=he(lL,uL,qt.horizon),fL=bt("#141A33");function ul(e,t,n,o=0){const r=FQ(e,t,n);return o<=0||r.nuit<=0?r:{...r,haut:Dg(r.haut,BQ,Lt.fonceHaut*o,Lt.encreCiel),bas:Dg(r.bas,RQ,Lt.fonceBas*o,Lt.encreCiel),contraste:r.contraste*(1+.15*o)}}const BQ=bt("#0F1426"),RQ=bt("#232B45"),Z5=bt(J);function Dg(e,t,n,o){if(e4(Z5,he(e,t,n))>=o)return he(e,t,n);let r=0,s=n;for(let i=0;i<16;i++){const a=(r+s)/2;e4(Z5,he(e,t,a))>=o?r=a:s=a}return he(e,t,r)}function dL(e){return Dg(e,fL,Lt.nuee,Lt.encreMin)}function hL(e,t){return t<=0||e.nuit<=0?e:{...e,haut:he(e.haut,dL(e.haut),MB(t))}}function FQ(e,t,n){const o=cL(e),{trou:r}=t;let s=he(o.haut,bt("#F2D6CC"),n*Ur.force),i=he(o.bas,bt("#F7E4DC"),n*Ur.force*.8),a=he(o.encre,bt("#5C1A10"),n*Ur.encre);s=he(s,bt("#D9D7CF"),r*.9),i=he(i,bt("#E6E4DD"),r*.7),a=he(a,bt("#0B0B07"),r);const c=If(e),u=Ct.contraste*(1+.6*r)*(1-Ox(t))*(1+(qt.monts-1)*c);if(c<=0)return{nuit:0,haut:s,bas:i,encre:a,soleil:o.soleil,contraste:u,hautJour:s};const f=(d,h,p)=>{const m=he(d,p,c),g=y=>Math.min(255,m[y]*h[y]/Math.max(1,d[y]));return[g(0),g(1),g(2)]};return{nuit:c,haut:f(o.haut,s,TQ),bas:f(o.bas,i,DQ),encre:f(o.encre,a,fL),soleil:o.soleil,contraste:u,hautJour:s}}function Kh(e){const t=n=>{const o=Math.max(0,Math.min(255,n))/255;return o<=.03928?o/12.92:Math.pow((o+.055)/1.055,2.4)};return .2126*t(e[0])+.7152*t(e[1])+.0722*t(e[2])}function e4(e,t){const n=Kh(e),o=Kh(t);return(Math.max(n,o)+.05)/(Math.min(n,o)+.05)}const $Q=cL(Xh.midi).haut;function Bg(e,t){const n=(Kh(e.haut)+.05)/(Kh($Q)+.05);if(n>=1)return 1;const o=Math.max(0,n*(t+.05)-.05);return 1-qt.suit*(1-t4(o)/t4(t))}function t4(e){return e<=.0031308?12.92*e:1.055*Math.pow(e,1/2.4)-.055}const pL=.28,qQ=.163;function mL(e){return 1-qt.teinte*Math.min(1,Math.max(0,e))}function mr(){const e=bf(),t=hL(ul(_.heure,{trou:0,defi:_.etats.defi},0,e),e),n=Bg(t,pL)/mL(t.nuit);return bt(Ie).map(o=>Math.min(255,Math.round(o*n)))}function _Q(e,t){const n=((e+t)/qt.lunaison%1+1)%1;return{part:.1+.9*(.5-.5*Math.cos(2*Math.PI*n)),decroit:n>.5}}const lo=[{pied:.62,amp:.36,vit:.05,prof:.38,periode:1500,aigu:1.7,flouMul:1.6},{pied:.72,amp:.3,vit:.15,prof:.58,periode:1700,aigu:1.5,flouMul:1},{pied:.84,amp:.24,vit:.3,prof:.8,periode:1900,aigu:1.35,flouMul:.5},{pied:1.02,amp:.15,vit:.55,prof:1,periode:2100,aigu:1.2,flouMul:2.2}];function IQ(e,t,n){const r=[],s=[];for(let u=1;u<=44;u++)r.push((.4+t())*Math.pow(u,-1.15)),s.push(t()*Math.PI*2);const i=[];let a=1/0,c=-1/0;for(let u=0;u<=e.periode;u+=2){let f=0;for(let d=0;d<44;d++)f+=r[d]*Math.sin(2*Math.PI*(d+1)*u/e.periode+s[d]);i.push(f),a=Math.min(a,f),c=Math.max(c,f)}return i.map((u,f)=>({x:f*2,y:n*(e.pied-e.amp*Math.pow((u-a)/(c-a),e.aigu))}))}function Ox(e){const{paliDefi:t,paliDedale:n}=Ct;return e.defi*(t+(n-t)*(e.dedale??0))}const Ux=667,Of=375,gL=16,Ji=Math.ceil(Math.max(gL,de.trait.long)*de.rouge.couchee*1.3)+4,yL=4,OQ=Math.max(gL,de.trait.long*1.5)+4;function UQ(e){return 1+de.profondeur*(e-.5)}const QQ=Math.ceil(de.gouttes*2*(1+de.rideaux.part)),Rg=10,Zh=31,Kn=(()=>{const e=di(Zh),t=di(Zh+2);return Array.from({length:QQ},()=>{const n=de.trait.court+e()*(de.trait.long-de.trait.court),o=e(),r=e(),s=Math.pow(t(),1.5);return{l:n,v:o,tour:r,z:s,plan:Math.min(de.plans-1,Math.floor(s*de.plans)),kz:UQ(s),dp:t()*2-1,phi:t()*Math.PI*2,om:.7+t()*.6}})})();function NQ(){const e=Kn.length,t=di(Zh+1),n=di(Zh+3),o={x:new Float32Array(e),y:new Float32Array(e),bleu:new Float32Array(e),rouge:new Float32Array(e),couche:new Float32Array(e).fill(-.68),vis:new Float32Array(e),coups:[],prochainCoup:bL(n),rideau:0,alea:n};for(let r=0;r<e;r++)o.x[r]=t(),o.y[r]=t();return o}function bL(e){return de.coups.tous*60*(.5+e())}const _={defile:0,image:0,heure:Ct.heure0,jours:0,etats:{trou:0,defi:0,dedale:0},vols:[],alea:di(Ct.graine+1),allure:Ct.allureCalme,largeur:Ux,hauteur:Of,pouvoirs:{bleu:0,rouge:0},pluie:NQ(),couloirs:n_(),origine:{x:0,y:0},coupsVus:0,coupAge:-1,defisVus:0,feteAttente:0,fete:null};function Fg(e=Date.now()){const t=e/1e3/Ct.duree;$g=qg!==void 0?qg:jQ()?Xh.minuit:null,_.heure=$g??t%1,_.jours=Math.floor(t)%qt.lunaison}let $g=null,qg;function ure(e,t=Date.now()){qg=e,Fg(t)}function jQ(){try{return new URLSearchParams(location.search).has("nuit")}catch{return!1}}function xL(e){const{monte:t,tient:n,retombe:o}=Ur;return e<0?0:e<t?$o(e/t):e<t+n?1:1-$o((e-t-n)/o)}function GQ(){return{trou:l.phase==="play"&&l.tnPhase!=="none"?1:0,defi:H.active||H.injecting||l.injecting||t5()?1:0,dedale:t5()?1:0}}function zQ(){const e=_.alea,t=[1,1,2,3,3,5,7,9,13,20],n=t[Math.floor(e()*t.length)],o=n<4?"ligne":["v","v","nuee","ligne"][Math.floor(e()*4)],r=e(),s=r<.45?0:r<.85?1:2,i=[.7,1,1.4][s],a=.11+e()*.24,c=Array.from({length:n},(u,f)=>{const d=Math.ceil(f/2),h=f%2?1:-1;if(o==="v")return{dx:d*12*i,dy:h*d*7*i,ph:e()*6};if(o==="ligne")return{dx:f*(16+e()*10)*i,dy:(e()-.5)*8,ph:e()*6};const p=Math.sqrt(n)*14*i;return{dx:e()*p*1.6,dy:(e()-.5)*p,ph:e()*6}});_.vols.push({x:_.largeur+30,y:a,plan:s,k:i,oiseaux:c})}function VQ(e,t){const n=_.hauteur,o=lo[e],r=Nx(n)[e].pts,s=LL(t+_.defile*o.vit,jx(e,n))/(n/Of);return r[Math.min(r.length-1,Math.round(s/2))].y}function JQ(){const e=_,t=di(Ct.graine+2+l.defisGagnes),n=ln.plan,o=[.7,1,1.4][n],r=e.largeur*ln.depuis,s=Math.ceil((ln.oiseaux-1)/2)*12*o,i=Array.from({length:ln.oiseaux},(f,d)=>{const h=Math.ceil(d/2),p=d%2?1:-1,m=h*12*o;return{dx:m,dy:p*h*7*o,ph:t()*6,rang:m/s,y0:VQ(n+1,r-m*ln.serre)+4}}),a=e.largeur+40+s,c=(a-r)/(Ux*(1-ln.depuis)+40+s),u=Math.round(ln.traversee*Math.max(1,Math.min(2,c)));e.fete={age:0,plan:n,k:o,x0:r,xFin:a,yFin:e.hauteur*ln.cime,duree:u,oiseaux:i}}function WQ(e,t,n){const o=n-t.rang*ln.etale;if(o<0||o>e.duree)return null;const r=o/e.duree,s=e.x0+(e.xFin-e.x0)*(.5*r+.5*r*r),i=t.y0+(e.yFin-t.y0)*(1-(1-r)*(1-r)),a=$o(r*3),c=ln.serre+(1-ln.serre)*a,u=40;return{x:s-t.dx*c,y:i+t.dy*a+Math.sin(o/40+t.ph)*2*a,aile:t.ph+o/6+(ln.battement-1)*u*(1-Math.exp(-o/u))/6,encre:$o(o/14)*$o((e.duree-o)/10)}}function HQ(){const e=_;l.defisGagnes!==e.defisVus&&(l.defisGagnes>e.defisVus&&!ne()&&(e.feteAttente=ln.retard),e.defisVus=l.defisGagnes),e.feteAttente>0&&--e.feteAttente===0&&!hx()?JQ():e.fete&&++e.fete.age>ln.etale+e.fete.duree&&(e.fete=null)}function YQ(){return l.phase==="play"?l.currentSpeed*l.slowMul*l.tnScroll:l.phase==="paused"?0:Ct.allureCalme}function XQ(){const e=l.phase==="play"||l.phase==="paused";return{bleu:e&&l.slowActive?1:0,rouge:e&&l.bouOn?1:0}}function vL(e,t){return{lx:e+2*Ji,ly:t+yL+OQ}}function ML(){const e=Math.min(2,_.largeur*_.hauteur/(Ux*Of));return Math.min(Kn.length,Math.round(de.gouttes*e*(1+yB())))}function KQ(e){const t=e/de.lenteur,n=.55*Math.sin(t*.0041)+.3*Math.sin(t*.0113+2)+.15*Math.sin(t*.027+.7);return de.penche+de.sautes*n}function _g(e,t){return $o((e-t*de.tour)/(1-de.tour))}function ZQ(){const e=_.pluie,t=de.coups.largeur*(.7+.6*e.alea());e.coups.push({x:_.largeur+Ji+t*.5,w:t,a:de.coups.force*(.6+.4*e.alea()),v:de.coups.vitesse*(.8+.4*e.alea())})}function wL(e){let t=0;for(const n of _.pluie.coups){const o=e-n.x,r=o<0?o/(.35*n.w):o/n.w;t+=n.a*Math.exp(-r*r)}return Math.min(1.2,t)}function AL(e){const t=de.rideaux.largeur,n=(e+_.pluie.rideau)/t*Math.PI*2;return .6*Math.sin(n)+.4*Math.sin(n*2.13+1.7+_.image*7e-4)}function eN(e,t){let o=0;for(let r=0;r<48;r++)o+=AL(e+(r+.5)/48*t);return o/48}function zm(e){const t=(e+.5)/de.plans,n=de.profondeur;return{encre:Math.min(.95,de.encre*(1+n*(t-.55))),epaisseur:.7*(1+n*(.8*t-.4))}}function kL(){return Math.min(Kn.length,Math.ceil(ML()*(1+de.rideaux.part))+Rg)}function tN(e){const t=_,n=t.pluie,o=1/(de.fondu*60),r=XQ();for(const v of["bleu","rouge"])t.pouvoirs[v]+=Math.max(-o,Math.min(o,r[v]-t.pouvoirs[v]));const s=KQ(t.image),i=.55+.45*j6(),a=(Ob()-Z.penteMin)/(Z.penteMax-Z.penteMin),c=de.rouge.couchee*(1.3-.6*a),{lx:u,ly:f}=vL(t.largeur,t.hauteur),d=ne();!d&&--n.prochainCoup<=0&&(ZQ(),n.prochainCoup=bL(n.alea));for(const v of n.coups)v.x-=v.v;n.coups.length&&(n.coups=n.coups.filter(v=>v.x+2.5*v.w>-Ji)),d&&(n.coups=[]),n.rideau+=s*1.7+de.emport*e;const h=ML(),p=eN(-Ji,u),m=d?0:de.flotte.ampleur*.55,g=Math.PI*2/(de.flotte.rythme*60),y=kL();for(let v=0;v<y;v++){const M=Kn[v],b=_g(t.pouvoirs.bleu,M.tour),w=_g(t.pouvoirs.rouge,M.tour)*(1-b),A=1-b-w,C=n.x[v]*u-Ji,E=n.coups.length?wL(C):0,L=1.7*(1+2*de.ecartVitesse*(M.v-.5))*M.kz*(1+.45*E),S=s+de.ecartPente*.3*M.dp+.9*E,P=m*(1.25-.6*M.z)*Math.sin(t.image*g*M.om+M.phi),T=1.2+M.v,F=A*L+w*i*T,B=A*(P-S*L)-w*i*c*T,R=A*(1+de.profondeur*(1.2*M.z-.6))+w,q=B+(b*de.bleu.remonte-R*de.emport)*e,$=n.x[v]+q/u,z=n.y[v]+F/f;n.x[v]=$-Math.floor($),n.y[v]=z-Math.floor(z),n.bleu[v]=b,n.rouge[v]=w,n.couche[v]=F>.01?B/F:0;const I=de.rideaux.part*(AL(n.x[v]*u-Ji)-p);n.vis[v]=Math.max(0,Math.min(1,(h*(1+I)+Rg/2-v)/Rg))}}function nN(){const e=_;e.image++;const t=1/(Ct.passage*60),n=GQ();for(const s of["trou","defi","dedale"])e.etats[s]+=Math.max(-t,Math.min(t,(n[s]??0)-e.etats[s]));l.coups!==e.coupsVus?(l.coups>e.coupsVus&&(e.coupAge=0),e.coupsVus=l.coups):e.coupAge>=0&&(e.coupAge++,e.coupAge>=Ur.monte+Ur.tient+Ur.retombe&&(e.coupAge=-1)),e.allure+=(YQ()-e.allure)*Ct.lissage;const o=e.allure*(1-Ct.freinDefi*e.etats.defi);e.defile+=o,e.heure=$g??e.heure+1/(Ct.duree*60),e.heure>=1&&(e.heure-=1,e.jours=(e.jours+1)%qt.lunaison);const r=hx();gB(If(e.heure),e.largeur,e.defile,r),!ne()&&e.alea()<Ct.vols/3600&&!r&&zQ();for(const s of e.vols)s.x-=.35+o*lo[s.plan].vit*2;e.vols=e.vols.filter(s=>s.x>-400),HQ(),tN(o),s_(e.couloirs)}let wr=null;function Qx(e,t){const n=document.createElement("canvas");n.width=Math.max(1,Math.ceil(e)),n.height=Math.max(1,Math.ceil(t));const o=n.getContext("2d");return o?[n,o]:null}function n4(e,t,n,o,r){e.beginPath(),e.moveTo(t[0].x+n,r+40);for(const s of t)e.lineTo(s.x+n,s.y+o);e.lineTo(t[t.length-1].x+n,r+40),e.closePath()}let Md=null;function Nx(e){if(Md&&Md.H===e)return Md.plans;const t=di(Ct.graine),n=lo.map((o,r)=>{const s=IQ(o,t,e);if(r===2)for(let a=0;a<3;a++)t();const i=Array.from({length:10},()=>({y:e*(o.pied-o.amp*.5)+t()*e*o.amp*.6,x:t()*o.periode,l:80+t()*260,a:.18+t()*.2,h:1+t()*2.5}));return{pts:s,traits:i}});return Md={H:e,plans:n},n}const oN=14,rN=e=>(30+150*(1-Ct.brume))*(e/375),sN=()=>.06+.3*(1-Ct.brume);function iN(e){return 1+Ct.flou*e.flouMul*.5}function aN(e,t,n){const o=iN(e),r=Qx(e.periode/o,n/o);if(!r)return null;const[s,i]=r;i.scale(1/o,1/o);const{pts:a}=t;i.fillStyle="#000",i.strokeStyle="#000";for(const h of[-e.periode,0,e.periode])n4(i,a,h,0,n),i.fill();const c=oN,u=rN(n),f=sN(),d=1-Math.pow(f,1/c);i.globalCompositeOperation="destination-out",i.fillStyle=`rgba(0,0,0,${d})`;for(let h=1;h<=c;h++)for(const p of[-e.periode,0,e.periode])n4(i,a,p,h*u/c,n),i.fill();for(const{y:h,x:p,l:m,a:g,h:y}of t.traits){const v=i.createLinearGradient(p,0,p+m,0);v.addColorStop(0,"rgba(0,0,0,0)"),v.addColorStop(.5,`rgba(0,0,0,${g})`),v.addColorStop(1,"rgba(0,0,0,0)"),i.fillStyle=v,i.fillRect(p,h,m,y)}return i.globalCompositeOperation="source-over",s}function cN(e,t){if(wr&&wr.W===e&&wr.H===t)return wr;const n=Qx(e,t);if(!n)return null;let o=wr&&wr.H===t?wr.masques:null;if(!o){const r=Nx(t);o=[];for(let s=0;s<lo.length;s++){const i=aN(lo[s],r[s],t);if(!i)return null;o.push(i)}}return wr={W:e,H:t,masques:o,brouillon:n[0],bx:n[1]},wr}let wd=null;function CL(e){if(wd&&wd.H===e)return wd.m;const t=e/Of,n=Nx(e),o={vit:lo.map(r=>r.vit),periode:lo.map(r=>r.periode),cretes:n.map(r=>r.pts.map(s=>s.y/t))};return wd={H:e,m:o},o}function jx(e,t){return lo[e].periode*(t/Of)}const LL=(e,t)=>(e%t+t)%t;function Nc(e,t,n,o,r,s=0,i=1,a=null,c=null){const{W:u,H:f,bx:d}=t,h=jx(n,f),p=t.masques[n];d.setTransform(1,0,0,1,0,0),d.globalCompositeOperation="source-over",d.clearRect(0,0,u,f),s&&d.setTransform(1,0,0,-1,0,s);for(let m=-LL(o,h);m<u;m+=h)d.drawImage(p,m,0,h,f);if(d.setTransform(1,0,0,1,0,0),d.globalCompositeOperation="source-in",d.fillStyle=wt(r),d.fillRect(0,0,u,f),c&&(d.globalCompositeOperation="destination-in",d.drawImage(c,0,0,c.width,c.height,0,0,u,f)),a&&a(d),d.globalCompositeOperation="source-over",i<1){const m=e.globalAlpha;e.globalAlpha=m*i,e.drawImage(t.brouillon,0,0,u,f),e.globalAlpha=m}else e.drawImage(t.brouillon,0,0,u,f)}let Vm=null;const Jm=new WeakMap;function EL(e){if(!Jm.has(e)){if(!Vm){const t=Qx(160,160);if(!t)return null;const n=di(99);for(let o=0;o<2600;o++)t[1].fillStyle=`rgba(22,22,15,${.015+n()*.035})`,t[1].fillRect(n()*160,n()*160,1,1);Vm=t[0]}Jm.set(e,e.createPattern(Vm,"repeat"))}return Jm.get(e)??null}const lN=bt(ci),uN=bt(Rl);function SL(e,t,n,o){const r=_.pluie,s=kL(),{lx:i,ly:a}=vL(t,n),c=A=>r.x[A]*i-Ji,u=A=>r.y[A]*a-yL,f=(A,C,E=1)=>{const L=c(A),S=u(A);e.moveTo(L,S),e.lineTo(L-r.couche[A]*C*E,S-C)},d=Zq(),{x:h,y:p}=_.origine,m=A=>!!d?.dedans(c(A)-h,u(A)-p,Kn[A].l*Kn[A].kz),g=A=>r.bleu[A]===0&&r.rouge[A]===0,y=jk();if(y>=1)return;const v=y>0?A=>r.vis[A]*(1-_g(y,Kn[A].tour)):A=>r.vis[A];e.lineCap="round";for(let A=0;A<de.plans;A++){const{encre:C,epaisseur:E}=zm(A);e.lineWidth=E,e.strokeStyle=wt(o,C),e.beginPath();for(let L=0;L<s;L++){const S=Kn[L];S.plan===A&&v(L)===1&&g(L)&&!m(L)&&f(L,S.l*S.kz)}if(e.stroke(),d&&d.k<1){e.strokeStyle=wt(o,C*(1-d.k)),e.beginPath();for(let L=0;L<s;L++){const S=Kn[L];S.plan===A&&v(L)===1&&g(L)&&m(L)&&f(L,S.l*S.kz,1-d.k)}e.stroke()}}for(let A=0;A<s;A++){const C=v(A);if(C<=0||C>=1||!g(A))continue;const E=Kn[A],{encre:L,epaisseur:S}=zm(E.plan),P=m(A)?1-(d?.k??0):1;P<=0||(e.lineWidth=S,e.strokeStyle=wt(o,L*C*P),e.beginPath(),f(A,E.l*E.kz,P),e.stroke())}if(_.pouvoirs.bleu<=0&&_.pouvoirs.rouge<=0)return;const M=he(o,lN,de.pigment),b=he(o,uN,de.pigment),w=de.bleu.point;e.strokeStyle=wt(b,de.rouge.encre),e.lineWidth=.9,e.beginPath();for(let A=0;A<s;A++)r.rouge[A]===1&&v(A)===1&&f(A,Kn[A].l);e.stroke(),e.fillStyle=wt(M,de.bleu.encre),e.beginPath();for(let A=0;A<s;A++){if(r.bleu[A]!==1||v(A)!==1)continue;const C=c(A),E=u(A);e.moveTo(C+w,E),e.arc(C,E,w,0,7)}e.fill();for(let A=0;A<s;A++){const C=r.bleu[A],E=r.rouge[A],L=v(A);if(L<=0||C===0&&E===0||(C===1||E===1)&&L===1)continue;const S=Kn[A],P=zm(S.plan),T=1-C-E,F=he(he(o,M,C),b,C<1?E/(1-C):0),B=L*(T*P.encre+C*de.bleu.encre+E*de.rouge.encre),R=S.l*(T*S.kz+E);R>.3&&(e.strokeStyle=wt(F,B),e.lineWidth=T*P.epaisseur+C*.7+E*.9,e.beginPath(),f(A,R),e.stroke()),C>0&&(e.fillStyle=wt(F,B),e.beginPath(),e.arc(c(A),u(A),Math.max(.35,w*C),0,7),e.fill())}}function fN(e,t,n,o){const r=t.k;e.strokeStyle=wt(o),e.lineWidth=1.2*r,e.lineCap="round";const s=_.image;e.beginPath();for(const i of t.oiseaux){const a=t.x+i.dx,c=t.y*n+i.dy+Math.sin(s/40+i.ph)*2,u=(3+2*Math.sin(s/6+i.ph))*r;e.moveTo(a-4*r,c-u),e.quadraticCurveTo(a-1.5*r,c-.5,a,c),e.quadraticCurveTo(a+1.5*r,c-.5,a+4*r,c-u)}e.stroke()}function dN(e,t,n){const o=t.k;e.lineWidth=1.2*o,e.lineCap="round";for(const r of t.oiseaux){const s=WQ(t,r,t.age);if(!s)continue;const i=(3+2*Math.sin(s.aile))*o;e.strokeStyle=wt(n,s.encre),e.beginPath(),e.moveTo(s.x-4*o,s.y-i),e.quadraticCurveTo(s.x-1.5*o,s.y-.5,s.x,s.y),e.quadraticCurveTo(s.x+1.5*o,s.y-.5,s.x+4*o,s.y-i),e.stroke()}}function PL(e,t,n){const o=Math.sin(Math.PI*Math.min(1,n/Qc));return{sx:e*.72,sy:t*(.42-.22*o+.3*If(n)),mx:e*.2,my:t*.2}}function hN(e,t,n,o,r){const s=Math.cos(2.6)*o,i=Math.sin(2.6)*o,a=r.decroit?-1:1,c=(h,p)=>[t+s*a*h-i*p,n+i*a*h+s*p],u=Math.abs(1-2*r.part),f=r.part<.5?1:-1;e.beginPath();const d=24;for(let h=0;h<=d;h++){const p=-Math.PI/2+Math.PI*h/d,[m,g]=c(Math.cos(p),Math.sin(p));h===0?e.moveTo(m,g):e.lineTo(m,g)}for(let h=1;h<d;h++){const p=Math.PI/2-Math.PI*h/d,[m,g]=c(Math.cos(p)*u*f,Math.sin(p));e.lineTo(m,g)}e.closePath()}function pN(){return!!l.dlLab||hx()||l.gcOuverture>=0}function mN(){const e=ne()?0:xL(_.coupAge),t=ul(_.heure,_.etats,e,bf());return[...t.bas,...t.encre,255*Ox(_.etats),...Q_(l,bQ())]}function gN(e){return e<.7?$o(e/.7):$o((1-e)/.3)}function TL(e,t){const n=t/375,o=t*(e.pied-e.amp*.15);return{y:o-40*n,bas:o+60*n,h:100*n}}function jc(e,t,n,o,r,s=1){const{y:i,bas:a,h:c}=TL(t,o),u=e.createLinearGradient(0,i,0,a);for(let f=0;f<=10;f++){const d=f/10;u.addColorStop(d,wt(r,.55*Ct.brume*gN(d)*s))}e.fillStyle=u,e.fillRect(0,i,n,c)}function yN(e,t,n,o){const{W:r,H:s,bx:i}=t;i.setTransform(1,0,0,1,0,0),i.globalCompositeOperation="source-over",i.globalAlpha=1,i.clearRect(0,0,r,s),SL(i,r,s,n),i.globalCompositeOperation="destination-in",i.drawImage(o,0,0,o.width,o.height,0,0,r,s),i.globalCompositeOperation="source-over",e.drawImage(t.brouillon,0,0,r,s)}function bN(e,t,n,o,r,s){const{W:i,H:a,bx:c}=t,{y:u,h:f}=TL(n,a),d=Math.max(0,Math.floor(u)),h=Math.min(a,Math.ceil(u+f));if(h<=d)return;c.setTransform(1,0,0,1,0,0),c.globalCompositeOperation="source-over",c.clearRect(0,d,i,h-d),jc(c,n,i,a,o,r);const p=s.height/a;c.globalCompositeOperation="destination-in",c.drawImage(s,0,d*p,s.width,(h-d)*p,0,d,i,h-d),c.globalCompositeOperation="source-over",e.drawImage(t.brouillon,0,d,i,h-d,0,d,i,h-d)}function xN(e,t,n,o,r,s,i,a){const{W:c,H:u}=t,f=lo[n],d=_.defile*f.vit,h=he(r,s,Math.min(1,i*f.prof));if(a){const w=wF(n,o);if(w<=0)return;Nc(e,t,n,d,h,0,w),jc(e,f,c,u,r,w);return}const p=CL(u),m=u/dg,g=MF(n,o,c,u,P_(p,n)*m);if(!g)return;if(g.sec){Nc(e,t,n,d,h),jc(e,f,c,u,r);return}const y=ye.monts,v=he(r,s,Math.min(1,i*f.prof*(1+y.mouille*g.mouille))),M=he(r,s,Math.min(1,i*f.prof*(1+y.perle))),b={i:n,dec:d,per:jx(n,u),crete:w=>S_(p,n,w/m)*m,perle:M,grain:null};Nc(e,t,n,d,v,0,1,w=>X_(w,c,u,{...b,grain:EL(w)},g)),jc(e,f,c,u,r,g.brume)}function DL(e,t,n,o,r,s,i,a){const c=_,{lueurs:u,attenue:f}=s,{ef:d,et:h}=i,p=o/375,{nuit:m,haut:g,bas:y,encre:v,soleil:M,contraste:b}=r,w=e.createLinearGradient(0,0,0,o);w.addColorStop(0,wt(g)),w.addColorStop(1,wt(y)),e.fillStyle=w,e.fillRect(0,0,n,o);const A=If(c.heure),{sx:C,sy:E,mx:L,my:S}=PL(n,o,c.heure);if(A<.99&&(e.fillStyle=wt(he(y,M,(1-d*.7)*(1-h*.6)),.7*(1-A)),e.beginPath(),e.arc(C,E,46*p,0,Math.PI*2),e.fill()),m>.01&&qt.lueur>0){const T=qt.lueurPortee*p,F=e.createRadialGradient(L,S,6*p,L,S,T);for(let B=0;B<=8;B++)F.addColorStop(B/8,wt($0,.55*qt.lueur*m*Math.pow(1-B/8,2)));e.fillStyle=F,e.fillRect(L-T,S-T,T*2,T*2)}const P=he(y,v,Math.min(1,b*1.7)*(1-d*.7));return e.fillStyle=wt(he(P,$0,m)),hN(e,L,S,16*p,_Q(c.jours,c.heure)),e.fill(),I2(e,n,o,u,p,1),Nc(e,t,1,c.defile*.04,he(y,v,Math.min(1,b*.35)),o*.7),PB(e,n,o,u,dL(g),a,c.defile,c.image),X6(e,u,p,0,y,c.defile,f),w}const Wm=8;function vN(e,t,n,o,r,s,i){const a=_,{nuit:c,haut:u,bas:f,encre:d,soleil:h,contraste:p}=o,m=n/375,g=If(a.heure),{sx:y,sy:v,mx:M,my:b}=PL(t,n,a.heure),w=g<.99?46*m:0,A=c>.01?16*m:0,C=he(f,h,(1-r*.7)*(1-s*.6)),E=.7*(1-g),L=he(he(f,d,Math.min(1,p*1.7)*(1-r*.7)),$0,c),S=qt.lueurPortee*m;return{peindre:P=>DL(P,e,t,n,o,{lueurs:[],attenue:0},{ef:r,et:s},i),teinte:(P,T)=>{const F=(Math.min(Wm-1,Math.floor(Math.max(0,T/n)*Wm))+.5)/Wm;let B=he(u,f,F);w>0&&Math.hypot(P-y,T-v)<w&&(B=he(B,C,E));const R=Math.hypot(P-M,T-b);return c>.01&&qt.lueur>0&&R<S&&(B=he(B,$0,.55*qt.lueur*c*Math.pow(1-R/S,2))),R<16*m&&(B=L),B},astres:{sx:y,sy:v,rs:w,mx:M,my:b,rl:A}}}function MN(e,t,n){if(t<1||n<1)return;const o=cN(t,n);if(!o)return;const r=_,s=ne(),{trou:i}=r.etats,a=Ox(r.etats),c=a/Ct.paliDedale,u=s?0:xL(r.coupAge),f=bf(),d=ul(r.heure,r.etats,u,f),{nuit:h,haut:p,bas:m,encre:g,contraste:y}=d,v=gI(n,r.defile,()=>CL(n),s),M=aQ()?dQ(t,n,()=>vN(o,t,n,u?ul(r.heure,r.etats,0,f):d,c,i,f),s):null,b=z_(e,t,n,r.origine,vQ(M?.pouls??0,s));if(b?.couvre){e.save(),J_(e,b,t,n),e.restore();return}e.save();const w=n/375,A=h*(1-Lt.defi*r.etats.defi),C=xB(A,w),E=M?.peint?gQ(e,t,n,b?.sphere??null)??e.createLinearGradient(0,0,0,n):DL(e,o,t,n,d,{lueurs:C,attenue:A},{ef:c,et:i},f),L=l.gcPhase==="retour"?ls():null;for(let T=0;T<lo.length;T++){const F=lo[T];if(L!==null)xN(e,o,T,L,m,g,y,s);else if(!v)Nc(e,o,T,r.defile*F.vit,he(m,g,Math.min(1,y*F.prof))),jc(e,F,t,n,m);else if(!v.parti[T]){const R=he(m,g,Math.min(1,y*F.prof)),{dec:q,opacite:$}=v,z=H5();Nc(e,o,T,q[T],R,0,$[T],null,z),z?bN(e,o,F,m,$[T],z):jc(e,F,t,n,m,$[T])}const B=he(m,g,Math.min(1,y*(F.prof+.25)));for(const R of r.vols)R.plan===T&&fN(e,R,n,B);r.fete&&r.fete.plan===T&&dN(e,r.fete,he(m,g,Math.min(1,y*(F.prof+.25)*ln.encre))),T===0?(I2(e,t,n,C,w,.35),X6(e,C,w,1,m,r.defile,A)):T===1&&I2(e,t,n,C,w,.12)}const S=y/(1-a)*hn.encre;if(d_(e,{ox:r.origine.x,oy:r.origine.y,ciel:E,teintes:lo.map(T=>wt(he(m,g,Math.min(1,S*T.prof)))),image:r.image}),!s){const T=he(he(m,g,Math.min(1,y*1.8)),Rh,.5*vB(C)),F=v?H5():null;F?jk()<1&&yN(e,o,T,F):SL(e,t,n,T);const B=he(m,g,Math.min(1,y/(1-a)*1.8));h_(e,r.couloirs,r.origine.x,r.origine.y,R=>wt(B,R))}const P=EL(e);if(P&&(e.fillStyle=P,e.fillRect(0,0,t,n)),b){wQ(e,s),MQ(e,b.sphere,s);const T=gx(l,s);uI(e,t,n,b.sphere,T),W_(e,b,t,n,wt(g)),fI(e,t,n,b.sphere,T)}if(ZU(e,t,n,s),i>.01){const T=e.createRadialGradient(t/2,n/2,n*.35,t/2,n/2,Math.hypot(t,n)*.54);T.addColorStop(0,"rgba(0,0,0,0)"),T.addColorStop(1,`rgba(0,0,0,${(.22*i).toFixed(3)})`),e.fillStyle=T,e.fillRect(0,0,t,n)}if(u*Ur.bords>.005){const T=e.createRadialGradient(t/2,n/2,n*.35,t/2,n/2,Math.hypot(t,n)*.54);T.addColorStop(0,"rgba(150,30,20,0)"),T.addColorStop(1,`rgba(150,30,20,${(.18*u*Ur.bords).toFixed(3)})`),e.fillStyle=T,e.fillRect(0,0,t,n)}L!==null?K_(e,t,n,L,p,m,$0,s):b&&Jk(e,b,t,n),e.restore()}const $0=bt(Ie),Pe={trait:2.9,recul:1.6,eventail:5,courbe:1.2,vie:22,derive:2.5,pointe:{min:.12,vieMin:5,vie:20,largeMin:.3,large:.5,bouffees:.5,trait:2},flotte:{ampleur:.35,onde:90,rythme:2.6,depart:.5},perles:{ampleur:.53,nette:4,ecart:24,irreg:1.5,depart:.65},coup:{etire:1.6,agite:3},bascule:{debut:.3,fondu:.1,dechire:.3,lambeau:30,amincit:1},bouffees:{chance:1,densite:.61,r1:3.5,col:.6,vie:4,ecartY:.2,ecartX:.25,flou:.75}};function Ql(){return _D(l.smokeTimer,l.agite,l.penche)}function wN(e){const t=Math.abs(e),{min:n}=Pe.pointe;return t<=n?null:{de:e<0?"bas":"haut",force:Math.min(1,(t-n)/(1-n))}}function AN(e){const[t,n]=GD(e);return[t+Pe.recul,n*(1-Pe.recul/4)]}function kN(e){const t=Ql(),[n,o]=e==="queue"?AN(t.queue):zD[e],r=n*t.sx,s=o*t.sy,i=t.rot,a=Math.cos(i),c=Math.sin(i);return[l.birdX+r*a-s*c,l.birdY+r*c+s*a]}function o4(e,t,n,o,r){const[s,i]=kN(e),a={x:s,y:i,life:n,maxLife:n,glycine:r,fil:t,large:o,ne:l.smokeTimer};e!=="queue"&&(a.dePointe=!0),l.smoke.push(a)}function CN(e,t,n){const o=l.sillage;if(!e){o.queue=-1,o.pointe=null;return}o.queue<0&&(o.queue=++o.fils),o4("queue",o.queue,Pe.vie,Pe.eventail,n);const r=wN(t);if(!r){o.pointe=null;return}r.de!==o.pointe&&(o.pointe=r.de,o.filPointe=++o.fils);const s=Pe.pointe,i=Math.round(s.vieMin+(s.vie-s.vieMin)*r.force),a=s.trait+(Pe.eventail-s.trait)*s.large*(s.largeMin+(1-s.largeMin)*r.force);o4(r.de,o.filPointe,i,a,n)}function fl(e){return Math.max(0,Math.min(1,1-e.life/e.maxLife))}function Gx(e){const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}function BL(e){const t=Pe.bascule,n=e.ne??0,o=2*Math.PI/t.lambeau,r=.6*Math.sin(n*o+.4)+.4*Math.sin(n*o*2.71+2.1);return t.debut+t.dechire*(r+1)/2}function RL(e){return 1-Gx((fl(e)-BL(e))/Pe.bascule.fondu)}function FL(e){return(e.avance??0)+(e.maxLife-e.life)/Math.max(1,e.fondu??1)}function LN(e){return Gx(FL(e))}function EN(){const e=Pe.bouffees,t=[];for(const n of l.smoke){if(n.fil===void 0||n.defait)continue;const o=BL(n);if(fl(n)<o)continue;n.defait=!0;const r=n.large??Pe.eventail,s=e.chance*(r/Pe.eventail)*(n.dePointe?Pe.pointe.bouffees:1);if(Math.random()>=s)continue;const i=zx(n)/2,a=n.life+e.vie;t.push({x:n.x,y:n.y,vx:0,vy:0,elanX:(Math.random()-.5)*2*e.ecartX,elanY:(Math.random()-.5)*2*e.ecartY,derive:Pe.derive,life:a,maxLife:a,r0:i,gonfle:Math.max(0,e.r1*(r/Pe.eventail)*Math.max(e.col,$L(n))-i),a:cp*(n.life/n.maxLife)*e.densite,fondu:Pe.bascule.fondu*n.maxLife,avance:(fl(n)-o)/Pe.bascule.fondu,debut:o,mere:n.maxLife,glycine:n.glycine??0,bulle:!0})}l.smoke.push(...t)}function SN(e){return Math.min(1,(e.debut??Pe.bascule.debut)+(e.avance??0)*Pe.bascule.fondu+(e.maxLife-e.life)/Math.max(1,e.mere??e.maxLife))}function PN(e){return _.pluie.coups.length?wL(e+(_.largeur-l.width)/2):0}function TN(){if(ne())return;const e=Pe.flotte,t=l.smokeTimer*Math.PI*2/(e.rythme*60);for(const n of l.smoke){if(n.fil===void 0&&!n.bulle)continue;const o=Math.pow(n.bulle?SN(n):fl(n),e.depart),r=PN(n.x),s=n.x/e.onde*Math.PI*2,i=.65*Math.sin(s+t)+.35*Math.sin(s*2.3-t*1.7+1.1);if(n.y+=e.ampleur*(1+Pe.coup.agite*r)*i*o,n.x-=Pe.coup.etire*r*o,n.bulle){const a=Gx(FL(n));n.x+=(n.elanX??0)*a,n.y+=(n.elanY??0)*a}}}function zx(e){const t=e.large??Pe.eventail,n=e.dePointe?Pe.pointe.trait:Pe.trait;return(n+(t-n)*Math.pow(fl(e),Pe.courbe))*$L(e)*(1-Pe.bascule.amincit*(1-RL(e)))}function DN(e,t){const n=Pe.bouffees.flou,o=e*(1+.4*n);return{rayon:t*(1+.6*n),arrets:[[0,o],[1-n,o*(1-.5*n)],[1,0]]}}function $L(e){const t=Pe.perles,n=e.ne??0,o=n*2*Math.PI/t.ecart+t.irreg*1.8*Math.sin(n*.137+.6),r=Math.pow((1+Math.sin(o))/2,t.nette);return 1+t.ampleur*Math.pow(fl(e),t.depart)*(2*r-1)}function BN(e){const t=new Map;for(const o of e){if(o.fil===void 0)continue;const r=t.get(o.fil);r?r.push(o):t.set(o.fil,[o])}const n=[];for(const o of t.values()){if(o.length<2)continue;const r=o.slice().reverse(),s=[],i=[];for(let m=0;m<r.length;m++){const g=r[Math.max(0,m-1)],y=r[Math.min(r.length-1,m+1)];let v=y.x-g.x,M=y.y-g.y;const b=Math.hypot(v,M);b<1e-6?(v=-1,M=0):(v/=b,M/=b);const w=r[m],A=zx(w)/2;s.push([w.x-M*A,w.y+v*A]),i.push([w.x+M*A,w.y-v*A])}const a=r[0],c=r[r.length-1],u=c.x-a.x,f=c.y-a.y,d=u*u+f*f,h=[];let p=0;for(const m of r){const g=d>1e-6?((m.x-a.x)*u+(m.y-a.y)*f)/d:0;p=Math.max(p,Math.min(1,g)),h.push({t:p,s:m})}n.push({bord:[...s,...i.reverse()],de:[a.x,a.y],a:[c.x,c.y],arrets:h})}return n}let Et=At;function qL(e,t){const n=Et;Et=e;const o=t();return Et=n,o}function Yo(e,t){const n=e.tnS??1;if(n>=1&&!e.tnR)return t();const o=-(e.tnR??0),r=$b(e),s=qb(e),i=l.birdX-r,a=l.birdY-s,c=Math.cos(o),u=Math.sin(o),f=l.birdX,d=l.birdY,h=Et;l.birdX=r+(i*c-a*u)/n,l.birdY=s+(i*u+a*c)/n,Et=h/n;const p=t();return l.birdX=f,l.birdY=d,Et=h,p}function _L(e){if(e.t==="bar"){const s=e.w??0,i=e.h??0;return Ph(l.birdX,l.birdY,Et,e.x-s/2,(e.y??0)-i/2,s,i)}if(e.t==="square"){const s=e.s??0;return Ph(l.birdX,l.birdY,Et,e.x-s/2,(e.y??0)-s/2,s,s)}const t=e.s??0,n=e.t==="diamond"?t*.6:t*.5,o=l.birdX-e.x,r=l.birdY-(e.y??0);return o*o+r*r<(Et+n)*(Et+n)}function IL(){const{birdX:e,birdY:t}=l,n=Et*.7;return[[e,t],[e-Et,t],[e+Et,t],[e,t-Et],[e,t+Et],[e-n,t-n],[e+n,t-n],[e-n,t+n],[e+n,t+n]]}function Vx(e){const t=e.cy??0,n=e.half??0,o=e.gap??0,r=e.w??me,s=t-n,i=t-o/2,a=t+o/2,c=t+n;for(const[u,f]of IL())if(F2(u,f,e.x,s,e.x+r,s,e.x+r/2,i)||F2(u,f,e.x,c,e.x+r,c,e.x+r/2,a))return!0;return!1}function RN(e){const t=R6(e);for(const[n,o]of IL())if(F2(n,o,t[0],t[1],t[2],t[3],t[4],t[5]))return!0;return!1}function Jx(e){return gf(e,l.height).some(([t,n,o,r])=>Ph(l.birdX,l.birdY,Et,t,n,o-t,r-n))}function r4(e,t){const n=l.birdX-e.x,o=l.birdY-(e.y??0);return n*n+o*o<(Et+t)*(Et+t)}function FN(e,t){return Ph(l.birdX,l.birdY,Et,e.x-t,(e.y??0)-t,t*2,t*2)}function OL(e,t){const o=l.height;let r=46,s=o-46;for(const u of l.obs){if(u.dead||u.t!=="couloir"&&u.t!=="gate")continue;const f=u.w??me;if(e+t<u.x||e-t>u.x+f)continue;const d=u.cy??0,h=u.gap??0;u.pan!=="bas"&&(r=Math.max(r,d-h/2+t)),u.pan!=="haut"&&(s=Math.min(s,d+h/2-t))}const i=u=>{let f=0;for(const d of l.obs){if(d.dead||d.t==="couloir"||d.t==="gate")continue;const h=d.y??d.cy;if(h===void 0)continue;const p=d.s??12;if(e+t<d.x-p||e-t>d.x+p)continue;const m=e-d.x,g=u-h,y=t+p-Math.sqrt(m*m+g*g);y>f&&(f=y)}return f};if(r>s)return(r+s)/2;let a=r+Be()*(s-r),c=i(a);for(let u=0;u<12&&c>0;u++){const f=r+Be()*(s-r),d=i(f);d<c&&(c=d,a=f)}return a}function $N(){bi("ramassable");const e=l.width+22;l.relic={x:e,y:OL(e,13),s:13,bob:0,rot:0}}function qN(){bi("ramassable");const e=l.width+22;l.braise={x:e,y:OL(e,11),s:11,bob:0,rot:0}}const Ig={taille:15,pousse:2.4};function _N(e){return e.bouLife!==void 0||!e.tnDeb&&!e.tnTouche&&!e.tnAff?!1:(e.s??0)*(e.tnS??1)<Ig.taille}function IN(e){if(!Yo(e,()=>_L(e)))return;const t=e.x-l.birdX,n=(e.y??0)-l.birdY,o=Math.hypot(t,n)||.001,r=o>.001?t/o:1,s=o>.001?n/o:0,i=(e.s??0)*(e.tnS??1)*(e.t==="square"?.71:.5),a=At+i+1-o;a>0&&(e.x+=r*a,e.y=(e.y??0)+s*a),e.bouncy||Yr(e),e.vx0=r*Ig.pousse,e.vy0=s*Ig.pousse,e.om=(e.om??0)+(Math.random()-.5)*.08}function ON(){if(l.svPhase==="none"){Rb(l)||(l.svTimer--,l.svTimer<=0&&UN());return}l.svT++,l.svPhase==="salve"&&l.svT>=un.duree?(l.svPhase="repit",l.svT=0):l.svPhase==="repit"&&l.svT>=un.repit&&(l.svPhase="none",l.svT=0,pf(l,"sv"))}function UN(){l.svPhase="salve",l.svT=0,l.spawnTimer=0,Ua(),mp()}function QN(){return l.svPhase==="repit"}function NN(e){return Math.max(un.intervalleMin,Math.round(e/un.cadence))}function jN(){return Math.max(un.mecheMin,f8(Nn(un.pres,un.loin)))}function GN(e){const t=e<un.carrees,n=t?e/un.carrees:(e-un.carrees)/(1-un.carrees),o=n<un.gigognes?"gigogne":n<un.gigognes+un.muettes?"muette":"simple";return{carree:t,variante:o}}function zN(e,t,n,o,r=un.ecartHaut){if(t===null||Math.abs(e-t)>=r)return e;const s=e>=t?1:-1,i=t+s*r;if(i>=n&&i<=o)return i;const a=t-s*r;return a>=n&&a<=o?a:Math.abs(n-t)>Math.abs(o-t)?n:o}function VN(){let e=-1/0,t=null;for(const n of l.obs)n.t!=="bomb"&&n.t!=="bombsq"||n.bouncy||n.x<=e||(e=n.x,t=n.y??null);return t}const s4={meche:jN,hauteur:(e,t)=>zN(e,VN(),t,l.height-t)};function JN(){bi("decor");const{carree:e,variante:t}=GN(Be());e?Ud(t,s4):Od(t,s4)}function WN(){l.bouOn=!1,l.bouT=0,l.bouPh=0,sB()}function HN(){!l.live||l.injecting||(l.bouOn=!0,l.bouT=Z.dur,l.bouPh=0,l.bouOnde=0,l.bouPop=-1,l.bouChocs=[],l.bouTroph=[])}function UL(){ox()&&HN()}function Og(e){return e.s!==void 0?e.s*.5:e.w!==void 0?Math.max(e.w,e.h??0)*.5:8}function YN(e){return qL(Z.r,()=>Yo(e,()=>e.t==="gate"?Vx(e):Jx(e)))}function QL(e){const t=e.w??me,n=Q(l.birdX,e.x,e.x+t),o=e.t==="couloir"?gf(e,l.height).map(([,i,,a])=>[i,a]):[[(e.cy??0)-(e.half??0),(e.cy??0)-(e.gap??0)/2],[(e.cy??0)+(e.gap??0)/2,(e.cy??0)+(e.half??0)]];let r=l.birdY,s=1/0;for(const[i,a]of o){if(a<=i)continue;const c=Q(l.birdY,i,a),u=Math.abs(c-l.birdY);u<s&&(s=u,r=c)}return[n,r]}function Wx(e,t,n){l.progress+=e,l.souffle+=e,l.floats.push({x:t,y:n-8,t:`+${e}`,life:42,col:FT})}function XN(e){const[t,n]=QL(e);e.bouFis={t:0,y:n,seed:Math.random()*1e9|0},Ib(Math.atan2(n-l.birdY,t-l.birdX),.75),g0(t,n,Math.sign(t-l.birdX)||1,0,.35)}function KN(e,t){const n=e.w??me,o=e.cy??0,r=e.gap??0,s=e.half??0,i=[{y0:o-s,y1:o-r/2},{y0:o+r/2,y1:o+s}];for(const a of i){const c=a.y1-a.y0;if(c<6)continue;const u=5+(Math.random()*3|0);for(let f=0;f<u;f++)t.push(G8(e.x+n*(.15+Math.random()*.7),a.y0+(f+.15+Math.random()*.7)*(c/u),n*(.25+Math.random()*.25)))}}function NL(e,t){const[n,o]=QL(e),r=t.length;e.t==="couloir"?tg(e,t):KN(e,t);for(let i=r;i<t.length;i++){const a=t[i];a.bouLife=Math.min(Z.debLife,Math.max(20,l.bouT-12)),a.bouChaud=1,l.bouOn||(a.inerte=!0),WM(a.x,a.y??0),WM(a.x,a.y??0)}e.dead=!0,delete e.bouFis;const s=Math.sign(n-l.birdX)||1;g0(n,o,s,0,1),Ib(Math.atan2(o-l.birdY,n-l.birdX),1),Ub(n,o,Z.trophMur),Wx(Z.ptsMur,n,o)}function ZN(e,t,n,o){e.ar&&!e.tnFree&&(e.tnFree=!0),e.bouncy||Yr(e),e.tnTouche=1,e.vx0=t*Z.push,e.vy0=n*Z.push,e.om=(e.om??0)+(Math.random()-.5)*.06,e.x+=t*o,e.y=(e.y??0)+n*o;const r=l.birdX+t*Z.r,s=l.birdY+n*Z.r,i=!e.bouCompte&&e.bouLife===void 0;Ib(Math.atan2(n,t),i?.6:.25),g0(r,s,t,n,i?.55:.15),i&&(e.bouCompte=!0,Ub(r,s,Z.trophObjet),Wx(Z.ptsObjet,r,s))}function ej(){const e=[];for(const t of l.obs){if(t.dead||t.inerte||Hr(t)||pr(t)||t.t==="heart")continue;if(t.t==="couloir"||t.t==="gate"){!t.bouFis&&YN(t)&&XN(t);continue}const n=t.x-l.birdX,o=(t.y??0)-l.birdY,r=Math.hypot(n,o)||.001,s=Z.r+Og(t);r>=s||ZN(t,n/r,o/r,s-r)}for(const t of e)l.obs.push(t)}function tj(e){return e.t!=="heart"&&e.t!=="dislo"&&e.t!=="bcercle"&&e.t!=="betoile"&&e.t!=="mote"}function nj(){const e=nB().length,t=Math.min(Z.popRMax,Z.popR0+Z.popParTroph*e),n=[];for(const o of l.obs){if(o.dead||o.inerte||Hr(o)||pr(o)||!tj(o))continue;if(o.t==="couloir"||o.t==="gate"){qL(t,()=>Yo(o,()=>o.t==="gate"?Vx(o):Jx(o)))&&NL(o,n);continue}const r=o.x-l.birdX,s=(o.y??0)-l.birdY,i=Math.hypot(r,s)||.001;if(i>=t+Og(o))continue;if(i<t*Z.popDetruit){o.dead=!0,g0(o.x,o.y??0,r/i,s/i,.5),o.bouLife===void 0&&!o.bouCompte&&(Ub(o.x,o.y??0,Z.trophObjet),Wx(Z.ptsObjet,o.x,o.y??0));continue}o.ar&&!o.tnFree&&(o.tnFree=!0),o.bouncy||Yr(o),o.tnTouche=1;const a=1-i/(t+Og(o));o.vx0=r/i*Z.push*(.8+.9*a),o.vy0=s/i*Z.push*(.8+.9*a)}for(const o of n)l.obs.push(o);l.invulnTimer=Math.max(l.invulnTimer,Z.popRepit),Qb(1);for(let o=0;o<8;o++){const r=o/8*6.2832+Math.random()*.5;g0(l.birdX+Math.cos(r)*Z.r,l.birdY+Math.sin(r)*Z.r,Math.cos(r),Math.sin(r),.6+Math.min(.4,e/Z.trophMax))}l.bouPop=0,l.bouPopX=l.birdX,l.bouPopY=l.birdY,l.bouPopR=t}function oj(){l.bouOn&&(l.injecting?(l.bouOn=!1,l.bouT=0,Qb(.4)):(l.bouPh+=Z.swaySpeed,l.bouT--,l.wipeGauge=Math.max(0,l.bouT/Z.dur),ej(),l.bouT<=0&&(l.bouOn=!1,nj())));const e=[];for(const t of l.obs)!t.bouFis||t.dead||++t.bouFis.t>=Z.fisDur&&NL(t,e);for(const t of e)l.obs.push(t);for(const t of l.obs)t.bouChaud!==void 0&&t.bouChaud>0&&(t.bouChaud=Math.max(0,t.bouChaud-1/45)),!(t.bouLife===void 0||t.dead)&&(t.bouLife--,t.bouLife<=20&&t.s!==void 0&&(t.s*=.9),t.bouLife<=0&&(t.dead=!0));rB()}function rj(){l.slowWave=$t.dur,l.slowGraine=Math.random()}function dl(e){const t=Math.min(1,Math.max(0,e));return t*t*(3-2*t)}function e1(e,t,n){const{meandre:o,meandre2:r,meandre2T:s,rive:i}=$t,a=l.height,c=dl(e/i)*dl((a-e)/i),u=2*Math.PI/l.width,f=l.slowGraine*2*Math.PI;return c*(o*Math.sin(u*t+f)+r*Math.sin(2*u*t+2*Math.PI*n/s+f*2.3))}function jL(e){const{veines:t,veineL:n}=$t,o=(l.slowGraine-.5)*.08,r=e/l.height-o;let s=0;for(const i of t){const a=(r-i)/n;s+=Math.exp(-a*a)}return Math.min(1,s)}function GL(){return $t.dur-l.slowWave}const sj=new Set(["mote","dislo","bcercle","betoile","batt"]);function zL(e,t,n,o){return dl((l.width-e)/n)*dl(t/o)}function ij(){const e=l.height,t=[],n=[];for(const o of l.obs)if(!(o.dead||o.libre||sj.has(o.t)))if(o.t==="couloir"){let r=0,s=e;for(const c of is(o,e))c.cote==="haut"?r=c.rect[3]:s=c.rect[1];const i=o.x+(o.w??me),a=zL(o.x,i,$t.ecluseAmont,$t.ecluseAval);t.push({x0:o.x,x1:i,lo:r,hi:s,force:a})}else if(o.t==="gate"){const r=o.w??me,s=o.cy??0,i=(o.gap??0)/2,c=((o.half??0)-i)/2,u=o.x+r/2,f=i4(o.x,o.x+r,c);n.push({cx:u,cy:s-i-c,hw:r/2,hh:c,force:f}),n.push({cx:u,cy:s+i+c,hw:r/2,hh:c,force:f})}else{const[r,s,i,a]=ea(o),c=(a-s)/2;n.push({cx:(r+i)/2,cy:(s+a)/2,hw:(i-r)/2,hh:c,force:i4(r,i,c)})}return{ecluses:t,cailloux:n}}function i4(e,t,n){const o=n+$t.caillouPad;return zL(e,t,o*$t.caillouAmont,o*$t.caillouAval)}function Ug(e,t,n,o,r){return e<t?dl(1-(t-e)/o):e>n?dl(1-(e-n)/r):1}function Qg(e,t,n){const o=$t;let r=e,s=1,i=1;for(const c of n.cailloux){const u=c.hh+o.caillouPad,f=c.force*Ug(t,c.cx-c.hw,c.cx+c.hw,u*o.caillouAmont,u*o.caillouAval);if(f<=0)continue;const d=r-c.cy,h=u*u/4;r=c.cy+d*Math.sqrt(1+u*u*f/(d*d+h)),s*=1+o.caillouAcc*f*Math.exp(-(d*d)/(u*u))}const a=n.ecluses.map(c=>({e:c,k:c.force*Ug(t,c.x0,c.x1,o.ecluseAmont,o.ecluseAval)})).filter(c=>c.k>0).sort((c,u)=>c.k-u.k);for(const{e:c,k:u}of a){const f=c.hi-c.lo,d=Math.max(0,c.lo-o.capte*f),h=Math.min(l.height,c.hi+o.capte*f),p=c.lo+o.marge,m=c.hi-o.marge;let g,y;r<d?(y=d>0?p/d:1,g=r*y):r>h?(y=h<l.height?(l.height-m)/(l.height-h):1,g=m+(r-h)*y):(y=(m-p)/(h-d),g=p+(r-d)*y),r+=u*(g-r),i*=1-u+u*y}return{y:r,vite:Math.min(o.viteMax,s),serre:i,voile:Hx(t,r,n)}}function aj(e,t,n){const o=(e+t)/n-t,r=Math.min(o,$t.fuiteMax*Math.max(t,e));return{u:r,tasse:e+t>0?(o+t)/(r+t):1}}function Hx(e,t,n){const o=$t;let r=1;for(const s of n.ecluses)t>=s.lo&&t<=s.hi||(r*=1-Ug(e,s.x0,s.x1,o.voileAmont,o.voileAval));for(const s of n.cailloux)if(Math.abs(e-s.cx)<s.hw&&Math.abs(t-s.cy)<s.hh)return 0;return r}function VL(e,t,n){const{lumBord:o,lumVeine:r,scint:s,scintT:i}=$t,a=i[0]+(i[1]-i[0])*(t*7.13%1);return(o+(r-o)*e)*(1+s*Math.sin(2*Math.PI*(n/a+t)))}function cj(e){const{dur:t,rStart:n,rEnd:o,fillFrac:r}=$t,s=1-e/t,i=Math.min(1,s/r),a=1-(1-i)*(1-i);return n+(o-n)*a}function lj(e){const{seedRate:t,moteMax:n,seedSpeed:o}=$t,r=cj(l.slowWave),s=Math.round(t*(r/100));for(let i=0;i<s;i++){if(l.slowMotes.length>=n)return;const a=Math.random()*6.283,c=r*(.88+Math.random()*.24),u=l.birdX+Math.cos(a)*c,f=l.birdY+Math.sin(a)*c;if(u<0||u>l.width||f<0||f>l.height)continue;const d=o*(.4+Math.random()*.9),h=GL();let p=f;for(let v=0;v<3;v++)p=f-e1(p,u,h);p=Math.min(l.height,Math.max(0,p));const m=Math.random(),g=p+e1(p,u,h),y=Qg(g,u,e);l.slowMotes.push({x:u,y:f+y.y-g,hx:u,hy:y.y,vx:Math.cos(a)*d,vy:Math.sin(a)*d,fade:0,ligne:p,ph:m,lum:VL(jL(p),m,h)*Hx(u,f+y.y-g,e)})}}function uj(e,t){const{caillouPousse:n,caillouPousseR:o}=$t;for(const r of t.cailloux){const s=Math.max(r.hw,r.hh)+o,i=e.x-r.cx;if(i>s||i<-s)continue;const a=e.y-r.cy,c=i*i+a*a;if(c>=s*s||c<.01)continue;const u=Math.sqrt(c),f=(1-u/s)*n*r.force;let d=e.hx-r.cx,h=e.hy-r.cy,p=Math.hypot(d,h);p<.01&&(d=i,h=a,p=u),e.vx+=d/p*f,e.vy+=h/p*f}}function fj(e,t){const{fadeIn:n,fadeOut:o,pushR:r,pushForce:s,spring:i,damp:a,contre:c,lent:u,vif:f}=$t,d=r*r,h=e?c*l.currentSpeed*l.slowMul:0,p=e?l.currentSpeed*l.slowMul:0,m=GL();for(const g of l.slowMotes){g.fade=e?Math.min(1,g.fade+n):g.fade-o;const y=jL(g.ligne),v=Qg(g.ligne+e1(g.ligne,g.hx,m),g.hx,t),M=aj(h*(u+(f-u)*y)*v.vite,p,v.serre),b=M.u;let w=g.hx+b,A=g.x+b;const C=w>l.width;C&&(w-=l.width,A-=l.width);const L=Qg(g.ligne+e1(g.ligne,w,m),w,t).y-g.hy,S=C?L:Math.max(-2,Math.min($t.glisse,L));g.y+=S,g.x=A,g.hx=w,g.hy+=S,g.lum=VL(y,g.ph,m)/M.tasse;const P=g.x-l.birdX,T=g.y-l.birdY,F=P*P+T*T;if(e&&F<d&&F>.01){const B=Math.sqrt(F),R=(1-B/r)*s;g.vx+=P/B*R,g.vy+=T/B*R}e&&uj(g,t),g.vx+=(g.hx-g.x)*i,g.vy+=(g.hy-g.y)*i,g.vx*=a,g.vy*=a,g.x+=g.vx,g.y+=g.vy}for(const g of l.slowMotes)g.lum*=Hx(g.x,g.y,t);l.slowMotes=l.slowMotes.filter(g=>g.fade>0)}function dj(){const e=l.slowWave>0;if(!e&&l.slowMotes.length===0)return;const t=ij();e&&(lj(t),l.slowWave--),fj(e,t)}const JL=Math.PI/180;function Do(e,t=0,n=1){return e<t?t:e>n?n:e}function a4(e){const t=Do(e);return t*t*(3-2*t)}function $p(e=Ve.portee){const{tn:t}=l;if(!t||l.tnPhase!=="active"||l.apercu)return 0;const n=Gt(),o=Math.hypot(t.x-l.birdX,t.y-l.birdY),r=e*l.width;return Do(1-(o-n)/Math.max(1,r-n))*t.fade}function hj(e){return Ve.loin*Math.pow(Ve.pres/Ve.loin,Do(e))}function WL(){if(l.apercu)return 0;if(l.tnPhase==="warn")return Ve.pressent*Math.min(1,l.tnWarn/$d);const{tn:e}=l;return l.tnPhase!=="active"||!e?0:e.fade*(Ve.pressent+(1-Ve.pressent)*$p())}function HL(e=!1){return e?WL():l.peur.effroi}function pj(e,t,n=!1){const o=HL(n);if(o<=.01)return[e,t];const{tn:r}=l,s=r?r.x:l.width+Gt()+40,i=r?r.y:l.height*.5,a=s-l.birdX,c=i-l.birdY,u=Math.hypot(a,c)||1;return YL(e,t,a/u,c/u,o)}function YL(e,t,n,o,r){const s=Math.min(1,r*2.5);return[e+(n-e)*s,t+(o-t)*s]}const Gu=["Non","!"],t1=.3,XL=5,KL=3.5,ZL=kb,nr=3,c4=56,l4=20;function Ng(e,t,n,o){return e*(t+n+o*t1)+Math.max(0,e-1)*2*o*t1}function mj(e,t,n,o){const r=[];let s=0;for(let i=0;i<e;i++)r.push({x:s,i:0},{x:s+t+o*t1,i:1}),s+=t+n+3*o*t1;return r}function eE(e,t,n){return Math.min(t/2/Math.max(.001,Math.abs(Math.cos(e))),n/2/Math.max(.001,Math.abs(Math.sin(e))))}function u4(e){if(Math.cos(e)<-.9)return!1;const t=ZL+eE(e,c4,l4)+Ve.elan,n=l.birdX+Math.cos(e)*t,o=l.birdY+Math.sin(e)*t,r=nr+c4/2,s=nr+l4/2;return n>r&&n<l.width-r&&o>s&&o<l.height-s}function gj(e,t=Math.random){const{tn:n,peur:o}=l;if(!n)return;const r=o.nees++,s=Math.atan2(l.birdY-n.y,l.birdX-n.x),i=(r*.618034+.5)%1-.5,a=s+i*Ve.eventail*JL;let c=a;if(!u4(c)){const u=i<0?-1:1;for(let f=1;f<=12;f++){const d=a+(f%2?1:-1)*Math.ceil(f/2)*.35*u;if(Math.cos(d-s)>-.35&&u4(d)){c=d;break}}}o.bulles.push({age:0,k:r,x:l.birdX,y:l.birdY,p:e,a:c,loin:.75+.5*t(),penche:(t()-.5)*2})}function yj(e=Math.random){const{peur:t}=l;t.effroi+=(WL()-t.effroi)*.15,t.effroi<.004&&(t.effroi=0);const n=$p();if(n>0?(t.crie?t.charge=Math.min(2,t.charge+1/hj(n)):(t.crie=!0,t.charge=1),t.charge>=1&&(t.charge-=1,t.bulles.length<Ve.maxi&&gj(n,e))):(t.crie=!1,t.charge=0,l.tnPhase==="none"&&(t.nees=0)),t.bulles.length!==0){for(const o of t.bulles)o.age++;t.bulles=t.bulles.filter(o=>o.age<Ve.duree)}}function bj(e,t,n,o){const r=Do(e.age/Ve.duree),s=1+Ve.grossit*e.p,i=Ve.corps*s,a=t*s+2*XL,c=i+2*KL,u=1-Math.pow(1-r,3),f=a4(e.age/5),d=ZL+eE(e.a,a,c)*f+Ve.elan*e.loin*u;return{x:Do(e.x+Math.cos(e.a)*d,nr+a/2,n-nr-a/2),y:Do(e.y+Math.sin(e.a)*d,nr+c/2,o-nr-c/2),l:a,h:c,corps:i,echelle:f*(1+Ve.rebond*Math.sin(Math.PI*Do(e.age/11))),rot:e.penche*Ve.penche*JL*(.5+.5*u),encre:Math.min(1,e.age/2)*(1-a4((r-.6)/.4))}}function xj(e){return e<=0?0:e<.34?1:e<.67?2:3}function tE(e,t,n,o){const r=Ve.corps+2*KL,s=t-18-r<nr,i=e+12+n>o-nr;return{x:Do(i?e-12-n/2:e+12+n/2,nr+n/2,o-nr-n/2),y:s?t+18+r/2:t-18-r/2,h:r,tx:e+(i?-4:4),ty:t}}const vj=XL;function Mj(e,t,n,o){const r=Math.hypot(n,o);if(r<1)return null;const s=n/r,i=o/r,a=Math.abs(i)*(e/2)>Math.abs(s)*(t/2),c=a?t/2/Math.abs(i):e/2/Math.abs(s),u=Do(r-c-5,0,7);if(u<1.5)return null;const f=a?Do(s*c,-e/2+8,e/2-8):s*c,d=a?i*c:Do(i*c,-t/2+6,t/2-6);return{bx:f,by:d,ex:a?3.5:0,ey:a?0:3,px:f+s*u,py:d+i*u,rx:a?0:0-Math.sign(s),ry:a?0-Math.sign(i):0}}function q0(e,t=0,n=1){return e<t?t:e>n?n:e}function Hm(e){const t=q0(e);return t*t*(3-2*t)}function wj(){return l.injecting||l.dlLock?0:$p(Bt.portee)}function Aj(e){return Bt.videLoin*Math.pow(Bt.videPres/Bt.videLoin,q0(e))}function kj(e){return Bt.cadLoin*Math.pow(Bt.cadPres/Bt.cadLoin,q0(e))}function Cj(e,t){const{tn:n,avale:o}=l;if(!n)return;const r=Math.hypot(l.birdX-n.x,l.birdY-n.y);o.chiffres.push({age:0,v:o.dette,q:e,hx:n.x,hy:n.y,r0:Math.max(Gt()*1.5,r-kb),a0:Math.atan2(l.birdY-n.y,l.birdX-n.x)+(t()-.5)*.35}),o.dette=0}function Lj(){return Math.floor(Bt.plafond*l.avale.entree)}function Ej(e=!1,t=Math.random){const{avale:n}=l;l.tnPhase==="none"&&(n.entree=0,n.perdu=0);const o=wj();o>0&&n.entree===0&&(n.entree=l.souffle);const r=Lj(),s=o>0&&l.souffle>0&&n.perdu<r;if(s){const a=Math.floor(l.souffle),c=Math.max(l.souffle-n.entree/Aj(o),a-(r-n.perdu));l.souffle=Math.max(0,c);const u=a-Math.floor(l.souffle);n.dette+=u,n.perdu+=u,u>0&&(n.rougit=Bt.rougit),n.aspire?n.charge=Math.min(2,n.charge+1/kj(o)):(n.aspire=!0,n.charge=1)}else n.aspire=!1,n.charge=0,n.rougit>0&&n.rougit--;if(n.dette>0&&(n.charge>=1||!s)&&(e||!l.tn?n.dette=0:n.chiffres.length<Bt.maxi&&(n.charge=Math.max(0,n.charge-1),Cj(o,t))),n.chiffres.length===0)return;const{tn:i}=l;for(const a of n.chiffres)a.age++,i&&(a.hx=i.x,a.hy=i.y);n.chiffres=n.chiffres.filter(a=>a.age<Bt.chute)}function Sj(e){const t=q0(e.age/Bt.chute),n=Gt()*nn.dessin*.7,o=Bt.arrache*Math.sin(Math.PI*Math.min(1,t/.35))*(1-t),r=Math.pow(t,2.2),s=n+(e.r0-n)*(1-r)+o,i=e.a0+Bt.tours*2*Math.PI*Math.pow(r,1.2),a=Hm(e.age/5)*(1+.3*Math.sin(Math.PI*q0(e.age/11)));let c=e.hx+Math.cos(i)*s,u=e.hy+Math.sin(i)*s;const f=c-l.birdX,d=u-l.birdY,h=Math.hypot(f,d),p=kb+6;if(h<p){const m=p/Math.max(.001,h);c=l.birdX+f*m,u=l.birdY+d*m}return{x:c,y:u,corps:Bt.corps*(1+Bt.grossit*e.q),echelle:a*(1-.85*Hm((t-.5)/.5)),rot:.7*(i-e.a0),encre:1-Hm((t-.82)/.18)}}function nE(e){return`−${e}`}function Pj(e){const{avale:t}=l;if(l.apercu||!l.tn||t.perdu<=0)return null;const o=l.birdY-18-e<3?l.birdY+18+e+12:l.birdY+20;return{x:l.birdX,y:Math.min(l.height-Bt.corps,o),texte:nE(t.perdu)}}function Yx(e,t=0,n=1){return e<t?t:e>n?n:e}function oE(){return Gt()*nn.dessin*1.3}function Tj(){const{tn:e}=l;if(!e||l.tnPhase!=="active"||l.apercu)return 0;const t=Math.hypot(e.x-l.birdX,e.y-l.birdY),n=oE()+qn.plein,o=Math.max(n+1,qn.portee*Gt());return Math.pow(Yx(1-(t-n)/(o-n)),qn.monte)*e.fade}function Dj(e){const t=l.happe;t.age++;const n=Tj(),o=n>t.e,r=o?qn.tension:qn.retour;if(e)t.e+=(n-t.e)*Math.min(1,3/r),t.ev=0;else{const s=2*Math.PI/Math.max(4,r*1.2),i=o?2*s:2*s*(1-qn.rebond)**1.4;t.ev+=s*s*(n-t.e)-i*t.ev,t.e+=t.ev}t.e=Yx(t.e,-.3,1.2),n===0&&Math.abs(t.e)<.001&&Math.abs(t.ev)<.001&&(t.e=0,t.ev=0)}const Bj=-3;function Rj(e){const{ux:t,uy:n,e:o,d:r,bord:s,age:i,reduit:a}=e,c=-n,u=t,f=Math.max(0,o);return([d,h],p=1)=>{const m=d-Bj,g=h,y=Math.hypot(m,g)||.001,v=p*Math.pow(Math.max(0,(m*t+g*n)/y),qn.partie)*Math.min(1,y/8);let M=o*qn.longueur*v;if(M>0){const A=Math.max(0,r-s-qn.marge-(d*t+h*n));M=A*(1-Math.exp(-M/Math.max(.1,A)))}let w=-(m*c+g*u)*qn.pince*f*v*(.4+.6*Yx(M/10));return w-=qn.courbe*M*M/28,a||(w+=qn.onde*f*v*2.2*Math.sin(M*.45-i*.32)),[d+t*M+c*w,h+n*M+u*w]}}function Fj(e,t){const{tn:n}=l,o=l.happe;if(!n||l.apercu||Math.abs(o.e)<.002)return null;const r=n.x-l.birdX,s=n.y-l.birdY,i=Math.hypot(r,s);if(i<.001)return null;const a=Math.cos(-e),c=Math.sin(-e);return Rj({ux:(r*a-s*c)/i,uy:(r*c+s*a)/i,e:o.e,d:i,bord:oE(),age:o.age,reduit:t})}const $j=9;function qj(){l.serieAge=0,s$()}function _j(){l.smoke.push({x:l.birdX-$j,y:l.birdY,vx:-1.6,vy:0,life:Ee.vie,maxLife:Ee.vie,r0:Ee.taille,a:Ee.encre,derive:Ee.emporte,gonfle:Ee.taille*Ee.gonfle,porte:!0})}function Ij(){const e=l.serieAge;e<0||(e%vm.ecart===0&&_j(),l.serieAge=e+1>(vm.bouffees-1)*vm.ecart?-1:e+1)}function Oj(e){const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}function Uj(e){const t=(e%en.cadence+en.cadence)%en.cadence/en.cadence,n=(o,r)=>{const s=(t-o)/r;return s>0&&s<1?Math.sin(Math.PI*s):0};return Math.max(.55*n(0,.12),n(.14,.18))}function Qj(e){return 1+en.ampleur*Uj(e)}const f4=8;function Nj(e){const t=[];for(const n of[0,en.anneau*en.second]){const o=(e-n)/en.anneau;if(o<0||o>=1)continue;const r=1-(1-o)*(1-o);t.push({r:f4+(en.rayon-f4)*r,encre:en.encre*(1-Oj(o)),trait:en.trait*(1-.6*o)})}return t}const jj=Math.ceil(en.anneau*(1+en.second));function rE(e){const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}const d4=8;function Gj(e){const t=e/On.anneau;if(t<0||t>=1)return null;const n=1-(1-t)*(1-t);return{r:d4+(On.rayon-d4)*n,encre:On.encre*(1-rE(t)),trait:On.trait*(1-.6*t)}}function zj(e){return e<0||e>=On.rentre?null:rE(e/On.rentre)}function Vj(e){return e>=On.yeuxApres&&e<On.yeuxApres+On.yeux}const Jj=Math.max(On.anneau,jj,On.rentre,On.yeuxApres+On.yeux);function Ym(e){const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}function sE(e){const{elan:t,gonfle:n,hauteur:o,duree:r,poids:s,balance:i,vaEtVient:a,incline:c,taille:u,encre:f,fondu:d}=wh;if(e<t){const g=Ym(e/t);return{dx:0,dy:-1.5*g,rot:0,s:1+n*g,a:1}}const h=(e-t)/r;if(h>=1)return null;const p=Math.sqrt(h),m=2*Math.PI*a*h;return{dx:i*Math.sin(m)*p,dy:-1.5+o*Math.pow(h,1+s),rot:c*Math.PI/180*Math.cos(m)*p,s:1+n+(u-1-n)*Ym(h),a:f*(h<d?1:1-Ym((h-d)/(1-d)))}}function Wj(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function Hj(){if(Wj())return;const e=D("tawLives")?.querySelectorAll(".heart");if(!e)return;const t=e.length-l.lives-1,n=e[t],o=n?.getBoundingClientRect();if(!o||!(o.width>0))return;const r=n?.classList.contains("rare")===!0;l.coeursPerdus.push({x:o.left,y:o.top,age:0,glisse:0,...r?{rare:r}:{}})}const hc=[];function Yj(){const e=document.createElement("span");e.className="g-lives coeur-perdu",e.setAttribute("aria-hidden","true");const t=document.createElement("span");return t.className="heart on",e.appendChild(t),document.body.appendChild(e),e}function iE(){const e=l.coeursPerdus;for(;hc.length>e.length;)hc.shift()?.remove();for(;hc.length<e.length;)hc.push(Yj());e.forEach((t,n)=>{const o=sE(t.age),r=hc[n];!o||!r||(r.firstElementChild?.classList.toggle("rare",t.rare===!0),r.style.left=`${t.x}px`,r.style.top=`${t.y}px`,r.style.opacity=o.a.toFixed(3),r.style.transform=`translate(${(o.dx-t.glisse).toFixed(2)}px, ${o.dy.toFixed(2)}px) rotate(${o.rot.toFixed(4)}rad) scale(${o.s.toFixed(3)})`)})}function Xj(){if(l.coeursPerdus.length){const e=l.currentSpeed*l.slowMul*l.tnScroll;for(const t of l.coeursPerdus)t.age++,t.age>wh.elan&&(t.glisse+=wh.derive*e);l.coeursPerdus=l.coeursPerdus.filter(t=>sE(t.age)!==null)}(hc.length||l.coeursPerdus.length)&&iE()}function Xx(){l.coeursPerdus=[],iE(),HB()}const Kj=8;function aE(e,t,n,o,r,s){const i=o.slice();for(let h=i.length-1;h>0;h--){const p=Math.floor(s()*(h+1)),m=i[h];i[h]=i[p],i[p]=m}const a=new Int32Array(t*n).fill(-1),c=h=>a[h]===-1&&(e[h*4+3]??0)>Kj,u=[],f=[];for(const h of i){if(a[h]!==-1)continue;const p=r.petite+Math.pow(s(),1.6)*Math.max(0,r.grande-r.petite),m=h%t,g=Math.floor(h/t),y=u.length,v=[];let M=!1;if(r.forme==="rond"){const b=p/2,w=b*b;for(let A=Math.max(0,Math.floor(g-b));A<=Math.min(n-1,Math.ceil(g+b));A++)for(let C=Math.max(0,Math.floor(m-b));C<=Math.min(t-1,Math.ceil(m+b));C++){const E=A*t+C;(C-m)**2+(A-g)**2>w||!c(E)||(a[E]=y,v.push(E))}}else{M=s()<(r.long??.6);const b=Math.max(1,Math.round(M?p*.45:p*.75)),w=Math.max(1,Math.round(M?p:p*.75)),A=m-Math.floor(b/2),C=g-Math.floor(w/2);for(let E=Math.max(0,C);E<Math.min(n,C+w);E++)for(let L=Math.max(0,A);L<Math.min(t,A+b);L++){const S=E*t+L;c(S)&&(a[S]=y,v.push(S))}}u.push(v),f.push(M)}const d=u.map((h,p)=>{let m=0,g=0,y=1/0,v=1/0,M=-1/0,b=-1/0;for(const L of h){const S=L%t,P=Math.floor(L/t);m+=S,g+=P,S<y&&(y=S),P<v&&(v=P),S>M&&(M=S),P>b&&(b=P)}const w=h.length||1,A=m/w+.5,C=g/w+.5;let E=0;for(const L of h){const S=Math.hypot(L%t+.5-A,Math.floor(L/t)+.5-C);S>E&&(E=S)}return{pixels:h,cx:A,cy:C,rayon:E+.5,x0:y,y0:v,x1:M,y1:b,long:f[p]??!1}});return{proprio:a,morceaux:d}}function Zj(e,t){let n=0,o=1/0;return t.forEach((r,s)=>{const i=Math.abs(e-(r.haut+r.bas)/2);i<o&&(o=i,n=s)}),n}const eG=2;function cE(e,t=1024){const n=eG,o=Math.max(t,...e.map(c=>c.x1-c.x0+1+2*n)),r=[];let s=n,i=n,a=0;for(const c of e){const u=c.x1-c.x0+1,f=c.y1-c.y0+1;s+u+n>o&&(s=n,i+=a+n,a=0),r.push({x:s,y:i}),s+=u+n,a=Math.max(a,f)}return{places:r,l:o,h:i+a+n}}function tG(e,t,n,o,r){const s=new Uint8ClampedArray(o.l*o.h*4);return n.forEach((i,a)=>{const c=o.places[a];if(!c)return;const u=r?.(a);for(const f of i.pixels){const d=((c.y+Math.floor(f/t)-i.y0)*o.l+(c.x+f%t-i.x0))*4,h=f*4;s[d]=u?u[0]:e[h]??0,s[d+1]=u?u[1]:e[h+1]??0,s[d+2]=u?u[2]:e[h+2]??0,s[d+3]=e[h+3]??0}}),s}function jg(e,t,n,o,r){const s=document.createElement("canvas");s.width=o.l,s.height=o.h;const i=s.getContext("2d");if(!i)return null;const a=i.createImageData(o.l,o.h);return a.data.set(tG(e,t,n,o,r)),i.putImageData(a,0,0),s}function lE(e,t,n,o){const r=document.createElement("canvas"),s=o.droite-o.gauche+1,i=o.bas-o.haut+1;r.width=s,r.height=i;const a=r.getContext("2d");if(!a)return null;const c=a.createImageData(s,i),u=f=>((Math.floor(f/t)-o.haut)*s+(f%t-o.gauche))*4;for(const f of n){const d=u(f),h=f*4;c.data[d]=e[h]??0,c.data[d+1]=e[h+1]??0,c.data[d+2]=e[h+2]??0,c.data[d+3]=e[h+3]??0}return a.putImageData(c,0,0),{cv:r,x:o.gauche,y:o.haut,retirer(f){for(const d of f.pixels)c.data[u(d)+3]=0;a.putImageData(c,0,0,f.x0-o.gauche,f.y0-o.haut,f.x1-f.x0+1,f.y1-f.y0+1)}}}const Hd=(e,t=0,n=1)=>Math.min(n,Math.max(t,e));function nG(e,t){const n=t-e.depart;if(n<0||n>e.vie)return null;const o=n/e.vie,r=n/1e3,s=e.vitesse*(r-je.lancer*(1-Math.exp(-r/je.lancer))),i=1-Math.exp(-r/.12),a=1-Math.exp(-r/.25),c=2*Math.PI*e.rythme*r+e.phase,u=Hd(1-o/je.encre);return{x:e.x+e.ex*i+e.balance*a*(Math.sin(c)-Math.sin(e.phase)),y:e.y+e.ey*i-s,s:1+.12*o,encre:u*u*(3-2*u),cerne:Math.min(Hd(o/.14),Hd((1-o)/.45))}}function uE(e){return e*je.ecart}function oG(e){return uE(Math.max(0,e-1))+je.effrite+je.vie[1]}const rG={cote:40,haut:220,bas:20};function Xm(e){const t=document.createElement("span");t.style.color=`var(${e})`,t.style.display="none",document.body.appendChild(t);const n=getComputedStyle(t).color;return t.remove(),n}const n1=new Set;function sG(){for(const e of n1)e.boucle.stop(),e.cv.remove();n1.clear()}function iG(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function fE(e,t,n){if(iG())return!1;const o=yC(e,rG);if(!o)return!1;const{c:r,dpr:s,cw:i,lu:a,xs:c,ys:u}=o,f=[];for(let P=0;P<c.length;P++)f.push(u[P]*i+c[P]);const{morceaux:d}=aE(a,i,o.ch,f,{forme:"rond",petite:je.petite*s,grande:je.grande*s},Math.random),h=lE(a,i,f,o);if(!h||!d.length)return!1;const p=cE(d),m=jg(a,i,d,p);if(!m)return!1;const g=[];d.forEach((P,T)=>{const F=P.cx/s,B=P.cy/s,R=Zj(P.cy,o.lignes),q=o.lignes[R],$=q?(q.haut+q.bas)/2/s:B,z=(o.gauche+o.droite)/2/s,I=Math.atan2(B-$,F-z)+(Math.random()-.5)*.8,Y=je.eclat[0]+Math.random()*(je.eclat[1]-je.eclat[0]),N=Math.max(1.2,2*P.rayon/s),W=Hd((N-je.petite)/Math.max(.5,je.grande-je.petite));g.push({b:{x:F,y:B,d:N,depart:uE(R)+Math.random()*je.effrite,vie:je.vie[0]+Math.random()*(je.vie[1]-je.vie[0]),ex:Math.cos(I)*Y,ey:Math.sin(I)*Y,vitesse:je.montee*(.7+.6*W)*(.85+.3*Math.random()),balance:je.balance*(.5+.5*W)*(.7+.6*Math.random()),rythme:je.rythme*(.8+.4*Math.random()),phase:Math.random()*Math.PI*2},m:P,place:p.places[T]??{x:0,y:0},faux:t==="meles"&&Math.random()<.5,parti:!1})});const y=P=>P.pixels.length<s*s,v=dn(Xm("--muted"),je.cerne.gris),M=dn(Xm("--bad"),je.cerne.faux),b=Xm("--surface"),w=dn(b,je.reflet),A=dn(b,0),C=oG(o.lignes.length);let E=0;const L=()=>{r.setTransform(1,0,0,1,0,0),r.clearRect(0,0,i,o.ch),r.drawImage(h.cv,h.x,h.y),r.setTransform(s,0,0,s,0,0);for(const{b:P,m:T,place:F,faux:B}of g){const R=nG(P,E);if(!R)continue;const q=P.d*R.s/2;if(R.encre>0){r.globalAlpha=R.encre;const Y=T.x1-T.x0+1,N=T.y1-T.y0+1,W=Y/s*R.s,ie=N/s*R.s;r.drawImage(m,F.x,F.y,Y,N,R.x+(T.x0/s-P.x)*R.s,R.y+(T.y0/s-P.y)*R.s,W,ie)}if(y(T)||R.cerne<=0)continue;r.globalAlpha=.9*R.cerne;const $=R.x-.36*q,z=R.y-.4*q,I=r.createRadialGradient($,z,0,$,z,q*.6);I.addColorStop(0,w),I.addColorStop(.6,w),I.addColorStop(1,A),r.fillStyle=I,r.beginPath(),r.arc(R.x,R.y,q,0,Math.PI*2),r.fill(),r.strokeStyle=B?M:v,r.lineWidth=.75,r.beginPath(),r.arc(R.x,R.y,Math.max(.1,q-.375),0,Math.PI*2),r.stroke()}r.globalAlpha=1},S={boucle:null,cv:o.cv};return S.boucle=vi({step(){E+=1e3/Vn;for(const P of g)P.parti||E<P.b.depart||(P.parti=!0,h.retirer(P.m));return E<C?!0:(S.boucle.stop(),S.cv.remove(),n1.delete(S),!1)},draw:L}),bC(o,n),L(),n1.add(S),S.boucle.start(),!0}let Me=null,dE=null,qp=0,Bs=0,_p=!1,o1=1,Gg=[],Yd=0;const hE=560,pE=320,aG=hE+pE,mE=1e3;function _0(e,t,n){e.style.left=`${t}px`,e.style.top=`${n}px`}function cG(e,t){vE(),qp=Math.floor(e);const n=D("tawSouffle");if(!n)return;const o=n.getBoundingClientRect();dE=o,Me=document.createElement("div"),Me.id="zscoreFly";const r=document.createElement("b");r.textContent=String(e);const s=document.createElement("span");s.className="zmult",s.textContent=nl(t),s.style.setProperty("--mult-l",`${fG(t)}ch`),Me.append(r,s),Me.classList.add("descente"),t>1&&Me.classList.add("withmult","porte");const i=Me;setTimeout(()=>i.classList.remove("descente"),vh.descente+100),document.body.appendChild(Me);const a=Me.getBoundingClientRect().width;_0(Me,o.left+(a>0?a:o.width)/2,o.top),n.style.visibility="hidden";const c=D("tawFerveur");c&&(c.style.visibility="hidden",c.classList.add("cedee"))}function lG(){return Me}function gE(e,t){Me&&(Me.classList.add("en-paire"),_0(Me,e,t))}function uG(e){if(!Me)return;const t=e.getBoundingClientRect();t.width>0&&gE(t.left+t.width/2,t.top)}function fG(e){return Math.max(nl(Math.max(1,e)).length,...H8.map(t=>nl(t).length))}function dG(e){if(!Me)return;const t=typeof e=="string"?D(e):e;if(!t)return;const n=t.getBoundingClientRect();Me.offsetWidth,_0(Me,n.left+n.width/2,n.top)}function hG(){return dE}function pG(){Me?.classList.add("withmult")}function yE(e){if(_p){o1=e;return}const t=Me,n=t?.querySelector(".zmult");if(!t||!n||t.classList.contains("fusion")||t.classList.contains("fondu"))return;const o=nl(e),r=e>1&&t.classList.contains("withmult")&&n.textContent!==o;e>1&&(n.textContent=o),t.classList.toggle("withmult",e>1),n.classList.remove("saut"),r&&!Ip()&&(n.offsetWidth,n.classList.add("saut"))}const bE=840;function Ip(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function mG(e){Kx(),Me&&(_p=!0,Gg=[setTimeout(()=>Zx(e,!0),vh.descente+vh.lecture)])}function Kx(){for(const e of Gg)clearTimeout(e);Gg=[],_p=!1,o1=1}function gG(e){xE(e),Kx();const t=Me,n=t?.querySelector("b");return!t||!n?!1:!(t.classList.contains("withmult")||t.classList.contains("fusion"))&&parseInt(n.textContent??"",10)===e?(t.classList.add("fondu"),!1):(Zx(e),!0)}function Zx(e,t=!1){const n=Me,o=n?.querySelector("b");if(!n||!o||n.classList.contains("fondu"))return;n.classList.remove("porte");const r=++Yd,s=parseInt(o.textContent??"",10)||0,i=n.querySelector(".zmult"),a=()=>{if(Me!==n||r!==Yd)return;if(o.textContent=String(e),!t){n.classList.remove("withmult","fusion"),n.classList.add("fondu");return}i&&(i.style.transition="none"),n.classList.remove("withmult","fusion"),i&&(i.style.maxWidth="",i.offsetWidth,i.style.transition=""),_p=!1;const f=o1;o1=1,f>1&&yE(f)};if(Ip()||typeof requestAnimationFrame!="function"){a();return}i&&(i.style.maxWidth=`${i.getBoundingClientRect().width}px`,i.offsetWidth),n.classList.add("fusion"),i&&(i.offsetWidth,i.style.maxWidth="0px");const c=performance.now(),u=()=>{if(Me!==n||r!==Yd)return;const f=Math.min(1,(performance.now()-c)/bE),d=1-Math.pow(1-f,3);o.textContent=String(Math.round(s+(e-s)*d)),f<1?requestAnimationFrame(u):a()};requestAnimationFrame(u)}function yG(){Me?.classList.add("acquis")}function xE(e){qp=Math.max(0,Math.floor(e))}const bG=620;function xG(e){const t=Me,n=t?.querySelector("b");if(!t||!n)return;const o=VA(qp,e),r=parseInt(n.textContent??"",10)||0;if(Bs&&cancelAnimationFrame(Bs),Bs=0,Ip()||typeof requestAnimationFrame!="function"||r<=o){n.textContent=String(o);return}t.classList.remove("fond"),t.offsetWidth,t.classList.add("fond"),h4(n,{nombre:5,retard:80,teinte:"faux"}),h4(n,{nombre:6,retard:320});const s=performance.now(),i=()=>{if(Me!==t)return;const a=Math.min(1,(performance.now()-s)/bG),c=1-Math.pow(1-a,3);n.textContent=String(Math.round(r+(o-r)*c)),Bs=a<1?requestAnimationFrame(i):0};Bs=requestAnimationFrame(i)}function vG(e){const t=Me?.querySelector("b");t&&(t.textContent=String(e))}const Tn={nombre:24,min:1.5,max:6,eclatMin:5,eclatMax:16,monteeMin:40,monteeMax:110,derive:14,etalement:90};function h4(e,t={}){if(Ip())return;const n=e.getBoundingClientRect();if(!(n.width>0))return;const o=n.left+n.width/2,r=n.top+n.height/2,s=t.retard??0;for(let i=0;i<(t.nombre??Tn.nombre);i++){const a=document.createElement("span");a.className=t.teinte==="faux"?"zbulle faux":"zbulle";const c=Tn.min+Math.pow(Math.random(),1.6)*(Tn.max-Tn.min),u=900+Math.random()*600,f=n.left+Math.random()*n.width,d=n.top+n.height*(.2+Math.random()*.6),h=Math.atan2(d-r,f-o)+(Math.random()-.5)*.8,p=Tn.eclatMin+Math.random()*(Tn.eclatMax-Tn.eclatMin);a.style.left=`${f}px`,a.style.top=`${d}px`,a.style.setProperty("--ex",`${(Math.cos(h)*p).toFixed(1)}px`),a.style.setProperty("--ey",`${(Math.sin(h)*p).toFixed(1)}px`),a.style.setProperty("--d",`${c.toFixed(1)}px`),a.style.setProperty("--monte",`${(-(Tn.monteeMin+Math.random()*(Tn.monteeMax-Tn.monteeMin))).toFixed(0)}px`),a.style.setProperty("--derive",`${((Math.random()-.5)*2*Tn.derive).toFixed(1)}px`),a.style.animationDuration=`${u.toFixed(0)}ms`,a.style.animationDelay=`${(s+Math.random()*Tn.etalement).toFixed(0)}ms`,document.body.appendChild(a),setTimeout(()=>a.remove(),s+u+Tn.etalement+50)}}function MG(){if(!Me)return;const e=Me;Me=null,fE(e,"gris","zbulles")?e.style.visibility="hidden":(e.offsetWidth,e.classList.add("evap")),setTimeout(()=>{const t=D("tawSouffle");t&&(t.style.visibility="");const n=D("tawFerveur");n&&(n.style.visibility="",n.classList.remove("cedee")),e.remove()},mE)}function vE(){Bs&&cancelAnimationFrame(Bs),Bs=0,Kx(),Yd++,qp=0,Me&&(Me.remove(),Me=null),D("zmultFly")?.remove();const e=D("tawSouffle");e&&(e.style.visibility="");const t=D("tawFerveur");t&&(t.style.visibility="",t.classList.remove("cedee"))}function wG(e){if(!Me){e();return}const t=Me;Me=null;const n=D("tawSouffle"),o=D("tawFerveur"),r=t.querySelector(".zmult");let s=null;const i=t.classList.contains("fondu");if(r&&t.classList.contains("withmult")&&o?.classList.contains("on")){const a=r.getBoundingClientRect();s=document.createElement("div"),s.id="zmultFly",s.textContent=`✦ ${r.textContent??""}`,s.style.left=`${a.left+a.width/2}px`,s.style.top=`${a.top}px`,document.body.appendChild(s)}if(t.classList.remove("withmult"),r&&(r.style.display="none"),n){const a=n.getBoundingClientRect();t.offsetWidth,_0(t,a.left+a.width/2,a.top)}if(s&&o){const a=o.getBoundingClientRect();s.offsetWidth,_0(s,a.left+a.width/2,a.top)}setTimeout(()=>{n&&(n.style.opacity="0",n.style.visibility="",requestAnimationFrame(()=>{n.style.transition="opacity .3s ease",n.style.opacity="1"})),t.style.opacity="0",s&&(s.style.opacity="0"),setTimeout(()=>{t.remove(),s?.remove(),n&&(n.style.transition="",n.style.opacity=""),o&&(o.style.visibility="",o.classList.remove("cedee"),(s||i)&&o.classList.contains("on")&&(o.classList.remove("bump"),o.offsetWidth,o.classList.add("bump"))),e()},pE)},hE)}const st={setMult:yE,start:cG,toEl:dG,origine:hG,showMult:pG,porterFerveur:mG,valider:gG,fondre:Zx,miser:xE,entamer:xG,acquire:yG,setValue:vG,bloc:lG,placer:gE,suivre:uG,evaporate:MG,kill:vE,home:wG};function ME(e=1){return{p:e,v:0,cible:e,mode:"repos"}}function p4(e,t){const n=o=>t*o/(o+t);return e<1?1-n(1-e):e>5?5+n(e-5):e}const wE=e=>Math.min(5,Math.max(1,e));function AE(e){return df(Math.round(wE(e.p)))}function kE(e){return e.mode==="ressort"?e.cible:AE(e)}function AG(e,t,n){e.v=t,e.cible=df(Math.round(wE(e.p+t*n/1e3))),(e.p>5&&e.v>0||e.p<1&&e.v<0)&&(e.v*=.3),e.mode="ressort"}function kG(e,t){e.v=0,e.cible=t,e.mode="ressort"}function Op(e,t){e.p=t,e.v=0,e.cible=t,e.mode="repos"}const m4=4;function CG(e,t,n,o){if(e.mode!=="ressort")return e.mode==="tire";const r=2*o*Math.sqrt(n),s=t/m4;for(let i=0;i<m4;i++)e.v+=(-n*(e.p-e.cible)-r*e.v)*s,e.p+=e.v*s;return Math.abs(e.p-e.cible)<.0015&&Math.abs(e.v)<.02?(Op(e,e.cible),!1):!0}function LG(e,t,n){const o=(e-t)/n;return Math.abs(o)>=Math.PI/2?null:{angle:o,y:n*Math.sin(o)}}const EG=1/60;let Ue=ME(),zg=null,zu=!1,I0=!1,Vg=1,Up=0,Jg=[],CE=()=>{},Lc=null,Km=0,g4=0,ec=1,ys=[],or=0;function ev(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}const tv=()=>Up*et.repere,Vu=()=>et.ecart;function SG(e){oe(e),Jg=[];for(let t=1;t<=5;t++){const n=document.createElement("div");n.className="ti-grad";const o=document.createElement("i"),r=document.createElement("span");r.className="ti-chiffre",r.textContent=String(t),n.append(o,r),e.append(n),Jg.push({el:n,u:t})}}function PG(){const e=D("tiLuCorps");e&&!ev()&&(e.classList.remove("cran"),e.offsetWidth,e.classList.add("cran"));try{navigator.vibrate?.(et.vibre)}catch{}}function LE(e){const t=D("tiLuNiv"),n=D("tiLuMult");t&&(t.textContent=Ou(e)),n&&(n.textContent=nl(v0(e))),D("tiRoulette")?.setAttribute("aria-valuenow",String(e)),D("tiRoulette")?.setAttribute("aria-valuetext",`${Ou(e)}, mise ${nl(v0(e))}`)}function O0(){const e=tv();for(const n of Jg){const o=LG(n.u,Ue.p,et.rayon);if(!o){n.el.style.opacity="0";continue}const r=1-Math.abs(o.angle)/(Math.PI/2),s=Math.min(1,r/et.fondu),i=e-o.y*Vu();n.el.style.transform=`translateY(${i.toFixed(2)}px) scaleY(${Math.cos(o.angle).toFixed(3)})`,n.el.style.opacity=s.toFixed(3)}const t=AE(Ue);t!==Vg&&(Vg=t,LE(t),PG(),CE(t))}function Xd(){zg??=vi({step:()=>CG(Ue,EG,et.raideur,et.amorti),draw:O0}),zg.start()}function Wg(e){if(AG(Ue,e,et.elan),ev()){Op(Ue,Ue.cible),O0();return}Xd()}function TG(e,t){const n=e-t.getBoundingClientRect().top,o=et.rayon,r=Math.max(-1,Math.min(1,(tv()-n)/(o*Vu())));return df(Math.round(Math.min(5,Math.max(1,Ue.p+o*Math.asin(r)))))}function DG(e){e.addEventListener("pointerdown",n=>{if(!(!zu||I0)){n.preventDefault();try{e.setPointerCapture(n.pointerId)}catch{}Lc=n.pointerId,Ue.mode="tire",Ue.v=0,ec=Ue.p,Km=g4=n.clientY,ys=[{t:n.timeStamp,y:n.clientY}],Xd()}}),e.addEventListener("pointermove",n=>{if(n.pointerId!==Lc||Ue.mode!=="tire")return;const o=n.clientY-Km;for(Km=n.clientY,ec+=o*et.sensibilite/Vu(),Ue.p=p4(ec,et.elastique),ys.push({t:n.timeStamp,y:n.clientY});ys.length>2&&n.timeStamp-(ys[0]?.t??0)>100;)ys.shift()});const t=n=>{if(n.pointerId!==Lc||(Lc=null,Ue.mode!=="tire"))return;if(Math.abs(n.clientY-g4)<4){kG(Ue,TG(n.clientY,e)),ev()?(Op(Ue,Ue.cible),O0()):Xd();return}const o=ys[0],r=ys[ys.length-1];let s=0;o&&r&&n.timeStamp-r.t<60&&(s=(r.y-o.y)/Math.max(1,r.t-o.t)*1e3),Wg(s*et.sensibilite/Vu())};e.addEventListener("pointerup",t),e.addEventListener("pointercancel",t),window.addEventListener("resize",()=>{zu&&(Up=e.clientHeight,EE(),O0())}),e.addEventListener("wheel",n=>{if(n.preventDefault(),!zu||I0)return;Ue.mode!=="tire"&&(ec=Ue.p),Ue.mode="tire";const o=n.deltaMode===1?n.deltaY*16:n.deltaY;ec-=o*et.molette/Vu(),Ue.p=p4(ec,et.elastique),Xd(),or&&clearTimeout(or),or=setTimeout(()=>{or=0,Wg(0)},130)},{passive:!1})}let y4=!1;function EE(){const e=D("tawInject");if(!e)return;const t=(n,o)=>e.style.setProperty(n,o);t("--roulette-l",`${et.largeur}px`),t("--repere",`${tv()}px`),t("--lu-echelle",String(et.badge)),t("--cran-echelle",String(et.cranEchelle)),t("--cran-ms",`${et.cranMs}ms`),t("--jouer-d",`${et.bouton}px`),t("--jouer-y",`${Up*et.boutonHaut}px`),t("--jouer-bord",`${et.boutonBord}px`)}function BG(e){const t=D("tiRoulette"),n=D("tiGraduee");!t||!n||(y4||(y4=!0,DG(t)),CE=e,Up=t.clientHeight,EE(),SG(n),Ue=ME(1),Vg=1,I0=!1,zu=!0,LE(1),O0(),t.classList.remove("fold"),D("tiJouer")?.classList.remove("fold"),t.classList.add("on"),D("tiJouer")?.classList.add("on"))}function RG(){or&&(clearTimeout(or),or=0),Ue.mode==="tire"&&Wg(0),I0=!0,Lc=null;const e=kE(Ue);return D("tiRoulette")?.classList.add("valide"),e}function FG(){return kE(Ue)}function $G(){D("tiRoulette")?.classList.add("fold"),D("tiJouer")?.classList.add("fold")}function SE(){zu=!1,I0=!1,Lc=null,or&&clearTimeout(or),or=0,zg?.stop(),Op(Ue,1);for(const e of["tiRoulette","tiJouer"])D(e)?.classList.remove("on","fold","valide")}const le=Qn.vitrail,Re=QT,hi=(e,t=0,n=1)=>Math.max(t,Math.min(n,e)),Mo=(e,[t,n])=>hi((e-t)/(n-t)),qo=e=>{const t=hi(e);return t*t*(3-2*t)},r1=e=>{const t=hi(e);return t<.5?4*t*t*t:1-(-2*t+2)**3/2},Hg=e=>1-(1-hi(e))**3;function Zm(e,t){let n=(t-e)%(2*Math.PI);return n>Math.PI&&(n-=2*Math.PI),n<-Math.PI&&(n+=2*Math.PI),n}function qG(e,t,n){const o=a=>[1,3,5].map(c=>parseInt(a.slice(c,c+2),16)),r=o(e),s=o(t),i=hi(n);return`#${[0,1,2].map(a=>Math.round((r[a]??0)+((s[a]??0)-(r[a]??0))*i).toString(16).padStart(2,"0")).join("")}`}const Wi=e=>{const t=Math.sin(e*12.9898)*43758.5453;return t-Math.floor(t)};function _G(e,t,n,o){const r=Math.cos(o),s=Math.sin(o),i=[];for(const[a,c]of[[0,-n],[n,0],[0,n],[-n,0]])i.push(e+a*r-c*s,t+a*s+c*r);return i}const b4=(1+Math.sqrt(5))/2,IG=(()=>{const e=[];for(const t of[-1,1])for(const n of[-b4,b4])e.push([0,t,n],[t,n,0],[n,0,t]);return e.map(([t,n,o])=>{const r=Math.hypot(t,n,o);return[t/r,n/r,o/r]})})(),Zs=e=>IG[e],nv=(()=>{const e=(r,s)=>{const i=Zs(r),a=Zs(s);return Math.hypot(i[0]-a[0],i[1]-a[1],i[2]-a[2])};let t=1/0;for(let r=1;r<12;r++)t=Math.min(t,e(0,r));const n=(r,s)=>Math.abs(e(r,s)-t)<1e-6,o=[];for(let r=0;r<12;r++)for(let s=r+1;s<12;s++)for(let i=s+1;i<12;i++)n(r,s)&&n(s,i)&&n(r,i)&&o.push([r,s,i]);return o})();function PE(e,t){const[n,o,r]=e,s=Math.cos(t)*n+Math.sin(t)*r,i=-Math.sin(t)*n+Math.cos(t)*r,a=.5;return[s,Math.cos(a)*o-Math.sin(a)*i,Math.sin(a)*o+Math.cos(a)*i]}const pc=(e,t)=>[e[0]-t[0],e[1]-t[1],e[2]-t[2]],Co=(e,t)=>[e[0]+t[0],e[1]+t[1],e[2]+t[2]],Rr=(e,t)=>[e[0]*t,e[1]*t,e[2]*t],s1=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],TE=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],Ju=e=>Rr(e,1/(Math.hypot(...e)||1));function x4(e,t,n,o){const r=pc(e,t),s=Math.cos(o),i=Math.sin(o);return Co(t,Co(Co(Rr(r,s),Rr(TE(n,r),i)),Rr(n,s1(n,r)*(1-s))))}function Yg(e,t){const[n,o,r]=nv[e],s=[Zs(n),Zs(o),Zs(r)].map(c=>PE(c,t.a)),i=Ju(Co(Co(s[0],s[1]),s[2])),a=c=>[t.cx+c[0]*t.r*t.sx,t.cy+c[1]*t.r*t.sy];return{pts:s.map(a),n:i,c:a(i)}}function OG(e,t,n,o,r,s){const i=Re.petale,[a,c,u]=nv[e],[f,d,h]=[Zs(a),Zs(c),Zs(u)].map(I=>PE(I,t.a)),p=(I,Y)=>{const N=Rr(Co(I,Y),.5);return Rr(N,1+(1/Math.hypot(...N)-1)*n)},m=p(f,d),g=p(d,h),y=p(h,f),v=I=>[t.cx+I[0]*t.r*t.sx,t.cy+I[1]*t.r*t.sy],M=(I,Y,N)=>{const W=Ju(TE(pc(Y,I),pc(N,I)));return s1(W,Co(Co(I,Y),N))<0?Rr(W,-1):W},b=Math.floor(Wi(e+.5)*3)%3,[w,A,C]=b===0?[f,d,h]:b===1?[d,h,f]:[h,f,d],E=Ju(pc(A,w)),L=i.tremble*o*(.6*Math.sin(r*i.vite[0]+6.28*Wi(e+.2))+.4*Math.sin(r*i.vite[1]+6.28*Wi(e+.8)));let S=i.angle*o+L;Math.hypot(...x4(C,w,E,.1))<Math.hypot(...C)&&(S=-S);const P=I=>{const Y=pc(I,w),N=pc(Y,Rr(E,s1(Y,E)));return x4(Co(I,Rr(N,i.pointe*s+i.effile*o)),w,E,S)},[T,F,B,R,q,$]=[f,d,h,m,g,y].map(P),z=(I,Y,N)=>({pts:[v(I),v(Y),v(N)],n:M(I,Y,N)});return{faces:[z(T,R,$),z(R,F,q),z($,q,B),z(R,q,$)],bord:[T,R,F,q,B,$].map(v),bord0:[f,m,d,g,h,y].map(v),n:Ju(Co(Co(f,d),h))}}function DE(e,t,n){const o=Math.max(12,n[1]-e.K0[1]),r=[n[0],e.K0[1]+o],s=[Math.max(r[0],Math.min(t[0]-30,(t[0]+r[0])/2+30)),Math.min(t[1],r[1]+90)],i=e.K0[0]-r[0],a=e.K0[1]-r[1],c=Math.hypot(i,a)||1,u=[i/c,a/c];return{p0:t,haut:r,ctl:s,rayon:o,dir:u,touche:[r[0]+u[0]*o,r[1]+u[1]*o],thTouche:Math.atan2(r[1]-e.K0[1],r[0]-e.K0[0])}}function v4(e){return 1-(1-qo(Mo(Math.min(e,le.monte[1]),le.monte)))**1.65}function Nl(e,t){const n=v4(t),o=1-n,r=Math.min(t,le.touche[1]);return{cx:o*o*e.p0[0]+2*o*n*e.ctl[0]+n*n*e.haut[0],cy:o*o*e.p0[1]+2*o*n*e.ctl[1]+n*n*e.haut[1],r:le.rayonLache+(e.rayon-le.rayonLache)*r1(Mo(t,le.serre)),sx:1,sy:1,a:.03*r+2.4*v4(r)}}function M4(e,t){if(t<0||t>=le.casse)return null;const n=Nl(e,t);return{x:n.cx,y:n.cy,r:n.r}}function w4(e,t){const n=Nl(e,t);return[n.cx,n.cy]}const Qp=e=>e-le.pose[0];function Xg(e){const t=Qp(e);if(t<=0)return 0;const n=e-(le.casse-2*Re.souffle.periode);return qo(t/Re.souffle.entree)*.5*(1-Math.cos(2*Math.PI*n/Re.souffle.periode))}function UG(e,t){const n=Qp(t),o=n<=0?0:qo(n/Re.murmure.entree);let r=0,s=0,i=0;for(const a of Re.murmure.vagues){const c=a.tour*n+a.ph,u=Ju([Math.cos(c),.7*Math.sin(c),.6*Math.sin(c*.7+1)]),f=s1(e,u),d=a.nombre*f-a.allure*n;r+=a.amp*Math.sin(d);const h=Re.murmure.serre*(a.amp/.08)*Math.cos(d);s+=h*(u[0]-f*e[0]),i+=h*(u[1]-f*e[1])}return[r*o,s*o,i*o]}function QG(){return{escortes:[],feuilles:[],miettes:[],choisi:!1,rond:null}}function NG(e,t){const n=Mh,o=n.slice(0,e);for(;o.length<e;)o.push(n[t()*n.length|0]);for(let r=o.length-1;r>0;r--){const s=t()*(r+1)|0;[o[r],o[s]]=[o[s],o[r]]}return o}function jG(e,t){const n=le.escortes,[o,r]=e.p0,s=NG(n,t),i={...Nl(e,le.pose[1]),cx:o,cy:r,r:le.rayonLache},a=c=>{const u=Yg(c,i).c;return(Math.atan2(u[1]-r,u[0]-o)+Math.PI/2+4*Math.PI)%(2*Math.PI)};return nv.map((c,u)=>u).sort((c,u)=>a(c)-a(u)).map((c,u)=>({f:c,arrivee:le.pose[0]+(le.pose[1]-le.pose[0])*u/(n-1),col:s[u]}))}function BE(e,t,n,o){const r=Qp(o),s=qo((o-t.arrivee)/12),i=.42+.58*r1(Mo(o,le.ferme)),a=Hg((o-t.arrivee)/Re.nait),c=(Re.petale.min+(1-Re.petale.min)*Xg(o))*s,u=OG(t.f,n,s,c,r,s),f=u.bord0.reduce((y,v)=>[y[0]+v[0]/6,y[1]+v[1]/6],[0,0]),[d,h,p]=UG(u.n,o),m=1+(Re.souffle.ampl*Xg(o)+d)*s,g=y=>[n.cx+(f[0]-n.cx)*m+(y[0]-f[0])*Re.retrait*i*a+h*s*n.r*n.sx,n.cy+(f[1]-n.cy)*m+(y[1]-f[1])*Re.retrait*i*a+p*s*n.r*n.sy];if(e){const y=qo(r/Re.chaos.entree)*s;u.faces.forEach((v,M)=>{const b=v.n[2]<0,w=t.f*4+M,A=.6*Math.sin(r*(.05+.04*Wi(w))+6.28*Wi(w+.3))+.4*Math.sin(r*(.11+.05*Wi(w+.7))+6.28*Wi(w+.9)),C=Math.max(0,A-Re.chaos.seuil)/(1-Re.chaos.seuil)*y*Re.chaos.ecart,E=[(v.pts[0][0]+v.pts[1][0]+v.pts[2][0])/3,(v.pts[0][1]+v.pts[1][1]+v.pts[2][1])/3];let L=E[0]-f[0],S=E[1]-f[1];(M===3||Math.hypot(L,S)<.5)&&(L=f[0]-n.cx,S=f[1]-n.cy);const P=Math.hypot(L,S)||1,T=L/P*C,F=S/P*C;(b?e.dos:e.devant).push({pts:v.pts.flatMap(B=>{const R=g(B);return[R[0]+T,R[1]+F]}),col:t.col,a:hi(2*a),dos:b})})}return[u.bord[0],u.bord[2],u.bord[4]].map(g)}function GG(e,t,n){const o={dos:[],devant:[]};if(n>=le.casse||!e.escortes.length)return o;const r=Nl(t,n);for(const s of e.escortes)n>=s.arrivee&&BE(o,s,r,n);return o}function zG(e,t,n){const o=le.casse-1,r=Nl(t,o),s=t.touche;e.feuilles=e.escortes.map(i=>{const a=BE(null,i,r,o),c=[(a[0][0]+a[1][0]+a[2][0])/3,(a[0][1]+a[1][1]+a[2][1])/3],u=c[0]-s[0],f=c[1]-s[1],d=Math.hypot(u,f)||1,h=.8+2.2*Math.exp(-d/16),p=Math.hypot(c[0]-r.cx,c[1]-r.cy)||1;return{x:c[0],y:c[1],vx:u/d*h+(c[0]-r.cx)/p*.9+.6+n()*1.4,vy:Math.max(.3,f/d*h+(c[1]-r.cy)/p*.9),loc:a.map(m=>[m[0]-c[0],m[1]-c[1]]),rot:0,vrot:(n()-.5)*.3,flip:0,vflip:(.05+n()*.06)*(n()<.5?-1:1),ampl:10+n()*14,puls:.05+n()*.035,ph:n()*Math.PI*2,vent:.25+n()*.75,col:i.col,teinte:i.col,t:0,spin:0,bascule:0,touche:!1}})}function VG(e){const t=Re.feuille;e.t++;const n=qo(e.t/45),o=e.puls*e.t+e.ph;e.vx*=t.freinX,e.vy=e.vy*t.frein+t.pese,e.x+=e.vx+e.ampl*e.puls*Math.cos(o)*n+e.vent*n,e.y+=e.vy*(1-.35*n*Math.abs(Math.cos(o))),e.rot+=e.vrot*(1-n)+.035*Math.cos(o)*n,e.vrot*=.97,e.flip+=e.vflip;const r=Re.rond;e.rot+=e.spin,e.flip+=e.bascule,e.spin*=r.amortiSpin,e.bascule*=r.amortiBascule}function RE(e){const t=Math.cos(e.flip),n=Math.sign(t||1)*Math.max(.06,Math.abs(t)),o=Math.cos(e.rot),r=Math.sin(e.rot);return e.loc.map(([s,i])=>[e.x+s*n*o-i*r,e.y+s*n*r+i*o])}function JG(e,t){const n=Re.rond;e.touche&&(e.x-=e.vent*qo(e.t/45));const o=RE(e),r=o.length;for(let w=0;w<r;w++){const A=o[w],C=o[(w+1)%r];o.push([(A[0]+C[0])/2,(A[1]+C[1])/2])}let s=0,i=null;for(const w of o){const A=t.r-Math.hypot(w[0]-t.x,w[1]-t.y);A>s&&(s=A,i=w)}if(e.touche=i!==null,!i)return;const a=Math.hypot(i[0]-t.x,i[1]-t.y)||1,c=(i[0]-t.x)/a,u=(i[1]-t.y)/a;e.x+=c*s,e.y+=u*s;const f=e.vx*c+e.vy*u;let d=0;f<0&&(d=-f,e.vx+=d*c,e.vy+=d*u);const h=-u,p=c,m=e.vx*h+e.vy*p,g=-Math.sign(m)*Math.min(Math.abs(m),n.frottement*d);e.vx+=g*h,e.vy+=g*p;const y=i[0]-e.x,v=i[1]-e.y,M=d*c+g*h,b=d*u+g*p;e.spin+=n.rotation*n.spin*(y*b-v*M),e.bascule+=n.rotation*n.bascule*d*(e.vflip<0?-1:1)}function WG(e,t,n,o){const r=Qp(n);if(n>=le.casse||r<=10)return;const s=Re.miette,i=n-(le.casse-2*Re.souffle.periode);let a=r%s.cadence===0?1:0;if(i%Re.souffle.periode===Re.souffle.periode/2&&(a+=s.auSouffle),!a)return;const c=Nl(t,n),u=1+Re.souffle.ampl*Xg(n),f=e.escortes.filter(d=>n>=d.arrivee&&Yg(d.f,c).n[2]>.2);for(let d=0;d<a&&f.length;d++){const h=f[Math.floor(o()*f.length)],p=Yg(h.f,c).pts[Math.floor(o()*3)],m=p[0]-c.cx,g=p[1]-c.cy,y=Math.hypot(m,g)||1;e.miettes.push({x:c.cx+m*u,y:c.cy+g*u,vx:m/y*s.elan*(.5+o()),vy:Math.max(0,g/y*s.elan),s:s.taille[0]+o()*(s.taille[1]-s.taille[0]),rot:o()*Math.PI,spin:(o()-.5)*.2,col:h.col})}}function HG(e,t,n,o,r){Number.isFinite(o)&&WG(e,n,o,r),o===le.casse&&e.escortes.length&&zG(e,n,r);for(const i of e.feuilles)VG(i),e.rond&&JG(i,e.rond);e.feuilles=e.feuilles.filter(i=>i.y<t.hauteur+12);const s=Re.miette;for(const i of e.miettes)i.vx*=s.frein,i.vy=i.vy*s.frein+s.pese,i.x+=i.vx,i.y+=i.vy,i.rot+=i.spin;e.miettes=e.miettes.filter(i=>i.y<t.hauteur+6)}function YG(e,t){const n=[];for(const o of e.feuilles){const r=RE(o).flat(),s=qG(o.teinte,o.col,qo(o.t/20));n.push({pts:r,col:s,a:hi((t.hauteur-6-o.y)/40)})}for(const o of e.miettes)n.push({pts:_G(o.x,o.y,o.s,o.rot),col:o.col,a:hi((t.hauteur-6-o.y)/40)});return n}function XG(e,t,n,o){const r=DE(e,[n.cx,n.cy],[o.cx,o.cy]),s={...n,q:null,peur:0,rieur:0,doute:0,douteY:0};if(t<le.casse){if([s.cx,s.cy]=w4(r,t),s.queue=.6*Math.sin(t*.2),s.reg=t<le.ferme[0]?[Math.cos(t*.11)*.8,-.5+.3*Math.sin(t*.07)]:t<le.monte[0]?[0,0]:[-.3,-.9],s.peur=t<le.monte[0]?.35*Mo(t,[0,le.ferme[1]]):0,t>=le.monte[0]&&t<le.arret[0]&&(s.rieur=.6*Math.sin(Math.PI*Mo(t,[le.monte[0],le.arret[0]]))),t>=le.arret[0]&&(s.reg=[0,-1],s.queue=0),t>=le.elan[0]){const v=r1(Mo(t,le.elan));s.th=n.th+Zm(n.th,r.thTouche)*v,s.reg=[r.dir[0]*.6,r.dir[1]*.6];const M=Math.cos(s.th),b=Math.sin(s.th),w=[s.cx-8*M,s.cy-8*b],A=[w[0]-M*4*v-b*6*v,w[1]-b*4*v+M*6*v];let C=A;if(t>=le.touche[0]){const E=Hg(Mo(t+1,le.touche));C=[A[0]+(r.touche[0]-A[0])*E,A[1]+(r.touche[1]-A[1])*E],s.reg=[r.dir[0],r.dir[1]]}t>=le.touche[1]&&(s.peur=.6*qo(Mo(t,[le.touche[1],le.casse]))),s.q={libre:!0,K:C,R:2.6,pas:3.2,tours:2.5,ext:1,extTours:0,ondule:0,ph:0}}return s}const{K0:i}=e,a=Math.hypot(o.cx-i[0],o.cy-i[1]),c=Math.atan2(o.cx-i[0],o.cy-i[1]),u=w4(r,le.casse),f=le.lance[1]-le.casse,d=le.casse+f,h=[u[0],u[1]+Re.pese/2*f*f],p=v=>r.thTouche+Zm(r.thTouche,Math.PI/2)*(1-.88**v),m={...o,q:null,doute:0,douteY:0,tete:0};if(t<d){const v=t-le.casse;m.cx=u[0],m.cy=u[1]+Re.pese/2*v*v,m.th=p(v),m.sx=1,m.sy=1}else{const v=t-d,M=Math.hypot(h[0]-i[0],h[1]-i[1]),b=Math.max(1,M-a),w=(M-a)*Math.cos(.45*v)*Math.exp(-v/7),A=Math.atan2(h[0]-i[0],h[1]-i[1]),C=Math.exp(-v/14);let E=c+C*((A-c)*Math.cos(.24*v)+.22*Math.sin(.24*v));const L=r1(Mo(t,le.raccord));E+=(c-E)*L;const S=a+w*(1-L);m.cx=i[0]+S*Math.sin(E),m.cy=i[1]+S*Math.cos(E);const P=Math.PI/2-E;m.th=P+Zm(P,p(f))*.65**v;const T=w*(1-L)/b;m.sx=1+.1*Math.max(0,T)-.05*Math.max(0,-T),m.sy=1-.06*Math.max(0,T)+.04*Math.max(0,-T)}const g={...o.q};if(t<le.lance[1]){const v=Hg(Mo(t+1,le.lance));g.libre=!0,g.K=[r.touche[0]+(i[0]-r.touche[0])*v,r.touche[1]+(i[1]-r.touche[1])*v],g.ondule=1.5}else g.K=i,g.libre=!1,g.extTours=qo(Mo(t,le.enroule)),g.ondule=t>=d?0:1.2;g.ext=1,m.q=g;const y=t>=d?t-d:-1;return m.peur=y<0?1:1-qo(y/16),m.reg=y<0?[0,-1]:y<18?[0,0]:o.reg,m.rieur=y>=6&&y<30?.6*Math.sin(Math.PI*(y-6)/24):0,m.oG=1,m.oD=1,m}const U0=(e,t=0,n=1)=>Math.max(t,Math.min(n,e)),rt=(e,t,n)=>e+(t-e)*n,ft=e=>{const t=U0(e);return t*t*(3-2*t)},vt=(e,t,n)=>e<=t||e>=n?0:Math.sin(Math.PI*(e-t)/(n-t)),Ec=(e,t,n=10)=>e<=0||e>=t?0:Math.min(ft(e/n),ft((t-e)/n)),A4=e=>e>=0&&e<9?Math.abs(e-4.5)/4.5:1,KG=e=>Math.min(A4((e%197+197)%197),A4((e%431+431)%431-14)),Np=(e,t)=>{const n=Math.hypot(e,t)||1;return[e/n,t/n]};function FE(e,t,n,o,r){const s=1-r;return[s*s*s*e[0]+3*s*s*r*t[0]+3*s*r*r*n[0]+r*r*r*o[0],s*s*s*e[1]+3*s*s*r*t[1]+3*s*r*r*n[1]+r*r*r*o[1]]}function $E(e,t,n,o,r){const s=1-r;return[3*s*s*(t[0]-e[0])+6*s*r*(n[0]-t[0])+3*r*r*(o[0]-n[0]),3*s*s*(t[1]-e[1])+6*s*r*(n[1]-t[1])+3*r*r*(o[1]-n[1])]}function k4(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let n=t;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}const su=3,iu=20,i1=3.5,ZG=Qn.debut,ez=Qn.arrivee,ts=Qn.vitrail.debut,Q0=ts+Qn.vitrail.duree,tz=128,qE=e=>e>=Q0?e-(Q0-tz):e,ov=e=>e>=ts&&e<Q0;function jp(){return{cx:0,cy:0,th:0,sx:1,sy:1,queue:0,oG:1,oD:1,peur:0,rieur:0,reg:[1,0],tete:0,q:null,doute:0,douteY:0}}function ko(e,t={}){return{libre:!1,K:e,R:2.1,pas:3.2,tours:i1,ext:1,extTours:1,ondule:0,ph:0,...t}}function As(e,t,n,o,r=0){e.cx=t[0]+o*Math.sin(n),e.cy=t[1]+o*Math.cos(n),e.th=Math.PI/2-n+r}function N0(e,t){if(ov(t))return XG(e,t-ts,N0(e,ts-1),N0(e,Q0));const n=qE(t),o=jp(),{F:r,K0:s,tige:i}=e;if(n<56)return o.cx=r[0],o.cy=r[1],o.queue=1.5*Math.sin(n*.5),o;if(n<180){const f=n-128,d=.5*Math.exp(-f/24)*Math.cos(.17*f),h=vt(f,0,10);return As(o,s,d,rt(24,i,ft(f/30))-3*h),o.sx=1-.16*h,o.sy=1+.1*h,o.q=ko(s,{tours:2.5,R:2.6-.5*vt(f,0,12)}),o.peur=.3*(1-ft(f/30)),o.reg=Np(-Math.sin(d)*3+1,.6),o}if(n<200){const f=n-180,d=Ec(f,20,6);return As(o,s,.5*Math.exp(-52/24)*Math.cos(.17*52)*(1-ft(f/10)),i),o.sx=1+.04*d,o.sy=1+.03*d,o.q=ko(s,{tours:2.5,R:2.6}),o.reg=f<6?[.97,.25]:[0,0],o.rieur=f>=7&&f<18?1:0,o}if(n<214){const f=n-200,d=ft(f/14);return As(o,s,.05*Math.sin(f*1.3)*d,i+3*d),o.q=ko(s,{tours:rt(2.5,.6,d),R:2.6+2.2*d,ondule:.8*d}),o.peur=f<5?0:.85*ft((f-5)/4),o.reg=f<5?[0,0]:[0,-1],o}const a=[s[0],s[1]+i+3],c=i+3+31;if(n<228){const f=n-214;o.cx=a[0]+1.5*Math.sin(f*.6),o.cy=a[1]+.5*.32*f*f,o.th=Math.PI/2+.15*Math.sin(f*.7),o.peur=.9,o.reg=[0,-1];const d=[o.cx-8*Math.cos(o.th),o.cy-8*Math.sin(o.th)],h=[d[0]+6*Math.sin(f*.9),d[1]-22+3*Math.cos(f*1.3)],p=ft((f-9)/5);return o.q={...ko([rt(h[0],s[0],p),rt(h[1],s[1],p)]),libre:!0,ondule:2*(1-p)},o}if(n<266){const f=n-228;let d;if(f<5)d=c+8*Math.sin(Math.PI/2*(f/5));else{const p=f-5;d=c-4+12*Math.exp(-p/9)*Math.cos(.33*p)}As(o,s,.1*Math.sin(f*.2)*Math.exp(-f/20),d);const h=f>=5?Math.max(0,Math.cos(.33*(f-5)))*Math.exp(-(f-5)/9):0;return o.sx=1+.08*h,o.sy=1-.05*h,o.q=ko(s,{tours:1.5,extTours:ft(f/6),R:2.4}),o.peur=rt(.9,.2,ft(f/22)),o.reg=[0,-1],o.oG=1-.95*vt(f,26,33),o.oD=1-.95*vt(f,29,36),o}if(n<266+su*iu){const f=n-266,d=Math.floor(f/iu),h=f%iu/iu,p=d%2?1:-1,m=c-4,g=(m-i)/su,y=(i1-1.5)/su,v=ft(h/.6),M=m-g*(d+v);As(o,s,p*.12*Math.sin(Math.PI*h),M,p*.08*Math.sin(Math.PI*h));const b=vt(h,.6,1);return o.sx=1-.06*b,o.sy=1+.04*b,o.q=ko(s,{tours:1.5+y*(d+v),R:rt(2.4,2.1,(d+v)/su)}),o.tete=-p*2.2*Math.sin(Math.PI*h),o.reg=[0,-1],o}const u=n-(266+su*iu);return As(o,s,0,i),o.sx=1+.04*vt(u,0,6)-.05*vt(u,6,14),o.sy=o.sx,o.oG=o.oD=1-.95*vt(u,1,14),o.q=ko(s),o.reg=[0,0],o}function nz(e,{reduit:t=!1,graine:n=Math.random()*2**31|0}={}){const o=k4(n),r={geo:e,reduit:t,mode:t?"vie":"arrivee",t:ZG,v:0,pose:jp(),fumee:[],rnd:o,vitrail:QG(),chemin:null,rndVerre:k4(n^625341585),reactions:[],decisif:0,decisifOn:!1,decisifDepuis:0,content:!1,desserres:[],inclins:[],coupsDOeil:[],prochainDesserre:600+o()*500,prochainIncline:200+o()*200,prochainCoupDOeil:360+o()*360,geste:null,gesteDepuis:-1/0,regard:[0,0],attente:-1,retourU:0,retourF:e.F,retourDepart:{cx:0,cy:0,th:0,K:null}};return r.pose=Sc(r),r}function oz(e){for(let t=e.reactions.length-1;t>=0;t--){const n=e.reactions[t],o=e.v-n.v0;if(n.type==="victoire"&&o<110)return e.geo.centre;if(n.type==="echec"&&o<120)return o>=24&&o<112?"joueur":e.geo.centre;if(n.cible&&o<80)return n.cible}return e.coupsDOeil.some(t=>e.v-t>=0&&e.v-t<20)?"joueur":!e.decisifOn&&e.geste&&e.v-e.gesteDepuis<Qn.suitGeste?e.geste:e.geo.centre}function rz(e){let t=0;for(const n of e.inclins)t+=n.a*Ec(e.v-n.v0,n.d,10);return t}function _E(e){return{bond:52,petards:56,sursaut:90,penche:80,victoire:110,echec:120}[e]}function sz(e){const t=jp(),{v:n,geo:o}=e,r=o.K0;if(t.oG=t.oD=KG(n),t.reg=e.regard,e.reduit)return As(t,r,0,o.tige),t.q=ko(r,{tours:i1}),t.rieur=e.content||e.reactions.some(g=>iz(g,n))?1:0,t;const s=Math.sin(n*2*Math.PI/80);let i=.035*Math.sin(n*.045),a=rz(e),c=o.tige,u=2.1,f=i1,d=0;t.sx=1+.03*s,t.sy=1-.03*s;let h=0,p=0;for(const g of e.desserres){const y=vt(n-g.v0,0,16);i+=.04*g.cote*y,c+=2*y,u+=.5*y}for(const g of e.reactions){const y=n-g.v0;if(!(y<0)){if(g.type==="bond"&&y<52){if(y<6){const v=ft(y/6);c+=2.5*v,t.sx*=1+.06*v}else if(y<28){const v=(y-6)/22;c+=-12*Math.sin(Math.PI*v)+2.5*(1-ft(v*4)),t.sx*=1+.07*Math.sin(Math.PI*v)}else if(y<38){const v=vt(y,28,38);c+=3*v,t.sx*=1+.08*v,t.sy*=1-.05*v}y>=6&&y<46&&(t.rieur=1),d+=1.2*Math.sin(y*.5)*(1-y/52)}else if(g.type==="petards"&&y<56){const v=Math.abs(Math.sin(y*.33));i+=.12*Math.sin(y*.33)*(1-y/56),t.sy*=1+.05*v,y<50&&(t.rieur=1)}else if(g.type==="sursaut"&&y<90){y<50&&(i-=.5*Math.sin(y*.17)*Math.exp(-y/16)*U0(y/2)),c+=2*vt(y,0,8),t.peur=Math.max(t.peur,.75*U0(y/2)*(1-ft((y-4)/18))),u-=.3*vt(y,2,22);const v=Ec(y-22,66,14);a-=.26*v,t.oD=Math.min(t.oD,rt(1,.58,v));const M=y-26;M>=0&&M<50&&(t.doute=.55*Ec(M,50,8),t.douteY=2*ft(M/12))}else if(g.type==="penche"&&y<80){const v=Ec(y,76,16);a+=.22*v;const M=vt(y,32,54);t.oG=Math.min(t.oG,1-.95*M),t.oD=Math.min(t.oD,1-.95*M)}else if(g.type==="victoire"&&y<110){y>=10&&y<34&&(c-=12*Math.sin(Math.PI*(y-10)/24)),y>=40&&y<68&&(c-=16*Math.sin(Math.PI*(y-40)/28));const v=vt(y,34,42)+vt(y,68,76);c+=3*v,t.sx*=1+.08*v,t.sy*=1-.05*v,i+=.1*Math.sin(y*.2)*(1-y/110),y>=10&&(t.rieur=1),t.sy*=1+.07*Ec(y-76,30,8),d+=1.5*Math.sin(y*.5)}else if(g.type==="echec"&&y<120){const v=vt(y,0,26);c+=2*v,t.sy*=1-.04*v,t.oG=Math.min(t.oG,1-.35*v),t.oD=Math.min(t.oD,1-.35*v),a+=.12*(vt(y,34,52)+vt(y,56,74)),y>=78&&y<114&&(t.rieur=1)}}}const m=ft(e.decisif);if(m>0){i+=.18*m,c-=5*m,u=rt(u,1.8,m),f+=.8*m,t.sx=rt(t.sx,.965,m),t.sy=rt(t.sy,1.02,m),t.oG=rt(t.oG,.72,m),t.oD=rt(t.oD,.72,m);const g=n-e.decisifDepuis;e.decisifOn&&g>60&&(h+=.35*Math.sin(g*2.1)*m,p+=.25*Math.sin(g*2.7)*m)}return e.content&&t.rieur===0&&!e.reactions.some(g=>n-g.v0<_E(g.type))&&(t.rieur=1),As(t,r,i,c,a),t.cx+=h,t.cy+=p,t.q=ko(r,{R:u,tours:f,ondule:d,ph:n*.25}),t}function iz(e,t){const n=t-e.v0;return e.type==="bond"?n>=6&&n<46:e.type==="petards"?n>=0&&n<50:e.type==="victoire"?n>=10:e.type==="echec"?n>=78&&n<114:!1}function az(e){const t=jp(),n=e.retourU,o=e.retourF,r=e.retourDepart,s=r.K,i=[r.cx,r.cy-4];if(n<8){const a=ft(n/8);return t.cx=rt(r.cx,i[0],a),t.cy=rt(r.cy,i[1],a),t.th=rt(r.th,Math.PI/2,a),t.sx=1-.1*a,t.sy=1+.05*a,s&&(t.q=ko(s)),t.reg=Np(o[0]-t.cx,o[1]-t.cy),t}if(n<Qn.retour){const a=[i[0]+28,i[1]+24],c=[o[0]-50,o[1]-30],u=ft((n-8)/48),f=FE(i,a,c,o,u),d=$E(i,a,c,o,Math.min(.999,Math.max(.001,u))),h=Math.atan2(d[1],d[0]);t.cx=f[0],t.cy=f[1],t.th=rt(rt(Math.PI/2,h,ft((n-8)/10)),0,ft((u-.75)/.25));const p=vt(n,8,16);t.sx=1+.1*p,t.sy=1-.05*p;const m=1-ft((n-10)/16);return s&&m>0&&(t.q=ko(s,{ext:m,ondule:2})),t.queue=.8*Math.sin(n*.4),t.reg=[Math.cos(h),Math.sin(h)],t}return t.cx=o[0],t.cy=o[1],t.reg=[1,0],t}function Sc(e){if(e.mode==="arrivee"){const t=N0(e.geo,e.t);return t.q&&(t.q.ph=e.t*.25),t}return e.mode==="retour"||e.mode==="fini"?az(e):sz(e)}function ei(e,[t,n],o,r,s={}){e.reduit||e.fumee.push({x:t,y:n,vx:o,vy:r,u:0,vie:s.vie??30,r0:s.r0??3,a:s.a??.4,g:s.g??2})}const Kg=e=>[e.cx-12*Math.cos(e.th),e.cy-12*Math.sin(e.th)];function aa(e,t=.3){return(e.rnd()-.5)*2*t}function Kd(e,t,n,o){ei(e,[t.cx+aa(e,3),t.cy+12],n+aa(e),o+aa(e),{vie:20,r0:2.2,a:.32})}function C4(e,t,n,o){for(let r=0;r<n;r++){const s=r/n*2*Math.PI+e.rnd();ei(e,[t.cx+Math.cos(s)*11,t.cy+Math.sin(s)*11],Math.cos(s)*1.3,Math.sin(s)*1.3,o)}}function cz(e,t){if(e.t<ts&&e.t%3===0){const o=Kg(t);ei(e,[o[0],o[1]+aa(e,1.5)],-.5,0)}if(ov(e.t))return;const n=qE(e.t);n===150&&ei(e,[t.cx+10,t.cy],1,.1,{vie:18,r0:1.8,a:.28}),n>=215&&n<230&&(n-215)%3===0&&Kd(e,t,0,1.3),(n===328||n===332||n===336)&&ei(e,[t.cx+1,t.cy+12],.25,.45,{vie:22,r0:1.2,a:.3,g:1.5})}function lz(e,t){for(const n of e.reactions){const o=e.v-n.v0;n.type==="bond"&&o>=7&&o<10?Kd(e,t,.2,1):n.type==="petards"&&(o===2||o===13||o===24)?C4(e,t,6,{vie:16,r0:1.6,a:.32,g:1.6}):n.type==="sursaut"&&o>=0&&o<2?Kd(e,t,.5,1):n.type==="victoire"?((o>=11&&o<14||o>=41&&o<44)&&Kd(e,t,.2,1),o===76&&C4(e,t,8,{vie:22,r0:1.8,a:.32})):n.type==="echec"&&(o===44||o===80)&&ei(e,[t.cx+9,t.cy+2],.12,-.3,{vie:56,r0:2.2,a:.28,g:3})}}function uz(e,t){const n=e.retourU;if(n>=9&&n<13&&ei(e,Kg(t),-1.3*Math.cos(t.th)+aa(e),-1.3*Math.sin(t.th)+aa(e),{vie:22,r0:2.4,a:.34}),n>=15&&(n-15)%3===0){const o=Kg(t);ei(e,[o[0],o[1]+aa(e,1.5)],-.6,0)}}function L4(e){if(e.reduit)return;const t=e.mode==="arrivee"?e.t-ts:1/0;if(t===0&&!e.vitrail.choisi){const n=N0(e.geo,ts-1),o=N0(e.geo,Q0);e.chemin=DE(e.geo,[n.cx,n.cy],[o.cx,o.cy]),e.vitrail.escortes=jG(e.chemin,e.rndVerre),e.vitrail.choisi=!0}!e.vitrail.choisi||!e.chemin||HG(e.vitrail,e.geo,e.chemin,t,e.rndVerre)}function fz(e){e.v++;const t=e.v;e.reduit||(t>=e.prochainDesserre&&(e.desserres.push({v0:t,cote:e.rnd()<.5?-1:1}),e.prochainDesserre=t+600+e.rnd()*500),t>=e.prochainIncline&&(e.inclins.push({v0:t,d:30+e.rnd()*30,a:(e.rnd()<.5?-1:1)*(.06+e.rnd()*.08)}),e.prochainIncline=t+240+e.rnd()*300)),t>=e.prochainCoupDOeil&&(e.coupsDOeil.push(t),e.prochainCoupDOeil=t+360+e.rnd()*360),e.desserres=e.desserres.filter(s=>t-s.v0<16),e.inclins=e.inclins.filter(s=>t-s.v0<s.d),e.coupsDOeil=e.coupsDOeil.filter(s=>t-s<20),e.reactions=e.reactions.filter(s=>t-s.v0<_E(s.type)),e.decisif=e.decisifOn?Math.min(1,e.decisif+1/24):Math.max(0,e.decisif-1/10);const n=oz(e),o=e.pose,r=n==="joueur"?[0,0]:Np(n[0]-o.cx,n[1]-o.cy);e.regard=[rt(e.regard[0],r[0],.3),rt(e.regard[1],r[1],.3)]}function dz(e){if(e.reduit||e.mode!=="arrivee"||!e.chemin)return null;const t=e.t-ts;if(t<Qn.vitrail.ferme[1])return null;const n=M4(e.chemin,t);if(!n)return null;const o=M4(e.chemin,t-1)??n;return{...n,vx:n.x-o.x,vy:n.y-o.y,dr:n.r-o.r}}function hz(e){for(const t of e.fumee)t.u++;e.fumee=e.fumee.filter(t=>t.u<t.vie),e.mode!=="arrivee"&&L4(e),e.mode!=="fini"&&(e.mode==="arrivee"?(e.t++,e.t>=ez?(e.mode="vie",e.regard=[0,0],e.pose=Sc(e)):(e.pose=Sc(e),cz(e,e.pose)),L4(e)):e.mode==="vie"?(fz(e),e.pose=Sc(e),lz(e,e.pose)):(e.retourU++,e.retourU>=Qn.retour&&(e.mode="fini"),e.pose=Sc(e),e.mode==="retour"&&uz(e,e.pose)),(e.mode==="vie"||e.mode==="arrivee")&&e.attente>=0&&(e.attente===0?(e.attente=-1,IE(e)):e.attente--))}function IE(e){const t=e.pose;e.retourDepart={cx:t.cx,cy:t.cy,th:t.th,K:t.q&&!t.q.libre?t.q.K:null},e.mode=e.reduit?"fini":"retour",e.retourU=0,e.pose=Sc(e)}function pz(e,t,n=null){if(e.mode==="retour"||e.mode==="fini")return;const o=e.v+(e.mode==="arrivee"?0:1);if(t==="chrono-bas"){e.decisifOn||(e.decisifDepuis=o),e.decisifOn=!0;return}if(t==="chrono-repris"){e.decisifOn=!1;return}if(e.mode==="arrivee"&&t!=="gagne"&&t!=="perdu")return;if(t==="gagne"||t==="perdu"){e.decisifOn=!1,e.reactions=[],e.content=t==="gagne",e.reactions.push({type:t==="gagne"?"victoire":"echec",v0:o,cible:null});return}const r=t==="manche-gagnee"?e.rnd()<.5?"bond":"petards":e.rnd()<.5?"sursaut":"penche";e.reactions.push({type:r,v0:o,cible:n})}function OE(e,t){e.geste=t,e.gesteDepuis=e.v}function mz(e,t,n){if(e.mode==="retour"||e.mode==="fini")return;e.retourF=t;const o=Math.round(n)-Qn.retour-1;o<0?IE(e):e.attente=o}function gz(e,t){const n=1+.75*t.peur,o=1.6*t.peur,r=1.5*(1-.3*t.peur),s=1+1.6*t.peur;for(const i of[-1,1]){const a=i<0?t.oG:t.oD;e.save(),e.translate(2+.8*o,i*(5+o)),e.scale(1/t.sx,1/t.sy),e.rotate(-t.th),e.translate(t.tete,0),t.rieur>.5?(e.strokeStyle=Ie,e.lineWidth=1.1,e.lineCap="round",e.beginPath(),e.moveTo(-2.8,1.2),e.lineTo(0,-1.3),e.lineTo(2.8,1.2),e.stroke()):a>.15?(e.fillStyle=Ie,e.beginPath(),e.ellipse(0,0,3.5*n,3.5*n*a,0,0,7),e.fill(),t.peur>.05&&(e.strokeStyle=J,e.lineWidth=.4,e.stroke()),e.fillStyle=J,e.beginPath(),e.ellipse(t.reg[0]*s,t.reg[1]*s*a,r,r*a,0,0,7),e.fill()):(e.strokeStyle=Ie,e.lineWidth=1,e.beginPath(),e.moveTo(-3*n,0),e.lineTo(3*n,0),e.stroke()),e.restore()}}function yz(e,t){e.save(),e.translate(t.cx,t.cy),e.rotate(t.th),e.scale(t.sx,t.sy),e.fillStyle=J,lp(e,t.queue),e.fill(),gz(e,t),e.restore()}function bz(e,t,n){const o=t.q;if(!o)return;const r=Math.cos(t.th),s=Math.sin(t.th),i=[t.cx-8*r*t.sx,t.cy-8*s*t.sx],a=o.K,c=Math.hypot(a[0]-i[0],a[1]-i[1]),u=[i[0]-r*c*.45,i[1]-s*c*.45],f=o.libre?[a[0],a[1]+c*.3]:[a[0],a[1]+c*.45],d=[],h=18;for(let M=0;M<=h;M++){const b=M/h,w=FE(i,u,f,a,b),A=$E(i,u,f,a,Math.min(.999,Math.max(.001,b))),C=Np(-A[1],A[0]),E=o.ondule*Math.sin(Math.PI*b)*Math.sin(b*7-o.ph);d.push({x:w[0]+C[0]*E,y:w[1]+C[1]*E,devant:!0,helice:!1})}if(!o.libre){const M=Math.round(o.tours*24*o.extTours);for(let b=1;b<=M;b++){const w=b/24;d.push({x:a[0]+o.pas*w,y:a[1]+o.R*Math.sin(2*Math.PI*w),devant:Math.cos(2*Math.PI*w)>=0,helice:!0})}}const p=Math.max(2,Math.round(o.ext*d.length)),m=o.libre?h+1:h+1+Math.round(o.tours*24),g=U0(1-(c-13)/60,.55,1),y=M=>d[M].helice?rt(1.3,2.4,U0((m-1-M)/10)):rt(3,2.4,M/h)*rt(1,g,Math.sin(Math.PI*M/h)),v=(M,b,w)=>{const A=d[M-1],C=d[M];e.strokeStyle=w,e.lineWidth=b,e.beginPath(),e.moveTo(A.x,A.y),e.lineTo(C.x,C.y),e.stroke()};e.lineCap="round";for(let M=1;M<p;M++){const b=d[M];b.helice&&b.devant||v(M,y(M),J)}if(p>h+1){const M=d[p-1].x+2;e.lineCap="butt";const b=`rgb(${mr().join(",")})`;e.strokeStyle=b,e.lineWidth=3.6,e.beginPath(),e.moveTo(a[0]+1.5,n),e.lineTo(M,n),e.stroke(),e.strokeStyle=J,e.lineWidth=1.5,e.beginPath(),e.moveTo(a[0],n),e.lineTo(M+4,n),e.stroke(),e.lineCap="round";for(let w=h+1;w<p;w++)d[w].devant&&v(w,y(w)+1,b);for(let w=h+1;w<p;w++)d[w].devant&&v(w,y(w),J)}}function xz(e,t){e.fillStyle=We;for(const n of t.fumee){const o=n.u/n.vie;e.globalAlpha=(1-o)*n.a,e.beginPath(),e.arc(n.x+n.vx*n.u*(1-.4*o),n.y+n.vy*n.u*(1-.4*o),n.r0+o*n.g,0,7),e.fill()}e.globalAlpha=1}function vz(e,t){t.doute<=0||(e.globalAlpha=t.doute,e.fillStyle=J,e.font="600 9px ui-monospace, SFMono-Regular, Menlo, monospace",e.textBaseline="middle",e.textAlign="left",e.fillText("?",t.cx+12,t.cy-4-t.douteY),e.globalAlpha=1)}function e2(e,t,n=1){if(!(t.a<=0||t.pts.length<6)){e.beginPath(),e.moveTo(t.pts[0],t.pts[1]);for(let o=2;o<t.pts.length;o+=2)e.lineTo(t.pts[o],t.pts[o+1]);e.closePath(),e.globalAlpha=Math.min(1,t.a)*n,e.fillStyle=tx(t.col),e.fill(),e.globalAlpha=1}}function Mz(e,t){const n=t.pose;xz(e,t);const o=t.mode==="arrivee"&&ov(t.t)&&t.chemin?GG(t.vitrail,t.chemin,t.t-ts):null;if(o)for(const r of o.dos)e2(e,r);if(bz(e,n,t.geo.K0[1]),yz(e,n),vz(e,n),o)for(const r of o.devant)e2(e,r,t6.devant);for(const r of YG(t.vitrail,t.geo))e2(e,r)}const Qs=16,wz=30,UE=e=>Math.max(Qs,Math.min(wz,Math.floor(e)));let Jt=null,xt=null,Ns=null,Zg=null,ey=[0,0];function Az(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function Uf(){for(const e of Array.from(document.querySelectorAll(".g-cadre"))){const t=e.getBoundingClientRect();if(t.width>0&&t.height>0)return{cadre:e,r:t}}return null}function QE(){const e=D("tawCanvas"),t=e?.closest(".g-cadre");if(e&&t){const n=e.getBoundingClientRect(),o=t.getBoundingClientRect();if(n.width>0&&o.width>0)return[n.left-o.left,n.top-o.top]}return[1.5,1.5]}function kz(){const e=Uf();return e?{w:e.r.width,h:e.r.height}:{w:l.width+3,h:l.height+3}}function NE(e,t){const n=Uf();if(!n)return null;const{r:o}=n;return e<o.left||e>o.right||t<o.top||t>o.bottom?null:[e-o.left,t-o.top]}function jE(e){if(!e)return null;const t=e.getBoundingClientRect();return t.width>0?NE(t.left+t.width/2,t.top+t.height/2):null}function a1(e){if(!Jt||e.type==="pointermove"&&e.pointerType!=="mouse")return;const t=NE(e.clientX,e.clientY);t&&OE(Jt,t)}function GE(){if(!Jt)return;const e=jE(document.activeElement);e&&OE(Jt,e)}function Cz(e){Jt&&pz(Jt,e.signal,jE(e.cible))}function Lz(e){if(!xt||!Ns)return;const t=Math.max(1,Math.min(3,window.devicePixelRatio||1)),n=UE(e.top),o=Math.round(e.width+2*Qs),r=Math.round(e.height+Qs+n),s=`${e.left-Qs}px`,i=`${e.top-n}px`;xt.style.left!==s&&(xt.style.left=s),xt.style.top!==i&&(xt.style.top=i),(xt.width!==Math.round(o*t)||xt.height!==Math.round(r*t))&&(xt.width=Math.round(o*t),xt.height=Math.round(r*t),xt.style.width=`${o}px`,xt.style.height=`${r}px`),Ns.setTransform(t,0,0,t,t*Qs,t*n)}function Ez(){const e=Jt;if(!e)return;const t=Uf();if(e.mode==="fini"&&(l.spectateur=!1,l.phase==="play")){jl();return}if(Ns&&xt){const n=t?.r??{left:0,top:0,width:l.width+3,height:l.height+3};Lz(n);const o=UE(n.top);Ns.clearRect(-Qs,-o,n.width+2*Qs,n.height+Qs+o),Mz(Ns,e),ex(Ns)}}function Sz(){const e=D("tiJouer");if(!e?.classList.contains("on")||e.classList.contains("fold"))return null;const t=Uf(),n=e.getBoundingClientRect();return!t||!(n.width>0)?null:{x:n.left+n.width/2-t.r.left,y:n.top+n.height/2-t.r.top,r:n.width/2}}const zE=vi({step(){Jt&&(Jt.vitrail.rond=Jt.vitrail.feuilles.length?Sz():null,hz(Jt))},draw:Ez});function Pz(){const e=Jt?dz(Jt):null;return e?{...e,x:e.x-ey[0],y:e.y-ey[1]}:null}function Tz(e,t){jl();const[n,o]=QE();ey=[n,o];const{w:r,h:s}=kz(),i=$l()?Qn.coinTel:Qn.coin,a=Uf()?.r.top??125;Jt=nz({F:[e+n,t+o],K0:[i,.75],tige:Qn.tige,centre:[r/2,s/2],largeur:r,hauteur:s,haut:a},{reduit:Az()}),l.spectateur=!0,xt=document.createElement("canvas"),xt.className="zspectateur",xt.setAttribute("aria-hidden","true"),document.body.appendChild(xt),Ns=xt.getContext("2d"),Zg=H.ecouter(Cz),document.addEventListener("pointerdown",a1,{capture:!0,passive:!0}),document.addEventListener("pointermove",a1,{capture:!0,passive:!0}),document.addEventListener("keydown",GE,{capture:!0}),zE.start()}function Dz(e,t,n){if(!Jt)return;if(!(n>0)){jl();return}const[o,r]=QE();mz(Jt,[e+o,t+r],n/1e3*60)}function jl(){zE.stop(),Zg?.(),Zg=null,document.removeEventListener("pointerdown",a1,{capture:!0}),document.removeEventListener("pointermove",a1,{capture:!0}),document.removeEventListener("keydown",GE,{capture:!0}),xt?.remove(),xt=null,Ns=null,Jt=null,l.spectateur=!1}const Zt=UT;function E4(e){return e.detour??={ox:0,oy:0,or:0,bx:0,by:0,bs:0},e.detour}const t2=e=>Math.abs(e)<.001?0:e;function n2(e){const t=e.detour;t&&(e.x+=t.bx,e.y+=t.by,e.rot+=t.bs,t.bx=t2(t.bx*Zt.amorti),t.by=t2(t.by*Zt.amorti),t.bs=t2(t.bs*Zt.amorti))}function Bz(e,t){const n=e.detour;n&&(n.ox+=n.bx,n.oy+=n.by,n.or+=n.bs,n.bx*=Zt.amorti,n.by*=Zt.amorti,n.bs*=Zt.amorti,e.x+=n.ox*t,e.y+=n.oy*t,e.rot+=n.or*t)}function Rz(e,t,n,o,r,s){const i=Math.min(1,s*s/(r*r)),a=n*n-o*o,c=2*n*o;let u=-i*(e*a+t*c),f=-i*(e*c-t*a);const d=-o,h=n,p=e*d+t*h,m=e*n+t*o,g=p===0?1:Math.sign(p);return u+=d*g*Zt.biais*Math.abs(m)*i,f+=h*g*Zt.biais*Math.abs(m)*i,[u,f]}function Fz(e,t,n){for(const o of e){if((o.a??1)<.05)continue;const r=n(o);if(r!==null&&r<Zt.arcMin)continue;const s=o.x-t.x,i=o.y-t.y,a=Math.hypot(s,i)||.001,c=t.r+Zt.epaisseur+o.s*.5;if(a>=c+Zt.portee)continue;const u=s/a,f=i/a,d=(o.px===void 0?0:o.x-o.px)-t.vx-u*t.dr,h=(o.py===void 0?0:o.y-o.py)-t.vy-f*t.dr;if(d*u+h*f<0){const[p,m]=Rz(d,h,u,f,a,c),g=E4(o);g.bx+=p*Zt.prise,g.by+=m*Zt.prise,g.bs+=Q((p*-f+m*u)*Zt.prise*Zt.tour*.02,-.08,.08)}if(a<c){const p=Math.min(Zt.sortieMax,c-a);if(r!==null){const m=E4(o);m.ox+=u*p/r,m.oy+=f*p/r}o.x+=u*p,o.y+=f*p}}}const j0=e=>{const t=Q(e,0,1);return t*t*(3-2*t)},ty=e=>1-(1-Q(e,0,1))**3;function $z(e,t){const n=Q(e,0,1)-1;return 1+(t+1)*n*n*n+t*n*n}const VE=2.5*sn.depassement;function qz(e,t,n){const o=Math.abs(e)/Math.max(1,t)+(n-.5)*.12;return Math.round(sn.etalement*Q(o,0,1))}function _z(e){const t=sn.elan*sn.trajet/(3+VE),n=e.x+e.vx*t,o=e.y+e.vy*t,r=e.tx??e.x,s=e.ty??e.y;e.arc={x0:e.x,y0:e.y,c1x:n,c1y:o,c2x:n+(r-n)*.6,c2y:o+(s-o)*.6,r0:e.rot,s0:e.s}}function Iz(e,t,n){const o=e.arc;if(!o)return;const r=Q(t/sn.trajet,0,1),s=$z(r,VE),i=1-s,a=e.tx??o.x0,c=e.ty??o.y0;e.x=i*i*i*o.x0+3*i*i*s*o.c1x+3*i*s*s*o.c2x+s*s*s*a,e.y=i*i*i*o.y0+3*i*i*s*o.c1y+3*i*s*s*o.c2y+s*s*s*c,e.s=o.s0+(n-o.s0)*ty(r);const u=o.r0+(e.spin??.08)*sn.trajet*.6*ty(r),f=Math.round(u/(Math.PI/2))*(Math.PI/2);e.rot=u+(f-u)*j0((r-.6)/.4)}function JE(e){return 1-j0(e/sn.trajet)}function ny(e){const t=(e+3)/sn.diffusion;return t<=0?{rayon:0,pigment:0,eclat:1}:{rayon:sn.tache*ty(t),pigment:sn.pigment*.32*(1-j0(t*.9-.1)),eclat:1-j0(t*1.5)}}const WE=e=>e+sn.diffusion;function Oz(e,t){const n=sn.diffusion*.35;return j0((e-(t-n))/n)}function Uz(e){const t=e/sn.bondPas;return t<=0||t>=1?1:1+sn.bond*.07*Math.sin(Math.PI*t)*(1-t*.3)}let xn=[],Ui=null,Wu=null;function Qz(){const e=new URLSearchParams(location.search).get("defi");return Yc.find(t=>t===e)??null}function fre(e){Wu=e}function HE(){xn=[],Ui=null,Wu=Qz()}function Nz(){bi("sac"),xn=Qt(Yc);const e=xn[xn.length-1];if(xn.length>1&&e===Ui){const t=Be()*(xn.length-1)|0;xn[xn.length-1]=xn[t],xn[t]=e}}function jz(){return xn.length||Nz(),Wu?(Ui=Wu,Wu=null,xn=xn.filter(e=>e!==Ui),Ui):(Ui=xn.pop(),Ui)}const oy={pixele:"Oracle",memoire:"Réminiscence",carte:"Méridien",code:"Arcane",compte:"Abaque",parfait:"Clepsydre",pansophie:"Pansophie"};let Yn=null,kn=null,Fn=null,Dn=null,Eo=null,Yt=null;const YE=1.2,XE=1.4;let c1=2.4,ry=0,KE=0,sy=!1,ZE={x:0,y:0};function Gz(){kn=null}function zz(){try{return getComputedStyle(document.documentElement).getPropertyValue("--sans").trim()||"system-ui,sans-serif"}catch{return"system-ui,sans-serif"}}function Zd(e,t){return`${n6} ${e}px ${t}`}function iy(e){try{e.letterSpacing=o6}catch{}}function Vz(e,t,n,o){try{const r=zz(),s=document.createElement("canvas");let i=s.getContext("2d");if(!i)return null;let a=Math.round(Math.min(n*.72,BT));iy(i),i.font=Zd(a,r);let c=i.measureText(e).width||1;const u=Math.max(60,t*RT);c>u&&(a=Math.max(17,Math.floor(a*u/c)),i.font=Zd(a,r),c=i.measureText(e).width||1);const f=Math.ceil(c)+12,d=Math.ceil(a*1.6)+12;if(s.width=f,s.height=d,i=s.getContext("2d"),!i)return null;iy(i),i.font=Zd(a,r),i.textAlign="center",i.textBaseline="middle",i.fillStyle="#000",i.fillText(e,f/2,d/2);const h=i.getImageData(0,0,f,d).data;let p=null,m=4,g=1e9;for(let y=2;y<=6;y++){const v=[];for(let b=1;b<d;b+=y)for(let w=1;w<f;w+=y)h[(b*f+w)*4+3]>120&&v.push([w-f/2,b-d/2]);if(!v.length)continue;const M=Math.abs(v.length-o);M<g&&(g=M,p=v,m=y)}return p?{points:p,step:m,fs:a,pw:f,ph:d,fam:r}:null}catch{return null}}function e9(){return Mh[Math.random()*Mh.length|0]}function Jz(){if(l.injecting)return;const{relic:e}=l;e&&(l.injecting=!0,l.injPhase="blink",l.injT=0,l.invulnTimer=0,e.s0=e.s,e.rot=0,ZE={x:e.x,y:e.y},l.shards=[])}function Wz(){const{height:e}=l;l.shards=[];const t=[];for(const o of l.obs){if(o.dead)continue;const r=o.x+(o.w??0)/2,s=o.cy??0,i=o.gap??0;if(o.t==="couloir")for(const[,a,,c]of gf(o,e))t.push([r,a,c,o.w??me]);else if(o.t==="gate"){const a=o.half??0;t.push([r,s-a,s-i/2,o.w??me]),t.push([r,s+i/2,s+a,o.w??me])}else{const a=o.y??o.cy??e/2;t.push([o.x,a-8,a+8,16])}}const n=(o,r,s,i,a)=>{const c=Math.random()*Math.PI*2,u=s+Math.random()*i;l.shards.push({x:o,y:r,s:a,s0:a,rot:Math.random()*Math.PI,vx:Math.cos(c)*u,vy:Math.sin(c)*u,spin:(Math.random()-.5)*.26,col:e9()})};for(const[o,r,s,i]of t){const a=Math.max(4,s-r),c=Math.max(6,Math.min(26,Math.round(a/11)));for(let u=0;u<c;u++)n(o+(Math.random()-.5)*i,r+Math.random()*a,2,7.2,3+Math.random()*6)}l.obs=[],l.floats=[]}function Hz(e,t,n,o,r,s=Math.random){const i=e.length;for(;e.length<t;){const a=i?e[s()*i|0]:null,c=a?Math.max(3,a.s*(.7+s()*.3)):3+s()*4,u=a?Math.hypot(a.vx,a.vy):0,f=a&&u>.01?Math.atan2(a.vy,a.vx)+(s()-.5)*1.2:s()*Math.PI*2,d=Math.max(.8,u)*(.7+s()*.6)+(a?0:1.6*s()),h=(a?a.s:6)*s(),p=s()*Math.PI*2,m=(a?a.x:r.x)+Math.cos(p)*h,g=(a?a.y:r.y)+Math.sin(p)*h;e.push({x:Q(m,c,n-c),y:Q(g,c,o-c),s:c,s0:c,rot:s()*Math.PI,vx:Math.cos(f)*d,vy:Math.sin(f)*d,spin:(s()-.5)*.2,col:a?.col??e9()})}}function Yz(){if(!Yn)return;const e=Q(l.shards.length,170,460),t=Vz(l.injName,Yn.w,Yn.h,e);if(!t||!t.points.length){l.shards=[];return}c1=Math.max(1.6,t.step*.68),kn={cx:Yn.cx,cy:Yn.cy,fs:t.fs,pw:t.pw,ph:t.ph,fam:t.fam,txt:l.injName};const n=window.devicePixelRatio||1;try{Fn=document.createElement("canvas"),Fn.width=Math.round(t.pw*YE*n),Fn.height=Math.round(t.ph*XE*n),Dn=Fn.getContext("2d"),Eo=document.createElement("canvas"),Eo.width=Fn.width,Eo.height=Fn.height,Yt=Eo.getContext("2d")}catch{Fn=null,Dn=null,Eo=null,Yt=null}Hz(l.shards,t.points.length,l.width,l.height,ZE);const o=l.shards.slice().sort((f,d)=>f.x-d.x||f.y-d.y),r=t.points.slice().sort((f,d)=>f[0]-d[0]||f[1]-d[1]),s=o.length,i=r.length,a=new Array(s).fill(!1),c=r.reduce((f,d)=>Math.max(f,Math.abs(d[0])),1);for(let f=0;f<i;f++){const d=Math.min(s-1,Math.floor(f*s/i));let h=d;for(;h<s&&a[h];)h++;if(h>=s)for(h=d;h>=0&&a[h];)h--;if(h<0||h>=s)continue;a[h]=!0;const p=o[h],m=r[f];p.tx=Yn.cx+m[0],p.ty=Yn.cy+m[1],p.keep=!0,p.cf=p.col??J,p.depart=qz(m[0],c,Math.random()),p.pose=p.depart+sn.trajet,p.a=1}const u=[];for(let f=0;f<s;f++){const d=o[f];if(a[f]){u.push(d);continue}const h=Math.atan2(d.y-Yn.cy,d.x-Yn.cx);delete d.tx,d.keep=!1,d.nx=Math.cos(h),d.ny=Math.sin(h),d.dly=Math.random(),d.a=1}ry=u.reduce((f,d)=>Math.max(f,d.pose??0),0),sy=s9(),KE=WE(ry)+(sy?0:sn.bondPas)}const o2=new Map;function S4(e,t){const n=`${e}${t?"+":""}`;if(o2.has(n))return o2.get(n)??null;let o=null;try{o=document.createElement("canvas"),o.width=64,o.height=64;const r=o.getContext("2d");if(!r)throw new Error("2d");const[s,i,a]=[1,3,5].map(f=>parseInt(e.slice(f,f+2),16)),c=f=>`rgba(${s},${i},${a},${f})`,u=r.createRadialGradient(32,32,0,32,32,32);u.addColorStop(0,c(1)),t&&u.addColorStop(.55,c(.85)),u.addColorStop(1,c(0)),r.fillStyle=u,r.fillRect(0,0,64,64)}catch{o=null}return o2.set(n,o),o}function t9(e,t,n,o){iy(e),e.font=Zd(t.fs,t.fam),e.textAlign="center",e.textBaseline="middle",e.fillStyle=J,e.fillText(t.txt,n,o)}function Xz(e){if(kn){if(l.injPhase==="mot"){Kz(e,kn);return}l.injPhase==="tirage"&&(e.save(),t9(e,kn,kn.cx,kn.cy),e.restore())}}function Kz(e,t){const n=l.injT;for(const h of l.shards){if(!h.keep||h.pose===void 0)continue;const p=ny(n-h.pose);if(p.pigment<=.005)continue;const m=S4(h.cf??J,!1);if(!m)continue;const g=c1*p.rayon*1.7;e.globalAlpha=p.pigment,e.drawImage(m,(h.tx??0)-g,(h.ty??0)-g,2*g,2*g)}e.globalAlpha=1;const o=S4("#000000",!0);if(!Yt||!Eo||!Dn||!Fn||!o)return;const r=window.devicePixelRatio||1,s=t.pw*YE,i=t.ph*XE,a=t.cx-s/2,c=t.cy-i/2,u=WE(ry);Dn.setTransform(1,0,0,1,0,0),Dn.clearRect(0,0,Fn.width,Fn.height),Dn.setTransform(r,0,0,r,0,0);for(const h of l.shards){if(!h.keep||h.pose===void 0)continue;const p=c1*ny(n-h.pose).rayon;p<=0||Dn.drawImage(o,(h.tx??0)-a-p,(h.ty??0)-c-p,2*p,2*p)}const f=Oz(n,u);f>0&&(Dn.globalAlpha=f,Dn.fillStyle="#000",Dn.fillRect(0,0,s,i),Dn.globalAlpha=1),Yt.setTransform(1,0,0,1,0,0),Yt.globalCompositeOperation="source-over",Yt.clearRect(0,0,Eo.width,Eo.height),Yt.setTransform(r,0,0,r,0,0);const d=sy?1:Uz(n-u);Yt.translate(s/2,i/2),Yt.scale(d,d),t9(Yt,t,0,0),Yt.globalCompositeOperation="destination-in",Yt.setTransform(1,0,0,1,0,0),Yt.drawImage(Fn,0,0),Yt.globalCompositeOperation="source-over",e.drawImage(Eo,a,c,s,i)}function n9(){D("tiScoreSlot")?.classList.remove("on"),SE(),l.tapArm=!1}function Zz(){D("tawInject")?.classList.add("on")}function eV(){const e=D("tawInject");e&&(e.classList.remove("on"),l.tapArm=!1)}function tV(){n9();const{width:e,height:t}=l;let n=Math.max(120,e*.9),o=78,r=e/2,s=t*.42;try{const i=D("tawInject"),a=D("tiBand"),c=D("tawCanvas");if(i&&a&&c){i.style.visibility="hidden",i.style.display="flex";const u=a.getBoundingClientRect(),f=c.getBoundingClientRect();u.width>40&&(n=u.width,o=u.height,r=u.left+u.width/2-f.left,s=u.top+u.height/2-f.top),i.style.display="",i.style.visibility=""}}catch{}Yn={cx:r,cy:s,w:n,h:o}}let ca=0,Gc=0,G0=!1;const nV=vh.attente;function o9(e,t){return Math.floor(Math.floor(e)*Math.max(1,t))}function oV(e,t,n){return Math.floor(o9(e,t)*v0(n))}function r9(){ca&&clearTimeout(ca),Gc&&clearTimeout(Gc),ca=0,Gc=0}function s9(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function i9(){ca&&clearTimeout(ca),ca=0,!(G0||!l.injecting)&&(G0=!0,D("tiScoreSlot")?.classList.add("on"),Ai.onStake(Math.floor(l.souffle),Math.max(1,l.mult),v0(FG())))}function rV(e){G0&&st.setMult(v0(e))}function sV(){l.injPhase="tirage",l.rouletteDone=!0,l.chosenKey&&(BG(rV),r9(),G0=!1,l.tapArm=!0,ca=setTimeout(i9,nV))}function P4(e,t,n,o){e.x+=e.vx,e.y+=e.vy,e.vx*=t,e.vy*=t,e.rot+=e.spin??.08;const r=e.s*Math.max(Math.abs(Math.cos(e.rot)),Math.abs(Math.sin(e.rot)));e.y<r?(e.y=r,e.vy=-e.vy*.72):e.y>o-r&&(e.y=o-r,e.vy=-e.vy*.72),e.x<r?(e.x=r,e.vx=-e.vx*.72):e.x>n-r&&(e.x=n-r,e.vx=-e.vx*.72)}function iV(e,t){e.vx*=.9,e.vy*=.9,e.x+=e.vx,e.y+=e.vy;const n=Q((t-4-(e.dly??0)*12)/18,0,1);e.a=1-n,e.x+=(e.nx??0)*2.4*n,e.y+=(e.ny??0)*2.4*n}function T4(e){const t=Pz();t&&Fz(l.shards,t,n=>e!==null&&n.keep&&e>=(n.depart??0)?JE(e-(n.depart??0)):null);for(const n of l.shards)n.px=n.x,n.py=n.y}function aV(){const{width:e,height:t}=l;if(l.injPhase==="blink"){l.injT++;const{relic:n}=l;if(n){const o=Math.min(1,l.injT/TT);n.s=(n.s0??n.s)*(1-o),n.rot+=.06+.5*o,o>=1&&(l.relic=null)}l.injT>=PT&&(l.relic=null,Wz(),Tz(l.birdX,l.birdY),l.injPhase="burst",l.injT=0)}else if(l.injPhase==="burst"){l.injT++;for(const n of l.shards)P4(n,.994,e,t),n2(n);if(T4(null),l.injT>=DT){tV();const n=jz();l.chosenKey=n,l.injName=oy[n].toUpperCase(),Yz(),n9(),Zz(),l.injPhase="mot",l.injT=0}}else if(l.injPhase==="mot"){l.injT++;const n=l.injT;for(const o of l.shards){if(!o.keep){iV(o,n),n2(o);continue}const r=o.depart??0;if(n<r){P4(o,.95,e,t),n2(o);continue}o.arc||_z(o),Iz(o,n-r,c1),Bz(o,JE(n-r)),o.a=ny(n-(o.pose??0)).eclat}T4(n),n>=KE&&(l.shards=[],Fn=null,Dn=null,Eo=null,Yt=null,Yn=null,sV())}for(const n of l.pulses)n.life++;return l.pulses=l.pulses.filter(n=>n.life<e6),l.injPhase!=="tirage"}function cV(){if(!l.tapArm||!l.injecting||l.injPhase!=="tirage"||!l.chosenKey)return!1;l.tapArm=!1;const e=RG();i9(),l.mise=oV(l.souffle,l.mult,e);const t=st.valider(l.mise),n=l.chosenKey,o=()=>{if(Gc=0,!(!l.injecting||l.chosenKey!==n)){if(l.phase==="paused"){Gc=setTimeout(o,400);return}Ai.onLaunch(n,e)}},r=s9()?0:et.lancer+(t?bE:0);return r>0?Gc=setTimeout(o,r):o(),!0}function a9(){r9(),SE(),G0=!1,l.injecting=!1,l.injPhase="none",l.rouletteDone=!1,l.chosenKey=null,l.shards=[],l.pulses=[],l.injT=0,l.injName="",l.tapArm=!1,Yn=null,kn=null,Fn=null,Dn=null,Eo=null,Yt=null}function lV(){const e=D("tawCanvas");if(!kn||!e)return null;try{const t=e.getBoundingClientRect();return{txt:kn.txt,fs:kn.fs,fam:kn.fam,weight:n6,track:o6,x:t.left+kn.cx,y:t.top+kn.cy}}catch{return null}}const Ge={active:!1,dx:0,dy:0,cote:0},z0=Math.PI/180;function c9(e,t){const n=e*z0,o=t*z0;return{x:-Math.sin(o)*Math.cos(n),y:Math.sin(n),z:Math.cos(n)*Math.cos(o)}}function l9(e,t){const n=t*z0,o=Math.cos(n),r=Math.sin(n);return{x:e.x*o-e.y*r,y:e.x*r+e.y*o,z:e.z}}function u9(e){return{pitch:Math.atan2(e.y,e.z)/z0,roll:Math.asin(Math.max(-1,Math.min(1,-e.x)))/z0}}function ay(e,t){let n=e-t;for(;n>180;)n-=360;for(;n<=-180;)n+=360;return n}function cy(e){const t=(Math.abs(e)-Gi.mort)/Gi.plein;return t<=0?0:Math.sign(e)*Math.pow(Math.min(1,t),Gi.courbe)}function uV(e,t){let n=cy(ay(e.roll,t.roll)),o=cy(ay(e.pitch,t.pitch));const r=Math.hypot(n,o);return r>1&&(n/=r,o/=r),{dx:n,dy:o}}function f9(){const e=screen.orientation?.angle;return typeof e=="number"?e:window.orientation??0}function d9(){return(Math.round(f9())%360+360)%360}const hl=new Map;let D4=null,Qi=[],B4=0;function h9(){hl.clear(),Qi=[],Ge.dx=0,Ge.dy=0,Ge.cote=0}function fV(e){let t=0,n=0;for(const o of e)t+=o.pitch,n+=o.roll;return{pitch:t/e.length,roll:n/e.length}}function eh(e){D("taw")?.classList.toggle("prise",e)}function dV(e,t,n=performance.now()){if(e===null||t===null)return;const o=d9(),r=u9(l9(c9(e,t),o));o!==D4&&(D4=o,Qi=[],Ge.dx=0,Ge.dy=0,Ge.cote=0,eh(!1));let s=hl.get(o);if(!s){if(Qi.length||(B4=n,eh(!0)),Qi.push(r),n-B4<Gi.prise){R4();return}s=fV(Qi),hl.set(o,s),Qi=[],eh(!1)}const i=uV(r,s);Ge.dx+=(i.dx-Ge.dx)*Gi.lissage,Ge.dy+=(i.dy-Ge.dy)*Gi.lissage,Ge.cote+=(cy(ay(r.roll,s.roll))-Ge.cote)*Gi.lissage,Math.abs(Ge.dx)<.02&&(Ge.dx=0),Math.abs(Ge.dy)<.02&&(Ge.dy=0),Math.abs(Ge.cote)<.02&&(Ge.cote=0),R4()}function R4(){Ge.active||(Ge.active=!0,D("taw")?.classList.add("tilt"))}let F4=!1,$4=!1,Si=null;const l1=new Set;function q4(){$4||($4=!0,window.addEventListener("deviceorientation",hV))}function hV(e){if(e.beta===null||e.gamma===null)return;const t=performance.now();if(l1.size){const n=u9(l9(c9(e.beta,e.gamma),f9()));for(const o of l1)o(n,t)}dV(e.beta,e.gamma,t)}function u1(){if(Si)return Si;if(typeof matchMedia!="function"||!matchMedia(mf).matches)return Promise.resolve(!1);const e=window.DeviceOrientationEvent;if(!e)return Promise.resolve(!1);const t=e.requestPermission;return typeof t!="function"?(q4(),Si=Promise.resolve(!0),Si):(Si=t.call(e).then(n=>(n==="granted"&&q4(),n==="granted")).catch(()=>(Si=null,!1)),Si)}function p9(e){return l1.add(e),()=>l1.delete(e)}function pV(e){hl.clear(),hl.set(d9(),{...e}),Qi=[],eh(!1)}function m9(){return hl.size>0}function mV(){if(F4||(F4=!0,!matchMedia(mf).matches))return;const e=window.DeviceOrientationEvent;if(!e)return;if(typeof e.requestPermission!="function"){u1();return}const t=n=>{n.target instanceof Element&&n.target.closest("[data-sans-capteur]")||u1().then(o=>{o&&document.removeEventListener("click",t,!0)})};document.addEventListener("click",t,!0)}const Mn={u:!1,d:!1,l:!1,r:!1},wn={active:!1,dx:0,dy:0};function gV(){let e=0,t=0,n=0;const o=Mn.l||Mn.r||Mn.u||Mn.d;return wn.active?(e=wn.dx,t=wn.dy,n=e):o||!Ge.active?(Mn.l&&(e-=1),Mn.r&&(e+=1),Mn.u&&(t-=1),Mn.d&&(t+=1),n=e):(e=Ge.dx,t=Ge.dy,n=Ge.cote),{dx:e,dy:t,mag:Math.hypot(e,t),cote:n}}function Gp(){Mn.u=!1,Mn.d=!1,Mn.l=!1,Mn.r=!1,wn.active=!1,wn.dx=0,wn.dy=0}function _4(e){switch(e.key){case"ArrowUp":case"w":case"W":case"z":case"Z":return"u";case"ArrowDown":case"s":case"S":return"d";case"ArrowLeft":case"a":case"A":case"q":case"Q":return"l";case"ArrowRight":case"d":case"D":return"r";default:return null}}let I4=!1;function yV(e){I4||(I4=!0,Jo(t=>{if(l.phase==="suspended"||l.phase==="cashing")return!1;if(t.key==="p"||t.key==="P")return l.phase==="play"||l.phase==="paused"?(e.togglePause(),t.preventDefault(),!0):!1;if((t.key==="Enter"||t.key===" ")&&!t.repeat&&e.fireTirage()||l.injecting)return t.preventDefault(),!0;if(!l.live||l.phase==="paused")return!1;if(t.key===" "||t.code==="Space")return e.activateSlow(),t.preventDefault(),!0;if(t.key==="Shift")return UL(),t.preventDefault(),!0;const n=_4(t);return n?(Mn[n]=!0,t.preventDefault(),!0):!1},{section:"taw"}),document.addEventListener("keyup",t=>{const n=_4(t);n&&(Mn[n]=!1)}),Mb(Gp),mV(),xV(),bV(e),vV(e))}function bV(e){const t=D("tiJouer");if(!t)return;const n=o=>{l.tapArm&&e.fireTirage()&&(o.preventDefault(),o.stopPropagation())};t.addEventListener("pointerdown",n),t.addEventListener("click",n)}function xV(){const e=D("tawStick"),t=D("tawKnob");if(!e||!t)return;const n=32,o=4;let r=null,s=0,i=0;function a(u,f){const d=Math.hypot(u,f),h=d>n?n/d:1;t.style.transform=`translate(calc(-50% + ${u*h}px),calc(-50% + ${f*h}px))`,d<o?(wn.dx=0,wn.dy=0):(wn.dx=u/d,wn.dy=f/d)}e.addEventListener("pointerdown",u=>{u.preventDefault(),u.stopPropagation();const f=e.getBoundingClientRect();s=f.left+f.width/2,i=f.top+f.height/2,r=u.pointerId;try{e.setPointerCapture(r)}catch{}wn.active=!0,a(u.clientX-s,u.clientY-i)}),e.addEventListener("pointermove",u=>{u.pointerId===r&&(u.preventDefault(),a(u.clientX-s,u.clientY-i))});const c=u=>{u.pointerId===r&&(r=null,wn.active=!1,wn.dx=0,wn.dy=0,t.style.transform="translate(-50%,-50%)")};e.addEventListener("pointerup",c),e.addEventListener("pointercancel",c)}function vV(e){const t=D("tawCanvas");t&&t.addEventListener("pointerdown",n=>{if(n.pointerType!=="touch")return;const o=t.getBoundingClientRect();n.preventDefault(),n.clientX-o.left<o.width/2?e.activateSlow():UL()})}function tc(){return l.invulnTimer>0||l.apercu||l.bouOn?!1:Gb()?(l.invulnTimer=90,l.stunTimer=90,!1):(l.lives--,l.lives>0&&(Hj(),l.coups++),l.invulnTimer=90,l.stunTimer=90,l.rebuildT=0,l.mult>1&&(l.mult=1,wf(!1),l.floats.push({x:l.birdX,y:l.birdY-42,t:"✦ ×1",life:60,col:np})),l.lives<=0?(Ai.onDeath(),!0):!1)}function MV(){const e=Math.floor(l.souffle);l.souffle=0,mu(0),e>0&&l.floats.push({x:l.birdX,y:l.birdY-24,t:`◇ −${e}`,life:60,col:np}),l.mult>1&&(l.mult=1,wf(!1)),l.lives=0,l.invulnTimer=0,l.stunTimer=0,Ai.onDeath()}function wV(){l.cycleStep=l.gatesPassed%6,l.cycleNum=Math.floor(l.gatesPassed/6),l.inRushPhase=l.cycleStep<3,l.targetSpeed=2.4*BD(m0())*T6(l.width)*RF(),l.targetGap=Q(130-Math.min(45,l.progress*.025),65,170),l.intervalMul=l.inRushPhase?.65:Math.max(1,1.4-l.cycleNum*.06)}function AV(e){if(e.phase==="forward"){e.x-=l.currentSpeed*l.slowMul*tl(e.x),e.x<-40&&(e.phase="gone",e.pauseLeft=30);return}if(e.phase==="gone"){e.pauseLeft=(e.pauseLeft??0)-1,e.pauseLeft<=0&&(e.phase="returning",e.x=-40);return}const t=e.phase==="returning"?1:-1;e.x+=t*1.3*l.slowMul,e.phase==="returning"&&e.x>=l.width/4?e.phase="inward":e.phase==="inward"&&e.x<-40&&(e.phase="done")}function kV(e){const{height:t}=l,n=e.amort??.96;let o=e.vx0??0,r=e.vy0??0;const s=(e.s??12)*.5;let i=e.x+(o-l.currentSpeed*tl(e.x))*l.slowMul,a=(e.y??0)+r*l.slowMul,c=!1;a<tn+s?(a=2*(tn+s)-a,r<0&&(r=-r)):a>t-tn-s&&(a=2*(t-tn-s)-a,r>0&&(r=-r));for(const u of l.obs){if(u===e||u.dead||u.t==="heart"||Hr(u)||pr(u)||u.vx0||u.vy0||u.t==="couloir")continue;const f=[];if(u.t==="gate"){const d=u.cy??0,h=u.half??0,p=u.gap??0,m=u.w??me;f.push([u.x,d-h,u.x+m,d-p/2]),f.push([u.x,d+p/2,u.x+m,d+h])}else if(u.t==="bomb")f.push([u.x-7,(u.y??0)-7,u.x+7,(u.y??0)+7]);else if(u.t==="bombsq")f.push([u.x-8,(u.y??0)-8,u.x+8,(u.y??0)+8]);else{const d=u.w?u.w/2:u.s?u.s/2:8,h=u.h?u.h/2:u.s?u.s/2:8;f.push([u.x-d,(u.y??0)-h,u.x+d,(u.y??0)+h])}for(const d of f){const h=Q(i,d[0],d[2]),p=Q(a,d[1],d[3]),m=i-h,g=a-p,y=m*m+g*g;if(y>=s*s)continue;c=!0;let v,M;if(y>1e-4){const w=Math.sqrt(y);v=m/w,M=g/w;const A=s-w;i+=v*A,a+=M*A}else{const w=i-d[0],A=d[2]-i,C=a-d[1],E=d[3]-a,L=Math.min(w,A,C,E);L===w?(v=-1,M=0,i=d[0]-s):L===A?(v=1,M=0,i=d[2]+s):L===C?(v=0,M=-1,a=d[1]-s):(v=0,M=1,a=d[3]+s)}const b=o*v+r*M;b<0&&(o-=2*b*v,r-=2*b*M)}}o*=n,r*=n,Math.abs(o)<.05&&(o=0),Math.abs(r)<.05&&(r=0),e.x=i,e.y=a,e.vx0=o,e.vy0=r,c&&(e.t==="bomb"||e.t==="bombsq")&&h8(e)}const ks={tous:5,ecart:7,elan:.9,derive:1.2,vie:20};function CV(e,t,n){const o=(Math.random()-.5)*4;l.smoke.push({x:l.birdX+e*ks.ecart+0,y:l.birdY+t*ks.ecart+o,vx:e*ks.elan,vy:t*ks.elan,life:ks.vie,maxLife:ks.vie,r0:2,a:.26,glycine:n})}function O4(){if(l.phase!=="play")return!1;const{dx:e,dy:t,mag:n,cote:o}=gV();Nq(e,t,n);const r=!l.apercu&&!l.dlLock&&(!zi()||eg())&&(!l.injecting||l.injPhase==="blink");let s=0,i=0;if(n>.001&&r){const b=e/n,w=t/n,A=Ws*(l.injecting?.45:1)*Math.min(1,n),C=b<0?TD(l.currentSpeed*l.slowMul):1,E=l.birdX,L=l.birdY;l.birdX=Q(l.birdX+b*A*C,Se,l.width-Se),l.birdY=Q(l.birdY+w*A,tn+Se,l.height-tn-Se),s=(l.birdX-E)/(Ws*C),i=(l.birdY-L)/Ws}n>.001?(l.lookX=e/n,l.lookY=t/n):(l.lookX*=.85,l.lookY*=.85,Math.abs(l.lookX)<.05&&(l.lookX=0),Math.abs(l.lookY)<.05&&(l.lookY=0));const a=ID(l.agite,l.penche,r&&Math.hypot(s,i)>.05,Math.max(-1,Math.min(1,i*1.4)));l.agite=a.agite,l.penche=a.penche,l.smokeTimer++;const c=UD();r&&l.smokeTimer%ks.tous===0&&s<-.35&&CV(1,0,c),TN(),EN();for(const b of l.smoke)b.vx===void 0?b.x-=Pe.derive:(b.x+=b.vx-(b.derive??ks.derive),b.y+=b.vy??0,b.vx*=.9,b.vy=(b.vy??0)*.9),b.life--;l.smoke=l.smoke.filter(b=>b.life>0),CN(r,i,c),dj(),l.slowActive&&(l.slowTimer--,l.slowGauge=Math.max(0,l.slowTimer/Cb),l.slowTimer<=0&&(l.slowActive=!1)),l.invulnTimer>0&&l.invulnTimer--,l.stunTimer>0&&l.stunTimer--,l.rebuildT>0&&l.rebuildT--,!l.injecting&&!l.slowActive&&!l.dlLock&&!Zc("bleue")&&l.slowGauge<1&&(l.slowGauge=Math.min(1,l.slowGauge+1/IT)),!l.injecting&&!l.dlLock&&!Zc("rouge")&&!l.bouOn&&l.wipeGauge<1&&(l.wipeGauge=Math.min(1,l.wipeGauge+1/OT)),l.wipeFlash>0&&l.wipeFlash--;const u=l.injPhase==="blink"?Fu.relique:l.slowActive?Fu.ralenti:1;if(l.frein=$D(l.frein,u),l.slowMul=l.frein*l.bouVit,wV(),l.currentSpeed+=(l.targetSpeed-l.currentSpeed)*.05,l.currentGap+=(l.targetGap-l.currentGap)*.05,!l.injecting&&(QF(),NF(MV)||(ON(),$U(),HU(o))))return!1;gp(),tk();let f=l.tnPhase==="warn"?0:1;if(l.tnPhase==="active"&&l.tn){const b=Q((l.tn.x-l.width*.55)/(l.width*.3),0,1);f=1+(yT-1)*b*l.tn.fade}const d=f*l.bouVit*SD(l.width,l.height)*(l.apercu?LT:1);l.spawnTimer-=d,l.couloirCD>0&&(l.couloirCD-=d),l.porteCD>0&&(l.porteCD-=d),l.serieCD>0&&(l.serieCD-=d),zF();const h=l.progress+PD(),p=h<300?Math.max(40,Math.round(100-h*.04)):Math.max(28,Math.round(88-(h-300)*.05)),m=Math.round(Math.max(18,Math.round(p*l.intervalMul))*CT),g=!l.injecting&&!Bb(l),y=g||!l.injecting&&(l.gcOuverture>=0||l.gcPhase==="montee"&&!D5());g&&!Sh(l)&&W8.relics&&(l.relicTimer--,l.relicTimer<=0&&!l.relic&&l.souffle>=ST&&($N(),l.relicTimer=ZA)),y&&l.mult<S2&&(l.braiseTimer--,l.braiseTimer<=0&&!l.braise&&(qN(),l.braiseTimer=wT)),l.spawnTimer<=0&&(!l.injecting&&mR()?l.spawnTimer=4:(!l.injecting&&l.dlPhase==="none"&&!QN()&&!zi()&&!D5()&&(l.svPhase==="salve"?JN():bR()),l.spawnTimer=l.svPhase==="salve"?NN(m):m));for(const b of l.obs)if(b.pvx=b.x,b.pvy=b.t==="couloir"||b.t==="gate"?b.cy??0:b.y??0,b.ar&&!b.tnFree)AV(b);else if(b.bouncy)kV(b);else if(b.libre){const w=(b.plaqT??0)>0?l.tnScroll:tl(b.x);b.x+=((b.vx0??0)-l.currentSpeed*w)*l.slowMul,b.y=(b.y??0)+(b.vy0??0)*l.slowMul,b.vx0=(b.vx0??0)*.988,b.vy0=(b.vy0??0)*.988,b.tnR=(b.tnR??0)+(b.om??0)*l.slowMul,b.om=(b.om??0)*.995,b.t==="dislo"&&(b.rotA=(b.rotA??0)+(b.omA??0)*l.slowMul,b.rotB=(b.rotB??0)+(b.omB??0)*l.slowMul)}else{let w=-l.currentSpeed*(b.t==="couloir"?l.tnScroll:tl(b.x)),A=0;b.vx0&&(w+=b.vx0,b.vx0*=.93,Math.abs(b.vx0)<.05&&(b.vx0=0)),b.vy0&&(A=b.vy0,b.vy0*=.93,Math.abs(b.vy0)<.05&&(b.vy0=0)),b.x+=w*l.slowMul,b.y=(b.y??0)+A*l.slowMul}if(aR(),GF(),jF(),oj(),BF()&&FO(),l.obs=l.obs.filter(b=>b.dead?!1:b.ar&&!b.tnFree?b.phase!=="done":b.x>-80&&b.x<l.width+80),!l.injecting&&!zi()){for(const b of l.obs)if(!(b.dead||b.inerte||Hr(b)||pr(b))){if(b.t==="gate"){if(Yo(b,()=>Vx(b))&&tc())return!1;const w=b.cy??0,A=b.gap??0,C=b.w??me;if((b.flash??0)>0&&(b.flash=(b.flash??0)-1),!b.scored&&b.x+C/2<=l.birdX)if(b.scored=!0,l.gatesPassed++,!l.apercu&&l.birdY>w-A/2&&l.birdY<w+A/2){const E=A<=80?40:A<=120?15:5;l.progress+=E,l.souffle+=E,b.flash=16,l.floats.push({x:b.x+C/2,y:w,t:`+${E}`,life:42,col:ma}),b.series&&(b.series.ok>=0&&b.series.ok++,b.sLast&&b.series.ok===b.series.total&&(l.progress+=50,l.souffle+=50,l.floats.push({x:b.x+C/2,y:w-22,t:"+50",life:60,col:ma}),qj()))}else b.series&&(b.series.ok=-1)}else if(b.t==="batt"){if(Yo(b,()=>RN(b))&&tc())return!1}else if(b.t==="couloir"){if(Yo(b,()=>Jx(b))&&tc())return!1;!b.passe&&b.x+(b.w??me)<=l.birdX&&(b.passe=!0,l.couloirsPassed++)}else if(b.t==="bomb"){if(b.life=(b.life??0)+1,Yo(b,()=>r4(b,7))&&tc())return!1;if(b.life>=(b.fuse??0)){b.dead=!0;const w=[4,3,4];q2(b).map((C,E)=>[(w[E]??4)*Math.cos(C),(w[E]??4)*Math.sin(C)]).forEach((C,E)=>{b.nested&&E===1?l.obs.push({t:"bomb",x:b.x,y:b.y??0,life:0,fuse:f3(b.x,C[0]),nested:!1,vx0:C[0],vy0:C[1],bouncy:!0,...Dh("bomb")}):l.obs.push({t:"dot",x:b.x,y:b.y??0,s:12,vx0:C[0],vy0:C[1],bouncy:!0})})}}else if(b.t==="bombsq"){if(b.life=(b.life??0)+1,Yo(b,()=>FN(b,8))&&tc())return!1;if(b.life>=(b.fuse??0)){b.dead=!0;const w=[8.5,6,8.5];q2(b).map((C,E)=>[(w[E]??8.5)*Math.cos(C),(w[E]??8.5)*Math.sin(C)]).forEach((C,E)=>{if(b.nested&&E===1){l.obs.push({t:"bombsq",x:b.x,y:b.y??0,life:0,fuse:f3(b.x,C[0]),nested:!1,vx0:C[0],vy0:C[1],bouncy:!0,amort:.97,...Dh("bombsq")});return}l.obs.push({t:"dot",x:b.x,y:b.y??0,s:12,vx0:C[0],vy0:C[1],bouncy:!0,amort:.97})})}}else if(b.t==="heart"){if(b.rare&&(b.battu=(b.battu??0)+1),Yo(b,()=>r4(b,(b.s??0)*.5))){b.dead=!0;const w=l.lives<(b.rare?Fb:no);w&&l.lives++,l.apercu||(l.cueillette={x:b.x,y:b.y??0,s:b.s??0,age:0,...b.rare?{rare:!0}:{}},w&&r$())}}else if(_N(b))IN(b);else if(Yo(b,()=>_L(b))&&tc())return!1}}for(const b of l.floats)b.y-=.6,b.life--;l.floats=l.floats.filter(b=>b.life>0),Xj(),WB(),l.cueillette&&++l.cueillette.age>=Jj&&(l.cueillette=null),!l.injecting&&!l.dlLock&&!zi()&&(l.progress+=.5*l.bouVit,l.avale.aspire||(l.souffle+=.5*l.bouVit),l.flightFrames++),!l.injecting&&l.gcPhase!=="choix"&&l.dureePas++;const{braise:v}=l;if(v&&!l.injecting){const b=l.currentSpeed*l.slowMul*l.tnScroll;if(v.x-=b,v.bob+=.11,v.rot+=.03,v.x<-30)l.braise=null;else if(Bx()&&sU(v,b)||v.noir)iU(v)&&(l.braise=null);else if(z2(v))v.trem=(v.trem??0)+1,v.rot+=ir.vrille*v.trem/Math.max(1,ir.tremble),v.trem>=ir.tremble&&z8();else{const w=l.birdX-v.x,A=l.birdY-v.y,C=At+v.s*.7;w*w+A*A<C*C&&(l.braise=null,l.mult=Math.min(S2,l.mult+1),wf(!0),l.floats.push({x:l.birdX,y:l.birdY-26,t:`✦ ×${l.mult}`,life:66,col:ai}))}}else v&&l.injecting&&(l.braise=null);const{relic:M}=l;if(M&&!l.injecting)if(M.x-=l.currentSpeed*l.slowMul*l.tnScroll,M.bob+=.09,M.x<-30)l.relic=null;else if(z2(M))M.trem=(M.trem??0)+1,M.trem>=xr.tremble&&V8();else{const b=l.birdX-M.x,w=l.birdY-M.y,A=At+M.s*.7;b*b+w*w<A*A&&l.dlPhase==="none"&&!wi()&&!Sh(l)&&Ai.onRelicCaptured()}return MR(),f$(),rU(),Ij(),yj(),Ej(ne()),Dj(ne()),E$(),cq(),aV()}let U4=null,Ni=null,Q4=!1;function N4(e,t){t!==Q4&&(Q4=t,e?.classList.toggle("plie",t))}function LV(e,t){const n=e.offsetParent;if(!n)return null;const o=t.getBoundingClientRect(),r=n.getBoundingClientRect();if(!(o.width>0&&o.height>0))return null;e.style.left=`${o.left-r.left-n.clientLeft}px`,e.style.top=`${o.top-r.top-n.clientTop}px`,e.style.width=`${o.width}px`,e.style.height=`${o.height}px`;const s=window.devicePixelRatio||1,i=Math.round(o.width*s),a=Math.round(o.height*s);if((e.width!==i||e.height!==a)&&(e.width=i,e.height=a),e!==U4&&(U4=e,Ni=e.getContext("2d")),!Ni)return null;const c=getComputedStyle(t),u=parseFloat(c.borderLeftWidth)||1.5;return Ni.setTransform(s,0,0,s,0,0),Ni.clearRect(0,0,o.width,o.height),Ni.translate(u,u),{trait:u,rayon:parseFloat(c.borderTopLeftRadius)||0}}function Cs(e,t){t.length<2||(e.beginPath(),t.forEach(([n,o],r)=>r?e.lineTo(n,o):e.moveTo(n,o)),e.stroke())}function rv(e){const t=[0];for(let n=1;n<e.length;n++){const[o,r]=e[n-1],[s,i]=e[n];t.push(t[n-1]+Math.hypot(s-o,i-r))}return t}function j4(e,t,n){let o=1;for(;o<t.length-1&&t[o]<n;)o++;const r=t[o-1],s=(n-r)/(t[o]-r||1),[i,a]=e[o-1],[c,u]=e[o];return[i+(c-i)*s,a+(u-a)*s]}function ly(e,t,n,o){if(o<=n||e.length<2)return[];const r=[j4(e,t,n)];for(let s=0;s<e.length;s++)t[s]>n&&t[s]<o&&r.push(e[s]);return r.push(j4(e,t,o)),r}function Xo(e,t,n,o){if(o<=.01)return[e];const r=[e[0]-t[0]*o,e[1]-t[1]*o],s=[r[0]+n[0]*o,r[1]+n[1]*o],i=[e[0]+n[0]*o,e[1]+n[1]*o],a=Math.atan2(r[1]-s[1],r[0]-s[0]);let c=Math.atan2(i[1]-s[1],i[0]-s[0]);for(;c-a>Math.PI;)c-=2*Math.PI;for(;a-c>Math.PI;)c+=2*Math.PI;const u=Math.max(6,Math.ceil(Math.abs(c-a)*o/2)),f=[];for(let d=0;d<=u;d++){const h=a+(c-a)*d/u;f.push([s[0]+Math.cos(h)*o,s[1]+Math.sin(h)*o])}return f}function EV(e,t){const[n,o]=e[0];if(e.length===2){const[s,i]=e[1];return[[n,o],[n+(s-n)*t,o+(i-o)*t]]}const r=rv(e);return ly(e,r,0,r[r.length-1]*t)}function G4(e,t,n){const o=[];for(const[r,s]of e){const i=[r+t,s];if(i[0]<=n){if(o.push(i),i[0]===n)break;continue}const a=o[o.length-1];if(a){const c=(n-a[0])/(i[0]-a[0]);o.push([n,a[1]+(i[1]-a[1])*c])}break}return o}function z4(e,t,n){const[o,r]=e[0],[s,i]=e[1],a=Math.hypot(s-o,i-r)||1;return s!==o?[[o+t,r]]:Xo([o+t,r],[1,0],[0,(i-r)/a],Math.min(n,a))}function SV(e,t,n,o,r,s,i){const a=Math.min(o+Qe,t.boite.x1+r),c=Ef(e),u=[];for(let C=s;C<a;C+=3)u.push(C);for(const C of[e.xPente-c,e.xPente+c,e.xGoulot-c,e.xGoulot+c])C+r>s&&C+r<a&&u.push(C+r);u.push(a),u.sort((C,E)=>C-E);const f=e.xBouche+r,d=Q(f-Math.max(s,e.xGoulot+c+r),0,6),{haut:h,bas:p}=t.enroule,m=[],g=[];let y=-1,v=-1;for(const C of u){const E=C-r;if(C>=f||E>=e.xBouche){y=m.length,v=g.length,m.push(...z4(h,r,d),...G4(h,r,a).slice(1)),g.push(...z4(p,r,d),...G4(p,r,a).slice(1));break}C>f-d||(m.push([C,Cf(e,n,E)]),g.push([C,Lf(e,n,E)]))}const M=e.xPente-c+r,b=C=>C>=Mp?C:0,w=b(Q(M-s,0,i)),A=b(Q(M-(a-i),0,i));return{haut:m,bas:g,xG:s,xD:a,rG:w,rD:A,nH:y<0?m.length:y,nB:v<0?g.length:v}}function PV(e,t,n,o,r,s,i){const a=u=>mk(t,u[0]-r,u[1]),c=t.grille?void 0:u=>wq(t,u[0]-r,u[1]);return uq(TV(SV(e,t,n,o,r,s,i)),Mp,!0,void 0,a,c)}function TV(e){const{haut:t,bas:n,rG:o,rD:r}=e,s=(f,d)=>f.filter(([h],p)=>(p>=d||h>=e.xG+o-1e-6)&&h<=e.xD-r+1e-6),i=t[0],a=t[t.length-1],c=n[0],u=n[n.length-1];return[...Xo(i,[0,-1],[1,0],o),...s(t,e.nH),...Xo(a,[1,0],[0,1],r),...Xo(u,[0,1],[-1,0],r),...s(n,e.nB).reverse(),...Xo(c,[-1,0],[0,-1],o),Xo(i,[0,-1],[1,0],o)[0]]}function DV(e,t,n){const o=-Qe,r=e+Qe,s=-Qe,i=t+Qe,a=Math.max(0,n-Qe),c=[[o,t/2],...Xo([o,s],[0,-1],[1,0],a),...Xo([r,s],[1,0],[0,1],a),[r,t/2]],u=rv(c),f=u[u.length-1];return c.push(...Xo([r,i],[0,1],[-1,0],a),...Xo([o,i],[-1,0],[0,-1],a),[o,t/2]),{p:c,milieuD:f,demiCote:t/2+Qe-a+Math.PI*a/2}}function BV(e,t,n,o,r){const{p:s,milieuD:i,demiCote:a}=DV(t,n,o),c=rv(s),u=c[c.length-1],f=(1-r)*a,d=[ly(s,c,f,i-f),ly(s,c,i+f,u-f)];for(const h of d)Cs(e,h)}function RV(){const e=D("tawDedale"),t=D("tawCanvas")?.parentElement??null;if(!(e instanceof HTMLCanvasElement)||!t)return;const n=l.dlPlan,o=l.dlLab;if(!l.dlLock||!n||!o){e.style.display!=="none"&&(e.style.display="none"),N4(t,!1);return}e.style.display="block";const r=LV(e,t);if(!r||!Ni)return;N4(t,!0);const s=Ni,{width:i,height:a}=l;s.strokeStyle=J,s.lineWidth=r.trait,s.lineJoin="round",s.lineCap="round";const c=l.dlPhase,u=l.dlT,f=l.dlJeuT,d=Sf(),h=o.ploie,p=Math.max(0,r.rayon-Qe);if(c==="arrivee"){const m=ne(),g=Math.min(l.dlXG,n.xBouche+l.dlS);Cs(s,PV(n,o,a,i,l.dlS,g,p));const y=m?1:Pf(n);for(const v of o.murs){const M=Mk(y,v.rang);M<=.001||(s.globalAlpha=m?M:1,Cs(s,EV(v.base,m?1:M).map(([b,w])=>[b+l.dlS,w])))}s.globalAlpha=1;return}if(c==="jeu"||c==="porte"){for(const m of Gh(o,d,f))Cs(s,m);for(const m of o.murs)Cs(s,wa(m.base,m.graine,d,f,h,10));return}if(c==="teleporte"){for(const g of l.dlDebris)Cs(s,dk(g));const m=ee.sortie;V4(s,i,a,r.rayon,(u-m.recadre)/(m.recadreFin-m.recadre));return}if(c==="effondre"){const m=[...Gh(o,d,f).map((g,y)=>[g,o.contour[y].chute]),...o.murs.map(g=>[wa(g.base,g.graine,d,f,h,10),g.graine])];if(u-ee.effondre<FV)for(const[g,y]of m)Cs(s,g9(g,y));l.lives>0&&u>=Zo.recadre&&V4(s,i,a,r.rayon,(u-Zo.recadre)/(Zo.recadreFin-Zo.recadre));return}}const FV=120;function V4(e,t,n,o,r){const s=jo(r/.45),i=jo((r-.4)/.45),a=Math.max(0,o-Qe);if(i<=0&&s>0){const c=(t/2+Qe-a)*s;for(const u of[-Qe,n+Qe])Cs(e,[[t/2-c,u],[t/2+c,u]])}i>0&&BV(e,t,n,o,i)}function g9(e,t){const n=Math.max(0,l.dlT-ee.effondre);if(n<=0)return e;const o=e.reduce((f,[d])=>f+d,0)/e.length,r=e.reduce((f,[,d])=>f+d,0)/e.length,s=(t-.5)*n*.05,i=(t-.5)*n*1.4,a=.5*.3*(.75+.5*t)*n*n,c=Math.cos(s),u=Math.sin(s);return e.map(([f,d])=>{const h=f-o,p=d-r;return[o+h*c-p*u+i,r+h*u+p*c+a]})}function $V(e){const t=l.dlLab,n=l.dlPhase;if(!t||!l.dlLock)return;if(n==="teleporte"){IV(e,t);return}let[o,r]=Ma(t,t.sortie),s=1,i=0;if(n==="arrivee"){o+=l.dlS;const m=l.dlPlan;s=ne()||!m?1:Q(Pf(m)*1.5,0,1)}else n==="porte"?i=jo((l.dlT/ee.porte-.35)/.65):n==="effondre"&&([o,r]=g9([[o,r]],.5)[0]);if(s<=.01)return;const a=na(t),c=n==="jeu"||n==="porte"||n==="effondre",u=c?l.dlChrono:l.dlChronoMax,f=Math.ceil(u/60),d=c?u%60/60:0,h=f%2===0?J:Ie,p=h===J?Ie:J;e.save(),e.globalAlpha=s,e.fillStyle=h,e.beginPath(),e.arc(o,r,a,0,6.2832),e.fill(),d>0&&(e.fillStyle=p,e.beginPath(),e.moveTo(o,r),e.arc(o,r,a,-Math.PI/2,-Math.PI/2+(1-d)*Math.PI*2),e.closePath(),e.fill()),i<1&&(e.globalAlpha=s*(1-i),e.globalCompositeOperation="difference",e.fillStyle="#FFFFFF",e.font=`600 ${Math.round(a*1.05)}px ui-monospace,SFMono-Regular,Menlo,monospace`,e.textAlign="center",e.textBaseline="middle",e.fillText(String(f),o,r+.5),e.globalCompositeOperation="source-over"),i>0&&(e.globalAlpha=s*i,e.fillStyle=Ie,e.beginPath(),e.arc(o,r,a,0,6.2832),e.fill(),e.globalAlpha=s*(1-i),e.strokeStyle=J,e.lineWidth=1,e.beginPath(),e.arc(o,r,a+i*16,0,6.2832),e.stroke()),e.globalAlpha=s,e.strokeStyle=J,e.lineWidth=1.2,e.beginPath(),e.arc(o,r,a,0,6.2832),e.stroke(),e.restore()}const qV=Array.from({length:11},(e,t)=>{const n=o=>{const r=Math.sin(o*127.1+311.7)*43758.5453;return r-Math.floor(r)};return{a:-1.25+.25*t+(n(t)-.5)*.25,v:9+n(t+20)*10,r:1.1+n(t+40)*1.6}});function _V(e,t,n,o,r,s,i,a){if(!(o<=0)){if(e.save(),e.lineCap="round",s>0){e.strokeStyle=We,e.lineWidth=1;for(let c=0;c<3;c++){const u=r+c*2*Math.PI/3;for(let f=0;f<4;f++)e.globalAlpha=s*.8*(1-f/4),e.beginPath(),e.arc(t,n,o*(.62-.12*c),u-.3*(f+1),u-.3*f),e.stroke()}}e.globalAlpha=1,e.strokeStyle=i,e.lineWidth=a,e.beginPath(),e.arc(t,n,o,0,6.2832),e.stroke(),e.restore()}}function IV(e,t){const n=l.dlT,o=ee.sortie,r=ne(),s=xk(t,l.height,n);if(e.save(),e.lineCap="round",s){const f=r?0:s.ici?.6*jo(n/30):.7;_V(e,s.x,s.y,s.r,s.tourne,f,J,1.2)}const i=n>=o.efface+.8*(o.effaceFin-o.efface)&&n<o.effaceFin?{...OV(t),k:(o.effaceFin-n)/(.2*(o.effaceFin-o.efface))}:n>=o.revient&&n<o.revient+5?{x:na(t)+6,y:l.height/2,k:1-(n-o.revient)/5}:null;i&&(e.globalAlpha=Q(i.k,0,1),e.fillStyle=J,e.beginPath(),e.arc(i.x,i.y,1.6,0,6.2832),e.fill());const a=na(t)+6,c=l.height/2,u=n-o.crache;if(u>=0&&u<26&&!r){const f=na(t);u<14&&(e.globalAlpha=.7*(1-u/14),e.strokeStyle=J,e.lineWidth=1,e.beginPath(),e.arc(a,c,f*1.1+(1-(1-u/14)**3)*14,0,6.2832),e.stroke()),e.fillStyle=We;for(const d of qV){const h=f+2+d.v*(1-(1-Q(u/18,0,1))**3);e.globalAlpha=.85*(1-u/26),e.beginPath(),e.arc(a+Math.cos(d.a)*h,c+Math.sin(d.a)*h,d.r*(1+u/30),0,6.2832),e.fill()}}if(n>=o.crache&&n<o.atterrit&&!r){const f=(n-o.crache)/(o.atterrit-o.crache);e.strokeStyle=We,e.lineWidth=1;for(let d=-1;d<=1;d++)e.globalAlpha=.6*(1-f),e.beginPath(),e.moveTo(l.birdX-8-4*Math.abs(d),l.birdY+d*3.5),e.lineTo(l.birdX-16-8*(1-f),l.birdY+d*3.5),e.stroke()}e.restore()}function OV(e){const[t,n]=Ma(e,e.sortie);return{x:t,y:n}}const UV=[[0,0,1],[.943,0,-.333],[-.471,.816,-.333],[-.471,-.816,-.333],[.6,.6,.53],[-.6,-.2,.77]];function QV(e,t,n,o,r,s){e.save(),e.globalAlpha=.16*s,e.fillStyle=J,e.beginPath(),e.ellipse(t+o*.35,n+o*.55,o*1.05,o*.8,0,0,6.2832),e.fill(),e.globalAlpha=1,e.fillStyle=J,e.beginPath(),e.arc(t,n,o,0,6.2832),e.fill(),e.fillStyle=We;const i=a=>r[a];for(const[a,c,u]of UV){const f=i(0)*a+i(1)*c+i(2)*u,d=i(3)*a+i(4)*c+i(5)*u,h=i(6)*a+i(7)*c+i(8)*u;h<=0||(e.globalAlpha=s*Math.min(1,h*1.6),e.beginPath(),e.ellipse(t+f*o*.82,n+d*o*.82,o*.24,o*.24*(.35+.65*h),Math.atan2(d,f),0,6.2832),e.fill())}e.globalAlpha=.85*s,e.fillStyle="#FFFFFF",e.beginPath(),e.ellipse(t-o*.36,n-o*.4,o*.3,o*.2,-.6,0,6.2832),e.fill(),e.restore()}const uy=Zo,fy=_s,yn=(e,t)=>e[t];function NV(e,t){return Hs.large*(1-t*(1-Q((1-e)/.2,.35,1)))}const Ad=new Float32Array(vo),kd=new Float32Array(vo);function jV(e,t,n){const o=t.t;if(o>=fy.retraitFin)return;const r=yn(t.qx,0),s=yn(t.qy,0),i=yn(t.qx,vo-1),a=yn(t.qy,vo-1),c=Math.hypot(i-r,a-s)||1,u=-(a-s)/c,f=(i-r)/c,d=o<uy.accroche?1:ht((o-fy.lache)/8);for(let p=0;p<vo;p++){const m=p/(vo-1),g=t.vib*Math.sin(Math.PI*m)*Math.sin(o*1.7+m*2);Ad[p]=yn(t.qx,p)+u*g,kd[p]=yn(t.qy,p)+f*g}const h=(p,m)=>{const g=Math.max(0,p-1),y=Math.min(vo-1,p+1),v=yn(Ad,y)-yn(Ad,g),M=yn(kd,y)-yn(kd,g),b=Math.hypot(v,M)||1,w=m*NV(p/(vo-1),d)/2;return[yn(Ad,p)-M/b*w,yn(kd,p)+v/b*w]};e.fillStyle=n,e.beginPath(),e.moveTo(...h(0,1));for(let p=1;p<vo;p++)e.lineTo(...h(p,1));for(let p=vo-1;p>=0;p--)e.lineTo(...h(p,-1));e.closePath(),e.fill()}function GV(e,t,n,o,r,s){e.strokeStyle=s,e.lineWidth=r,e.lineCap="round",e.beginPath(),e.ellipse(t.x,t.y,t.rx,t.ry,o,n?0:Math.PI,n?Math.PI:2*Math.PI),e.stroke()}function y9(e,t,n,o){if(t.t<uy.accroche||t.t>=fy.mue+uy.efface)return;e.save(),e.globalAlpha*=1-$B(t.t);const r=yn(t.qx,0)-t.vuX,s=yn(t.qy,0)-t.vuY,i=Math.hypot(r,s)||1,a=r/i,c=s/i,u=Math.atan2(c,a)+Math.PI/2;for(const f of[-1.7,1.7])GV(e,{x:t.vuX+a*f,y:t.vuY+c*f,rx:5.7,ry:1.9},n,u,Hs.large,o);e.restore()}function zV(e,t,n,o){!t.nee||t.a<=.005||(e.save(),e.globalAlpha=t.a*o,jV(e,t,n),y9(e,t,!1,n),e.restore())}function VV(e,t,n,o){!t.nee||t.a<=.005||(e.save(),e.globalAlpha=t.a*o,y9(e,t,!0,n),e.restore())}const J4=Math.PI*2;function W4(e,t,n,o,r,s,i,a=1,c=1,u=1){const f=t.pts[n],d=t.sols[n],h=lC(t,n,i),p=Math.max(2,Math.round(f.length*s)),m=e.globalAlpha;if(e.lineCap="round",e.lineJoin="round",s>=1&&c>.002){e.strokeStyle=J,e.beginPath(),f.forEach((w,A)=>{const[C,E]=h(w,d);A?e.lineTo(C,E):e.moveTo(C,E)}),e.globalAlpha=m*.2*c,e.lineWidth=r*2.2,e.stroke(),e.beginPath();for(let w=0;w<f.length;w+=4){const A=f[w];if(A.z-d<.4)continue;const[C,E]=h(A,d),[L,S]=h(A,A.z);e.moveTo(C,E),e.lineTo(L,S)}e.globalAlpha=m*.3*c,e.lineWidth=.8,e.stroke()}e.strokeStyle=o,e.beginPath();for(let w=0;w<p;w++){const[A,C]=h(f[w],f[w].z);w?e.lineTo(A,C):e.moveTo(A,C)}e.globalAlpha=m*.14*a,e.lineWidth=r*3.5*u,e.stroke(),e.globalAlpha=m*a,e.lineWidth=r*u,e.stroke();const[g,y]=h(f[0],f[0].z);e.globalAlpha=m*c,e.beginPath(),e.arc(g,y,r*1.6,0,J4),e.fillStyle=Ie,e.fill(),e.lineWidth=1.3,e.stroke();const v=f[p-1],[M,b]=h(v,v.z);e.globalAlpha=m*a,e.beginPath(),e.arc(M,b,r*1.2,0,J4),e.fillStyle=o,e.fill(),e.globalAlpha=m}function JV(e,t,n){const o=e.pts[t],r=o[o.length-1];return lC(e,t,n)(r,r.z)}function dy(e,t,n,o,r=!1,s=null){if(o<=0)return;const i=t.grand>=0?[t.grand]:t.pts.map((c,u)=>u),a=e.globalAlpha;for(const c of i){const u=bx(t,c,n),f=NI(t,c),d=s?s(c,u):0;if(d>=1)continue;const h=d>0?Math.pow(1-d,1.6):1,p=d>0?(1-d)*(1-d):1,m=d>0?1+(ye.page.bavure-1)*d:1;e.save(),e.beginPath(),e.rect(u.boite.x,u.boite.y,u.boite.w,u.boite.h),e.clip(),e.globalAlpha=a*o*f.alpha,W4(e,t,c,f.faux?np:J,f.tenu?2.4:2,1,u,h,p,m),t.verdict>=0&&c===t.iVrai&&(e.globalAlpha=a*o,W4(e,t,c,r6,3,QI(t,r),u,h,p,m)),e.restore()}e.globalAlpha=a}const WV=8,HV=350,YV=.0015,XV=16,H4="Quel tunnel as-tu parcouru ?",Y4="Glisse : tourner · pince : zoomer · appuie deux fois : agrandir",KV="Glisse : tourner · pince : zoomer · appuie deux fois : revenir",ZV="Juste, c’était celui-là.",eJ="Non : c’était celui en vert.";function bs(e,t,n){const o=document.createElement(e);return o.className=t,n!==void 0&&(o.textContent=n),o}function tJ(e){const t=bs("div","tc");t.style.visibility="hidden",t.inert=!0;const n=bs("div","tc-tete"),o=bs("button","btn btn-retour tc-retour","Retour");o.type="button";const r=bs("div","tc-textes"),s=bs("p","tc-question",H4),i=bs("p","tc-aide",Y4);r.append(s,i);const a=bs("button","btn tc-valider","Valider");a.type="button",n.append(o,r,a),t.append(n);const c=[];for(let p=0;p<6;p++){const m=bs("button","tc-case");m.type="button",m.setAttribute("role","checkbox"),m.setAttribute("aria-checked","false"),m.setAttribute("aria-label",`Tracé ${p+1}`),c.push(m),t.append(m)}e.append(t);let u=null;c.forEach((p,m)=>p.addEventListener("click",()=>{u&&xx(u,m)})),a.addEventListener("click",()=>{u&&fC(u)}),o.addEventListener("click",()=>{u&&u.grand>=0&&dC(u,u.grand)});const f=new WeakMap,d=(p,m,g)=>{f.get(p)!==m&&(f.set(p,m),g())},h=(p,m)=>{p.style.visibility=m?"":"hidden"};return{racine:t,poser(p,m,g,y,v=""){u=p,d(t,`${m.x},${m.y},${m.w},${m.h},${g},${y}`,()=>{Object.assign(t.style,{left:`${m.x}px`,top:`${m.y}px`,width:`${m.w}px`,height:`${m.h}px`,opacity:String(g),visibility:g>0?"":"hidden"}),t.inert=!y}),d(n,String(y),()=>h(n,y));const M=p.verdict>=0,b=Pp(p);d(s,M?String(b):"question",()=>{s.textContent=M?b?ZV:eJ:H4,s.classList.toggle("juste",M&&b),s.classList.toggle("faux",M&&!b)});const w=M?v:p.grand>=0?KV:Y4;d(i,w,()=>{i.textContent=w});const A=!M&&p.grand>=0;d(o,String(A),()=>h(o,A));const C=uC(p);d(a,`${M},${C}`,()=>{h(a,!M),a.disabled=!C}),c.forEach((E,L)=>{const P=L<p.pts.length&&(p.grand<0||p.grand===L)?bx(p,L,m):null,T=P?P.cx-m.x-XV/2:0,F=P?P.caseY-m.y:0,B=p.coche===L,R=M&&L===p.choisi&&!b,q=M&&L!==p.choisi;d(E,`${!!P},${T},${F},${B},${M},${R},${q}`,()=>{h(E,!!P),P&&(E.style.transform=`translate(${T}px, ${F}px)`),E.setAttribute("aria-checked",String(B)),E.disabled=M,E.classList.toggle("faux",R),E.classList.toggle("pale",q)})})},cacher(){u=null,d(t,"cachee",()=>{t.style.visibility="hidden",t.inert=!0})},retirer(){u=null,oe(t),t.remove()}}}function nJ(e,t,n){const o=new Map;let r=null,s=null,i=null;const a=p=>{const m=e.getBoundingClientRect();return[p.clientX-m.left,p.clientY-m.top]},c=()=>{const[p,m]=[...o.values()];return Math.hypot(p[0]-m[0],p[1]-m[1])},u=p=>{const{ch:m,b:g,ouvert:y}=t();if(!m||!y)return;if(e.setPointerCapture?.(p.pointerId),o.set(p.pointerId,[p.clientX,p.clientY]),o.size===2&&m.sel>=0){r={d0:c(),z0:m.zooms[m.sel],i:m.sel},s&&(s.glisse=!0);return}const[v,M]=a(p),b=M5(m,g,v,M),w=b>=0&&FI(m,g,v,M);s={x:p.clientX,y:p.clientY,bx:p.clientX,by:p.clientY,glisse:!1,i:b,surCase:w},b>=0&&w5(m,b)},f=p=>{o.has(p.pointerId)&&o.set(p.pointerId,[p.clientX,p.clientY]);const{ch:m,b:g,ouvert:y}=t();if(!(!m||!y)){if(r&&o.size>=2){_I(m,r.i,r.z0*c()/Math.max(r.d0,1));return}!s||m.sel<0||(Math.hypot(p.clientX-s.x,p.clientY-s.y)>WV&&(s.glisse=!0),s.glisse&&($I(m,m.sel,(p.clientX-s.bx)/g.w,(p.clientY-s.by)/g.h),s.bx=p.clientX,s.by=p.clientY))}},d=p=>{o.delete(p.pointerId),o.size<2&&(r=null);const m=s;if(o.size===0&&(s=null),!m||p.type!=="pointerup"||m.glisse||o.size>0)return;const{ch:g,ouvert:y}=t();if(!g||!y||g.verdict>=0||m.i<0)return;if(m.surCase){xx(g,m.i);return}const v=performance.now();i&&v-i.t<HV&&i.i===m.i?(dC(g,m.i),i=null):i={t:v,i:m.i}},h=p=>{const{ch:m,b:g,ouvert:y}=t();if(!m||!y)return;p.preventDefault();const[v,M]=a(p),b=M5(m,g,v,M);b<0||(w5(m,b),qI(m,b,Math.exp(-p.deltaY*YV)))};return e.addEventListener("pointerdown",u),e.addEventListener("pointermove",f),e.addEventListener("pointerup",d),e.addEventListener("pointercancel",d),e.addEventListener("wheel",h,{passive:!1}),()=>{e.removeEventListener("pointerdown",u),e.removeEventListener("pointermove",f),e.removeEventListener("pointerup",d),e.removeEventListener("pointercancel",d),e.removeEventListener("wheel",h)}}const b9=.05;function f1(e,t,n=0,o=0,r=1,s){e.beginPath();for(const i of Bp){if(i.h<=t||s?.(i.i))continue;const a=i.s/2+b9;e.rect(n+(i.x-a)*r,o+(i.y-a)*r,2*a*r,2*a*r)}e.clip()}function x9(e,t,n,o,r=b9,s){e.beginPath();for(let i=0;i<2;i++){const[a,c]=n[i],u=Tx[i];for(let f=0;f<u.length;f++){const d=u[f];d.h<=t||s?.(i,f)||e.rect(a+(d.u-Us/2)*o-r,c+(d.v-Us/2)*o-r,Us*o+2*r,Us*o+2*r)}}e.clip()}function oJ(e,t,n,o,r){if(t.echelle<=.01)return;const s=qf(o)*t.echelle,i=1.5*(1-.3*o)*t.echelle,a=s-i-.4*t.echelle;if(e.save(),r>oa){e.beginPath();for(const c of Tx[n])c.h<=r||e.rect(t.x+(c.u-Us/2)*s-.1,t.y+(c.v-Us/2)*s-.1,Us*s+.2,Us*s+.2);e.clip()}e.fillStyle=Ie,e.beginPath(),e.arc(t.x,t.y,s,0,Math.PI*2),e.fill(),e.strokeStyle=J,e.lineWidth=Math.max(.5,.4*t.echelle),e.stroke(),e.fillStyle=J,e.beginPath(),e.arc(t.x+Math.cos(t.tour)*a,t.y+Math.sin(t.tour)*a,i,0,Math.PI*2),e.fill(),e.restore()}function v9(e,t,n,o,r,s,i,a=!1){const c=JO(t,a);if(!c.length)return;const u=s/375;e.save(),e.beginPath();for(const{q:f,k:d}of c){const h=f.s*r/2,p=n+f.x*r+Math.cos(f.an)*f.loin*u*d,m=o+f.y*r+Math.sin(f.an)*f.loin*u*d;e.rect(p-h,m-h,2*h,2*h)}e.fillStyle=J,e.fill(),e.globalAlpha*=tt.lisereA,e.lineWidth=tt.lisere,e.strokeStyle=i,e.stroke(),e.restore()}let th=null;function rJ(e,t,n){const o=`${e.x}|${e.y}|${n}`;return th?.cle!==o&&(th={cle:o,ch:HO(e,t)}),th.ch}_f(()=>{th=null});let So=null,hy=null,Hu=null;const Ea=(e,t)=>({x:0,y:0,w:e,h:t});function M9(){const e={rogne:Lp(),rayonMax:1/0,zephyr:!0,lueur:1};return l.gcT<NO&&!ne()?{...e,balle:sJ}:e}function sJ(e,t,n,o,r){const s=l.gcT,i=o/Kr;v9(e,s,t,n,i,l.height,Ie);const a=P0(s);if(!(a>=S0)){if(a<=oa){r();return}e.save(),f1(e,a,t,n,i),r(),e.restore()}}let bn=null;function iJ(){const e=D("cassureFond"),t=_.largeur,n=_.hauteur;if(!e||!(t>0)||!(n>0))return null;if(!bn||bn.canvas!==e){const s=e.getContext("2d");if(!s)return null;bn={canvas:e,ctx:s,l:0,h:0,dpr:0}}const o=window.devicePixelRatio||1;(bn.l!==t||bn.h!==n||bn.dpr!==o)&&(e.width=Math.round(t*o),e.height=Math.round(n*o),bn.l=t,bn.h=n,bn.dpr=o);const{ctx:r}=bn;return r.setTransform(o,0,0,o,0,0),r.clearRect(0,0,t,n),r}function w9(){bn&&(bn.canvas.width=0,bn.canvas.height=0,bn=null)}function aJ(e,t){const n=l.gcTube,o=l.gcPhase,r=o==="effondrement"||o==="entree"||(o==="tube"||o==="choix")&&n&&Cp(n)<1;if(!n||!r){w9();return}const s=iJ();if(s){if(s.translate(_.origine.x,_.origine.y),o==="effondrement"||o==="entree"){lJ(s,e,t);return}pg(s,n,Ea(e,t),M9()),cJ(s,()=>I_(s,n,Lp()))}}_f(w9);function cJ(e,t){const n=e.globalCompositeOperation;e.globalCompositeOperation="source-atop",t(),e.globalCompositeOperation=n}function lJ(e,t,n){const o=l.gcTube;if(!o||l.gcPhase!=="effondrement"&&l.gcPhase!=="entree")return;const r=l.gcT,s=Ea(t,n),i=e.globalAlpha;if(ne()){const T=No(r).entree;if(T<=0)return;e.globalAlpha=i*T,pg(e,o,s,M9()),e.globalAlpha=i;return}const a=q8(r);if(a<uJ)return;const c=il(r,!1),u=il(Math.max(as,r-iI),!1);if(!(c.r>.5)||!(u.r>.5))return;const f=_l(s),d=c.r/Wk(),h=Lp(),p=Math.max(h.x,u.x-u.r),m=Math.max(h.y,u.y-u.r),g=Math.min(h.x+h.w,u.x+u.r),y=Math.min(h.y+h.h,u.y+u.r);if(!(g>p)||!(y>m))return;const v=(T,F)=>[f.cx+(T-c.x)/d,f.cy+(F-c.y)/d],[M,b]=v(p,m),[w,A]=v(g,y);e.save(),e.globalAlpha=i*a,e.translate(c.x,c.y),e.scale(d,d),e.translate(-f.cx,-f.cy),pg(e,o,s,{rogne:{x:M,y:b,w:w-M,h:A-b},rayonMax:u.r/d*(1+fJ),zephyr:!1,lueur:oC(r)}),e.restore();const C=h.x-u.x,E=h.x+h.w-u.x,L=h.y-u.y,S=h.y+h.h-u.y;Math.max(Math.hypot(C,L),Math.hypot(E,L),Math.hypot(C,S),Math.hypot(E,S))<=u.r||(e.save(),e.globalCompositeOperation="destination-out",e.beginPath(),e.rect(p,m,g-p,y-m),e.arc(u.x,u.y,u.r,0,Math.PI*2,!0),e.fill(),e.restore())}const uJ=.01,fJ=.05;function dJ(e){const t=D("lavisFond")?.clientHeight||l.height;return $h(e,t).y-_.origine.y}function hJ(e,t,n){const o=l.gcChoix;if(l.gcPhase!=="retour"||!o)return;const r=ls();if(ne()){dy(e,o,Ea(t,n),Z2(r),!0);return}const i=D("lavisFond")?.clientHeight||l.height,a=_.origine.y;dy(e,o,Ea(t,n),1,!1,(c,u)=>AF(r,a+u.caseY,i,o.verdict>=0&&c===o.iVrai))}function pJ(e,t){const n=l.gcChoix;if(!n)return null;const o=bx(n,n.iVrai,Ea(e,t)),[r,s]=JV(n,n.iVrai,o);return{x:r,y:s}}let Di={masque:"",stick:"",bandeau:""};function mJ(e,t,n){if(l.gcPhase!=="retour")return;const o=ls(),r=ne(),s=l.gcChoix,i=D("tawCanvas");if(So&&s&&i){const u=dJ(o),f=ye.page.masque,d=r?Z2(o)<=0:u-f>=n;So.poser(s,{x:i.offsetLeft,y:i.offsetTop,w:t,h:n},d?0:r?Math.round(Z2(o)*100)/100:1,!1);const h=r||d||u<=0?"":`linear-gradient(to bottom, transparent ${(u-f).toFixed(1)}px, #000 ${u.toFixed(1)}px)`;h!==Di.masque&&(Di.masque=h,So.racine.style.maskImage=h,So.racine.style.setProperty("-webkit-mask-image",h))}const a=`${Math.round(o*60)}`;a!==Di.bandeau&&(Di.bandeau=a,ek((u,f)=>SF(u,f,o,r)));const c=(r?o>=U8.main?1:0:PF(o)).toFixed(2);if(c!==Di.stick){Di.stick=c;const u=D("tawStick");u&&(u.style.opacity=c==="1.00"?"":c)}}function gJ(e,t,n){const o=l.gcTube;if(!o||l.gcPhase!=="tube"&&l.gcPhase!=="choix")return!1;const r=Ea(t,n),s=l.gcChoix;if(!s)return!0;const i=ne(),a=DI(o,i);dy(e,s,r,a,i);const c=D("tawCanvas");return c&&yJ(c).poser(s,{x:c.offsetLeft,y:c.offsetTop,w:t,h:n},a,nh()),!0}function yJ(e){return So||(So=tJ(e.parentElement??document.body),hy=nJ(e,()=>({ch:l.gcChoix,b:Ea(l.width,l.height),ouvert:nh()})),Hu=t=>{const n=l.gcChoix;if(!(!n||!nh())){if(t.key==="ArrowLeft"||t.key==="ArrowRight")II(n,t.key==="ArrowRight"?1:-1);else if(t.key==="Enter")t.repeat||OI(n);else return;t.preventDefault(),t.stopPropagation()}},window.addEventListener("keydown",Hu,!0),So.racine.addEventListener("click",t=>{nh()||(t.preventDefault(),t.stopPropagation())},!0),So)}function nh(){return l.phase==="play"&&l.gcPhase==="choix"&&!!l.gcChoix&&!!l.gcTube&&BI(l.gcTube)}function bJ(){So?.retirer(),So=null,hy?.(),hy=null,Hu&&window.removeEventListener("keydown",Hu,!0),Hu=null}function xJ(){bJ(),Di={masque:"",stick:"",bandeau:""}}_f(xJ);let x,oh=null;function yo(e){return oh??e}function vJ(e){x=e}let X4=!1,K4=!1;function MJ(e,t){if(e===X4&&t===K4)return;X4=e,K4=t;const n=x.canvas?.parentElement;n&&(n.classList.toggle("clignote",e),n.classList.toggle("pale",t))}function d1(e,t,n,o,r){x.beginPath(),x.moveTo(e+r,t),x.arcTo(e+n,t,e+n,t+o,r),x.arcTo(e+n,t+o,e,t+o,r),x.arcTo(e,t+o,e,t,r),x.arcTo(e,t,e+n,t,r),x.closePath()}function wJ(e){const t=!!e.ar,n=()=>{t?x.stroke():x.fill()},o=e.y??0;if(e.t==="dot")x.beginPath(),x.arc(e.x,o,(e.s??0)*.5,0,7),n();else if(e.t==="square"){const r=e.s??0;d1(e.x-r/2,o-r/2,r,r,4),n()}else if(e.t==="diamond"){const r=(e.s??0)*.62;x.beginPath(),x.moveTo(e.x,o-r),x.lineTo(e.x+r,o),x.lineTo(e.x,o+r),x.lineTo(e.x-r,o),x.closePath(),n()}else{const r=e.w??0,s=e.h??0;d1(e.x-r/2,o-s/2,r,s,Math.min(r,s)/2),n()}}function A9(e,t,n){const o=[],r=[];for(let s=0;s<=n;s++){const i=s/n,[a,c]=e(i),[u,f]=e(Math.min(1,i+.01)),[d,h]=e(Math.max(0,i-.01)),p=-(f-h),m=u-d,g=Math.hypot(p,m)||1,y=t(i)/2;o.push([a+p/g*y,c+m/g*y]),r.push([a-p/g*y,c-m/g*y])}x.beginPath();for(const[s,i]of o.entries())s===0?x.moveTo(i[0],i[1]):x.lineTo(i[0],i[1]);for(let s=r.length-1;s>=0;s--){const i=r[s];i&&x.lineTo(i[0],i[1])}x.closePath(),x.fill()}function k9(e,t){const n=t*Math.PI/2-Math.PI/2,o=Math.cos(n),r=Math.sin(n);A9(s=>{const i=Math.sin(s*3)*1.2;return[o*e*1.1*s-r*i,r*e*1.1*s+o*i]},s=>e*.38*Math.pow(1-s,.8)+.4,24)}function C9(e,t){const n=t*Math.PI/2-Math.PI/4,o=Math.cos(n),r=Math.sin(n);A9(s=>[o*e*.5*s,r*e*.5*s],s=>e*.14*(1-s)+.3,8)}function py(e,t){x.fillStyle=e;for(let n=0;n<4;n++)k9(t,n);x.fillStyle=$f(e,.35);for(let n=0;n<4;n++)C9(t,n)}function AJ(e,t,n){x.fillStyle=e,k9(t,n),x.fillStyle=$f(e,.35),C9(t,n)}function L9(e,t,n){x.beginPath(),x.moveTo(e,t-n),x.lineTo(e+n,t),x.lineTo(e,t+n),x.lineTo(e-n,t),x.closePath()}function kJ(e){return l.injPhase!=="blink"||Math.floor((l.injT+12-4*e)/6)%2===1?1:.2}function my(e,t){if(e.muet)return;const n=q2(e),o=(.3+.7*Q((e.life??0)/Math.max(1,e.fuse??1),0,1))*zc;x.save(),x.globalAlpha=o,x.strokeStyle=J,x.fillStyle=J,x.lineWidth=1.4,x.lineCap="round",n.forEach((r,s)=>{const i=Math.cos(r),a=Math.sin(r);x.globalAlpha=o*kJ(s);const[c,u]=t(i,a),f=c+i*8,d=u+a*8;x.beginPath(),x.moveTo(c,u),x.lineTo(f,d),x.stroke();const h=-a,p=i;x.beginPath(),x.moveTo(f,d),x.lineTo(f-i*3+h*2.2,d-a*3+p*2.2),x.lineTo(f-i*3-h*2.2,d-a*3-p*2.2),x.closePath(),x.fill()}),x.restore()}function Cd(e){return e==="mote"?ga:ai}function CJ(e,t){const n=1+.06*Math.sin(t*1.6);return Math.max(0,e*.6*n-op/2)}function E9(e,t,n,o,r,s=rp.lavis){TC(x,e,t,n,o,r,s)}function S9(e){const{couleur:t,alpha:n}=Qd(e*xr.terniT,Fl);return{couleur:t,alpha:n,queue:$f(t,Hs.encre),alphaQueue:n*Hs.opacite}}function LJ(){const e=l.porteur;if(!e)return;const{queue:t,alphaQueue:n}=S9(e.terni);zV(x,e,t,n)}function EJ(){const e=l.porteur;if(!e)return;const{couleur:t,alpha:n,queue:o,alphaQueue:r}=S9(e.terni);VV(x,e,o,r),!(e.relais<0||e.a<=.005)&&(x.save(),x.translate(e.x,e.y),x.rotate(e.rot),x.scale(e.sx,e.sy),x.globalAlpha=1,E9(0,0,e.largeur,t,e.a*n),x.restore())}function gy(e){const t=e.y??0;if(e.t==="bomb"){const o=Rf(e);return(r,s)=>[e.x+r*(o+2),t+s*(o+2)]}const n=Ff(e)+2;return(o,r)=>{const s=Math.min(n/Math.max(.001,Math.abs(o)),n/Math.max(.001,Math.abs(r)));return[e.x+o*s,t+r*s]}}function SJ(e){const t=e.gc,n=Ex(e),o=l.gcT,r=e.x-t.x0,s=Ks(e)-t.y0;x.globalAlpha=n,x.fillStyle=e.t==="gate"?(e.flash??0)>0?ma:yo(We):yo(J),x.beginPath();let i=!1;for(const a of t.eclats)a.avale>=0&&(i=!0),!(a.cache>=0&&a.cache<=o||a.avale>=0)&&Z4(a.poly,r,s);x.fill();for(let a=i?la:0;a>0;a--){let c=0;for(const u of t.eclats)u.avale<0||P9(OO(u))!==a||(c||x.beginPath(),Z4(u.poly,r,s),c++);c&&(x.globalAlpha=n*a/la,x.fill())}x.globalAlpha=n,zc=n*OC(e),(e.t==="bomb"||e.t==="bombsq")&&zc>0&&my(e,gy(e)),zc=1,x.globalAlpha=1}const la=8;function P9(e){return Math.max(0,Math.min(la,Math.round(e*la)))}function Z4(e,t,n){x.moveTo(e[0]+t,e[1]+n);for(let o=2;o<e.length;o+=2)x.lineTo(e[o]+t,e[o+1]+n);x.closePath()}let zc=1,xu=1;function yy(e){const t=e.y??0;if(e.t==="gate"){x.fillStyle=(e.flash??0)>0?ma:yo(We);const n=e.cy??0,o=e.half??0,r=e.gap??0,s=e.w??me;x.beginPath(),x.moveTo(e.x,n-o),x.lineTo(e.x+s,n-o),x.lineTo(e.x+s/2,n-r/2),x.closePath(),x.fill(),x.beginPath(),x.moveTo(e.x,n+o),x.lineTo(e.x+s,n+o),x.lineTo(e.x+s/2,n+r/2),x.closePath(),x.fill();return}if(e.t==="dislo"){const n=(e.ax??0)*(e.ec??0)*.5,o=(e.ay??0)*(e.ec??0)*.5;x.save(),x.translate(e.x-n,t-o),x.rotate(e.rotB??0),py(fn(Cd("dislo")),(e.rB??0)/.92),x.restore();return}if(e.t==="bcercle"){const n=e.terni===void 0?null:Qd(e.terni,fn(ai),ir),o=n?n.couleur:fn(Cd("bcercle")),r=x.globalAlpha;n&&(x.globalAlpha=r*n.alpha),x.save(),x.translate(e.x,t),x.fillStyle=o,x.beginPath(),x.arc(0,0,(e.s??0)*.5,0,7),x.fill(),x.restore(),x.globalAlpha=r;return}if(e.t==="betoile"){const n=e.terni===void 0?null:Qd(e.terni,fn(ai),ir),o=n?n.couleur:fn(Cd("betoile")),r=x.globalAlpha;n&&(x.globalAlpha=r*n.alpha),x.save(),x.translate(e.x,t),x.rotate(e.rot0??0);const s=(e.s??0)*.5/.92;e.branche!==void 0?AJ(o,s,e.branche):py(o,s),x.restore(),x.globalAlpha=r;return}if(e.t==="mote"){const{couleur:n,alpha:o}=e.terni===void 0?{couleur:fn(Cd("mote")),alpha:1}:Qd(e.terni,fn(ga)),r=x.globalAlpha;x.globalAlpha=r*o,x.beginPath(),e.arcL!==void 0?(x.strokeStyle=n,x.lineWidth=op,x.lineCap="round",x.arc(e.x,t,(e.s??0)*.5,e.arcA??0,(e.arcA??0)+e.arcL),x.stroke(),x.lineCap="butt"):(x.fillStyle=n,x.arc(e.x,t,(e.s??0)*.5,0,7),x.fill()),x.globalAlpha=r;return}if(e.t==="batt"){x.fillStyle=yo(We);const n=R6(e);x.beginPath(),x.moveTo(n[0],n[1]),x.lineTo(n[2],n[3]),x.lineTo(n[4],n[5]),x.closePath(),x.fill();return}if(e.t==="couloir"){x.fillStyle=yo(J);for(const{cote:n,rect:o}of is(e,l.height)){const[r,s,i,a]=o,c=EC(e,n);x.fillRect(r+c,s,i-r,a-s)}return}if(e.t==="bomb"){x.fillStyle=yo(J),x.strokeStyle=yo(J),x.lineWidth=2;const n=Rf(e);x.beginPath(),x.arc(e.x,t,n,0,7),Hh(e)?x.stroke():x.fill(),my(e,gy(e));return}if(e.t==="bombsq"){x.fillStyle=yo(J),x.strokeStyle=yo(J),x.lineWidth=2;const n=Ff(e);d1(e.x-n,t-n,n*2,n*2,3),Hh(e)?x.stroke():x.fill(),my(e,gy(e));return}if(e.t==="heart"){const n=e.rare?ga:Fl,o=e.rare&&!ne()?Qj(e.battu??0):1,r=(e.s??0)*Lx*o;E9(e.x,t,r,n,1,rp.cueilli),e.rare&&(x.globalAlpha=.75*xu,x.strokeStyle=$f(n,.35),x.lineWidth=.8,x.beginPath(),PC(x,e.x,t,r+en.cerne),x.stroke()),x.globalAlpha=1;return}x.fillStyle=yo(J),x.strokeStyle=yo(J),x.lineWidth=2,wJ(e)}function PJ(e,t){return Math.sin(e*3+t*1.1)*.5+Math.sin(e*5-t*.7)*.3+Math.sin(e*8+t*1.7)*.2}function ew(e,t,n,o,r){const i=[],a=[];for(let c=0;c<28;c++){const u=c/28*6.2832,f=n*(1+o*(.5+.5*PJ(u,r)));i.push(e+Math.cos(u)*f),a.push(t+Math.sin(u)*f)}x.beginPath(),x.moveTo((i[27]+i[0])/2,(a[27]+a[0])/2);for(let c=0;c<28;c++){const u=(c+1)%28;x.quadraticCurveTo(i[c],a[c],(i[c]+i[u])/2,(a[c]+a[u])/2)}x.closePath()}const tw=new WeakMap;function TJ(e){const t=Gt()*nn.dessin,n=e.ring,o=e.fade;if(o<=0)return;const r=t*nn.halo;x.save(),x.translate(e.x,e.y),x.rotate(Math.sin(n*.23)*.3),x.scale(1.16+.1*Math.sin(n*.31),.86+.09*Math.cos(n*.27));const s=x.createRadialGradient(0,0,t*.55,0,0,r);s.addColorStop(0,`rgba(22,22,15,${(.9*o).toFixed(3)})`),s.addColorStop(.22,`rgba(22,22,15,${(.5*o).toFixed(3)})`),s.addColorStop(.55,`rgba(22,22,15,${(.17*o).toFixed(3)})`),s.addColorStop(1,"rgba(22,22,15,0)"),x.fillStyle=s,x.beginPath(),x.arc(0,0,r,0,6.2832),x.fill(),x.restore(),x.fillStyle=J;const i=t*vT+Xb()*nn.pouss;if(!e.dust){e.dust=[];for(let h=0;h<40;h++)e.dust.push({a:Math.random()*6.2832,r:t*1.4+Math.random()*(i-t*1.4),s:.5+Math.random()*1.1,v:.5+Math.random()*.9})}const a=(tw.get(e)??0)+1;tw.set(e,a);const c=Math.min(1,a/60),u=c*c*(3-2*c),f=t*1.4+(i-t*1.4)*u;for(const h of e.dust){if(h.r-=(.35+22/Math.max(t,h.r))*h.s*.55,h.a+=.9/Math.max(4,h.r*.16)*h.s,h.r<=t*.85&&(h.r=i,h.a=Math.random()*6.2832),h.r>f)continue;const p=Math.min(1,(h.r-t*.85)/(t*1.6)),m=Math.min(1,(f-h.r)/Math.max(8,t*1.2));x.globalAlpha=(.16+.5*(1-Math.min(1,h.r/i)))*p*m*u*o,x.beginPath(),x.arc(e.x+Math.cos(h.a)*h.r,e.y+Math.sin(h.a)*h.r*.84,h.v,0,6.2832),x.fill()}const d=1+.045*(.5+.5*Math.sin(n*1.6));x.globalAlpha=.32*o,ew(e.x,e.y,t*d*1.26,.3,n*.9+1.7),x.fill(),x.globalAlpha=o,ew(e.x,e.y,t*d,.22,n*.9),x.fill(),x.globalAlpha=1}function nw(e,t,n,o,r=1){const s=1-r,i=3.5*(1-s);i>.55?(x.fillStyle=Ie,x.beginPath(),x.ellipse(e,t,3.5,i,0,0,7),x.fill(),x.fillStyle=J,x.beginPath(),x.ellipse(e+n,t+o*(1-s),1.5,1.5*(1-s*.85),0,0,7),x.fill()):(x.strokeStyle=J,x.lineWidth=1,x.beginPath(),x.moveTo(e-3,t),x.lineTo(e+3,t),x.stroke())}function T9(e,t,n=1){nw(2,-5,e,t,n),nw(2,5,e,t,n)}function DJ(){x.strokeStyle=Ie,x.lineWidth=1.1,x.lineCap="round",x.lineJoin="round",x.beginPath();for(const e of[-5,5])x.moveTo(2-2.8,e+1.2),x.lineTo(2,e-1.3),x.lineTo(2+2.8,e+1.2);x.stroke()}function ow(e,t,n,o,r,s,i,a,c,u,f){x.save(),x.translate(e,t),x.rotate(i),x.scale(a,a),x.globalAlpha=c,x.strokeStyle=J,x.lineWidth=1,x.lineJoin="round",x.fillStyle=L0(Ie,Ve.papier),d1(-n/2,-o/2,n,o,5),x.fill(),x.stroke();const d=u-e,h=f-t,p=Math.cos(-i),m=Math.sin(-i),g=Math.max(.3,a),y=Mj(n,o,(d*p-h*m)/g,(d*m+h*p)/g);y&&(x.fillStyle=Ie,x.beginPath(),x.moveTo(y.bx-y.ex+y.rx,y.by-y.ey+y.ry),x.lineTo(y.px,y.py),x.lineTo(y.bx+y.ex+y.rx,y.by+y.ey+y.ry),x.closePath(),x.fill(),x.beginPath(),x.moveTo(y.bx-y.ex,y.by-y.ey),x.lineTo(y.px,y.py),x.lineTo(y.bx+y.ex,y.by+y.ey),x.stroke()),x.font=sv(r),x.fillStyle=J,x.textAlign="left",x.textBaseline="middle";const v=x.measureText(Gu[0]).width,M=x.measureText(Gu[1]).width,b=-Ng(s,v,M,r)/2;for(const w of mj(s,v,M,r))x.fillText(Gu[w.i],b+w.x,.5);x.restore()}function sv(e){return`600 ${e}px ui-monospace,SFMono-Regular,Menlo,monospace`}function BJ(){if(l.apercu)return;const{bulles:e}=l.peur,t=ne(),n=t?xj($p()):0;if(t?n===0:e.length===0)return;x.save(),x.font=sv(Ve.corps);const o=x.measureText(Gu[0]).width,r=x.measureText(Gu[1]).width;if(t){const s=Ng(n,o,r,Ve.corps)+2*vj,i=tE(l.birdX,l.birdY,s,l.width);ow(i.x,i.y,s,i.h,Ve.corps,n,0,1,1,i.tx,i.ty)}else{const s=Ng(1,o,r,Ve.corps);for(const i of e){const a=bj(i,s,l.width,l.height);ow(a.x,a.y,a.l,a.h,a.corps,1,a.rot,a.echelle,a.encre,i.x+4,i.y)}}x.restore()}function rw(e,t,n,o,r,s,i){x.save(),x.translate(t,n),x.rotate(r),x.scale(s,s),x.globalAlpha=i,x.font=sv(o),x.textAlign="center",x.textBaseline="middle",x.strokeStyle=Ie,x.lineWidth=3,x.lineJoin="round",x.strokeText(e,0,.5),x.fillStyle=J,x.fillText(e,0,.5),x.restore()}function RJ(){if(!l.apercu){if(ne()){const e=Pj(tE(l.birdX,l.birdY,0,l.width).h);e&&rw(e.texte,e.x,e.y,Bt.corps,0,1,1);return}for(const e of l.avale.chiffres){const t=Sj(e);rw(nE(e.v),t.x,t.y,t.corps,t.rot,t.echelle,t.encre)}}}function FJ(){const e=l.cueillette;if(!e||ne())return;const t=zj(e.age);t!==null&&yy({t:"heart",x:e.x+(l.birdX-e.x)*t,y:e.y+(l.birdY-e.y)*t,s:e.s*(1-t),...e.rare?{rare:!0}:{}});const n=e.rare?ga:Fl,o=Gj(e.age);for(const r of e.rare?Nj(e.age):o?[o]:[])x.strokeStyle=L0(n,r.encre),x.lineWidth=r.trait,x.beginPath(),x.arc(l.birdX,l.birdY,r.r,0,7),x.stroke()}const nc=[2,80,87],rh=[40,171,186],$J=[74,145,159],V0=()=>yp($J),by=[1,99,111],sw=[24,102,113],D9=[15,109,122],qJ=[171,211,235],_J=[3,79,88],pn=(e,t)=>`rgba(${e[0]},${e[1]},${e[2]},${t})`,IJ=18;function on(e,t){const n=1/(fs()||1),o=Math.min(255,(nc[0]+(rh[0]-nc[0])*e)*n),r=Math.min(255,(nc[1]+(rh[1]-nc[1])*e)*n),s=Math.min(255,(nc[2]+(rh[2]-nc[2])*e)*n);return`rgba(${o|0},${r|0},${s|0},${t.toFixed(3)})`}function iv(e,t){return Math.sin(e*2+t*.9)*.42+Math.sin(e*3-t*1.3)*.28+Math.sin(e*5+t*.6)*.19+Math.sin(e*7-t*1.9)*.11}function js(e,t,n,o,r=[],s=0){const a=[];for(let c=0;c<34;c++){const u=c/34*6.2832,[f,d]=r.length?KD(u,r,s):[0,0],h=e*(1+t*(.5+.5*iv(u+o,n))*(1-f)+d);a.push([Math.cos(u)*h,Math.sin(u)*h])}return a}function h1(e,t,n){const o=e[t],r=e[n];return[(o[0]+r[0])/2,(o[1]+r[1])/2]}function Gs(e,t=!0){const n=e.length,o=h1(e,n-1,0);t&&x.beginPath(),x.moveTo(o[0],o[1]);for(let r=0;r<n;r++){const s=(r+1)%n,i=h1(e,r,s),a=e[r];x.quadraticCurveTo(a[0],a[1],i[0],i[1])}x.closePath()}function iw(e,t,n,o,r,s){const i=e.length;x.lineCap="round";for(let a=0;a<i;a++){const c=(a+1)%i,u=a/i*6.2832,f=Q((.5+.5*iv(u-n*1.7,t*1.4))*o,0,1),d=h1(e,a===0?i-1:a-1,a),h=h1(e,a,c),p=e[a];x.strokeStyle=on(f,r*(.42+.58*f)),x.lineWidth=s*(.55+.95*f),x.beginPath(),x.moveTo(d[0],d[1]),x.quadraticCurveTo(p[0],p[1],h[0],h[1]),x.stroke()}}let r2=null;function OJ(){const e=[];for(let t=0;t<34;t++)e.push({a:Math.random()*6.2832,r:.8+Math.random()*.3,v:(Math.random()<.5?-1:1)*(.004+Math.random()*.017),s:.5+Math.random()*1,ph:Math.random()*6.2832});return e}function UJ(){if(l.bouOn){const e=l.bouPh,t=Z.r,n=Z.dur-l.bouT-(ne()?0:Z.ondeImplo),o=Q(n/IJ,0,1);let r=o*o*(3-2*o);const s=n>0?1+.4*Math.exp(-n/7):1;let i=1,a=0;if(l.bouT<=Z.endWin){const b=l.bouT/Z.endWin,w=3+Math.round(b*15),A=.92-.62*(1-b)*(1-b);r*=Math.floor(l.bouT/w)%2===0?1:A,i=.18+.82*b*b,a=(1-b)*.14}const c=l.birdX+(Math.random()-.5)*1.2,u=l.birdY+(Math.random()-.5)*1.2;x.save(),x.translate(c,u);const f=Math.sin(e*.21)*.22;x.rotate(f),x.scale(s*(1+.09*(.5+.5*Math.sin(e*.37))),s*(1+.09*(.5+.5*Math.cos(e*.29)))),x.lineJoin="round";const d=t*1.5,h=x.createRadialGradient(0,0,t*.32,0,0,d);h.addColorStop(0,pn(V0(),0)),h.addColorStop(.66,pn(V0(),(.06*r).toFixed(3))),h.addColorStop(.88,pn(by,(.18*r).toFixed(3))),h.addColorStop(1,pn(by,0)),x.fillStyle=h,x.beginPath(),x.arc(0,0,d,0,7),x.fill();const p=1+.05*(.5+.5*Math.sin(e*1.6)),m=e*.33,g=l.bouChocs,y=js(t*p*1.06,.38+a,e*.62+1.7,-m*.7,g,f);x.fillStyle=on(.06,.2*r),Gs(y),Gs(js(t*.74,.3,e*.71+4.2,m*1.3),!1),x.fill("evenodd");const v=js(t*p,.3+a,e*.85+.6,m,g,f),M=js(t*.84,.24,e*1.05+2.4,-m*1.6,g,f);x.fillStyle=on(.22,.42*r),Gs(v),Gs(M,!1),x.fill("evenodd"),iw(v,e*.85,m,i,r,1.1),iw(M,e*1.05,-m*1.6,i*.7,.4*r,.6),x.lineCap="round";for(let b=0;b<22;b++){const w=b/22*6.2832+m*.8,A=.5+.5*iv(w,e*.7+b*.13),C=(.86+.04*Math.sin(e*.9+b))*t,E=C+(.1+.12*A)*t,L=.16*Math.sin(e*.6+b*1.7),S=Q(A*i,0,1);x.strokeStyle=on(S,(.1+.3*S)*r),x.lineWidth=.4+.5*A,x.beginPath(),x.moveTo(Math.cos(w)*C,Math.sin(w)*C);const P=w+L,T=(C+E)/2;x.quadraticCurveTo(Math.cos(P)*T,Math.sin(P)*T,Math.cos(w+L*.4)*E,Math.sin(w+L*.4)*E),x.stroke()}r2??=OJ();for(const b of r2){b.a+=b.v*(1+.4*Math.sin(e*.5+b.ph));const w=b.r+.07*Math.sin(e*1.3+b.ph*2),A=Q((w-.76)/.4,0,1)*i;x.fillStyle=on(A,(.22+.55*A)*r),x.beginPath(),x.arc(Math.cos(b.a)*w*t,Math.sin(b.a)*w*t,b.s,0,7),x.fill()}x.restore()}else r2=null;HJ(),XJ(),KJ(),eW()}function QJ(e,t){const n=l.bouFond;if(n<=0)return;const o=l.bouOn&&!ne()?.85+.15*Math.sin(l.bouPh*1.6):1;x.fillStyle=pn(V0(),(.035*n).toFixed(3)),x.fillRect(0,0,e,t);const r=x.createRadialGradient(e/2,t/2,Math.min(e,t)*.3,e/2,t/2,Math.hypot(e,t)/2);r.addColorStop(0,pn(sw,0)),r.addColorStop(1,pn(sw,(.2*n*o).toFixed(3))),x.fillStyle=r,x.fillRect(0,0,e,t)}const NJ={bleue:ci,rouge:Rl};function jJ(){if(!ne())for(const e of l.nueeGrains){const t=e.cote==="bleue"?l.nueeBleue:l.nueeRouge;if(t<=0)continue;const n=Math.sin(Math.PI*(1-e.vie/e.vieMax));x.fillStyle=L0(fn(NJ[e.cote]),Number((ot.grainAlpha*t*n).toFixed(3))),x.beginPath(),x.arc(e.x,e.y,e.r,0,7),x.fill()}}function GJ(){if(!l.bouOn||l.bouFond<.02)return null;const e=x.createRadialGradient(l.birdX,l.birdY,Z.r*.8,l.birdX,l.birdY,Z.chaleurR);return e.addColorStop(0,pn(rh,.95)),e.addColorStop(.25,pn(V0(),.8)),e.addColorStop(.6,pn(by,.35)),e.addColorStop(1,pn(D9,0)),e}function zJ(e){return e.t!=="heart"&&e.t!=="dislo"&&e.t!=="bcercle"&&e.t!=="betoile"&&e.t!=="mote"}function VJ(e){const t=Z.chaleurR;if(e.t==="couloir"||e.t==="gate"){const n=e.w??me;return Math.abs(Q(l.birdX,e.x,e.x+n)-l.birdX)<t}return Math.hypot(e.x-l.birdX,(e.y??0)-l.birdY)<t+20}function JJ(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let n=t;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}function WJ(e){const t=e.bouFis;if(!t)return;const n=Q((t.t+1)/Z.fisDur,0,1),o=e.w??me,r=JJ(t.seed);if(x.save(),x.beginPath(),e.t==="couloir")for(const{rect:s}of is(e,l.height)){const[i,a,c,u]=s;x.rect(i,a,c-i,u-a)}else{const s=e.cy??0,i=e.half??0,a=e.gap??0;x.moveTo(e.x,s-i),x.lineTo(e.x+o,s-i),x.lineTo(e.x+o/2,s-a/2),x.closePath(),x.moveTo(e.x,s+i),x.lineTo(e.x+o,s+i),x.lineTo(e.x+o/2,s+a/2),x.closePath()}x.clip(),x.lineCap="round",x.lineJoin="round";for(let s=0;s<7;s++){const i=s%2===0?-1:1,a=(40+r()*90)*n;let c=e.x+o/2+(r()-.5)*o*.4,u=t.y;const f=[[c,u]];for(let d=0;d<5;d++)u+=i*a/5*(.6+r()*.8),c=Q(c+(r()-.5)*o*.7,e.x+1,e.x+o-1),f.push([c,u]);for(const[d,h,p]of[[3.4,.55,.35],[1.3,1,.95]])x.strokeStyle=on(h,p),x.lineWidth=d,x.beginPath(),f.forEach(([m,g],y)=>y===0?x.moveTo(m,g):x.lineTo(m,g)),x.stroke()}x.restore()}function HJ(){if(l.bouOnde<0||!l.bouOn||ne())return;const{birdX:e,birdY:t,width:n,height:o}=l,r=Math.max(Math.hypot(e,t),Math.hypot(n-e,t),Math.hypot(e,o-t),Math.hypot(n-e,o-t)),s=l.bouPh,i=Z.r;if(x.save(),x.translate(e,t),x.lineJoin="round",x.lineCap="round",l.bouOnde<Z.ondeImplo){const a=l.bouOnde/Z.ondeImplo,c=Math.pow(a,2.2),f=Math.max(e,n-e,t,o-t)*1.02*(1-c)+i*.6*c;if(Gs(js(f,.08,s*.9,s*.3)),x.strokeStyle=on(.3+.7*a,.3+.5*a),x.lineWidth=.9+1.3*a,x.stroke(),a>.75){const d=(a-.75)/.25,h=x.createRadialGradient(0,0,0,0,0,i*1.3);h.addColorStop(0,pn(qJ,(.85*d).toFixed(3))),h.addColorStop(.5,pn(V0(),(.45*d).toFixed(3))),h.addColorStop(1,pn(D9,0)),x.fillStyle=h,x.beginPath(),x.arc(0,0,i*1.3,0,7),x.fill()}}else{const a=(l.bouOnde-Z.ondeImplo)/Z.ondeExplo,c=1-(1-a)*(1-a)*(1-a),u=i+(r*1.05-i)*c;Gs(js(u,.1,s*.9,s*.3)),x.fillStyle=on(.4,.2*(1-a)*(1-a)),x.fill(),x.strokeStyle=on(1-a*.6,.7*(1-a)),x.lineWidth=1+3*(1-a),x.stroke();const f=1-Math.pow(1-a*.82,3);Gs(js(i+(r-i)*f,.14,s*1.1+2,-s*.4)),x.strokeStyle=on(.7,.35*(1-a)),x.lineWidth=.8,x.stroke()}x.restore()}function YJ(e,t){if(e===0){L9(0,0,t);return}x.beginPath(),e===1?(x.moveTo(0,-t),x.lineTo(t*.9,t*.7),x.lineTo(-t*.9,t*.7),x.closePath()):x.rect(-t*.75,-t*.75,t*1.5,t*1.5)}function XJ(){if(l.bouTroph.length){x.save();for(const e of l.bouTroph){const t=e.lache?Q(e.life/30,0,1):1;t<=0||(x.save(),x.translate(e.x,e.y),x.rotate(e.rot),YJ(e.forme,e.s),x.globalAlpha=t,x.fillStyle=J,x.fill(),x.fillStyle=on(1,e.chaud*t),x.fill(),x.restore())}x.restore()}}function KJ(){if(l.bouParts.length){x.save(),x.lineCap="round";for(const e of l.bouParts){const t=Q(e.life/e.max,0,1);if(e.k!=="trait"){if(e.k==="etincelle"){x.strokeStyle=on(1,t),x.lineWidth=1.2,x.beginPath(),x.moveTo(e.x,e.y),x.lineTo(e.x-e.vx*2,e.y-e.vy*2),x.stroke();continue}e.k==="cendre"?(x.globalAlpha=.4*Math.min(1,t*2),x.fillStyle=We):(x.globalAlpha=1,x.fillStyle=on(t*t*(3-2*t),.9*Math.min(1,t*2))),x.beginPath(),x.arc(e.x,e.y,e.k==="braise"?e.s*(.45+.55*t):e.s,0,7),x.fill()}}x.globalAlpha=1,x.restore()}}function ZJ(){if(l.bouParts.length){x.save(),x.lineCap="round";for(const e of l.bouParts){if(e.k!=="trait")continue;const t=Math.min(1,(e.max-e.life)/6,e.life/10),n=(e.a??.12)*t;if(n<=.005)continue;const o=Math.hypot(e.vx,e.vy)||1;x.strokeStyle=e.rouge?pn(_J,n.toFixed(3)):`rgba(22,22,15,${n.toFixed(3)})`,x.lineWidth=.6+(e.a??.12)*2.5,x.beginPath(),x.moveTo(e.x,e.y),x.lineTo(e.x-e.vx/o*e.s,e.y-e.vy/o*e.s),x.stroke()}x.restore()}}function eW(){if(l.bouPop<0)return;const e=l.bouPop/Q6,t=1-(1-e)*(1-e)*(1-e),n=Z.r+(l.bouPopR*1.05-Z.r)*t;x.save(),x.translate(l.bouPopX,l.bouPopY),x.lineJoin="round",e<.3&&(x.fillStyle=on(.6,.22*(1-e/.3)),x.beginPath(),x.arc(0,0,n,0,7),x.fill()),Gs(js(n,.2,l.bouPop*.2,l.bouPop*.05)),x.strokeStyle=on(1-e,(1-e)*.75),x.lineWidth=1+3*(1-e),x.stroke(),x.restore()}function tW(){const{braise:e}=l;if(!e)return;x.save();const t=fn(ai);x.fillStyle=t;const n=e.noir?[]:Vb(e,ir);for(const r of n)x.globalAlpha=r.a,x.beginPath(),x.arc(r.x,r.y,r.d,0,7),x.fill();x.globalAlpha=1;const o=e.trem!==void 0&&!ne()?g8(e.trem,ir):{dx:0,dy:0};if(x.translate(e.x+o.dx,e.y+o.dy),x.rotate(e.rot),e.noir){const{pas:r,c:s}=zC(e.s),i=r/2+.05;x.beginPath(),s.forEach((a,c)=>{VC(e,c)||x.rect(a.x-i,a.y-i,2*i,2*i)}),x.clip()}py(t,e.s),x.restore()}function nW(){const{relic:e}=l;if(!e)return;x.save();const t=fn(ga);if(!l.injecting){x.fillStyle=t;for(const r of Vb(e))x.globalAlpha=r.a,x.beginPath(),x.arc(r.x,r.y,r.d,0,7),x.fill();x.globalAlpha=1}const n=e.trem!==void 0&&!ne()?g8(e.trem):{dx:0,dy:0};x.translate(e.x+n.dx,e.y+n.dy);const o=CJ(e.s,e.bob);o>0&&(x.strokeStyle=t,x.lineWidth=op,x.beginPath(),x.arc(0,0,o,0,7),x.stroke()),x.restore()}function oW(){const{ondes:e,motesRejetees:t}=l;if(!(!e.length&&!t.length)){x.save();for(const n of e){const o=n.age/n.vie;x.strokeStyle=fn(n.teinte),x.lineWidth=1.2*(1-o),x.globalAlpha=n.a*(1-o),x.beginPath(),x.arc(n.x,n.y,n.r0+n.s*n.portee*Math.sqrt(o),0,7),x.stroke()}for(const n of t)x.fillStyle=fn(n.teinte),x.globalAlpha=n.a*Math.max(0,1-n.age/n.vie),x.beginPath(),x.arc(n.x,n.y,n.d,0,7),x.fill();x.restore()}}function rW(e){const t=e.s;return e.b?[[0,-t],[t*.9,t*.7],[-t*.9,t*.7]]:[[0,-t],[t,0],[0,t],[-t,0]]}function sW(){if(l.shards.length){x.save();for(const e of l.shards){let t=Q(e.s/6,.25,1);if(e.a!==void 0&&(t*=Q(e.a,0,1)),!(t<=.01)){x.save(),x.translate(e.x,e.y),x.rotate(e.rot),x.globalAlpha=t,x.beginPath();for(const[n,o]of rW(e).entries())n===0?x.moveTo(o[0],o[1]):x.lineTo(o[0],o[1]);x.closePath(),x.fillStyle=e.col?tx(e.col):J,x.fill(),x.restore()}}x.restore()}}function iW(){if(l.pulses.length){x.save(),x.strokeStyle=J,x.lineWidth=1.5;for(const e of l.pulses){if(e.life<=0)continue;const t=e.life/e6;x.globalAlpha=(1-t)*.7,x.beginPath(),x.arc(l.width/2,l.height/2,12+t*80,0,7),x.stroke()}x.restore()}}function aW(e,t){if(e.length!==0){x.save(),x.fillStyle=t;for(const n of e)x.globalAlpha=Q(Q(n.fade,0,1)*.8*n.lum,0,1),x.beginPath(),x.arc(n.x,n.y,1.2,0,7),x.fill();x.globalAlpha=1,x.restore()}}let s2=!1;function cW(){x.globalAlpha=1;for(const e of BN(l.smoke)){const[t,n]=e.de,[o,r]=e.a,s=i=>_6(i.glycine??0,i.life/i.maxLife*RL(i)*I6(cp,i.glycine??0));if(Math.hypot(o-t,r-n)<.5)x.fillStyle=s(e.arrets[0].s);else{const i=x.createLinearGradient(t,n,o,r);for(const{t:a,s:c}of e.arrets)i.addColorStop(a,s(c));x.fillStyle=i}x.beginPath(),e.bord.forEach(([i,a],c)=>c?x.lineTo(i,a):x.moveTo(i,a)),x.closePath(),x.fill()}}function lW(){const e=l.gcPhase;if(e!=="montee"&&e!=="effondrement"&&e!=="entree")return;const t=HR(l.gcT);if(t<=.01)return;const n=el(mr(),Wr()),o=Oe.lisere.largeur;for(let r=la;r>0;r--)for(const s of[!1,!0]){let i=0;for(const a of l.obs)if(!(a.dead||Hr(a)||a.gc?.sorte==="fendu"&&a.gc.eclats.length||a.tnS!==void 0&&a.tnS<1||a.tnR||(a.gc?P9(Ex(a)):la)!==r||(!!a.ar||(a.t==="bomb"||a.t==="bombsq")&&Hh(a))!==s)){for(const u of bO(a,l.height))if(!(u.length<6)){i||x.beginPath(),x.moveTo(u[0],u[1]);for(let f=2;f<u.length;f+=2)x.lineTo(u[f],u[f+1]);x.closePath(),i++}}i&&(x.globalAlpha=Oe.lisere.force*t*r/la,x.lineWidth=s?Cx+2*o:2*o,x.strokeStyle=n,x.stroke())}x.globalAlpha=1}function B9(e){if(l.apercu||l.spectateur)return;if(x.globalAlpha=l.injPhase==="blink"?e?1:.2:1,x.fillStyle=J,x.strokeStyle=J,x.lineWidth=1.5,l.injecting&&l.injPhase!=="blink"){x.globalAlpha=1;return}if(uW()||dW()){x.globalAlpha=1;return}const t=l.dlLock?l.dlEchelle:1;if(t<=.01){x.globalAlpha=1;return}if(t<1&&!s2){s2=!0,x.save(),x.translate(l.birdX,l.birdY),x.scale(t,t),x.translate(-l.birdX,-l.birdY),B9(e),x.restore(),s2=!1;return}const n=Dq();if(l.dlBoule>0||n>0){vW(l.dlBoule,n);return}let o=!1;if(l.stunTimer>0)o=Math.floor(l.smokeTimer/6)%2===1;else if(l.slowActive&&l.slowTimer<60){const b=Math.max(2,Math.round(l.slowTimer/5));o=Math.floor(l.smokeTimer/b)%2===1}const r=l.rebuildT>0?1-l.rebuildT/XA:1;if(l.rebuildT>0){x.save(),x.fillStyle=J;for(let b=0;b<11;b++){const w=b*.5712+r*.9,A=(1-r)*(30+b*13%18);x.globalAlpha=Math.min(1,r*1.4)*(1-r)*1.2;const C=2.2+b*7%5*.5;x.save(),x.translate(l.birdX+Math.cos(w)*A,l.birdY+Math.sin(w)*A),x.rotate(w+r*3),L9(0,0,C),x.fill(),x.restore()}x.restore()}x.save(),x.translate(l.birdX,l.birdY);const s=Ql();if(x.rotate(s.rot),x.scale(s.sx,s.sy),l.rebuildT>0){const b=r-1,A=.55+.45*(1+2.70158*b*b*b+1.70158*b*b);x.scale(A,A),x.globalAlpha*=Math.min(1,r*1.9)}const i=ne(),a=l.gcPhase==="montee"?R9(l.gcT,i):0,c=l.gcPhase==="montee"?av(l.gcT,i):0,u=l.gcPremier,f=l.gcT-$e.relais,d=l.gcPhase==="montee"&&u.noirZephyr.size>0,h=d?b=>(u.noirZephyr.get(b)??1/0)<=f:void 0,p=l.gcPhase==="montee"&&u.noirYeux.size>0,m=p?(b,w)=>(u.noirYeux.get(100*b+w)??1/0)<=f:void 0,g=a>oa||d;g&&(x.save(),f1(x,a,0,0,1,h));const y=Fj(s.rot,i);y?(x.beginPath(),VD(s.queue).forEach((b,w)=>{const[A,C]=y(b);w?x.lineTo(A,C):x.moveTo(A,C)}),x.closePath()):lp(x,s.queue),o?x.stroke():x.fill();const v=l.gcPhase==="montee"&&i?R8(l.gcT):0;if(v>.004&&!o){const b=x.globalAlpha;x.globalAlpha=b*v,x.lineWidth=fx,x.strokeStyle=el(mr(),Wr()),x.stroke(),x.globalAlpha=b,x.strokeStyle=J,x.lineWidth=1.5}g&&x.restore();const M=c>oa||p;if(M){x.save();const b=l.gcPhase==="montee"?Kc(l.gcT):0;x9(x,c,Rp(b),qf(b),void 0,m)}if(l.stunTimer>0)x.strokeStyle=J,x.lineWidth=1.2,x.beginPath(),x.moveTo(-.5,-7.5),x.lineTo(4.5,-2.5),x.moveTo(-.5,-2.5),x.lineTo(4.5,-7.5),x.moveTo(-.5,2.5),x.lineTo(4.5,7.5),x.moveTo(-.5,7.5),x.lineTo(4.5,2.5),x.stroke();else{l.rebuildT>0&&(x.globalAlpha*=Math.max(0,(r-.58)/.42));const b=l.cueillette!==null&&Vj(l.cueillette.age),w=l.gcPhase==="montee",A=w?Kc(l.gcT):HL(i);if(b)DJ();else if(A>.01){const C=w?F9(il(l.gcT,i),l.birdX,l.birdY,1,A):pj(...Yh(l.lookX,l.lookY),i),E=y?(L,S)=>{const[P,T]=y([L,S],qn.yeux);return[P-L,T-S]}:void 0;yf(x,Math.max(s.ouv,Math.min(1,A*3)),A*(w?1:Ve.yeux),C,E)}else{const[C,E]=Yh(l.lookX,l.lookY);T9(C,E,s.ouv)}}M&&x.restore(),x.restore(),x.globalAlpha=1}function R9(e,t){return e<Oa?P0(Math.max(0,e-$e.relais),t):P0(e,t)}function av(e,t){return e<Oa?B5(Math.max(0,e-$e.relais),t):B5(e,t)}function uW(){if(l.gcPhase!=="effondrement"&&l.gcPhase!=="entree")return!1;const e=ne(),t={x:l.birdX,y:l.birdY},n=mx(e),o=yx(l.gcT,t,n,e);if(!o)return!1;if(o.alpha<=0)return!0;if(o.croise)return o.roule<1&&i2(o,0,o.alpha*(1-o.roule)),o.roule>0&&i2(o,1,o.alpha*o.roule),!0;const r=l.gcT,s=el(mr(),Wr());v9(x,r,o.x,o.y,o.echelle,l.height,s);const i=Dx(r)>.01;return i2(o,o.roule,o.alpha,R9(r,!1),i),i&&fW(o,t,n),!0}function fW(e,t,n){const o=l.gcT,r=Kc(o),s=Ql(),i=1-e.roule,a=Math.cos(s.rot*i),c=Math.sin(s.rot*i),u=(1+(s.sx-1)*i)*e.echelle,f=(1+(s.sy-1)*i)*e.echelle,d=Rp(r).map(([g,y])=>[e.x+g*u*a-y*f*c,e.y+g*u*c+y*f*a]),h=rJ(t,n,aI()),p=KO(o,{x:e.x,y:e.y,echelle:e.echelle,peur:r},d,h);if(!p)return;const m=av(o,!1);m>=S0||(x.save(),x.globalAlpha=e.alpha,p.forEach((g,y)=>oJ(x,g,y,r,m)),x.restore())}function dW(){if(l.gcPhase!=="retour")return!1;const e=ls(),t={x:l.width/3,y:l.height*.5},n={x:l.birdX,y:l.birdY},o=ne()?EF(e,t,n):LF(e,pJ(l.width,l.height)??t,t,n);return o&&hW(o),!0}function hW(e){const t=Ql();x.save(),x.globalAlpha=e.alpha,x.translate(e.x,e.y);let n=1;if(e.vol)x.rotate(t.rot),x.scale(t.sx,t.sy),lp(x,t.queue);else{const r=e.g;x.rotate(t.rot*r),x.scale(1+(t.sx-1)*r,1+(t.sy-1)*r),x.scale(e.echelle,e.echelle),n=e.echelle,zb(x,e.roule,Kr,t.queue)}x.fillStyle=J,x.fill();const o=e.reserve;if(o){if(o.fil>.002&&(x.globalAlpha=e.alpha*o.fil,x.lineWidth=(o.lisere+2*ye.reserve.filLarg)/n,x.strokeStyle=J,x.stroke()),o.liseA>.002&&o.lisere>.01){x.globalAlpha=e.alpha*o.liseA,x.lineWidth=o.lisere/n;const[r,s,i]=mr();x.strokeStyle=`rgb(${Math.round(r)},${Math.round(s)},${Math.round(i)})`,x.stroke()}x.globalAlpha=e.alpha}if(e.vol){const[r,s]=Yh(l.lookX,l.lookY);T9(r,s,t.ouv)}else yf(x,Math.max(t.ouv,Math.min(1,e.peur*3)),e.peur,[e.regard[0],e.regard[1]]);x.restore()}function i2(e,t,n,o=0,r=!1){if(o>=S0)return;const s=Ql(),i=1-t;x.save(),x.globalAlpha=n,x.translate(e.x,e.y),x.rotate(s.rot*i),x.scale(1+(s.sx-1)*i,1+(s.sy-1)*i),x.scale(e.echelle,e.echelle);const a=o>oa;a&&(x.save(),f1(x,o)),x.fillStyle=J,zb(x,t,Kr,s.queue),x.fill(),e.lisere>.004&&(x.globalAlpha=n*e.lisere,x.lineWidth=fx/e.echelle,x.strokeStyle=el(mr(),Wr()),x.stroke(),x.globalAlpha=n),a&&x.restore();const c=e.croise||!l.gcTube?0:No(l.gcT).entree,u=Kc(l.gcT),f=e.croise?0:av(l.gcT,!1);c<1&&!r&&f<S0&&(x.globalAlpha=n*(1-c),f>oa&&(x.save(),x9(x,f,Rp(u),qf(u))),yf(x,Math.max(s.ouv,Math.min(1,u*3)),u,F9({x:e.sx,y:e.sy},e.x,e.y,e.regard,u)),f>oa&&x.restore()),x.restore(),c>0&&l.gcTube&&(x.save(),x.globalAlpha=n*c,a&&f1(x,o,e.x,e.y,e.echelle),Uk(x,e.x,e.y,Kr*e.echelle,{balle:l.gcTube.balle,w:[0,0,0],contact:{dx:0,dy:1},lisere:el(mr(),Wr()),liseA:e.lisere}),x.restore())}function F9(e,t,n,o,r){const[s,i]=Yh(l.lookX,l.lookY),a=e.x-t,c=e.y-n,u=Math.hypot(a,c)||1;return YL(s,i,a/u*o,c/u*o,r)}function Ld(e){const t=Math.sin(e*127.1+311.7)*43758.5453;return t-Math.floor(t)}const pW=[-2.05,-1.35,-.7,-.05,.6,1.25],mW=[-1.75,-.85,.25],gW=10,yW=8,bW=60;function xW(e,t,n){if(n<=.02)return;const o=l.dlPeurT,r=e+4;x.save(),x.strokeStyle=J,x.lineCap="round",x.lineWidth=1,pW.forEach((s,i)=>{if((Math.floor(o/yW)+i)%2===1)return;const a=13+i%2*1.5;x.globalAlpha=.7*n,x.beginPath(),x.moveTo(r+Math.cos(s)*a,t+Math.sin(s)*a),x.lineTo(r+Math.cos(s)*(a+4),t+Math.sin(s)*(a+4)),x.stroke()}),x.lineWidth=.8,mW.forEach((s,i)=>{const a=bW,c=(o+i*a/3)%a,u=c*30/a,f=9+u*.25,d=r+Math.cos(s)*f,h=t+Math.sin(s)*f+u*u*.03;x.globalAlpha=n*(1-c/a),x.fillStyle=Ie,x.beginPath(),x.moveTo(d,h-3),x.quadraticCurveTo(d+1.6,h-.6,d,h+1.3),x.quadraticCurveTo(d-1.6,h-.6,d,h-3),x.closePath(),x.fill(),x.stroke()}),x.restore()}function vW(e,t){const n=ee.boule,{tasse:o,tour:r,repli:s,yeux:i,rond:a,bond:c,rot:u,sx:f,sy:d}=DB(e),h=t*(1-o),p=l.dlPeurT,m=l.birdX+(Ld(p*1.3)-.5)*2.4*h,g=l.birdY-c+(Ld(p*1.7+9)-.5)*2.4*h,y=Math.floor(p/gW),v=Ld(y)*Math.PI*2,M=.55+.45*Ld(y+71),b=[l.lookX+(Math.cos(v)*M-l.lookX)*h,l.lookY+(Math.sin(v)*M-l.lookY)*h],w=Math.sin(Math.PI*a),A=f*(1+.22*w),C=d*(1-.18*w);if(BB(x,m,g,u,r,l.dlPhase==="teleporte"?-1:1),x.save(),x.translate(m,g),x.scale(A,C),x.rotate(u),x.fillStyle=J,zb(x,s,n),x.fill(),i>.01){x.save(),x.globalAlpha=i;const E=1-.45*s;x.scale(E,E),yf(x,1-o,h,b),x.restore()}x.restore(),xW(m,g,h),a>0&&QV(x,l.birdX,l.birdY,n*(1+.1*w),l.dlRot,a)}function zp(){const{width:e,height:t}=l;if(x.clearRect(0,0,e,t),aJ(e,t),gJ(x,e,t)){q3();return}hJ(x,e,t),QJ(e,t),ZJ(),jJ(),BJ();const n=l.injPhase==="blink"&&Math.floor(l.injT/6)%2===1;n&&(x.globalAlpha=.2),lW();const o=GJ();for(const r of l.obs){if(r.dead||Hr(r))continue;if(r.gc?.sorte==="fendu"&&r.gc.eclats.length){SJ(r);continue}r.gc&&(xu=Ex(r),zc=xu*OC(r),x.globalAlpha=xu);const s=r.tnS!==void 0&&r.tnS<1||!!r.tnR;if(s){const a=$b(r),c=qb(r),u=r.tnS??1;x.save(),x.translate(a,c),x.rotate(r.tnR??0),x.scale(u,u),x.translate(-a,-c)}yy(r);const i=r.bouChaud??0;if(i>0||o&&zJ(r)&&VJ(r)){const a=x.globalAlpha;i>0?(oh=on(i,1),x.globalAlpha=a*i):(oh=o,x.globalAlpha=a*l.bouFond),yy(r),oh=null,x.globalAlpha=a}r.bouFis&&WJ(r),s&&x.restore(),r.gc&&(xu=1,zc=1,x.globalAlpha=1)}x.globalAlpha=1;for(const r of l.eclatsFente)x.globalAlpha=Q(r.life/Ye.eclatVie,0,1),x.fillStyle=J,x.fillRect(r.x-1.2,r.y-1.2,2.4,2.4);x.globalAlpha=1,l.tn&&TJ(l.tn),l.slowActive&&(x.globalAlpha=.06,x.fillStyle=fn(ci),x.fillRect(0,0,e,t),x.globalAlpha=1),l.wipeFlash>0&&(x.fillStyle=`rgba(255,255,255,${l.wipeFlash/6*.85})`,x.fillRect(0,0,e,t)),MJ(l.injPhase==="blink",l.injPhase==="blink"&&Math.floor((l.injT+9)/6)%2!==1),oW(),tW(),nW(),Xz(x),sW(),iW(),x.font="600 13px ui-monospace,SFMono-Regular,Menlo,monospace",x.textAlign="center";for(const r of l.floats)x.globalAlpha=Q(r.life/42,0,1),x.fillStyle=r.col||r6,x.fillText(r.t,r.x,r.y);x.globalAlpha=1,x.textAlign="start",cW();for(const r of l.smoke){if(r.fil!==void 0)continue;const s=(r.r0??3)+(1-r.life/r.maxLife)*(r.gonfle??2),i=r.glycine??0;x.fillStyle=r.porte?ma:r.pouvoir===void 0?jD(i):fn(NC(r.pouvoir));const a=r.bulle?LN(r):1,c=r.life/r.maxLife*a*I6(r.a??cp,i);if(r.bulle){const u=DN(c,s),f=x.createRadialGradient(r.x,r.y,0,r.x,r.y,u.rayon);for(const[d,h]of u.arrets)f.addColorStop(d,_6(i,h));x.globalAlpha=1,x.fillStyle=f,x.beginPath(),x.arc(r.x,r.y,u.rayon,0,7),x.fill();continue}x.globalAlpha=c,x.beginPath(),x.arc(r.x,r.y,s,0,7),x.fill()}aW(l.slowMotes,fn(ci)),$V(x),LJ(),FJ(),RJ(),dI(x,e,t),B9(n),EJ(),UJ(),q3(),eQ(x,e,t),nQ(),RV(),ex(x,Wr()),oQ(x),mJ(x,e,t)}const aw=24,cw=8;function MW(e,t,n,o,r){const s=o*r;let i={x:t/3,y:n/2,champ:-1/0};const a=Se+aw,c=n-Se-aw;for(let u=t*.2;u<=t*.4;u+=cw)for(let f=a;f<=c;f+=cw){let d=1/0;for(const p of e)if(!p.dead&&(d=Math.min(d,wW(p,p.x-s,u,f,n,o)),d<=i.champ))break;const h=-.02*Math.abs(f-n/2);d+h>i.champ&&(i={x:u,y:f,champ:d+h})}return{x:i.x,y:i.y,champ:i.champ}}function wW(e,t,n,o,r,s){if(e.t==="couloir"){let a=1/0;for(const{rect:d}of is({...e,x:t},r))a=Math.min(a,AW(n,o,d));const c=e.cy??0,u=(e.gap??0)/2-Se,f=Math.max(0,Math.abs(o-c)-u);return t>n&&f>0&&(a=Math.min(a,t-n-f/Ws*s)),a}if(e.t==="gate"){const a=e.cy??0,c=(e.gap??0)/2;return Math.min(Math.hypot(n-t,o-a+c),Math.hypot(n-t,o-a-c))-Se}const i=Math.max(e.w??0,e.h??0,2*(e.s??0),16)/2;return Math.hypot(n-t,o-(e.y??0))-i-Se}function AW(e,t,[n,o,r,s]){const i=Math.max(n-e,0,e-r),a=Math.max(o-t,0,t-s);return Math.hypot(i,a)-Se}let Pi=null,lw=null;function $9(){if(Pi)return Pi;const e=k("tawCanvas");return Pi=vb(e,(t,n)=>{l.width=t,l.height=n,l.birdX=Q(l.birdX,Se,t-Se),l.birdY=Q(l.birdY,tn+Se,n-tn-Se)}),vJ(Pi.ctx),l.width=Pi.width,l.height=Pi.height,Pi}const q9=mT(()=>_9());function kW(){const e=HA(),t=e?performance.now():0;zp(),e?.("vol",performance.now()-t)}function ho(){return lw??=vi({step:q9.pas,draw:kW}),lw}const uw=["score","progress","souffle","flightFrames","dureePas","gatesPassed","couloirsPassed","dernierFendu","mult","slowGauge","wipeGauge","relicTimer","braiseTimer","tnTimer","dlTimer","svTimer"];function _9(){if(!l.apercu)return O4();const e=uw.map(n=>l[n]),t=O4();return uw.forEach((n,o)=>{l[n]=e[o]}),t}const CW=40;function LW(e){fv({garderTenue:!0},!0),Vp(),l.apercu=!0,e&&EW(e(l.width,l.height)),ho().start()}function EW({obs:e,allure:t}){l.obs=e.filter(o=>o.x>-80&&o.x<l.width+80),l.currentSpeed=t;let n=-1/0;for(const o of l.obs)n=Math.max(n,o.x+(o.w??0)),o.t==="couloir"&&o.x>l.width-70*t&&(l.couloirCD=70);l.spawnTimer=Math.max(l.spawnTimer,(n-l.width+CW)/t),zp()}function SW(e){if(!l.apercu)return;const t=MW(l.obs,l.width,l.height,l.currentSpeed,e);l.birdX=t.x,l.birdY=t.y}function PW({garderTenue:e=!1}={}){l.apercu&&(l.apercu=!1,G9(),(Js.actif||lv!==null)&&(pf(l,null),HE()),(!e||!m9())&&h9(),uv(),gp())}function cv(e){const t=D("tawPauseBtn");t&&(t.classList.toggle("en-pause",e),t.setAttribute("aria-label",e?"Reprendre":"Pause"))}function I9(){l.injecting||l.apercu||l.phase!=="play"||(l.phase="paused",ho().stop(),Gp(),D("tawPauseOverlay")?.classList.add("on"),cv(!0))}function O9(){l.injecting||l.phase!=="paused"||(l.phase="play",D("tawPauseOverlay")?.classList.remove("on"),cv(!1),ho().start())}function xy(){l.injecting||l.apercu||(l.phase==="play"?I9():l.phase==="paused"&&O9())}function dre(){return l.injecting||l.apercu||l.phase!=="play"?!1:(l.phase="paused",ho().stop(),Gp(),!0)}function hre(){l.phase==="paused"&&(l.phase="play",ho().start())}function pre(){return l.phase!=="paused"||(l.phase="play",_9(),zp(),l.phase!=="play")?!1:l.injecting?(ho().start(),!1):(l.phase="paused",!0)}function mre(e){q9.regler(e)}let lv=null;function gre(e){lv=e}function TW(){l.apercu||nx()&&(l.slowActive=!0,l.slowTimer=Cb,rj())}let sh=0;const DW=["left","top","width","height"];function U9(e){const t=e.offsetParent,n=e.getBoundingClientRect();if(!t||!(n.width>0))return!1;const o=t.getBoundingClientRect();return e.style.left=`${n.left-o.left-t.clientLeft}px`,e.style.top=`${n.top-o.top-t.clientTop}px`,e.style.width=`${n.width}px`,e.style.height=`${n.height}px`,!0}function Q9(e){for(const t of DW)e.style.removeProperty(t)}function p1(){sh&&window.clearTimeout(sh),sh=0;const e=k("tawStage");e.classList.remove("part","revient"),Q9(e)}function BW(){p1();const e=k("tawStage"),t=()=>{p1(),e.classList.remove("show"),Vp()};if(!U9(e))return t();e.classList.add("part");const n=xb(e);if(!(n>1))return t();sh=window.setTimeout(t,n)}let ih=0;function Yu(){ih&&window.clearTimeout(ih),ih=0;const e=k("tawResult");e.classList.remove("part"),Q9(e)}function RW(){Yu();const e=k("tawResult"),t=e.classList.contains("show")&&U9(e);if(e.classList.remove("show"),!t)return!1;e.classList.add("part");const n=xb(e);return n>1?(ih=window.setTimeout(Yu,n),!0):(Yu(),!1)}const N9="distance",j9="duree",fw={libre:"Vol terminé",jour:"Vol du jour"};function FW(){l.phase="over",l.live=!1,ho().stop(),Xx(),Fp(),l.souffle=0;const e=Math.floor(l.score),t=D("tawFilet");if(k("tawScoreFinal").textContent=`Score ${e}`,Js.actif){const n=Js.finir(e);Uo("#tawResult .g-over-title").textContent=fw.jour,t&&(t.textContent=n?`Meilleur du jour : ${e}`:`Meilleur du jour ${Js.resultat().meilleur}`)}else{const n=gm("zephyr",e);gm(N9,l.progress);const o=Math.floor(l.dureePas/Vn);gm(j9,o),mt.noterVol({duree:o,score:e,distance:l.progress}),Uo("#tawResult .g-over-title").textContent=fw.libre,t&&(t.textContent=n?`Nouveau record : ${e}`:`Record ${Ru("zephyr")}`)}BW(),Yu(),k("tawResult").classList.add("show")}function Vp(){D("tawStick")?.classList.remove("on"),D("tawPauseOverlay")?.classList.remove("on")}function uv(){D("tawStick")?.classList.add("on")}function $W(){ho().stop(),jl(),Xx(),Fp(),bb(null),H.jour(!1),l.apercu=!1,l.phase="idle",l.live=!1,Gp(),p1(),Yu(),k("tawStage").classList.remove("show"),k("tawResult").classList.remove("show"),Vp()}function G9(){const e=Js.commencer();bb(e??lv),H.jour(e!==null),cT()}function qW(){bb(null)}function fv({garderTenue:e=!1}={},t=!1){const n=RW();p1();const o=k("tawStage");o.classList.add("show"),o.classList.toggle("revient",n);const r=$9();r.measure(),r.ctx.clearRect(0,0,r.width,r.height),jl(),Xx(),Fp(),t?qW():G9(),DD(),WN(),ZF(),a9(),HE(),l.phase="play",l.live=!0,(!e||!m9())&&h9(),cr("tawScore",0),cr("tawSouffle",0),wf(!1),Xr(),tk(),uv(),D("tawPauseOverlay")?.classList.remove("on"),cv(!1)}function z9(){ho().start()}function V9(e={}){fv(e),z9()}function _W(){const e=k("tawCanvas").getBoundingClientRect();return{x:e.left+l.birdX,y:e.top+l.birdY}}function IW(){Gz(),zp()}function OW(){ho().stop(),l.phase="suspended"}function UW(e,t=0,n=0,o=e){eV(),D("tiScoreSlot")?.classList.remove("on"),a9();const r=o?VA(l.mise,n):0;l.mise=0;const s=Math.floor(l.score);l.score+=r,l.souffle=0,e&&l.defisGagnes++,Xr(),l.relicTimer=ZA,l.invulnTimer=80,l.stunTimer=0,l.rebuildT=0,ap(),Dz(l.birdX,l.birdY,t);const i=Math.round(KA*60);l.tnTimer=Math.max(l.tnTimer,i),l.dlTimer=Math.max(l.dlTimer,i),l.svTimer=Math.max(l.svTimer,i),l.gcA=Math.max(l.gcA,l.flightFrames+i),k("tawStage").classList.add("show"),k("tawResult").classList.remove("show"),uv(),ho().stop();const a=t>0?t:0;let c=!1;const u=()=>{c||(c=!0,l.phase="play",l.live=!0,ho().start())};let f=a<=0,d=!o;const h=()=>{f&&d&&u()};if(a>0&&setTimeout(()=>{f=!0,h()},a),e||(l.mult=1,wf(!1)),!o){mu(0),cr("tawScore",Math.floor(l.score)),Xr(),h();return}l.phase="cashing",l.live=!1;const p=Math.floor(l.score),m=D("tawSouffle");mu(r),m&&st.suivre(m);const g=t>0?Math.max(200,t-aG):1500,y=performance.now(),v=M=>{const b=Math.min(1,Math.max(0,(M-y)/g)),w=1-Math.pow(1-b,3);cr("tawScore",Math.round(s+(p-s)*w));const A=Math.round(r*(1-w));if(st.setValue(A),mu(A),m&&st.suivre(m),b<1){requestAnimationFrame(v);return}cr("tawScore",p),st.setValue(0),mu(0),st.home(()=>{d=!0,h()})};requestAnimationFrame(v)}let dw=!1;function QW(){if(dw)return;dw=!0,$9(),J8({onDeath:FW,onRelicCaptured:Jz,onStake:(t,n,o)=>{Vp(),st.start(t,n),requestAnimationFrame(()=>st.toEl("tiScoreSlot")),n>1?st.porterFerveur(o9(t,n)):st.setMult(o)}}),yV({togglePause:xy,activateSlow:TW,fireTirage:cV}),k("tawAgainBtn").addEventListener("click",()=>V9());const e=k("tawStage");e.addEventListener("animationend",t=>{t.target===e&&e.classList.remove("revient")}),D("tawPauseBtn")?.addEventListener("click",t=>{t.preventDefault(),xy()}),D("tawPauseOverlay")?.addEventListener("click",t=>{t.target instanceof Element&&t.target.closest("#tawPauseHome")||(t.preventDefault(),O9())}),Mb(()=>{l.phase==="play"&&I9()}),gp()}function NW(e){l.gaugesHeld=e}const _t={install:QW,start:V9,preparer:fv,envol:z9,placeDeDepart:_W,apercu:LW,choisirDepart:SW,finApercu:PW,stop:$W,suspend:OW,togglePause:xy,resumeFromInjection:UW,arreterSpectateur:jl,holdGauges:NW,nameInfo:lV,hideName:IW,features:W8};function Ln(e){return e.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9]/g,"")}function vy(e,t){const n=e.length,o=t.length;if(!n)return o;if(!o)return n;let r=new Array(o+1),s=new Array(o+1);for(let i=0;i<=o;i++)r[i]=i;for(let i=1;i<=n;i++){s[0]=i;for(let c=1;c<=o;c++){const u=r[c-1]+(e[i-1]===t[c-1]?0:1),f=r[c]+1,d=s[c-1]+1;s[c]=Math.min(u,f,d)}const a=r;r=s,s=a}return r[o]}function jW(e,t,n){return n?!!(Ln(e)===n||t.some(o=>Ln(o)===n)||n.length>=4&&(vy(n,Ln(e))<=2||t.some(o=>{const r=Ln(o);return r.length>=4&&vy(n,r)<=2}))):!1}function GW(e){try{const t=new Intl.Segmenter("fr",{granularity:"grapheme"});return Array.from(t.segment(e),n=>n.segment)}catch{return Array.from(e)}}function J9(e){return e&&e.charAt(0).toUpperCase()+e.slice(1)}const zW=5,VW=[{at:3,label:"EN SÉRIE"},{at:5,label:"IMPARABLE"},{at:8,label:"INTOUCHABLE"},{at:12,label:"COMBO MAX"}];function Ci(e){return Math.max(1,Math.min(zW,e|0))}function JW(e,t){e&&(t!=null&&(e.textContent=String(t)),pa(e,"juice-pop"))}function WW(e,t,n){if(!e||!t)return;const o=e.getBoundingClientRect(),r=document.createElement("div");r.className=n?`juice-float ${n}`:"juice-float",r.textContent=t,r.style.left=`${o.left+o.width/2}px`,r.style.top=`${o.top+2}px`,document.body.appendChild(r),setTimeout(()=>r.remove(),820)}function dv(e){return e?.querySelector(":scope > .juice-combo")??null}function Qf(e,t,n=!1){if(!e)return;let o=dv(e);if(!t||t<=1){if(o){o.classList.add("out");const s=o;setTimeout(()=>s.remove(),240)}return}o||(o=document.createElement("span"),o.className="juice-combo",e.appendChild(o)),o.classList.remove("out","warn","brk");const r=Ci(t);o.dataset.tier=String(r>=5?4:r>=4?3:r>=2?2:1),o.textContent="",o.append("✦",Object.assign(document.createElement("b"),{textContent:`×${r}`})),pa(o,"bump"),n&&pa(o,"shake")}function W9(e,t){dv(e)?.classList.toggle("warn",t)}function ja(e){const t=dv(e);t&&(t.classList.add("brk"),setTimeout(()=>t.remove(),360))}function HW(e){if(H.active||!e)return;const t=document.createElement("div");t.className="juice-stamp",t.textContent=e,document.body.appendChild(t),setTimeout(()=>t.remove(),1100)}function Ga(e){const t=e.combo??0,n=Ci(t);if(e.scoreEl&&e.scoreValue!=null&&JW(e.scoreEl,e.scoreValue),e.host&&Qf(e.host,t,e.perfect??!1),H.active)return;const o=e.anchor??e.scoreEl??null;let r="";e.gain&&(r=`+${e.gain}`),t>1&&(r=`${r?`${r} `:""}✦×${n}`);const s=e.tone??(e.perfect||n>=4?"good":"");r&&WW(o,r,s);const i=VW.find(a=>a.at===t);i&&HW(i.label)}let a2=null;function H9(){return a2??=yb(()=>import("./drapeaux-CPi3PctS.js"),[],import.meta.url).then(e=>JSON.parse(e.default),e=>{throw a2=null,e}),a2}const YW=`[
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
]`,XW=`{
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
}`,KW=`{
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
`,Ko=JSON.parse(YW),ZW=JSON.parse(XW),eH=JSON.parse(KW);function Y9(e){return ZW[e]??null}function tH(e){return eH[e]??null}function vu(e){return e!==""&&e!=="—"}function nH(e){return vu(e)?e.split(" et "):[]}const hw={film:"ecran",série:"ecran","Jeu vidéo":"jeu","Personnage de dessin animé":"personnage"};function oH(e,t){return hw[e.kind]===hw[t.kind]}function pw(e,t){return Ln(e.title)===t||e.accepted.some(n=>Ln(n)===t)}function rH(e,t,n){return jW(e.title,e.accepted,t)?pw(e,t)?!0:!n.some(o=>o!==e&&pw(o,t)):!1}function za(e,t){k(e).addEventListener("click",()=>{H.active||t()})}const m1=new Set;function X9(e){return m1.add(e),()=>m1.delete(e)}function yre(e){for(const t of m1)e?t.figer():t.rendre()}function bre(){for(const e of[...m1])e.ecouler()}function Nf({fillId:e,duration:t,onExpire:n}){let o=0,r=0,s=0,i=!1,a=!1;function c(h){if(e){const p=D(e);p&&(p.style.width=`${h*100}%`)}H.showTime(h)}function u(){const h=Date.now()-r,p=Math.max(0,1-h/t);if(c(p),p<=0){f(),n();return}o=requestAnimationFrame(u)}function f(){o&&cancelAnimationFrame(o),o=0,i=!1,s=0}const d={start(h){f(),h&&(r=Date.now(),s=0,i=!0,c(1),o=requestAnimationFrame(u))},stop:f,pause(){!i||s||(s=Date.now(),o&&cancelAnimationFrame(o),o=0)},resume(){!i||!s||(r+=Date.now()-s,s=0,o=requestAnimationFrame(u))},remaining(){if(!i)return 1;const h=s||Date.now();return Math.max(0,1-(h-r)/t)}};return X9({figer(){!i||s||(d.pause(),a=!0)},rendre(){a&&(a=!1,d.resume())},ecouler(){i&&(a=!1,c(0),f(),n())}}),d}const c2=[["A","Z","E","R","T","Y","U","I","O","P"],["Q","S","D","F","G","H","J","K","L","M"]],sH=["1","2","3","4","5","6","7","8","9","0"],iH=["W","X","C","V","B","N","'","-"],hv="⌫",mw="123",aH="ABC";function cH(e,t){return t===hv?e.slice(0,-1):t===" "?e.length&&!e.endsWith(" ")?`${e} `:e:e+t.toLowerCase()}function oc(e,t){const n=document.createElement("button");return n.type="button",n.className=t?`g-touche ${t}`:"g-touche",n.dataset.k=e,n.textContent=e===" "?"espace":e,e===hv&&n.setAttribute("aria-label","Effacer"),n}function Ed(e){const t=document.createElement("div");t.className="g-rangee";for(const n of e)t.appendChild(n);return t}function K9(e,t){const n=Ed(c2[0].map(c=>oc(c))),o=oc(mw,"large");e.append(n,Ed(c2[1].map(c=>oc(c))),Ed([...iH.map(c=>oc(c)),oc(hv,"large")]),Ed([o,oc(" ","espace")]));let r=!1;const s=()=>{r=!r;const c=r?sH:c2[0];Array.from(n.children).forEach((u,f)=>{const d=c[f];u.dataset.k=d,u.textContent=d}),o.textContent=r?aH:mw};e.addEventListener("click",c=>{const u=c.target?.closest(".g-touche");if(!u||t.disabled)return;if(u===o){s();return}const f=u.dataset.k;if(f==null)return;const d=cH(t.value,f);d!==t.value&&(t.value=d,t.dispatchEvent(new Event("input",{bubbles:!0})))});const i=window.matchMedia(mf),a=()=>{t.readOnly=i.matches,i.matches?t.setAttribute("inputmode","none"):t.removeAttribute("inputmode")};a(),i.addEventListener?.("change",a)}const lH="(orientation: landscape) and (max-height: 500px)",ur={duree:620,retour:520,ecart:.45,flou:2.5,pigment:.2,listePart:240},Z9=42,uH=24,Vc=e=>Math.min(1,Math.max(0,e)),My=e=>e*e*(3-2*e),eS=e=>1-(1-e)**3;function Hi(e,t,n){const o=Math.sin(e*12.9898+t*78.233+n*37.719)*43758.5453;return o-Math.floor(o)}function tS(){return matchMedia("(prefers-reduced-motion: reduce)").matches}function nS(){return matchMedia(lH).matches}function fH(e,t,n,o=ur.ecart){const r=Math.max(.2,1-o),s=n>1?(1-r)/(n-1):0;return Vc((e-t*s)/r)}function dH(e,t){const n=o=>{const r=e[o];return Math.hypot(t-r.x,Z9-r.y)};return e.map((o,r)=>r).sort((o,r)=>n(o)-n(r))}function oS(e){return e.filter(t=>t.rayon>0).map(t=>`radial-gradient(circle ${t.rayon.toFixed(1)}px at ${t.x.toFixed(1)}px ${t.y.toFixed(1)}px, rgb(0 0 0 / 0%), rgb(0 0 0 / 20%) 50%, rgb(0 0 0 / 75%) 80%, #000)`).join(", ")}function rS(e,t){e.setProperty("-webkit-mask-image",t),e.setProperty("mask-image",t),e.setProperty("-webkit-mask-composite","source-in"),e.setProperty("mask-composite","intersect"),e.setProperty("mask-clip","no-clip")}function pv(e){for(const t of["-webkit-mask-image","mask-image","-webkit-mask-composite","mask-composite","mask-clip"])e.removeProperty(t)}function hH(e){return e.attributeName==="style"&&e.target instanceof Element&&e.target.hasAttribute("data-eau")}function sS(e){let t=0,n=0,o=!1;const r=()=>{if(o){if(t>0){e.ecrire(t);return}n===0&&(e.rendre(),o=!1)}},s=c=>{t=n>t?Math.min(n,t+c/ur.duree):Math.max(n,t-c/ur.retour)},i=vi({step(){return s(1e3/Vn),t!==n},draw:r}),a=c=>{n=c,tS()?(t=c,i.stop(),r()):t!==n&&i.start()};return{ouvrir(){nS()&&(o||(e.poser(),o=!0),a(1))},fermer(){o&&a(0)},oublier(){i.stop(),t=0,n=0,r()},enCours:()=>o,retourRestant:()=>o?Math.ceil(t*ur.retour):0,pas(c){s(c),r()}}}function pH(e,t,n){const o=Math.max(3,Math.round(t/12));return Array.from({length:o},(r,s)=>({x:Hi(e,s,1)*t,y:Hi(e,s,2)*n,rayon:n*.5+Hi(e,s,4)*n*.45,retard:Hi(e,s,3)*.32}))}function mH(e,t){const{style:n}=e.el;if(t<=0){iS(e),e.el.dataset.eau="";return}if(n.setProperty("transition","none"),n.opacity=(1-My(Vc((t-.6)/.38))).toFixed(3),e.eau.style.opacity=(ur.pigment*Math.sin(Math.PI*t)).toFixed(3),t>=1){n.removeProperty("filter"),pv(n);return}n.filter=`blur(${(My(Vc(t*1.7))*ur.flou).toFixed(2)}px)`,rS(n,oS(e.taches.map(o=>({x:o.x,y:o.y,rayon:o.rayon*eS(Vc((t-o.retard)/.62))}))))}function iS(e){const{style:t}=e.el;t.removeProperty("transition"),t.removeProperty("opacity"),t.removeProperty("filter"),pv(t),e.eau.style.opacity="0",delete e.el.dataset.eau}function aS(e,t){let n=[];return sS({poser(){const o=e(),r=t(),s=r.map(i=>({x:i.offsetLeft+i.offsetWidth/2,y:i.offsetTop+i.offsetHeight/2}));n=dH(s,o.clientWidth).map(i=>{const a=r[i],c=s[i],u=document.createElement("i");u.className="eau-tache",u.dataset.eau="";const f=a.offsetWidth*.62+10,d=a.offsetHeight*.9+10;return u.style.left=`${c.x-f}px`,u.style.top=`${c.y-d}px`,u.style.width=`${f*2}px`,u.style.height=`${d*2}px`,u.style.opacity="0",o.appendChild(u),a.dataset.eau="",{el:a,eau:u,taches:pH(i,a.offsetWidth,a.offsetHeight)}})},ecrire(o){n.forEach((r,s)=>mH(r,fH(o,s,n.length)))},rendre(){for(const o of n)iS(o),o.eau.remove();n=[]}})}function gH(e,t,n=uH){const[o,r,s,i]=e,a=Math.max(s,i)/7,c=[];for(let f=0;f*a<i;f++)for(let d=0;d*a<s;d++){const h=o+(d+.3+Hi(f,d,7)*.4)*a,p=r+(f+.3+Hi(f,d,8)*.4)*a;t(h,p)&&c.push({x:h,y:p,i:c.length})}if(!c.length)return[{x:o+s/2,y:r+i/2,i:0}];const u=Math.ceil(c.length/n);return c.filter((f,d)=>d%u===0)}function yH(e){if(typeof Path2D!="function")return()=>!0;const t=document.createElement("canvas").getContext("2d");if(!t)return()=>!0;const n=new Path2D(e);return(o,r)=>t.isPointInPath(n,o,r)}function bH(e,t){let n=null,o=[];return sS({poser(){n=e();const r=t(),s=n?.querySelector("path")?.getAttribute("d");if(!n||!r||!s)return;const i=(n.getAttribute("viewBox")??"").split(/\s+/).map(Number),[a=0,c=0,u=1]=i,f=n.clientWidth||n.getBoundingClientRect().width,d=f/u,h=Math.max(r[2],r[3])/7*d,p=gH(r,yH(s)).map(v=>({...v,px:(v.x-a)*d,py:(v.y-c)*d})),m=p.map(v=>Math.hypot(f-v.px,Z9-v.py)),g=Math.min(...m),y=Math.max(1,Math.max(...m)-g);o=p.map((v,M)=>({x:v.px,y:v.py,rayon:h*(.9+Hi(v.i,M,9)*.7),d:(m[M]-g)/y})),n.dataset.eau=""},ecrire(r){if(!n)return;const s=Math.max(.2,1-ur.ecart);n.style.opacity=(1-My(Vc((r-.68)/.3))).toFixed(3),n.style.setProperty("--eau",`${(ur.pigment*160*Math.sin(Math.PI*r)).toFixed(1)}%`),rS(n.style,oS(o.map(i=>({x:i.x,y:i.y,rayon:i.rayon*eS(Vc((r-i.d*ur.ecart)/s))}))))},rendre(){n&&(n.style.removeProperty("opacity"),n.style.removeProperty("--eau"),pv(n.style),delete n.dataset.eau),n=null,o=[]}})}const g1=new WeakMap;function cS(e){const t=g1.get(e);t!==void 0&&clearTimeout(t),g1.delete(e)}function lS(e){cS(e),e.classList.remove("part"),e.classList.toggle("arrive",!e.classList.contains("show")),e.classList.add("show")}function Jp(e,t=!1){cS(e);const n=e.classList.contains("show");if(e.classList.remove("show","arrive"),t||!n||!nS()||tS()){e.classList.remove("part"),oe(e);return}e.classList.add("part"),g1.set(e,setTimeout(()=>{g1.delete(e),e.classList.remove("part"),oe(e)},ur.listePart))}const xH={marge:10,ecart:16,ecartMin:4,candidats:40,essais:900,voisins:3,lointain:2.5};function vH(e,t,n,o=Math.random){const r=xH,s=[],i=(u,f,d,h,p)=>s.every(m=>u+d+p<=m.x||m.x+m.w+p<=u||f+h+p<=m.y||m.y+m.h+p<=f),a=(u,f,d,h)=>{let p=0;for(const m of s){const g=Math.max(0,Math.min(u+d,m.x+m.w)-Math.max(u,m.x)),y=Math.max(0,Math.min(f+h,m.y+m.h)-Math.max(f,m.y));p+=g*y}return p},c=(u,f,d)=>{let h=1/0;for(const p of s){const m=Math.hypot(u+d.w/2-(p.x+p.w/2),f+d.h/2-(p.y+p.h/2)),g=Math.abs(p.rang-d.rang)<=r.voisins?1:r.lointain;h=Math.min(h,m*g)}return h};return e.map(u=>{let f=null,d=-1/0,h=0,p=r.ecart;for(let m=1;m<=r.essais&&h<r.candidats;m++){m%150===0&&!f&&(p=Math.max(r.ecartMin,p-3));const g=r.marge+o()*Math.max(1,t-u.w-2*r.marge),y=r.marge+o()*Math.max(1,n-u.h-2*r.marge);if(!i(g,y,u.w,u.h,p))continue;h++;const v=c(g,y,u);v>d&&(d=v,f={x:g,y})}if(!f){const m=Math.max(12,(t-u.w-2*r.marge)/6),g=Math.max(12,(n-u.h-2*r.marge)/6);let y=1/0;f={x:r.marge,y:r.marge};e:for(let v=r.marge;v<=n-u.h-r.marge;v+=g)for(let M=r.marge;M<=t-u.w-r.marge;M+=m){if(i(M,v,u.w,u.h,r.ecartMin)){f={x:M,y:v};break e}const b=a(M,v,u.w,u.h);b<y&&(y=b,f={x:M,y:v})}}return s.push({...f,w:u.w,h:u.h,rang:u.rang}),f})}const Sd=2e4,uS=45e3,gw=4e3,yw=.45,MH=2400,wH=2600,AH=3800,kH=2e3,CH=2400,LH=[0,.2,.4,.55,.7];let Wp=!1,Bi=[],Go=null,Xu=0,Or=0,Gn=!1,Ku=0,Cr=0,Zu=3,y1=0,Bo=!1,rr=0,b1=!0,mv=0,ze=!1,zs=[],x1=0,Ls=0,wy=[],Hp=[],J0=0,Es=[];const v1=new Set,Sa=aS(()=>k("stage"),()=>Es.filter(e=>e.el.classList.contains("in")).map(e=>e.el));function EH(e){return e==="info"?2200+Math.random()*1400:2600+Math.random()*1400}function SH(){const e=ze?LH[Math.min(4,Math.max(0,H.level-1))]:Math.min(1,mv/8);return{cap:yw-(yw-.2)*e,start:gw+(8e3-gw)*e,flashMul:1-.35*e,finalWin:5e3-2e3*e}}function PH(){if(ze){const t=Ko.filter(n=>n.tier===H.level);return xh("pixele",t.length?t:Ko,n=>n.title)}Bi.length||(Bi=Qt(Ko.map((t,n)=>n)));let e=Bi.pop();return Go&&Ko[e].title===Go.title&&Bi.length&&(Bi.unshift(e),e=Bi.pop()),Ko[e]}function TH(e){const t=k("stage"),n=s=>s==="emoji"?1:2,o=e.map((s,i)=>({token:s,i})).sort((s,i)=>n(s.token.kind)-n(i.token.kind)),r=vH(o.map(({token:s,i})=>({w:s.el.offsetWidth,h:s.el.offsetHeight,rang:i})),t.clientWidth,t.clientHeight);o.forEach(({token:s},i)=>{const a=r[i];s.el.style.left=`${a.x}px`,s.el.style.top=`${a.y}px`})}const DH=/[a-z0-9\u00c0-\u024f]/i;function fS(e){return DH.test(e)}function BH(e){const t=[...e].map(fS),n=t.map((i,a)=>i?a:-1).filter(i=>i>=0),o=i=>i===0||!t[i-1],r=n.filter(o),s=Qt(n.filter(i=>!o(i)));return r.concat(s)}function RH(e,t){return t>0&&e>=t?1:0}function FH(e){wy=[...e].map(n=>({ch:n,letter:fS(n)})),Hp=BH(e),J0=0;const t=k("amask");t.style.setProperty("--mask-n",String(wy.length)),t.classList.remove("rate")}function Ay(){const e=new Set(Hp.slice(0,J0)),t=k("amask");oe(t),wy.forEach((n,o)=>{const r=document.createElement("span");n.letter?e.has(o)?(r.className="on",r.textContent=n.ch):(r.className="off",r.textContent="·"):n.ch===" "?r.className="sp":(r.className="off",r.textContent=n.ch),t.appendChild(r)})}function $H(e,t){Array.from(e.querySelectorAll(".flap")).forEach((o,r)=>{let s=0;const i=10+r*5,a=setInterval(()=>{s++,s>=i?(o.textContent=t[r]??"",clearInterval(a),v1.delete(a)):o.textContent=String(Math.floor(Math.random()*10))},60);v1.add(a)})}function dS(e,t){Array.from(e.querySelectorAll(".flap")).forEach((n,o)=>{n.textContent=t[o]??""})}function gv(){for(const e of v1)clearInterval(e);v1.clear()}function qH(e){const t=document.createElement("span");t.className="flag";const n=tH(e);return n?(t.innerHTML=n,t):(H9().then(o=>{const r=o[e];if(!r){t.remove();return}const s=document.createElement("img");s.alt="",s.src=`data:image/svg+xml;charset=utf-8,${encodeURIComponent(r)}`,t.append(s)},()=>t.remove()),t)}function _H(e){const t=document.createElement("div");if(t.className=`tok ${e.kind}`,e.kind==="pal")for(const n of e.val){const o=document.createElement("span");o.style.background=n,t.appendChild(o)}else if(e.kind==="year")for(let n=0;n<e.val.length;n++){const o=document.createElement("span");o.className="flap",o.textContent="0",t.appendChild(o)}else if(e.kind==="motif")t.innerHTML=Y9(e.val)??"";else if(e.kind==="pays")t.append(...nH(e.val).map(qH),e.val);else{const n=e.val;t.textContent=e.kind==="info"||e.kind==="studio"?J9(n):n}return t}function e0(){Go=PH();const e=Go;cancelAnimationFrame(Or),Gn=!0,k("result").textContent="",k("result").className="result";const t=k("answer");t.value="",t.disabled=!1,k("go").disabled=!1,k("go").textContent="Valider",Pa(),Sa.oublier(),t.focus(),FH(e.title),Ay();const n=GW(e.rebus),o=[e.genre,e.director,e.actor,e.composer,e.keyword].filter(vu),r=[];n.forEach((y,v)=>{const M=n.length>1?MH*Math.pow(v/(n.length-1),1.7):0;r.push({kind:"emoji",val:y,at:M})}),r.push({kind:"pal",val:e.palette,at:wH}),vu(e.year)&&r.push({kind:"year",val:e.year,at:AH}),vu(e.studio)&&r.push({kind:"studio",val:e.studio,at:kH}),Y9(e.title)&&r.push({kind:"motif",val:e.title,at:CH}),vu(e.country)&&r.push({kind:"pays",val:e.country,at:0});for(const y of o)r.push({kind:"info",val:y,at:0});const s=900,i=Sd-6e3,a=Qt(r);a.forEach((y,v)=>{y.at=Math.round(s+(i-s)*(a.length>1?v/(a.length-1):0))}),gv();const c=k("stage");oe(c),Es=[{kind:"categorie",val:J9(e.kind),at:0},...a].map(y=>{const v=_H(y);return c.appendChild(v),{...y,shown:!1,gone:!1,hideAt:0,el:v}}),TH(Es);const f=SH(),d=ze?0:Math.floor(Hp.length*f.cap);let h=!1;Xu=performance.now();let p=0,m=Xu;const g=y=>{if(Ls){m=y,Or=requestAnimationFrame(g);return}const v=y-Xu,M=Math.min(1,v/Sd),b=Sa.enCours();b||(p+=y-m),m=y;let w=0;ze?w=hS(y):k("timebar").style.width=`${100-M*100}%`;const A=k("score").parentElement;if(W9(A,Gn&&(ze?w:M)>.82&&Cr>=2),!b)if(v>=Sd-f.finalWin){if(!h){h=!0;for(const L of Es)L.shown=!0,L.gone=!1,L.el.classList.add("in"),L.kind==="year"&&dS(L.el,L.val)}}else for(const L of Es)!L.shown&&p>=L.at&&(L.shown=!0,L.el.classList.add("in"),L.hideAt=p+EH(L.kind)*f.flashMul,L.kind==="year"&&$H(L.el,L.val)),L.shown&&!L.gone&&p>=L.hideAt&&(L.gone=!0,L.el.classList.remove("in"));const C=p-f.start,E=ze?RH(Es.filter(L=>L.shown).length,Es.length):C<=0?0:Math.min(d,Math.floor(d*Math.min(1,C/(Sd-f.start))));if(E>J0&&(J0=E,Ay()),ze?w>=1:M>=1){pl(!1);return}Gn&&(Or=requestAnimationFrame(g))};Or=requestAnimationFrame(g)}function hS(e){const t=Math.min(1,(e-x1)/uS);return k("timebar").style.width=`${100-t*100}%`,H.showTime(1-t),t}function pS(e){!Ls&&hS(e)>=1||(Or=requestAnimationFrame(pS))}function bw(){if(rr=0,ze&&H.ecoule){Bo=!0,k("go").disabled=!0,Ly();return}e0()}function pl(e){if(!Go)return;const t=Go;Gn=!1,cancelAnimationFrame(Or);const n=e&&Sa.enCours();Pa(e);const o=e?0:Sa.retourRestant();H.signaler(e?"manche-gagnee":"manche-ratee",e?null:k("answer")),e&&(mt.reconnaitre("pixele",t.title),mt.mesurer("pixele",Math.round(performance.now()-Xu)));const r=k("score").parentElement;W9(r,!1);let s=!1;const i=k("answer");i.disabled=!0,e&&(i.value=""),k("go").disabled=e||ze,e||(k("go").textContent="Suivant"),gv();for(const a of n?[]:Es)a.shown=!0,a.gone=!1,a.el.classList.add("in"),a.kind==="year"&&dS(a.el,a.val);if(J0=Hp.length,Ay(),k("amask").classList.toggle("rate",!e),ze||(k("timebar").style.width="0%"),e){Cr++;const c=100*(ze?1:Ci(Cr));Ku+=c,mv++,Cr>y1&&(y1=Cr),Ga({scoreEl:k("score"),scoreValue:Ku,gain:c,host:r,combo:Cr,perfect:!0}),k("result").className="result bad",oe(k("result")),ze&&(zs.push(!0),Cy(),zr(zs)&&(Bo=!0,k("go").disabled=!0,Ly())),Bo||(rr=setTimeout(bw,o+Aa))}else Cr=0,ja(r),Zu--,us("aLives",Zu,ze?Dt:3),k("result").className="result bad",oe(k("result")),ze?(zs.push(!1),Cy(),s=zr(zs)||H.ecoule,s||(rr=setTimeout(bw,o+Zr))):s=Zu<=0;k("score").textContent=String(Ku),k("streak").textContent=String(Cr),ze&&!Bo&&!s&&(Or=requestAnimationFrame(pS)),s&&(Bo=!0,k("go").disabled=!0,rr=setTimeout(()=>{rr=0,Ly()},o+Zr))}function ky(e){if(!Gn||!Go)return;const t=Ln(e);if(t){if(rH(Go,t,Ko)){pl(!0);return}pl(!1)}}let ti=[],wo=-1;function Pa(e=!1){Jp(k("sug")),ti=[],wo=-1,e||Sa.fermer()}function mS(){const e=k("sug");oe(e),ti.forEach((t,n)=>{const o=document.createElement("div");o.dataset.i=String(n),o.style.setProperty("--n",String(n)),n===wo&&(o.className="hi"),o.textContent=t.title,e.appendChild(o)})}function IH(){const e=Ln(k("answer").value),t=Go;if(!Gn||!t||e.length<1){Pa();return}if(ti=Ko.filter(n=>oH(n,t)&&Ln(n.title).includes(e)).slice(0,6),!ti.length){Pa();return}wo=-1,mS(),lS(k("sug")),Sa.ouvrir()}function xw(e){const t=ti[e];t&&(k("answer").value=t.title,Pa(!0),ky(t.title))}function Cy(){const e=D("aRemain");if(!e)return;if(!ze){e.style.display="none";return}const t=_a(zs);e.textContent=Ia(t),e.style.display="",H.showDiamonds(t)}function Ly(){Bo=!0,Gn=!1,cancelAnimationFrame(Or),k("go").disabled=!0,k("answer").disabled=!0;const e=ze&&!H.ecoule&&Bl(zs);Qa("aOver",e);const t=k("aOverSub");oe(t),ze?(H.report(e),k("aOverScore").textContent=`${zs.filter(Boolean).length} / ${xi}`,t.style.display="none"):(k("aOverScore").textContent=`Score ${Ku}`,t.style.display="",t.append(`Série max ${y1}`)),ze||k("aPlay").classList.add("aend"),k("aOver").classList.add("show")}function gS(){rr&&clearTimeout(rr),rr=0}function yS(){gS(),ze=H.active,zs=[],Ku=0,Cr=0,mv=0,Zu=ze?Dt:3,y1=0,Bo=!1,k("score").textContent="0",k("streak").textContent="0",Qf(k("score").parentElement,0),us("aLives",Zu,ze?Dt:3),k("aOver").classList.remove("show"),k("aPlay").classList.remove("aend"),k("go").disabled=!1,k("answer").disabled=!1,Bi=[],Gn=!1,k("result").textContent="",k("result").className="result",Cy()}function Ey(){Wp=!0,yS(),b1=!1,k("aIntro").classList.remove("show"),k("aPlay").style.display="",x1=performance.now(),e0()}function OH(){Wp=!0,b1=!0,yS(),k("aPlay").style.display="none",k("aIntro").classList.add("show")}function UH(){gS(),Wp=!1,Gn=!1,cancelAnimationFrame(Or),gv(),Pa(),Jp(k("sug"),!0),Sa.oublier(),k("aOver").classList.remove("show"),k("aPlay").classList.remove("aend")}let vw=!1;function QH(){if(vw)return;vw=!0;const e=k("answer");e.addEventListener("input",IH),K9(k("aClavier"),e),k("sug").addEventListener("click",t=>{const n=t.target?.closest("div");n&&xw(Number(n.dataset.i))}),k("go").addEventListener("click",()=>{Bo||b1||rr||(Gn?e.value.trim()?ky(e.value):pl(!1):e0())}),k("aGoBtn").addEventListener("click",Ey),za("aOverAgain",Ey),Jo(t=>{if(!Wp)return!1;if(rr)return t.key==="Enter";if(Bo)return t.key==="Enter"?(t.preventDefault(),D("aOverAgain")?.click(),!0):!1;if(b1)return!1;const n=k("sug").classList.contains("show");return n&&(t.key==="ArrowDown"||t.key==="ArrowUp")?(t.preventDefault(),wo+=t.key==="ArrowDown"?1:-1,wo<0&&(wo=ti.length-1),wo>=ti.length&&(wo=0),e.value=ti[wo].title,mS(),!0):t.key==="Escape"?(Pa(),!0):t.key!=="Enter"?!1:n&&wo>=0?(t.preventDefault(),xw(wo),!0):Gn?(e.value.trim()?ky(e.value):e0(),!0):(e0(),!0)},{section:"game",allowWhileTyping:!0})}function NH(){Bo||!Gn||!Go||pl(!1)}function jH(){Bo||!Gn||!Go||pl(!0)}X9({figer(){ze&&!Ls&&(Ls=performance.now())},rendre(){if(!Ls)return;const e=performance.now()-Ls;Ls=0,Xu+=e,x1+=e},ecouler(){if(!ze)return;Ls=0,x1=performance.now()-uS-1}});const GH={key:"pixele",section:"game",hudSelector:".g-bande > .foot",againButtonId:"aOverAgain",open:OH,stop:UH,begin:Ey,passer:NH,reussir:jH},jf=[{name:"Rouge",jeton:"--remi-rouge"},{name:"Orange",jeton:"--remi-orange"},{name:"Jaune",jeton:"--remi-jaune"},{name:"Vert",jeton:"--remi-vert"},{name:"Cyan",jeton:"--remi-cyan"},{name:"Bleu",jeton:"--remi-bleu"},{name:"Lavande",jeton:"--remi-lavande"},{name:"Violet",jeton:"--remi-violet"},{name:"Rose",jeton:"--remi-rose"},{name:"Marron",jeton:"--remi-marron"}],zH=jf.length,yv=3,bS=[[2,2,1e3],[2,2,1e3],[3,3,1e3],[3,3,1e3],[4,2,2e3],[4,2,2e3],[5,3,3e3],[5,3,3e3],[6,3,3e3],[6,3,3e3],[7,4,4e3],[7,4,4e3],[8,4,4e3],[8,4,4e3]],Sy=bS.length,VH=[[2,4,4],[5,6,6],[7,8,8],[8,9,9],[9,10,10]],Mw={2:"min(208px,58vw)",3:"min(270px,74vw)",4:"min(320px,86vw)"},JH=4e4;let Mu=0,Yi=1,M1=yv,ji=0,it=!1,Vs=[],_o=2,Rs=2,ua=[],ns=[],Ro=0,at="idle",xS=0;const w1=new Set;function bv(e,t){const n=setTimeout(()=>{w1.delete(n),e()},t);w1.add(n)}function Gl(){for(const e of w1)clearTimeout(e);w1.clear()}const Yp=Nf({fillId:"mtimeFill",duration:JH,onExpire:()=>{!it||at==="over"||Dy(!1)}}),vS=e=>bS[Math.min(e,Sy)-1];function WH(e){const t=vS(e)[2];return e<=Sy?t:Math.max(2e3,Math.round(t*Math.pow(.92,e-Sy)))}const ww=e=>25*e;function HH(e){const t=H.level,n=VH[t-1][Math.min(2,Math.max(0,e))],o=n<=4?2:n<=9?3:4;return[n,o,1e3*(t+1)]}function YH(e){return sp([...Array(jf.length).keys()]).slice(0,e)}const l2=e=>`var(${jf[e].jeton})`;function Py(){const e=k("mhud");oe(e);const t=_a(Vs);if(it){const o=document.createElement("span");o.className="a-remain",o.style.margin="0",o.textContent=Ia(t),e.appendChild(o)}const n=document.createElement("span");n.className="g-lives",n.id="mLives",e.appendChild(n),us("mLives",M1,it?Dt:yv),it&&H.showDiamonds(t)}function XH(){const e=k("mgrid");oe(e),e.style.gridTemplateColumns=`repeat(${Rs},1fr)`,e.style.width=Mw[Rs]??Mw[4];for(let t=0;t<_o;t++){const n=document.createElement("div");n.className="m-cell";const o=document.createElement("span");o.className="m-mark",n.appendChild(o),n.addEventListener("click",()=>{at==="recall"&&(Ro=t,pi())}),e.appendChild(n)}}function pi(){Array.from(k("mgrid").children).forEach((t,n)=>{t.classList.remove("m-cur","m-right","m-wrong");const o=t.querySelector(".m-mark");if(o&&(o.textContent=""),at==="observe"){t.style.backgroundColor=l2(ua[n]);return}if(at==="reveal"){t.style.backgroundColor=l2(ua[n]),ns[n]===ua[n]?(t.classList.add("m-right"),o&&(o.textContent="✓")):(t.classList.add("m-wrong"),o&&(o.textContent="✕"));return}const r=ns[n];t.style.backgroundColor=r>=0?l2(r):"transparent",at==="recall"&&n===Ro&&t.classList.add("m-cur")})}function KH(){const e=k("mswatches");oe(e),jf.forEach((t,n)=>{const o=document.createElement("button");o.type="button",o.className="m-sw",o.setAttribute("aria-label",t.name);const r=document.createElement("span");r.className="m-dot",r.style.backgroundColor=`var(${t.jeton})`,o.append(r),o.addEventListener("click",()=>AS(n)),e.appendChild(o)})}function MS(e){for(const t of zn("#mswatches button"))t.disabled=e}function Ty(){Gl();const e=it?HH(Math.min(Vs.length,2)):vS(Yi);_o=Math.min(e[0],zH),Rs=e[1],ua=YH(_o),ns=new Array(_o).fill(-1),Ro=0,at="idle",XH(),Py(),pi(),k("mrecall").classList.add("hidden"),k("mresult").classList.remove("show"),k("mstartBtn").classList.add("hidden"),oe(k("mbanner")),bv(wS,950)}function wS(){if(k("mstartBtn").classList.add("hidden"),at="observe",xS=performance.now(),pi(),oe(k("mbanner")),it){const e=k("mstartBtn");e.textContent="Masquer",e.classList.remove("hidden");return}bv(Xp,WH(Yi))}function Aw(){at==="observe"&&(k("mstartBtn").classList.add("hidden"),Xp())}function Xp(){at="recall",ns=new Array(_o).fill(-1),Ro=0,k("mrecall").classList.remove("hidden"),k("mvalidBtn").disabled=!1,MS(!1),oe(k("mbanner")),pi()}function AS(e){at==="recall"&&(ns[Ro]=e,Ro=Math.min(_o-1,Ro+1),pi())}function A1(){if(at!=="recall")return;at="reveal",k("mvalidBtn").disabled=!0,MS(!0);let e=0;for(let r=0;r<_o;r++)ns[r]===ua[r]&&e++;pi();const t=e===_o;t&&mt.mesurer("memoire",Math.round(performance.now()-xS));const n=ua.findIndex((r,s)=>ns[s]!==r);H.signaler(t?"manche-gagnee":"manche-ratee",t?null:k("mgrid").children[n]??null);const o=k("mhud");if(t){Mu++;const r=ww(Yi)*e*(it?1:Ci(Mu));ji+=r,k("mtotal").textContent=String(ji),Ga({scoreEl:k("mtotal"),scoreValue:ji,gain:r,host:o,combo:Mu,perfect:!0})}else Mu=0,ji+=ww(Yi)*e,k("mtotal").textContent=String(ji),ja(o),M1--,Py();if(it&&(Vs.push(t),Py()),!t){const r=k("mbanner");oe(r);const s=document.createElement("b");s.textContent=`${e}/${_o}`,r.append(s," cases")}it&&zr(Vs)&&Yp.pause(),bv(()=>{if(it){if(zr(Vs)){Dy(Bl(Vs));return}Yi++,Ty();return}if(M1<=0){Dy(!1);return}t&&Yi++,Ty()},t?Aa:Zr)}function Dy(e){Gl(),Yp.stop(),at="over",it||(k("mrecall").classList.add("hidden"),k("mstartBtn").classList.add("hidden"),oe(k("mbanner"))),Qa("mresult",e),it?(H.report(e),k("mgain").textContent=`${Vs.filter(Boolean).length} / ${xi}`):k("mgain").textContent=`Total ${ji} points`,k("mroundName").textContent="",it||k("mPlay").classList.add("mend"),k("mresult").classList.add("show")}function kS(){Gl(),it=H.active,Vs=[],Yi=it?5:1,M1=it?Dt:yv,ji=0,Mu=0,Qf(k("mhud"),0),k("mtotal").textContent="0",k("mPlay").classList.remove("mend"),k("mPlay").classList.toggle("mdefi",it),k("mresult").classList.remove("show"),KH(),k("mswatches").classList.remove("hidden"),Ty(),Yp.start(it)}function ZH(){k("mPlay").style.display="none",k("mTotalWrap").style.display="none",k("mIntro").classList.add("show")}function eY(){Gl(),Yp.stop(),at="idle",k("mrecall").classList.add("hidden");const e=k("mswatches");e.classList.add("hidden"),oe(e),k("mresult").classList.remove("show"),k("mPlay").classList.remove("mend")}function CS(){k("mIntro").classList.remove("show"),k("mPlay").style.display="",kS()}let kw=!1;function tY(){kw||(kw=!0,k("mstartBtn").addEventListener("click",()=>{it?Aw():wS()}),k("mvalidBtn").addEventListener("click",A1),za("mnextBtn",kS),k("mGoBtn").addEventListener("click",CS),Jo(e=>{if(it&&at==="observe"&&e.key==="Enter")return e.preventDefault(),e.stopPropagation(),Aw(),!0;if(at!=="recall")return!1;const t=e.key;if(t==="ArrowUp"||t==="ArrowDown"||t==="ArrowLeft"||t==="ArrowRight"){e.preventDefault();const n=Math.ceil(_o/Rs);let o=Math.floor(Ro/Rs),r=Ro%Rs;t==="ArrowUp"&&(o=Math.max(0,o-1)),t==="ArrowDown"&&(o=Math.min(n-1,o+1)),t==="ArrowLeft"&&(r=Math.max(0,r-1)),t==="ArrowRight"&&(r=Math.min(Rs-1,r+1));const s=o*Rs+r;return s<_o&&(Ro=s),pi(),!0}if(t==="Enter")return e.preventDefault(),A1(),!0;if(t==="Backspace")return e.preventDefault(),ns[Ro]=-1,pi(),!0;if(/^[0-9]$/.test(t)){const n=t==="0"?10:Number(t);return n<=jf.length&&(e.preventDefault(),AS(n-1)),!0}return!1},{section:"memoire"}))}function nY(){!it||at==="over"||at==="reveal"||(Gl(),k("mstartBtn").classList.add("hidden"),at!=="recall"&&Xp(),A1())}function oY(){!it||at==="over"||at==="reveal"||(Gl(),k("mstartBtn").classList.add("hidden"),at!=="recall"&&Xp(),ns=[...ua],A1())}const rY={key:"memoire",section:"memoire",hudSelector:".m-hud",againButtonId:"mnextBtn",open:ZH,stop:eY,begin:CS,passer:nY,reussir:oY};let u2=null;function LS(){return u2??=yb(()=>import("./countries-D8TvlVlT.js"),[],import.meta.url).then(e=>JSON.parse(e.default),e=>{throw u2=null,e}),u2}function sY(e){const t=new Map;for(const n of e){const o=t.get(n.tier);o?o.push(n):t.set(n.tier,[n])}return t}const iY=1.5,aY=1.04;function cY(e){const[t,n,o,r]=e,s=xv(e);return`${t+o/2-s/2} ${n+r/2-s/2} ${s} ${s}`}function xv(e){const[,,t,n]=e;return Math.max(Math.sqrt(t*n)*iY,Math.max(t,n)*aY)}const lY=.1,uY=.1,Cw=new WeakMap;function ES(e){let t=Cw.get(e);return t||(t=fY(e.d),Cw.set(e,t)),t}function fY(e){const t=dY(e);if(t.length===0)return{d:e,vb:[0,0,0,0]};const n=Math.max(...t.map(c=>c.aire)),o=t.filter(c=>c.aire>=n*lY),r=Lw(o.map(c=>c.boite)),s=mY(r),i=xv(r)*uY,a=t.filter(c=>o.includes(c)||gY(c.boite,s)||yY(c.boite,r)<=i);return{d:a.map(c=>c.d).join(" "),vb:Lw(a.map(c=>c.boite))}}function dY(e){const t=[],n=/-?(?:\d+\.?\d*|\.\d+)(?:e[-+]?\d+)?/gi;let o=0,r=0;for(const s of e.split(/(?=m)/i)){const i=(s.match(n)??[]).map(Number);if(i.length<2)continue;const a=s.startsWith("M");let c=(a?0:o)+(i[0]??0),u=(a?0:r)+(i[1]??0);o=c,r=u;const f=[[c,u]];for(let p=2;p+1<i.length;p+=2)c+=i[p]??0,u+=i[p+1]??0,f.push([c,u]);const d=i.slice(2).join(" "),h=/z\s*$/i.test(s);h||(o=c,r=u),t.push({d:`M${f[0]?.[0]},${f[0]?.[1]}${d?` l${d}`:""}${h?"z":""}`,boite:pY(f),aire:hY(f)})}return t}function hY(e){let t=0;for(let n=0;n<e.length;n++){const[o,r]=e[n]??[0,0],[s,i]=e[(n+1)%e.length]??[0,0];t+=o*i-s*r}return Math.abs(t/2)}function pY(e){const t=e.map(s=>s[0]),n=e.map(s=>s[1]),o=Math.min(...t),r=Math.min(...n);return[o,r,Math.max(...t)-o,Math.max(...n)-r]}function Lw(e){const t=Math.min(...e.map(s=>s[0])),n=Math.min(...e.map(s=>s[1])),o=Math.max(...e.map(s=>s[0]+s[2])),r=Math.max(...e.map(s=>s[1]+s[3]));return[t,n,o-t,r-n]}function mY(e){const[t,n,o,r]=e,s=xv(e);return[t+o/2-s/2,n+r/2-s/2,s,s]}function gY(e,t){return e[0]>=t[0]&&e[1]>=t[1]&&e[0]+e[2]<=t[0]+t[2]&&e[1]+e[3]<=t[1]+t[3]}function yY(e,t){const n=Math.max(0,t[0]-(e[0]+e[2]),e[0]-(t[0]+t[2])),o=Math.max(0,t[1]-(e[1]+e[3]),e[1]-(t[1]+t[3]));return Math.hypot(n,o)}const SS=["contour","drapeau","capitale"],PS=new Set(["Algérie","Andorre","Brésil","Djibouti","Guatemala","Guinée-Bissau","Koweït","Luxembourg","Mexique","Monaco","Panama","République dominicaine","Saint-Marin","Salvador","Sao Tomé-et-Principe","Singapour","Tunisie","Vatican"]),bY=new Set(["Indonésie","Monaco","Nicaragua","Paraguay","République dominicaine","Roumanie","Salvador","Tchad"]);function xY(e){return SS.filter(t=>!(t==="capitale"&&PS.has(e.fr))&&!(t==="drapeau"&&bY.has(e.fr)))}function vY(){const e=new URLSearchParams(location.search).get("forme");return SS.find(t=>t===e)??null}function MY(e,t=Be){const n=xY(e),o=vY();return o&&n.includes(o)?o:n[Math.min(n.length-1,Math.floor(t()*n.length))]}function wY(e,t){const n=[["continent",e.cont],["hémisphère",e.hemi==="N"?"Nord":"Sud"]];if(t==="capitale")return n;const o=["capitale",`commence par « ${e.cap.charAt(0)} »`];return PS.has(e.fr)?[...n,o]:[...n,o,["capitale",e.cap]]}const Ew=2,AY=4;function kY(e,t,n){const o=Ln(e);if(!o)return null;const r=t.find(c=>Ln(c.fr)===o);if(r)return r;if(o.length<AY)return null;const s=c=>vy(o,Ln(c.fr));if(n&&s(n)<=Ew)return n;let i=null,a=Ew+1;for(const c of t){const u=s(c);u<a&&(i=c,a=u)}return i}const vv=[1e3,750,500,300,150],CY=45e3,Sw="http://www.w3.org/2000/svg";let wu=0,rn=null,Nr=0,an=!1,ml=0,t0=0,Mv=[],Pw=null,gl=3,Xi=0,uo=!1,De=!1,Ta=[],gr=!1,TS=0,so=[],k1=new Map,DS={},By=0;const C1=new Set;function L1(e,t){const n=setTimeout(()=>{C1.delete(n),e()},t);C1.add(n)}function BS(){for(const e of C1)clearTimeout(e);C1.clear()}const wv=Nf({fillId:"ctimeFill",duration:CY,onExpire:()=>LY()});function LY(){!De||uo||!rn||(an=!0,uo=!0,k("canswer").disabled=!0,k("cgo").disabled=!0,mi(),Av(rn.fr,!0,!0),ja(Uo("#carte .g-hud")),L1(()=>{gr||Zp()},Zr))}function Ry(){return Uo("#carte .g-hud")}function Kp(){k("cHudTotal").textContent=String(ml),k("ctotal").textContent=String(ml),us("cLives",gl,De?Dt:3)}function RS(){const e=D("cRemain");if(!e)return;if(!De){e.style.display="none",e.textContent="";return}const t=_a(Ta);e.textContent=Ia(t),e.style.display="block",H.showDiamonds(t)}function EY(e){return kY(e,so,rn)}function Av(e,t,n=!1){const o=k("cmask");oe(o),o.classList.toggle("rate",n),o.style.setProperty("--mask-n",String([...e].length));for(const r of e){const s=document.createElement("span");r===" "?s.className="sp":/[a-zA-ZÀ-ɏ]/.test(r)?t?(s.className="on",s.textContent=r):(s.className="off",s.textContent="·"):(s.className="off",s.textContent=r),o.appendChild(s)}}let Fr=[],Ao=-1,FS=null;const Gf=bH(()=>k("cshape").querySelector("svg"),()=>FS),zf=aS(()=>k("cshape"),()=>Array.from(k("cshape").querySelectorAll(".c-drapeau, .c-capitale")));function mi(e=!1){Jp(k("csug")),Fr=[],Ao=-1,!e&&(Gf.fermer(),zf.fermer())}function $S(){const e=k("csug");oe(e),Fr.forEach((t,n)=>{const o=document.createElement("div");o.dataset.i=String(n),o.style.setProperty("--n",String(n)),n===Ao&&(o.className="hi"),o.textContent=t.fr,e.appendChild(o)})}function SY(){const e=Ln(k("canswer").value);if(!De||an||e.length<1){mi();return}if(Fr=so.filter(t=>Ln(t.fr).includes(e)).slice(0,6),!Fr.length){mi();return}Ao=-1,$S(),lS(k("csug")),Gf.ouvrir(),zf.ouvrir()}function au(e){if(!De||an)return;const t=EY(e);t&&kv(t===rn)}function kv(e){mi(e),an=!0;const t=k("canswer");t.disabled=!0,e&&(t.value=""),k("cgo").disabled=!0,e?S1(!0,vv[Nr]):(gl--,Kp(),S1(!1,0))}function PY(){const e=k1.get(H.level)??[];return xh("carte",e.length?e:so,t=>t.fr)}function qS(){const e=k("cstages");oe(e);for(let o=0;o<5;o++){const r=document.createElement("i");o<=Nr&&(r.className="on"),e.appendChild(r)}const t=k("chint");oe(t);const n=document.createElement("b");n.textContent=String(vv[Nr]),t.append(n," pts en jeu")}function TY(e){const t=Mv[e];if(!t)return;const n=document.createElement("div");n.className="c-clue";const o=document.createElement("span");o.className="k",o.textContent=t[0];const r=document.createElement("span");r.className="v",r.textContent=t[1],n.append(o,r),k("cclues").appendChild(n),requestAnimationFrame(()=>n.classList.add("in"))}function Tw(e){const t=k("cchoices");oe(t);for(const n of e){const o=document.createElement("button");o.type="button",o.className="c-choice",o.textContent=n.fr,o.addEventListener("click",()=>qY(n,o)),t.appendChild(o)}}function DY(){if(!rn)return;const e=rn;if(De){const o=k1.get(e.tier)??[];let r=Qt(o.filter(s=>s!==e)).slice(0,3);if(r.length<3){const s=Qt(so.filter(i=>i!==e&&!r.includes(i))).slice(0,3-r.length);r=r.concat(s)}Tw(Qt([e,...r]));return}const t=Xi<=6?4:Xi<=9?5:6;let n;if(Xi<=3)n=Qt((k1.get(e.tier)??[]).filter(o=>o!==e));else{let o=Qt(so.filter(r=>r!==e&&r.cont===e.cont));if(Xi>=10){const r=o.filter(s=>s.hemi===e.hemi);r.length>=t-1&&(o=r)}n=o.concat(Qt(so.filter(r=>r!==e&&!o.includes(r))))}n.length<t-1&&(n=n.concat(Qt(so.filter(o=>o!==e&&!n.includes(o))))),Tw(Qt([e,...n.slice(0,t-1)]))}function BY(e){const t=ES(e),[n,o,r,s]=t.vb;FS=t.vb;let i;if(De)i=cY(t.vb);else{const f=Math.max(r,s)*1.28;i=`${n+r/2-f/2} ${o+s/2-f/2} ${f} ${f}`}const a=k("cshape");oe(a);const c=document.createElementNS(Sw,"svg");c.setAttribute("viewBox",i),c.setAttribute("preserveAspectRatio","xMidYMid meet"),c.setAttribute("role","img"),c.setAttribute("aria-label","Silhouette du pays à reconnaître");const u=document.createElementNS(Sw,"path");u.setAttribute("d",t.d),c.appendChild(u),a.appendChild(c)}function RY(e){const t=k("cshape");oe(t);const n=document.createElement("img");n.className="c-drapeau",n.alt="Drapeau du pays à reconnaître",n.src=`data:image/svg+xml;charset=utf-8,${encodeURIComponent(DS[e.fr]??"")}`,t.appendChild(n)}function FY(e){const t=k("cshape");oe(t);const n=document.createElement("div");n.className="c-capitale";const o=document.createElement("span");o.className="c-capitale-nom",o.textContent=e.cap;const r=e.cap.split(/[\s-]+/).map(s=>[...s].length);o.style.setProperty("--cap-n",String(Math.max(...r))),n.append(o),t.appendChild(n)}function $Y(e,t){Gf.oublier(),zf.oublier(),t==="drapeau"?RY(e):t==="capitale"?FY(e):BY(e)}function _S(){const e=k("cmoreBtn").parentElement;e&&(e.style.visibility=t0<Mv.length?"":"hidden")}function E1(){if(an=!1,Nr=0,t0=0,Xi++,De)rn=PY();else do rn=jT(so);while(so.length>1&&rn.fr===Pw);const e=rn;Pw=e.fr;const t=MY(e);if(Mv=wY(e,t),$Y(e,t),TS=performance.now(),oe(k("cclues")),qS(),De){Av(e.fr,!1),mi(),oe(k("cchoices"));const o=k("canswer");o.value="",o.disabled=!1,k("cgo").disabled=!1,L1(()=>{!gr&&De&&!an&&o.focus()},60)}else DY();k("cresult").classList.remove("show");const n=k("cmoreBtn").parentElement;n&&(n.style.display=""),_S(),k("cnextBtn").textContent="Suivant",Kp()}function IS(){if(!(Nr>=4)){for(Nr++,qS();t0<Nr;)TY(t0),t0++;_S()}}function qY(e,t){if(!an){if(e===rn){an=!0,t.classList.add("right");for(const n of Array.from(k("cchoices").children))n!==t&&n.classList.add("dim"),n.disabled=!0;S1(!0,vv[Nr]);return}t.classList.add("wrong"),t.disabled=!0,gl--,Kp(),gl<=0||Nr>=4?(an=!0,S1(!1,0)):IS()}}function S1(e,t){if(!rn)return;const n=rn,o=e?0:Math.max(Gf.retourRestant(),zf.retourRestant());if(H.signaler(e?"manche-gagnee":"manche-ratee"),e&&(mt.reconnaitre("carte",n.fr),mt.mesurer("carte",Math.round(performance.now()-TS))),!De&&!e){const i=k("cmoreBtn").parentElement;i&&(i.style.display="none")}if(De&&Av(n.fr,!0,!e),!e&&!De)for(const i of Array.from(k("cchoices").children))i.textContent===n.fr&&i.classList.add("right"),i.disabled=!0;let r=t;if(e?De||(wu++,r=t*Ci(wu)):wu=0,ml+=r,Kp(),e?Ga({scoreEl:k("cHudTotal"),scoreValue:ml,gain:r,host:Ry(),combo:De?0:wu,perfect:!0}):ja(Ry()),De){Ta.push(e),RS(),uo=zr(Ta),L1(()=>{gr||(uo?Zp():E1())},o+(e?Aa:Zr));return}if(e){L1(()=>{gr||E1()},o+Aa);return}k("cverdict").textContent="raté",k("canswerName").textContent=n.fr,k("canswerName").classList.add(yI);const s=k("cgain");oe(s),s.className="pts",gl<=0&&(uo=!0,k("cnextBtn").textContent="Voir le score"),k("cresult").classList.add("show")}function Zp(){wv.stop(),BS(),De||k("cresult").classList.remove("show");const e=De&&!H.ecoule&&Bl(Ta);Qa("cOver",e),De?(H.report(e),k("cOverScore").textContent=`${Ta.filter(Boolean).length} / ${xi}`,oe(k("cOverSub"))):(k("cOverScore").textContent=`Total ${ml} points`,k("cOverSub").textContent=`${Xi} pays affrontés`),k("cOver").classList.add("show")}function Fy(){De=H.active,Ta=[],gr=!1,gl=De?Dt:3,ml=0,Xi=0,uo=!1,wu=0,k("cOver").classList.remove("show"),k("cPlay").classList.toggle("cdefi",De),k("cTotalWrap").style.display=De?"none":"",mi();const e=k("canswer");e.value="",e.disabled=!1,k("cgo").disabled=!1,oe(k("cmask")),RS(),Qf(Ry(),0),E1(),wv.start(De)}function OS(){return Promise.all([LS(),H9()]).then(([e,t])=>{so.length||(so=e,k1=sY(e),DS=t)})}function US(){if(k("cIntro").classList.remove("show"),k("cPlay").style.display="",k("cTotalWrap").style.display="",so.length){Fy();return}const e=++By;De=H.active,Ta=[],rn=null,uo=!1,gr=!1,an=!0,OS().then(()=>{e===By&&!gr&&!uo&&Fy()},()=>{})}function _Y(){k("cPlay").style.display="none",k("cTotalWrap").style.display="none",k("cIntro").classList.add("show")}function IY(){an=!0,gr=!0,By++,mi(),Jp(k("csug"),!0),Gf.oublier(),zf.oublier(),wv.stop(),BS(),k("cOver").classList.remove("show"),k("cresult").classList.remove("show")}let Dw=!1;function OY(){if(Dw)return;Dw=!0;const e=k("canswer");e.addEventListener("input",SY),K9(k("cClavier"),e),e.addEventListener("keydown",t=>{const n=t.key==="Enter"||t.key==="Go"||t.key==="Done",o=k("csug").classList.contains("show");if(o&&(t.key==="ArrowDown"||t.key==="ArrowUp")){t.preventDefault(),t.stopPropagation(),Ao+=t.key==="ArrowDown"?1:-1,Ao<0&&(Ao=Fr.length-1),Ao>=Fr.length&&(Ao=0),e.value=Fr[Ao].fr,$S();return}if(t.key==="Escape"){mi(),t.stopPropagation();return}if(n&&(t.preventDefault(),t.stopPropagation(),!(!De||gr||an))){if(o&&Ao>=0){const r=Fr[Ao];e.value=r.fr,au(r.fr);return}au(e.value)}},!0),k("csug").addEventListener("click",t=>{const n=t.target?.closest("div");if(!n)return;const o=Fr[Number(n.dataset.i)];o&&(e.value=o.fr,au(o.fr))}),k("cgo").addEventListener("click",()=>{De&&au(e.value)}),k("cmoreBtn").addEventListener("click",()=>{an||IS()}),k("cnextBtn").addEventListener("click",()=>{uo?Zp():E1()}),za("cOverAgain",Fy),k("cGoBtn").addEventListener("click",US),Jo(t=>t.key!=="Enter"?!1:k("cOver").classList.contains("show")?(t.preventDefault(),k("cOverAgain").click(),!0):!De||gr||an||t.target===e?!1:(t.preventDefault(),t.stopPropagation(),e.focus(),au(e.value),!0),{section:"carte",allowWhileTyping:!0})}function UY(){if(!(!De||uo)){if(!rn){uo=!0,Zp();return}an||kv(!1)}}function QY(){!De||uo||!rn||an||kv(!0)}const NY={key:"carte",section:"carte",hudSelector:".g-hud",againButtonId:"cOverAgain",open:_Y,stop:IY,begin:US,passer:UY,reussir:QY},n0=[{name:"Rouge",jeton:"--arcane-rouge"},{name:"Bleu",jeton:"--arcane-bleu"},{name:"Vert",jeton:"--arcane-vert"},{name:"Jaune",jeton:"--arcane-jaune"},{name:"Violet",jeton:"--arcane-violet"},{name:"Orange",jeton:"--arcane-orange"},{name:"Rose",jeton:"--arcane-rose"}],QS=e=>`var(${e.jeton})`,NS=[{len:3,colors:4,repeats:!1,tries:5},{len:4,colors:5,repeats:!1,tries:6},{len:4,colors:6,repeats:!1,tries:6},{len:5,colors:6,repeats:!1,tries:7},{len:6,colors:7,repeats:!1,tries:9}];NS.map(e=>e.tries);const jS=[{len:3,colors:5,repeats:!1,tries:6},{len:4,colors:5,repeats:!1,tries:7},{len:4,colors:6,repeats:!1,tries:7},{len:5,colors:6,repeats:!1,tries:8},{len:5,colors:7,repeats:!1,tries:9}],jY=75e3;let Au=0,P1=0,T1=0,Pt=3,gi=5,fa=6,$y=!1,D1=[],Fo=[],Un=[],Pn=!1,yl=0,em=!1,Cn=0,B1=3,os=!1,St=!1,da=!1;const Bw=e=>Be()*e|0,tm=Nf({fillId:"ktimeFill",duration:jY,onExpire:()=>{!St||os||(Pn=!0,da=!1,os=!0,ja(Uo("#code .g-hud")),Cv(),Ev())}});function Cv(){const e=D("kRemain");if(!e)return;if(!St){e.style.display="none",e.textContent="";return}const t=_a(os?[da]:[],1);e.textContent=Ia(t),e.style.display="",H.showDiamonds(t)}function qy(){k("kHudTotal").textContent=String(yl),k("ktotal").textContent=String(yl);const e=D("kHudTotalWrap"),t=D("kLives");if(St){e&&(e.style.display="none"),t&&(t.style.display="none");return}e&&(e.style.display=""),t&&(t.style.display=""),us("kLives",B1,3)}function GY(){if($y)return Array.from({length:Pt},()=>Bw(gi));const e=Array.from({length:gi},(t,n)=>n);for(let t=e.length-1;t>0;t--){const n=Bw(t+1),o=e[t];e[t]=e[n],e[n]=o}return e.slice(0,Pt)}function zY(e){let t=0;const n=new Array(n0.length).fill(0),o=new Array(n0.length).fill(0);for(let s=0;s<Pt;s++)e[s]===D1[s]?t++:(n[D1[s]]++,o[e[s]]++);let r=0;for(let s=0;s<n0.length;s++)r+=Math.min(n[s],o[s]);return{ex:t,co:r}}function W0(e,t){const n=document.createElement("div");if(n.className=t?`k-peg ${t}`:"k-peg",e!=null&&e>=0){const o=n0[e];n.style.backgroundColor=QS(o),n.setAttribute("aria-label",o.name)}return n}function VY(e,t){const n=document.createElement("div");n.className="k-fb";const o=[];for(let r=0;r<e;r++)o.push("ex");for(let r=0;r<t;r++)o.push("co");for(;o.length<Pt;)o.push("");for(const r of o){const s=document.createElement("i");r&&(s.className=r),n.appendChild(s)}return n.setAttribute("aria-label",`${e} bien placé, ${t} mal placé`),n}function JY(){return Pt<=3?38:Pt===4?36:Pt===5?34:30}function WY(){return Pt<=4?10:9}function Rw(e){for(let t=0;t<Pt;t++){const n=Un[t],o=n!=null?W0(n):W0(-1,"slot");t===Cn&&o.classList.add("sel"),o.addEventListener("click",()=>{Pn||(Cn=t,Vf())}),e.appendChild(o)}}function Vf(){const e=k("kboard");oe(e),St?(e.style.setProperty("--kpeg",`${JY()}px`),e.style.setProperty("--kgap",`${WY()}px`)):(e.style.removeProperty("--kpeg"),e.style.removeProperty("--kgap"));const t=k("kPlayArea");t.style.setProperty("--k-rangs",String(fa)),t.style.setProperty("--k-long",String(Pt)),t.style.setProperty("--k-couleurs",String(gi));for(let o=0;o<fa;o++){const r=document.createElement("div");r.className="k-row";const s=document.createElement("div");s.className="k-num",s.textContent=String(o+1),r.appendChild(s);const i=document.createElement("div");if(i.className="k-pegs",o<Fo.length){const a=Fo[o];r.classList.add("done");for(const c of a.g)i.appendChild(W0(c));r.appendChild(i),r.appendChild(VY(a.fb.ex,a.fb.co))}else if(o===Fo.length&&!Pn)r.classList.add("active"),Rw(i),r.appendChild(i);else{for(let a=0;a<Pt;a++)i.appendChild(W0(-1,"empty"));r.appendChild(i)}e.appendChild(r)}const n=k("kcur");if(oe(n),!Pn&&Fo.length<fa){const o=document.createElement("div");o.className="k-pegs",Rw(o),n.appendChild(o)}k("kokBtn").disabled=Pn||Un.includes(null)||Un.length!==Pt}function HY(){const e=k("kpalette");oe(e);for(let t=0;t<gi;t++){const n=n0[t],o=document.createElement("button");o.type="button",o.className="k-sw",o.style.backgroundColor=QS(n),o.title=n.name,o.setAttribute("aria-label",n.name),o.addEventListener("click",()=>GS(t)),e.appendChild(o)}}function Fw(){for(let e=0;e<Pt;e++)if(Un[e]==null)return e;return-1}function GS(e){if(Pn||e>=gi||((Cn<0||Cn>=Pt)&&(Cn=Fw()),Cn<0))return;Un[Cn]=e;const t=Fw();t>=0&&(Cn=t),Vf()}function $w(){if(!Pn){if(Un[Cn]!=null)Un[Cn]=null;else for(let e=Cn-1;e>=0;e--)if(Un[e]!=null){Un[e]=null,Cn=e;break}Vf()}}function qw(){if(Pn||Un.includes(null))return;const e=Un.map(o=>o),t=zY(e);Fo.push({g:e,fb:t});const n=t.ex===Pt;Un=new Array(Pt).fill(null),Cn=0,(n||Fo.length>=fa)&&Lv(n),Vf()}function zS(){const e=St?NS[Math.min(4,Math.max(0,H.level-1))]:jS[P1];Pt=e.len,gi=e.colors,fa=e.tries,$y=e.repeats,!St&&T1>0&&(fa=Math.max(7,fa-T1)),D1=GY(),Fo=[],Un=new Array(Pt).fill(null),Cn=0,Pn=!1,k("kresult").classList.remove("show"),k("kplay").style.display="",k("knextBtn").textContent="Suivant";const t=k("kbanner");if(oe(t),!St){const n=document.createElement("b");n.textContent=String(Pt);const o=document.createElement("b");o.textContent=String(gi),t.append(n," cases · ",o,$y?" couleurs · répétitions":" couleurs · sans répétition")}HY(),Vf(),tm.start(St)}function Lv(e){tm.stop(),Pn=!0,H.signaler(e?"manche-gagnee":"manche-ratee",null,Dt),e&&mt.mesurer("code",Fo.length),St||(k("kplay").style.display="none");let t=e?Math.max(100,1e3-(Fo.length-1)*120):0;e?(Au++,t*=St?1:Ci(Au)):Au=0,yl+=t,qy();const n=Uo("#code .g-hud");if(e?Ga({scoreEl:k("kHudTotal"),scoreValue:yl,gain:t,host:n,combo:St?0:Au,perfect:!0}):ja(n),St){da=e,os=!0,Cv(),Ev();return}k("kverdict").textContent=e?`résolu en ${Fo.length} essai${Fo.length>1?"s":""}`:"perdu";const o=k("kcodeReveal");oe(o);for(const s of D1)o.appendChild(W0(s));const r=k("kgain");r.textContent=e?`+ ${t} points`:"le code est révélé",r.className=e?"pts win":"pts",e||(B1--,qy()),e&&(P1<jS.length-1?P1++:T1++),B1<=0&&(os=!0,k("knextBtn").textContent="Voir le score"),k("kresult").classList.add("show")}function Ev(){tm.stop(),St||k("kresult").classList.remove("show"),Qa("kOver",da),St?(H.report(da),k("kOverScore").textContent=`${da?1:0} / 1`,k("kOverSub").textContent=""):(k("kOverScore").textContent=`Total ${yl} points`,k("kOverSub").textContent=""),k("kOver").classList.add("show")}function VS(){St=H.active,da=!1,P1=0,T1=0,yl=0,B1=3,os=!1,em=!0,Au=0,k("kPlayArea").classList.toggle("kdefi",St),k("kOver").classList.remove("show"),Qf(Uo("#code .g-hud"),0),Cv(),qy(),zS()}function JS(){k("kIntro").classList.remove("show"),k("kPlayArea").style.display="",VS(),k("kTotalWrap").style.display=St?"none":""}function YY(){em=!1;const e=k("kPlayArea");e.style.display="none",k("kTotalWrap").style.display="none",k("kIntro").classList.add("show")}function XY(){em=!1,Pn=!0,tm.stop(),k("kOver").classList.remove("show"),k("kresult").classList.remove("show")}let _w=!1;function KY(){_w||(_w=!0,k("keraseBtn").addEventListener("click",$w),k("kokBtn").addEventListener("click",qw),k("knextBtn").addEventListener("click",()=>{os?Ev():zS()}),za("kOverAgain",VS),k("kGoBtn").addEventListener("click",JS),Jo(e=>!em||Pn?!1:e.key>="1"&&e.key<="9"&&Number(e.key)<=gi?(GS(Number(e.key)-1),!0):e.key==="Backspace"?(e.preventDefault(),$w(),!0):e.key==="Enter"?(qw(),!0):!1,{section:"code"}))}function ZY(){!St||Pn||os||Lv(!1)}function eX(){!St||Pn||os||Lv(!0)}const tX={key:"code",section:"code",hudSelector:".g-hud",againButtonId:"kOverAgain",open:YY,stop:XY,begin:JS,passer:ZY,reussir:eX},nX=["+","−","×","÷"],oX=3,f2=["calcul","voles","symboles"],Sv=[{addMax:20,termeMin:3,tableMin:2,tableMax:6,multMin:3,multMax:10,answer:8e3,trous:1,answerVoles:14e3,symboles:2,valMin:2,valMax:9,answerSymboles:18e3},{addMax:50,termeMin:6,tableMin:3,tableMax:10,multMin:3,multMax:10,answer:7500,trous:1,answerVoles:14e3,symboles:3,valMin:2,valMax:9,answerSymboles:2e4},{addMax:100,termeMin:12,tableMin:4,tableMax:12,multMin:4,multMax:10,answer:7e3,trous:2,answerVoles:18e3,symboles:3,valMin:3,valMax:12,answerSymboles:22e3},{addMax:200,termeMin:25,tableMin:6,tableMax:20,multMin:3,multMax:9,answer:7e3,trous:2,answerVoles:2e4,symboles:4,valMin:3,valMax:12,answerSymboles:26e3},{addMax:500,termeMin:60,tableMin:11,tableMax:30,multMin:3,multMax:9,answer:6500,trous:3,answerVoles:24e3,symboles:4,valMin:4,valMax:15,answerSymboles:28e3}],rX=Sv.length;function nm(e){return Sv[WS(e)-1]}function WS(e){return Math.min(rX,Math.max(1,Math.floor(e)||1))}function sX(e,t="calcul"){const n=nm(e);return t==="voles"?n.answerVoles:t==="symboles"?n.answerSymboles:n.answer}function iX(e){return Math.max(e.addMax,e.tableMax*e.multMax,e.multMax)}const HS=Math.max(...Sv.map(e=>String(iX(e)).length));function xs(e,t){return xo(Math.min(e,t),Math.max(e,t))}function _y(e,t){const n=nm(e),o=Math.min(n.termeMin,Math.floor(n.addMax/2));switch(t){case"+":{const r=xs(o,n.addMax-o),s=xs(o,n.addMax-r);return{level:e,a:r,op:t,b:s,answer:r+s}}case"−":{const r=xs(Math.min(2*o,n.addMax),n.addMax),s=xs(o,r-o);return{level:e,a:r,op:t,b:s,answer:r-s}}case"×":{const r=xs(n.tableMin,n.tableMax),s=xs(n.multMin,n.multMax);return xo(0,1)?{level:e,a:r,op:t,b:s,answer:r*s}:{level:e,a:s,op:t,b:r,answer:r*s}}case"÷":{const r=xs(n.tableMin,n.tableMax),s=xs(n.multMin,n.multMax);return{level:e,a:r*s,op:t,b:r,answer:s}}}}function YS(){let e=[];return()=>(e.length===0&&(e=Qt(nX)),e.pop())}function aX(e){return`${e.a} ${e.op} ${e.b}`}const cX=400,lX=200;function XS(e,t,n){switch(t){case"+":return e+n;case"−":return e-n;case"×":return e*n;case"÷":return n!==0&&e%n===0?e/n:Number.NaN}}const d2=e=>String(e).split("").map(Number);function uX(e,t,n){let o=0;const r=n.length;for(let s=0;s<10**r;s++){const i=e.map(h=>h.slice());let a=s,c=!0;for(let h=r-1;h>=0;h--){const[p,m]=n[h],g=a%10;a=Math.floor(a/10);const y=i[p];if(m===0&&g===0&&y.length>1){c=!1;break}y[m]=g}if(!c)continue;const[u,f,d]=i.map(h=>Number(h.join("")));if(XS(u,t,f)===d&&++o>1)return o}return o}function Iw(e,t){const n=t.map((o,r)=>[e,r]);return Qt(n).slice(0,Math.max(1,t.length-1))}function Ow(e,t){const n=[d2(e.a),d2(e.b),d2(e.answer)],o=[Iw(0,n[0]),Iw(1,n[1])],r=Qt([0,1]),s=[];for(let a=0;s.length<t&&a<3;a++)for(const c of r){const u=o[c]?.[a];s.length<t&&u&&s.push(u)}if(s.length<t||(s.sort((a,c)=>a[0]-c[0]||a[1]-c[1]),uX(n,e.op,s)!==1))return null;const i=s.map(([a,c])=>n[a]?.[c]).join("");return{calcul:e,chiffres:n,trous:s,reponse:i}}function fX(e,t){const n=nm(e).trous;for(let o=0;o<cX;o++){const r=o<lX?n:xo(1,n),s=Ow(_y(e,t),r);if(s)return s}for(;;){const o=Ow(_y(e,t),1);if(o)return o}}function dX(e){const[t,n,o]=e.chiffres.map((r,s)=>r.map((i,a)=>e.trous.some(([c,u])=>c===s&&u===a)?"▢":String(i)).join(""));return`${t} ${e.calcul.op} ${n} = ${o}`}const KS=["rond","triangle","carre","etoile"],Uw=["+","−","×"],Qw=999,hX=400;function Nw(e,t){let n=t[e.symboles[0]];return e.ops.forEach((o,r)=>{n=XS(n,o,t[e.symboles[r+1]])}),n}function pX(e,t,n){const o=Array.from({length:e},()=>xo(t,n));if(new Set(o).size<e&&n-t+1>=e)return null;const r=o[0],i=[[{symboles:[0,0],ops:["+"],resultat:2*r},{symboles:[0,0,0],ops:["+","+"],resultat:3*r},{symboles:[0,0],ops:["×"],resultat:r*r}][xo(0,2)]];for(let v=1;v<e;v++){const M=xo(0,v-1),b=Uw[xo(0,2)],w=xo(0,1)?[v,M]:[M,v],A=Nw({symboles:w,ops:[b]},o);if(!(A>=1)||A>Qw)return null;i.push({symboles:w,ops:[b],resultat:A})}const a=(v,M,b)=>i.some(w=>w.symboles.length===2&&w.symboles.includes(v)&&w.symboles.includes(M)&&(!b||w.ops[0]===b)),c=[];for(let v=0;v<e;v++)for(let M=v+1;M<e;M++)(e===2||!a(v,M))&&c.push([v,M]);const u=c.filter(v=>v.includes(e-1)),f=u.length?u:c;if(!f.length)return null;const[d,h]=f[xo(0,f.length-1)],p=Uw.filter(v=>!a(d,h,v)),m=p[xo(0,p.length-1)],g={symboles:xo(0,1)?[d,h]:[h,d],ops:[m]},y=Nw(g,o);return!(y>=0)||y>Qw?null:{valeurs:o,formes:Qt(KS).slice(0,e),indices:i,question:g,reponse:y}}function mX(e){const t=nm(e),n=Math.min(t.valMin,t.valMax),o=Math.max(t.valMin,t.valMax);for(let r=Math.min(t.symboles,KS.length);r>=2;r--)for(let s=0;s<hX;s++){const i=pX(r,n,o);if(i)return i}throw new Error(`Abaque : aucun symbole au niveau ${e}`)}const gX={rond:"rond",triangle:"triangle",carre:"carré",etoile:"étoile"};function yX(e){const t=o=>o.symboles.map((r,s)=>gX[e.formes[r]]+(s<o.ops.length?` ${o.ops[s]}`:"")).join(" ");return[...e.indices.map(o=>`${t(o)} = ${o.resultat}`),`${t(e.question)} = ?`].join(" ; ")}function bX(e,t,n){switch(e){case"calcul":{const o=_y(t,n());return{epreuve:e,calcul:o,reponse:String(o.answer)}}case"voles":{const o=fX(t,n());return{epreuve:e,voles:o,reponse:o.reponse}}case"symboles":{const o=mX(t);return{epreuve:e,symboles:o,reponse:String(o.reponse)}}}}function xX(e,t){return e.epreuve==="voles"?e.voles.trous.length:t}function Pv(e,t){return e.epreuve==="voles"?t.length===e.voles.trous.length:t!==""}function vX(e,t){return e.epreuve==="voles"?t===e.reponse:t!==""&&Number(t)===Number(e.reponse)}function MX(e){switch(e.epreuve){case"calcul":return aX(e.calcul);case"voles":return dX(e.voles);case"symboles":return yX(e.symboles)}}const wX=" ";function fr(e,t){const n=document.createElement("span");return t&&(n.className=t),n.textContent=e,n}function H0(e,t,n=!1){const o=fr(e||wX,"co-trou");return n&&o.classList.add("large"),t!=="attente"&&o.classList.add(t),o}function ZS(e,t,n){const o=n?H0(e.reponse,n,!0):H0(t,t?"plein":"ici",!0);return o.style.setProperty("--co-place",String(eP)),o}const eP=HS,cu="http://www.w3.org/2000/svg";function tP(e){const t=document.createElementNS(cu,"svg");t.setAttribute("viewBox","0 0 20 20"),t.setAttribute("class","co-forme"),t.setAttribute("aria-hidden","true");let n;if(e==="rond")n=document.createElementNS(cu,"circle"),n.setAttribute("cx","10"),n.setAttribute("cy","10"),n.setAttribute("r","8.5");else if(e==="carre")n=document.createElementNS(cu,"rect"),n.setAttribute("x","2.5"),n.setAttribute("y","2.5"),n.setAttribute("width","15"),n.setAttribute("height","15"),n.setAttribute("rx","1.5");else if(e==="triangle")n=document.createElementNS(cu,"polygon"),n.setAttribute("points","10,1.5 19,18 1,18");else{n=document.createElementNS(cu,"polygon");const o=[];for(let r=0;r<10;r++){const s=r%2?4.2:9.6,i=-Math.PI/2+r*Math.PI/5;o.push(`${(10+s*Math.cos(i)).toFixed(2)},${(10.8+s*Math.sin(i)).toFixed(2)}`)}n.setAttribute("points",o.join(" "))}return t.appendChild(n),t}function nP(e){const t=fr("","co-calcul");return t.style.setProperty("--co-n",String(e)),t}function AX(e,t,n){const o=e.chiffres.reduce((s,i)=>s+i.length,0),r=nP(o+6);return e.chiffres.forEach((s,i)=>{s.forEach((a,c)=>{const u=e.trous.findIndex(([f,d])=>f===i&&d===c);if(u<0)r.append(String(a));else if(n)r.append(H0(String(a),n));else{const f=t[u];r.append(H0(f??"",f!==void 0?"plein":u===t.length?"ici":"attente"))}}),i===0&&r.append(fr(` ${e.calcul.op} `,"co-op")),i===1&&r.append(fr(" = ","co-op"))}),r}function jw(e,t){const n=document.createElement("span");return n.className="co-groupe",t.symboles.forEach((o,r)=>{n.append(tP(e.formes[o]));const s=t.ops[r];s&&n.append(fr(s,"co-op"))}),n}function kX(e,t,n){const o=e.symboles,r=document.createElement("div");r.className="co-systeme",r.classList.toggle("dense",o.indices.length>3);for(const a of o.indices)r.append(jw(o,a),fr("=","co-op"),fr(String(a.resultat),"co-nombre"));const s=document.createElement("span");s.className="co-nombre",s.append(ZS(e,t,n)),r.append(jw(o,o.question),fr("=","co-op"),s);const i=document.createElement("div");return i.className="co-valeurs",i.classList.toggle("show",n!==null),o.formes.forEach((a,c)=>{const u=document.createElement("span");u.append(tP(a),` = ${o.valeurs[c]}`),i.append(u)}),r.append(i),r}function CX(e,t,n,o){switch(oe(e),t.epreuve){case"calcul":{const r=t.calcul,s=nP(`${r.a}${r.b}`.length+6+eP);s.append(String(r.a),fr(` ${r.op} `,"co-op"),String(r.b),fr(" = ","co-op"),ZS(t,n,o)),e.appendChild(s);return}case"voles":e.appendChild(AX(t.voles,n,o));return;case"symboles":e.appendChild(kX(t,n,o))}}function LX(e,t,n){if(oe(e),t?.epreuve!=="voles"){e.textContent=n;return}t.voles.trous.forEach((o,r)=>{const s=n[r];e.append(H0(s??"",s!==void 0?"plein":r===n.length?"ici":"attente"))})}const EX=120,Gw=700,SX=75e3;let ku=0,It=!1,Da=1,om=0,Y0=3,Rt=!1,Ba=[],Iy=0,Ze=null,zo=!1,rm=null,Oy=0,oP=YS(),sr="",Uy=0,Tv=0;const R1=new Set;function sm(e,t){const n=setTimeout(()=>{R1.delete(n),e()},t);return R1.add(n),n}function Jf(){for(const e of R1)clearTimeout(e);R1.clear(),ni=null,Cu=null}const im=Nf({duration:SX,onExpire:()=>{It&&Wf(!1)}});function X0(){return k("co_frame")}function rP(){X0().classList.remove("on")}function Dv(){if(!Ze)return;const e=X0();CX(e,Ze,sr,rm),e.setAttribute("aria-label",MX(Ze)),e.classList.add("on")}function sP(){const t=D("co_barFill")?.parentElement;t&&(t.style.visibility="hidden")}function iP(e,t,n=1){const o=D("co_barFill");if(!o)return;const r=o.parentElement;r&&(r.style.visibility=""),o.classList.toggle("commit",t),o.style.transition="none",o.style.width=`${100*n}%`,o.offsetWidth,o.style.transition=`width ${e}ms linear`,o.style.width="0%"}let ni=null,Cu=null,aP=0,cP=0,Bv=0;function lP(e,t=e){Rt||(iP(e,!1,t>0?e/t:1),ni&&clearTimeout(ni),aP=t,cP=Date.now()+e,ni=sm(()=>{It&&Wf(!1)},e))}function PX(){ni&&(clearTimeout(ni),Bv=Math.max(0,cP-Date.now())),ni=null}const TX=["1","2","3","4","5","6","7","8","9","⌫","0","⏎"];function DX(){k("co_pad").classList.remove("hidden"),k("co_entry").classList.remove("hidden");const e=k("co_keys");oe(e);for(const t of TX){const n=document.createElement("button");n.type="button",n.className=t==="⌫"||t==="⏎"?"co-key soft":"co-key",n.textContent=t,n.setAttribute("aria-label",t==="⌫"?"effacer":t==="⏎"?"valider":t),n.addEventListener("click",()=>Qy(t)),e.appendChild(n)}F1("")}function F1(e){sr=e,LX(k("co_entry"),It?Ze:null,e),Ze&&X0().classList.contains("on")&&Dv()}function Qy(e){if(!(!It||zo||!Ze)){if(Tv=performance.now(),e==="⏎"){Pv(Ze,sr)&&Rv();return}if(e==="⌫")F1(sr.slice(0,-1));else if(sr.length<xX(Ze,HS))F1(sr+e);else return;BX()}}function BX(){if(Cu&&clearTimeout(Cu),Cu=null,!Ze||!Pv(Ze,sr)){!ni&&!Rt&&It&&!zo&&lP(Math.max(Bv,1),aP);return}PX(),iP(Gw,!0),Cu=sm(Rv,Gw)}function Rv(){!It||zo||!Ze||Wf(vX(Ze,sr))}function Fv(e){k("co_ask").textContent=e}function RX(){const e=D("co_remain");if(!e)return;if(!Rt){e.style.display="none";return}const t=_a(Ba);e.textContent=Ia(t),e.style.display="",H.showDiamonds(t)}function $v(){us("co_lives",Y0,Rt?Dt:3),RX()}function uP(){if(!It)return;Jf();const e=f2[Rt?Math.min(Ba.length,f2.length-1):Oy%f2.length];Oy++;const t=bX(e??"calcul",Da,oP);Ze=null,zo=!1,rm=null,rP(),Fv(""),k("co_entry").classList.remove("right","wrong"),k("co_entry").classList.add("hidden"),k("co_pad").classList.add("hidden"),Rt||sP(),sm(()=>FX(t),EX)}function FX(e){It&&(Ze=e,Uy=performance.now(),Tv=Uy,Bv=0,DX(),Dv(),lP(sX(Da,e.epreuve)))}function $X(e){const t=k("co_entry");t.classList.toggle("right",e),t.classList.toggle("wrong",!e),!e&&Ze&&(t.textContent=`${sr||"—"} → ${Ze.reponse}`)}function Wf(e){if(!(!It||zo)){zo=!0,Jf(),sP(),H.signaler(e?"manche-gagnee":"manche-ratee"),e&&mt.mesurer("compte",Math.round(Tv-Uy)),Ze&&(rm=e?"juste":"faux",$X(e),Dv());for(const t of zn("#co_keys .co-key"))t.style.pointerEvents="none";if(Fv(""),e){ku++;const t=Da*(Rt?1:Ci(ku));om+=t,Rt||Iy++,Ga({gain:t,anchor:k("co_stage"),combo:ku,perfect:!0})}else ku=0,Y0--;Rt&&Ba.push(e),$v(),Rt||(Da=WS(1+Math.floor(Iy/oX))),sm(()=>{if(!It)return;(Rt?zr(Ba)||H.ecoule:Y0<=0)?qX():uP()},e?Aa:Zr)}}function qX(){It=!1,im.stop(),Jf(),Rt||k("co_zone").classList.remove("show");const e=Rt&&!H.ecoule&&Bl(Ba);Qa("co_result",e),Rt?(H.report(e),k("co_finalScore").textContent=`${Ba.filter(Boolean).length} / ${xi}`,k("co_finalLevel").textContent=""):(k("co_finalScore").textContent=`Score ${om}`,k("co_finalLevel").textContent=`Niveau ${Da}`),k("co_result").classList.add("show")}function fP(){rP(),oe(X0()),X0().removeAttribute("aria-label"),Fv(""),F1(""),k("co_pad").classList.add("hidden"),k("co_entry").classList.add("hidden"),k("co_entry").classList.remove("right","wrong"),oe(k("co_keys"))}function Ny(){Rt=H.active,Ba=[],Iy=0,Da=Rt?H.level:1,om=0,Y0=Rt?Dt:3,It=!0,ku=0,Ze=null,zo=!1,rm=null,Oy=0,oP=YS(),fP(),k("co_intro").classList.remove("show"),k("co_play").style.display="",k("co_result").classList.remove("show"),k("co_zone").classList.add("show"),$v(),im.start(Rt),uP()}function _X(){It=!1,im.stop(),Jf(),k("co_play").style.display="none",k("co_intro").classList.add("show"),k("co_zone").classList.remove("show"),k("co_result").classList.remove("show"),fP(),Da=1,om=0,Y0=3,$v()}function IX(){It=!1,im.stop(),Jf(),k("co_result").classList.remove("show")}let zw=!1;function OX(){zw||(zw=!0,k("co_goBtn").addEventListener("click",Ny),za("co_againBtn",Ny),Jo(e=>e.key==="Enter"||e.code==="NumpadEnter"?k("co_result").classList.contains("show")?(e.preventDefault(),k("co_againBtn").click(),!0):k("co_intro").classList.contains("show")?(e.preventDefault(),k("co_goBtn").click(),!0):It&&!zo&&Ze&&Pv(Ze,sr)?(e.preventDefault(),Rv(),!0):!1:!It||zo||!Ze?!1:e.key==="Backspace"?(e.preventDefault(),Qy("⌫"),!0):e.key.length===1&&e.key>="0"&&e.key<="9"?(e.preventDefault(),Qy(e.key),!0):!1,{section:"compte"}))}function UX(){!It||zo||!Ze||Wf(!1)}function QX(){!It||zo||!Ze||Wf(!0)}const NX={key:"compte",section:"compte",hudSelector:".co-hud",againButtonId:"co_againBtn",open:_X,stop:IX,begin:Ny,passer:UX,reussir:QX},jX=""+new URL("and-p3RFIWQS.svg",import.meta.url).href,GX=""+new URL("aql-CTZjFbRS.svg",import.meta.url).href,zX=""+new URL("aur-DGMyxgQ-.svg",import.meta.url).href,VX=""+new URL("boo-BB2mtMGZ.svg",import.meta.url).href,JX="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20240%20300'%20width='240'%20height='300'%3e%3cdefs%3e%3cradialGradient%20id='lavis'%3e%3cstop%20offset='0'%20stop-color='%2316160f'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%2316160f'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3c/defs%3e%3cg%20stroke='%2316160f'%20stroke-width='1'%20stroke-linecap='round'%20opacity='0.6'%3e%3cline%20x1='38.6'%20y1='102.8'%20x2='70.4'%20y2='146.6'/%3e%3cline%20x1='79.4'%20y1='150.7'%20x2='116.3'%20y2='147.1'/%3e%3cline%20x1='125.2'%20y1='151.8'%20x2='150.4'%20y2='196.3'/%3e%3cline%20x1='157.9'%20y1='197.7'%20x2='200.0'%20y2='162.7'/%3e%3c/g%3e%3cg%20fill='%2316160f'%3e%3cpath%20d='M207.28,158.91%20Q207.28,158.91%20206.99,159.83%20Q206.71,160.74%20205.85,161.18%20Q205.00,161.61%20204.10,161.41%20Q203.20,161.20%20202.58,160.52%20Q201.97,159.84%20201.93,158.90%20Q201.89,157.95%20202.51,157.23%20Q203.14,156.51%20204.07,156.33%20Q205.01,156.14%20205.77,156.68%20Q206.53,157.23%20206.90,158.07Z'%20opacity='1.0'/%3e%3cpath%20d='M159.68,114.36%20Q159.68,114.36%20159.50,114.88%20Q159.32,115.41%20158.84,115.70%20Q158.36,115.99%20157.80,115.90%20Q157.24,115.81%20156.88,115.36%20Q156.52,114.92%20156.51,114.35%20Q156.50,113.78%20156.87,113.35%20Q157.25,112.92%20157.80,112.82%20Q158.36,112.71%20158.83,113.02%20Q159.30,113.33%20159.49,113.84Z'%20opacity='0.55'/%3e%3cpath%20d='M165.19,236.69%20Q165.19,236.69%20164.95,237.31%20Q164.72,237.94%20164.13,238.20%20Q163.55,238.46%20162.90,238.43%20Q162.25,238.40%20161.85,237.87%20Q161.45,237.35%20161.45,236.70%20Q161.46,236.05%20161.89,235.58%20Q162.33,235.11%20162.95,234.95%20Q163.58,234.78%20164.10,235.15%20Q164.63,235.53%20164.91,236.11Z'%20opacity='0.55'/%3e%3cpath%20d='M156.00,201.50%20Q156.00,201.50%20155.75,202.39%20Q155.49,203.28%20154.67,203.76%20Q153.85,204.25%20152.90,204.09%20Q151.95,203.94%20151.32,203.21%20Q150.69,202.47%20150.70,201.50%20Q150.71,200.53%20151.38,199.88%20Q152.06,199.23%20152.94,199.04%20Q153.83,198.84%20154.68,199.26%20Q155.53,199.68%20155.77,200.59Z'%20opacity='1.0'/%3e%3cpath%20d='M138.54,185.22%20Q138.54,185.22%20138.37,185.89%20Q138.20,186.57%20137.56,186.87%20Q136.93,187.16%20136.24,187.08%20Q135.55,187.00%20135.14,186.45%20Q134.72,185.90%20134.65,185.19%20Q134.59,184.49%20135.10,184.01%20Q135.61,183.54%20136.28,183.37%20Q136.94,183.20%20137.56,183.54%20Q138.17,183.88%20138.36,184.55Z'%20opacity='0.55'/%3e%3cpath%20d='M125.17,146.55%20Q125.17,146.55%20124.83,147.49%20Q124.50,148.43%20123.63,148.91%20Q122.76,149.39%20121.80,149.19%20Q120.85,148.99%20120.19,148.26%20Q119.54,147.54%20119.60,146.57%20Q119.65,145.60%20120.22,144.80%20Q120.79,144.01%20121.77,143.88%20Q122.75,143.75%20123.57,144.25%20Q124.39,144.76%20124.78,145.66Z'%20opacity='1.0'/%3e%3cpath%20d='M97.27,221.42%20Q97.27,221.42%2097.10,221.91%20Q96.93,222.40%2096.49,222.68%20Q96.04,222.95%2095.55,222.81%20Q95.06,222.66%2094.72,222.29%20Q94.39,221.92%2094.38,221.42%20Q94.36,220.91%2094.71,220.55%20Q95.05,220.19%2095.55,220.03%20Q96.04,219.88%2096.47,220.18%20Q96.90,220.47%2097.08,220.95Z'%20opacity='0.55'/%3e%3cpath%20d='M76.13,151.20%20Q76.13,151.20%2075.88,151.99%20Q75.63,152.79%2074.91,153.26%20Q74.18,153.73%2073.35,153.52%20Q72.52,153.31%2071.91,152.69%20Q71.31,152.08%2071.34,151.21%20Q71.37,150.34%2071.94,149.70%20Q72.50,149.06%2073.34,148.85%20Q74.19,148.63%2074.96,149.08%20Q75.73,149.53%2075.93,150.36Z'%20opacity='1.0'/%3e%3cpath%20d='M24.83,276.17%20Q24.83,276.17%2024.61,276.69%20Q24.39,277.22%2023.90,277.49%20Q23.42,277.76%2022.86,277.69%20Q22.30,277.62%2021.92,277.18%20Q21.54,276.75%2021.52,276.16%20Q21.51,275.57%2021.89,275.13%20Q22.28,274.69%2022.86,274.56%20Q23.44,274.44%2023.92,274.77%20Q24.40,275.11%2024.61,275.64Z'%20opacity='0.55'/%3e%3cpath%20d='M37.65,98.50%20Q37.65,98.50%2037.37,99.18%20Q37.10,99.86%2036.48,100.25%20Q35.85,100.63%2035.17,100.43%20Q34.48,100.23%2034.02,99.72%20Q33.55,99.20%2033.49,98.48%20Q33.43,97.75%2033.94,97.23%20Q34.44,96.71%2035.14,96.61%20Q35.83,96.52%2036.48,96.82%20Q37.12,97.12%2037.39,97.81Z'%20opacity='1.0'/%3e%3c/g%3e%3c/svg%3e",WX=""+new URL("cep-CP5yTxOM.svg",import.meta.url).href,HX=""+new URL("cma-SgeZsUSa.svg",import.meta.url).href,YX=""+new URL("crb-DKiiCnre.svg",import.meta.url).href,XX=""+new URL("cru-DY9Gb136.svg",import.meta.url).href,KX="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20240%20300'%20width='240'%20height='300'%3e%3cdefs%3e%3cradialGradient%20id='lavis'%3e%3cstop%20offset='0'%20stop-color='%2316160f'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%2316160f'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3c/defs%3e%3cg%20stroke='%2316160f'%20stroke-width='1'%20stroke-linecap='round'%20opacity='0.6'%3e%3c/g%3e%3cg%20fill='%2316160f'%3e%3cpath%20d='M161.80,205.41%20Q161.80,205.41%20161.60,205.97%20Q161.40,206.53%20160.88,206.80%20Q160.36,207.08%20159.77,207.01%20Q159.18,206.93%20158.84,206.45%20Q158.50,205.97%20158.52,205.41%20Q158.55,204.85%20158.90,204.43%20Q159.25,204.00%20159.81,203.83%20Q160.37,203.67%20160.89,203.97%20Q161.41,204.27%20161.61,204.84Z'%20opacity='1.0'/%3e%3cpath%20d='M157.54,176.85%20Q157.54,176.85%20157.19,177.55%20Q156.84,178.25%20156.21,178.70%20Q155.58,179.15%20154.82,178.95%20Q154.07,178.76%20153.52,178.21%20Q152.96,177.65%20153.00,176.86%20Q153.04,176.07%20153.54,175.48%20Q154.04,174.88%20154.81,174.71%20Q155.58,174.53%20156.22,174.98%20Q156.86,175.43%20157.20,176.14Z'%20opacity='1.0'/%3e%3cpath%20d='M140.38,108.23%20Q140.38,108.23%20140.03,109.03%20Q139.67,109.84%20138.93,110.26%20Q138.19,110.68%20137.34,110.55%20Q136.49,110.41%20135.91,109.76%20Q135.33,109.11%20135.29,108.22%20Q135.26,107.32%20135.86,106.65%20Q136.45,105.98%20137.32,105.89%20Q138.18,105.81%20138.95,106.19%20Q139.73,106.57%20140.06,107.40Z'%20opacity='1.0'/%3e%3cpath%20d='M94.60,94.59%20Q94.60,94.59%2094.32,95.35%20Q94.04,96.11%2093.34,96.49%20Q92.64,96.87%2091.84,96.78%20Q91.03,96.68%2090.59,96.02%20Q90.14,95.36%2090.11,94.58%20Q90.09,93.81%2090.57,93.17%20Q91.05,92.53%2091.85,92.39%20Q92.65,92.24%2093.31,92.70%20Q93.96,93.15%2094.28,93.87Z'%20opacity='1.0'/%3e%3cpath%20d='M86.47,90.37%20Q86.47,90.37%2086.33,90.88%20Q86.20,91.39%2085.72,91.63%20Q85.24,91.87%2084.71,91.81%20Q84.18,91.74%2083.83,91.33%20Q83.48,90.91%2083.50,90.37%20Q83.51,89.84%2083.85,89.42%20Q84.19,89.01%2084.72,88.95%20Q85.24,88.88%2085.67,89.15%20Q86.10,89.42%2086.29,89.90Z'%20opacity='0.32'/%3e%3cpath%20d='M82.51,187.87%20Q82.51,187.87%2082.18,188.67%20Q81.84,189.47%2081.10,189.86%20Q80.36,190.25%2079.54,190.11%20Q78.73,189.96%2078.19,189.33%20Q77.65,188.70%2077.59,187.84%20Q77.53,186.99%2078.12,186.36%20Q78.71,185.74%2079.54,185.55%20Q80.38,185.36%2081.11,185.81%20Q81.84,186.27%2082.18,187.07Z'%20opacity='1.0'/%3e%3c/g%3e%3c/svg%3e",ZX=""+new URL("cyg-ByKORlFA.svg",import.meta.url).href,eK="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20240%20300'%20width='240'%20height='300'%3e%3cdefs%3e%3cradialGradient%20id='lavis'%3e%3cstop%20offset='0'%20stop-color='%2316160f'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%2316160f'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3c/defs%3e%3cg%20stroke='%2316160f'%20stroke-width='1'%20stroke-linecap='round'%20opacity='0.6'%3e%3c/g%3e%3cg%20fill='%2316160f'%3e%3cpath%20d='M152.10,194.96%20Q152.10,194.96%20151.91,195.52%20Q151.72,196.08%20151.20,196.36%20Q150.68,196.63%20150.12,196.53%20Q149.55,196.42%20149.21,195.97%20Q148.88,195.51%20148.81,194.94%20Q148.73,194.36%20149.15,193.95%20Q149.57,193.54%20150.12,193.43%20Q150.68,193.33%20151.15,193.63%20Q151.62,193.93%20151.86,194.45Z'%20opacity='1.0'/%3e%3cpath%20d='M141.80,132.14%20Q141.80,132.14%20141.64,132.55%20Q141.48,132.96%20141.10,133.20%20Q140.73,133.45%20140.27,133.38%20Q139.82,133.30%20139.54,132.95%20Q139.25,132.59%20139.23,132.13%20Q139.22,131.67%20139.54,131.36%20Q139.86,131.04%20140.29,130.95%20Q140.72,130.86%20141.10,131.08%20Q141.48,131.31%20141.64,131.72Z'%20opacity='0.32'/%3e%3cpath%20d='M132.33,133.65%20Q132.33,133.65%20132.10,134.26%20Q131.87,134.88%20131.30,135.19%20Q130.73,135.50%20130.07,135.44%20Q129.40,135.38%20129.04,134.83%20Q128.67,134.28%20128.63,133.63%20Q128.60,132.99%20129.00,132.46%20Q129.41,131.93%20130.08,131.81%20Q130.75,131.69%20131.29,132.07%20Q131.83,132.45%20132.08,133.05Z'%20opacity='1.0'/%3e%3cpath%20d='M127.09,10.05%20Q127.09,10.05%20126.95,10.45%20Q126.81,10.85%20126.44,11.03%20Q126.07,11.21%20125.66,11.15%20Q125.26,11.09%20124.97,10.78%20Q124.69,10.48%20124.69,10.05%20Q124.70,9.63%20124.98,9.32%20Q125.27,9.02%20125.66,8.96%20Q126.06,8.90%20126.43,9.09%20Q126.79,9.27%20126.94,9.66Z'%20opacity='0.32'/%3e%3cpath%20d='M122.77,109.12%20Q122.77,109.12%20122.55,109.69%20Q122.34,110.25%20121.82,110.58%20Q121.30,110.91%20120.68,110.82%20Q120.06,110.73%20119.62,110.25%20Q119.18,109.78%20119.26,109.15%20Q119.33,108.52%20119.69,108.00%20Q120.05,107.49%20120.67,107.42%20Q121.30,107.36%20121.86,107.64%20Q122.41,107.93%20122.59,108.52Z'%20opacity='1.0'/%3e%3cpath%20d='M105.30,124.69%20Q105.30,124.69%20105.11,125.16%20Q104.92,125.62%20104.49,125.87%20Q104.06,126.11%20103.57,126.02%20Q103.09,125.94%20102.78,125.55%20Q102.48,125.17%20102.46,124.68%20Q102.45,124.19%20102.78,123.85%20Q103.12,123.50%20103.59,123.36%20Q104.07,123.21%20104.48,123.49%20Q104.90,123.77%20105.10,124.23Z'%20opacity='1.0'/%3e%3cpath%20d='M90.66,105.04%20Q90.66,105.04%2090.51,105.36%20Q90.37,105.67%2090.08,105.86%20Q89.79,106.05%2089.45,105.97%20Q89.11,105.90%2088.90,105.64%20Q88.68,105.38%2088.66,105.03%20Q88.63,104.68%2088.87,104.42%20Q89.10,104.16%2089.45,104.08%20Q89.79,104.00%2090.08,104.20%20Q90.37,104.40%2090.51,104.72Z'%20opacity='1.0'/%3e%3cpath%20d='M91.05,105.03%20Q91.05,105.03%2090.88,105.52%20Q90.71,106.00%2090.27,106.24%20Q89.82,106.48%2089.31,106.42%20Q88.80,106.35%2088.43,105.96%20Q88.06,105.58%2088.07,105.03%20Q88.07,104.49%2088.45,104.13%20Q88.83,103.76%2089.33,103.62%20Q89.84,103.47%2090.31,103.74%20Q90.78,104.01%2090.91,104.52Z'%20opacity='0.32'/%3e%3c/g%3e%3c/svg%3e",tK=""+new URL("dra-LZKdBb7j.svg",import.meta.url).href,nK=""+new URL("gem-zopQtAPN.svg",import.meta.url).href,oK=""+new URL("her-BLqlKIsF.svg",import.meta.url).href,rK=""+new URL("leo-DmMAJgJm.svg",import.meta.url).href,sK="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20240%20300'%20width='240'%20height='300'%3e%3cdefs%3e%3cradialGradient%20id='lavis'%3e%3cstop%20offset='0'%20stop-color='%2316160f'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%2316160f'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3c/defs%3e%3ccircle%20cx='150.1'%20cy='114.3'%20r='13.1'%20fill='url(%23lavis)'/%3e%3cg%20stroke='%2316160f'%20stroke-width='1'%20stroke-linecap='round'%20opacity='0.6'%3e%3cline%20x1='129.8'%20y1='125.9'%20x2='130.4'%20y2='108.1'/%3e%3cline%20x1='134.5'%20y1='105.7'%20x2='143.8'%20y2='110.8'/%3e%3cline%20x1='144.4'%20y1='118.9'%20x2='133.4'%20y2='127.7'/%3e%3cline%20x1='125.3'%20y1='132.2'%20x2='108.0'%20y2='138.4'/%3e%3cline%20x1='102.4'%20y1='144.6'%20x2='91.1'%20y2='191.3'/%3e%3cline%20x1='94.9'%20y1='194.7'%20x2='110.2'%20y2='189.5'/%3e%3cline%20x1='116.4'%20y1='182.8'%20x2='128.5'%20y2='135.2'/%3e%3c/g%3e%3cg%20fill='%2316160f'%3e%3cpath%20d='M199.32,148.72%20Q199.32,148.72%20199.13,149.20%20Q198.94,149.68%20198.50,149.95%20Q198.06,150.22%20197.55,150.12%20Q197.05,150.01%20196.69,149.63%20Q196.33,149.25%20196.34,148.72%20Q196.35,148.19%20196.69,147.79%20Q197.02,147.38%20197.54,147.28%20Q198.06,147.19%20198.52,147.45%20Q198.98,147.72%20199.15,148.22Z'%20opacity='0.55'/%3e%3cpath%20d='M154.34,114.35%20Q154.34,114.35%20153.83,115.68%20Q153.31,117.01%20152.09,117.74%20Q150.87,118.48%20149.50,118.16%20Q148.13,117.85%20147.13,116.83%20Q146.13,115.81%20146.32,114.42%20Q146.50,113.02%20147.33,111.96%20Q148.16,110.90%20149.49,110.71%20Q150.82,110.53%20152.00,111.16%20Q153.19,111.80%20153.76,113.07Z'%20opacity='1.0'/%3e%3cpath%20d='M131.92,102.75%20Q131.92,102.75%20131.76,103.16%20Q131.59,103.58%20131.22,103.83%20Q130.84,104.08%20130.42,103.95%20Q129.99,103.82%20129.69,103.50%20Q129.40,103.19%20129.40,102.75%20Q129.39,102.31%20129.69,101.99%20Q129.99,101.67%20130.41,101.55%20Q130.84,101.42%20131.23,101.66%20Q131.62,101.89%20131.77,102.32Z'%20opacity='0.55'/%3e%3cpath%20d='M131.81,103.52%20Q131.81,103.52%20131.70,103.98%20Q131.59,104.43%20131.17,104.66%20Q130.75,104.89%20130.30,104.77%20Q129.86,104.64%20129.54,104.32%20Q129.22,103.99%20129.25,103.53%20Q129.27,103.07%20129.55,102.71%20Q129.83,102.35%20130.29,102.25%20Q130.75,102.14%20131.15,102.40%20Q131.54,102.66%20131.68,103.09Z'%20opacity='1.0'/%3e%3cpath%20d='M131.15,130.60%20Q131.15,130.60%20131.01,131.10%20Q130.87,131.60%20130.39,131.81%20Q129.92,132.02%20129.43,131.95%20Q128.94,131.87%20128.60,131.50%20Q128.25,131.12%20128.29,130.62%20Q128.33,130.11%20128.62,129.69%20Q128.90,129.27%20129.42,129.20%20Q129.93,129.12%20130.38,129.38%20Q130.83,129.63%20130.99,130.12Z'%20opacity='1.0'/%3e%3cpath%20d='M117.03,187.80%20Q117.03,187.80%20116.85,188.45%20Q116.66,189.10%20116.06,189.41%20Q115.45,189.72%20114.78,189.63%20Q114.10,189.54%20113.64,189.02%20Q113.17,188.50%20113.22,187.81%20Q113.26,187.12%20113.68,186.58%20Q114.10,186.04%20114.78,185.92%20Q115.46,185.80%20116.03,186.18%20Q116.60,186.55%20116.81,187.17Z'%20opacity='1.0'/%3e%3cpath%20d='M105.13,139.96%20Q105.13,139.96%20104.91,140.45%20Q104.69,140.94%20104.25,141.24%20Q103.81,141.53%20103.27,141.43%20Q102.74,141.32%20102.43,140.90%20Q102.12,140.48%20102.06,139.95%20Q102.01,139.41%20102.39,139.03%20Q102.77,138.64%20103.28,138.56%20Q103.79,138.49%20104.29,138.70%20Q104.78,138.91%20104.96,139.44Z'%20opacity='1.0'/%3e%3cpath%20d='M105.01,44.48%20Q105.01,44.48%20104.80,45.03%20Q104.59,45.58%20104.08,45.87%20Q103.57,46.15%20102.99,46.06%20Q102.41,45.97%20102.06,45.51%20Q101.70,45.05%20101.72,44.48%20Q101.73,43.92%20102.09,43.48%20Q102.44,43.05%20103.00,42.94%20Q103.56,42.82%20104.06,43.12%20Q104.55,43.41%20104.78,43.94Z'%20opacity='0.55'/%3e%3cpath%20d='M92.10,196.48%20Q92.10,196.48%2091.83,197.20%20Q91.57,197.92%2090.90,198.27%20Q90.23,198.61%2089.48,198.51%20Q88.74,198.41%2088.32,197.80%20Q87.90,197.19%2087.83,196.45%20Q87.76,195.71%2088.29,195.21%20Q88.83,194.70%2089.52,194.57%20Q90.21,194.45%2090.90,194.74%20Q91.58,195.03%2091.84,195.75Z'%20opacity='1.0'/%3e%3cpath%20d='M55.11,107.34%20Q55.11,107.34%2054.93,107.81%20Q54.76,108.28%2054.33,108.55%20Q53.90,108.81%2053.41,108.70%20Q52.92,108.59%2052.63,108.21%20Q52.33,107.82%2052.32,107.34%20Q52.31,106.86%2052.63,106.51%20Q52.96,106.16%2053.43,106.02%20Q53.90,105.88%2054.34,106.14%20Q54.78,106.39%2054.94,106.87Z'%20opacity='0.55'/%3e%3cpath%20d='M47.30,120.50%20Q47.30,120.50%2047.09,120.98%20Q46.89,121.46%2046.44,121.69%20Q45.99,121.92%2045.50,121.83%20Q45.02,121.74%2044.66,121.38%20Q44.31,121.02%2044.33,120.50%20Q44.35,119.99%2044.68,119.61%20Q45.00,119.23%2045.51,119.09%20Q46.01,118.96%2046.45,119.25%20Q46.89,119.53%2047.09,120.01Z'%20opacity='0.55'/%3e%3c/g%3e%3c/svg%3e",iK=""+new URL("ori-rvMasorS.svg",import.meta.url).href,aK=""+new URL("peg-igrm_bNF.svg",import.meta.url).href,cK=""+new URL("per-C3XGuirF.svg",import.meta.url).href,lK=""+new URL("sco-BktlK3CB.svg",import.meta.url).href,uK=""+new URL("sgr-DvTFKHQh.svg",import.meta.url).href,fK=""+new URL("tau-DXkeZqsR.svg",import.meta.url).href,dK=""+new URL("uma-CazFfclM.svg",import.meta.url).href,hK="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20240%20300'%20width='240'%20height='300'%3e%3cdefs%3e%3cradialGradient%20id='lavis'%3e%3cstop%20offset='0'%20stop-color='%2316160f'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%2316160f'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3c/defs%3e%3cg%20stroke='%2316160f'%20stroke-width='1'%20stroke-linecap='round'%20opacity='0.6'%3e%3cline%20x1='109.1'%20y1='200.9'%20x2='91.9'%20y2='222.0'/%3e%3cline%20x1='92.6'%20y1='228.0'%20x2='142.1'%20y2='266.6'/%3e%3cline%20x1='148.9'%20y1='265.1'%20x2='162.1'%20y2='237.9'/%3e%3cline%20x1='159.7'%20y1='229.0'%20x2='116.0'%20y2='199.9'/%3e%3cline%20x1='109.5'%20y1='193.3'%20x2='79.2'%20y2='146.9'/%3e%3cline%20x1='76.5'%20y1='138.1'%20x2='75.4'%20y2='86.5'/%3e%3cline%20x1='76.2'%20y1='77.2'%20x2='84.2'%20y2='36.0'/%3e%3c/g%3e%3cg%20fill='%2316160f'%3e%3cpath%20d='M88.30,30.00%20Q88.30,30.00%2087.96,30.95%20Q87.61,31.89%2086.73,32.33%20Q85.85,32.77%2084.84,32.71%20Q83.83,32.65%2083.18,31.84%20Q82.52,31.03%2082.58,30.02%20Q82.64,29.01%2083.24,28.18%20Q83.83,27.35%2084.86,27.17%20Q85.89,26.98%2086.80,27.51%20Q87.70,28.04%2088.00,29.02Z'%20opacity='1.0'/%3e%3cpath%20d='M205.43,18.52%20Q205.43,18.52%20205.20,18.99%20Q204.96,19.45%20204.54,19.75%20Q204.12,20.05%20203.61,19.94%20Q203.09,19.82%20202.78,19.42%20Q202.47,19.02%20202.45,18.51%20Q202.44,18.00%20202.77,17.62%20Q203.11,17.24%20203.61,17.14%20Q204.11,17.05%20204.59,17.27%20Q205.08,17.49%20205.26,18.00Z'%20opacity='0.55'/%3e%3cpath%20d='M176.09,206.04%20Q176.09,206.04%20175.92,206.52%20Q175.75,207.01%20175.30,207.28%20Q174.86,207.55%20174.35,207.45%20Q173.84,207.34%20173.46,206.97%20Q173.08,206.59%20173.08,206.04%20Q173.07,205.49%20173.43,205.07%20Q173.79,204.65%20174.33,204.59%20Q174.86,204.52%20175.30,204.80%20Q175.73,205.08%20175.91,205.56Z'%20opacity='0.55'/%3e%3cpath%20d='M167.48,232.40%20Q167.48,232.40%20167.26,233.36%20Q167.03,234.32%20166.14,234.81%20Q165.26,235.30%20164.27,235.11%20Q163.29,234.92%20162.62,234.17%20Q161.95,233.42%20161.95,232.41%20Q161.96,231.39%20162.66,230.70%20Q163.36,230.01%20164.30,229.84%20Q165.23,229.67%20166.06,230.13%20Q166.90,230.60%20167.19,231.50Z'%20opacity='1.0'/%3e%3cpath%20d='M148.67,270.00%20Q148.67,270.00%20148.44,270.74%20Q148.22,271.49%20147.54,271.93%20Q146.86,272.36%20146.08,272.17%20Q145.30,271.98%20144.81,271.38%20Q144.32,270.77%20144.28,269.99%20Q144.25,269.20%20144.75,268.56%20Q145.24,267.92%20146.05,267.79%20Q146.86,267.66%20147.57,268.06%20Q148.29,268.46%20148.48,269.23Z'%20opacity='1.0'/%3e%3cpath%20d='M113.66,197.24%20Q113.66,197.24%20113.46,197.72%20Q113.25,198.21%20112.81,198.51%20Q112.37,198.80%20111.86,198.66%20Q111.35,198.52%20111.02,198.14%20Q110.68,197.75%20110.67,197.23%20Q110.66,196.71%20110.99,196.31%20Q111.33,195.90%20111.84,195.84%20Q112.35,195.78%20112.80,196.02%20Q113.25,196.27%20113.45,196.75Z'%20opacity='1.0'/%3e%3cpath%20d='M90.27,225.32%20Q90.27,225.32%2090.15,225.69%20Q90.03,226.05%2089.68,226.22%20Q89.34,226.38%2088.97,226.33%20Q88.60,226.28%2088.33,226.00%20Q88.06,225.72%2088.06,225.32%20Q88.06,224.92%2088.33,224.63%20Q88.59,224.35%2088.97,224.25%20Q89.35,224.16%2089.71,224.36%20Q90.06,224.56%2090.16,224.94Z'%20opacity='1.0'/%3e%3cpath%20d='M78.21,142.92%20Q78.21,142.92%2078.04,143.44%20Q77.87,143.97%2077.37,144.18%20Q76.87,144.40%2076.35,144.32%20Q75.84,144.25%2075.46,143.86%20Q75.09,143.47%2075.10,142.92%20Q75.11,142.37%2075.47,141.97%20Q75.83,141.57%2076.36,141.45%20Q76.89,141.32%2077.35,141.62%20Q77.81,141.91%2078.01,142.41Z'%20opacity='1.0'/%3e%3cpath%20d='M76.77,81.85%20Q76.77,81.85%2076.57,82.32%20Q76.37,82.79%2075.94,83.06%20Q75.52,83.33%2075.01,83.24%20Q74.51,83.15%2074.15,82.77%20Q73.80,82.38%2073.86,81.87%20Q73.91,81.37%2074.20,80.94%20Q74.49,80.52%2075.01,80.42%20Q75.53,80.31%2075.98,80.59%20Q76.44,80.86%2076.60,81.36Z'%20opacity='1.0'/%3e%3c/g%3e%3c/svg%3e",pK=""+new URL("aboussimbel-Cjs2nTzo.webp",import.meta.url).href,mK=""+new URL("alhambra-DKlWFD4W.webp",import.meta.url).href,gK=""+new URL("angkor-B1l-VI5J.webp",import.meta.url).href,yK=""+new URL("arc-BLNfLRON.webp",import.meta.url).href,bK=""+new URL("basile-Dyhn1CA_.webp",import.meta.url).href,xK=""+new URL("bigben-B9I549qq.webp",import.meta.url).href,vK=""+new URL("borobudur-BQYN-CC3.webp",import.meta.url).href,MK=""+new URL("brandebourg-C8uMcvi9.webp",import.meta.url).href,wK=""+new URL("carcassonne-DJ6uj4hQ.webp",import.meta.url).href,AK=""+new URL("chambord-Be6UBpMn.webp",import.meta.url).href,kK=""+new URL("chichen-Cit-ShW_.webp",import.meta.url).href,CK=""+new URL("citeinterdite-DDccBYJe.webp",import.meta.url).href,LK=""+new URL("colisee-Cj0ywylR.webp",import.meta.url).href,EK=""+new URL("djenne-C2SPUozS.webp",import.meta.url).href,SK=""+new URL("eiffel-ptAevI2J.webp",import.meta.url).href,PK=""+new URL("gizeh-Ga-9tKHc.webp",import.meta.url).href,TK=""+new URL("goldengate-CihkQTrD.webp",import.meta.url).href,DK=""+new URL("himeji-DBnuCdeN.webp",import.meta.url).href,BK=""+new URL("liberte-B9K4n_dE.webp",import.meta.url).href,RK=""+new URL("machupicchu-Bba6Msvj.webp",import.meta.url).href,FK=""+new URL("moais-BSkKNjwm.webp",import.meta.url).href,$K=""+new URL("msm-Div1tLdA.webp",import.meta.url).href,qK=""+new URL("muraille-BzUBHmJs.webp",import.meta.url).href,_K=""+new URL("neuschwanstein-Cu3hpKnM.webp",import.meta.url).href,IK=""+new URL("notredame-D2-2wKhj.webp",import.meta.url).href,OK=""+new URL("pantheon-DSOC_K8G.webp",import.meta.url).href,UK=""+new URL("parthenon-Dv0m1V22.webp",import.meta.url).href,QK=""+new URL("persepolis-C7rh2V7n.webp",import.meta.url).href,NK=""+new URL("petra-CFzRsHEU.webp",import.meta.url).href,jK=""+new URL("pise-BUIyD4M8.webp",import.meta.url).href,GK=""+new URL("pontcharles-BSOAej-Z.webp",import.meta.url).href,zK=""+new URL("pontdugard-D2oLi5_T.webp",import.meta.url).href,VK=""+new URL("potala-CvPwwRvy.webp",import.meta.url).href,JK=""+new URL("sagrada-CbwPLxke.webp",import.meta.url).href,WK=""+new URL("saintesophie-uKbXxWz2.webp",import.meta.url).href,HK=""+new URL("shwedagon-GG2252Am.webp",import.meta.url).href,YK=""+new URL("stonehenge-Dl1GUpws.webp",import.meta.url).href,XK=""+new URL("tajmahal-UArdbMLx.webp",import.meta.url).href,KK=""+new URL("templeduciel-BeD-EbWB.webp",import.meta.url).href,ZK=""+new URL("towerbridge-6-AfrxCJ.webp",import.meta.url).href,eZ=""+new URL("bach-BiERkv5b.webp",import.meta.url).href,tZ=""+new URL("balzac-jWhpUnQs.webp",import.meta.url).href,nZ=""+new URL("baudelaire-WbH9zdbb.webp",import.meta.url).href,oZ=""+new URL("beethoven-CldrHB_O.webp",import.meta.url).href,rZ=""+new URL("berlioz-CTVO4Gc6.webp",import.meta.url).href,sZ=""+new URL("bernhardt-B1CbyFEV.webp",import.meta.url).href,iZ=""+new URL("catherine2-DgOlQPzo.webp",import.meta.url).href,aZ=""+new URL("chopin-CHGmOpj5.webp",import.meta.url).href,cZ=""+new URL("curie-CqbfzyFn.webp",import.meta.url).href,lZ=""+new URL("darwin-BHDgyJ1b.webp",import.meta.url).href,uZ=""+new URL("dumas-CMMQpfDs.webp",import.meta.url).href,fZ=""+new URL("eiffel-BhkitgDO.webp",import.meta.url).href,dZ=""+new URL("einstein-_klfukWw.webp",import.meta.url).href,hZ=""+new URL("elisabeth1-B9-qQ75z.webp",import.meta.url).href,pZ=""+new URL("freud-C11UYzIT.webp",import.meta.url).href,mZ=""+new URL("galilee-dv5Prsq7.webp",import.meta.url).href,gZ=""+new URL("hugo-YLY7wexV.webp",import.meta.url).href,yZ=""+new URL("lavoisier-BOH7hRDh.webp",import.meta.url).href,bZ=""+new URL("lincoln-Cx_2RW-y.webp",import.meta.url).href,xZ=""+new URL("liszt-CuJRzHGm.webp",import.meta.url).href,vZ=""+new URL("louis14-DvazXuSf.webp",import.meta.url).href,MZ=""+new URL("lovelace-SWNihFmS.webp",import.meta.url).href,wZ=""+new URL("marie-antoinette-BGHzFSQL.webp",import.meta.url).href,AZ=""+new URL("marx-D6t7VABQ.webp",import.meta.url).href,kZ=""+new URL("mendeleiev-C8lU-BMD.webp",import.meta.url).href,CZ=""+new URL("mozart-BzfDD6LT.webp",import.meta.url).href,LZ=""+new URL("napoleon-B14sxytP.webp",import.meta.url).href,EZ=""+new URL("newton-xZbeo0FV.webp",import.meta.url).href,SZ=""+new URL("nightingale-QXoxiRF_.webp",import.meta.url).href,PZ=""+new URL("pasteur-Cr3K2WAI.webp",import.meta.url).href,TZ=""+new URL("rembrandt-aFDTmOkx.webp",import.meta.url).href,DZ=""+new URL("rousseau-BrqemSZ-.webp",import.meta.url).href,BZ=""+new URL("sand-B3KsF6Zz.webp",import.meta.url).href,RZ=""+new URL("shakespeare-B8Bu8lOa.webp",import.meta.url).href,FZ=""+new URL("sissi-CikQOGvU.webp",import.meta.url).href,$Z=""+new URL("tesla-D_6N9xZf.webp",import.meta.url).href,qZ=""+new URL("tolstoi-D7KRyTJc.webp",import.meta.url).href,_Z=""+new URL("van-gogh-bS-yN5xk.webp",import.meta.url).href,IZ=""+new URL("verne-DQJthu2o.webp",import.meta.url).href,OZ=""+new URL("voltaire-DoXFVott.webp",import.meta.url).href,UZ=Object.assign({"../assets/constellations/and.svg":jX,"../assets/constellations/aql.svg":GX,"../assets/constellations/aur.svg":zX,"../assets/constellations/boo.svg":VX,"../assets/constellations/cas.svg":JX,"../assets/constellations/cep.svg":WX,"../assets/constellations/cma.svg":HX,"../assets/constellations/crb.svg":YX,"../assets/constellations/cru.svg":XX,"../assets/constellations/crv.svg":KX,"../assets/constellations/cyg.svg":ZX,"../assets/constellations/del.svg":eK,"../assets/constellations/dra.svg":tK,"../assets/constellations/gem.svg":nK,"../assets/constellations/her.svg":oK,"../assets/constellations/leo.svg":rK,"../assets/constellations/lyr.svg":sK,"../assets/constellations/ori.svg":iK,"../assets/constellations/peg.svg":aK,"../assets/constellations/per.svg":cK,"../assets/constellations/sco.svg":lK,"../assets/constellations/sgr.svg":uK,"../assets/constellations/tau.svg":fK,"../assets/constellations/uma.svg":dK,"../assets/constellations/umi.svg":hK,"../assets/monuments/aboussimbel.webp":pK,"../assets/monuments/alhambra.webp":mK,"../assets/monuments/angkor.webp":gK,"../assets/monuments/arc.webp":yK,"../assets/monuments/basile.webp":bK,"../assets/monuments/bigben.webp":xK,"../assets/monuments/borobudur.webp":vK,"../assets/monuments/brandebourg.webp":MK,"../assets/monuments/carcassonne.webp":wK,"../assets/monuments/chambord.webp":AK,"../assets/monuments/chichen.webp":kK,"../assets/monuments/citeinterdite.webp":CK,"../assets/monuments/colisee.webp":LK,"../assets/monuments/djenne.webp":EK,"../assets/monuments/eiffel.webp":SK,"../assets/monuments/gizeh.webp":PK,"../assets/monuments/goldengate.webp":TK,"../assets/monuments/himeji.webp":DK,"../assets/monuments/liberte.webp":BK,"../assets/monuments/machupicchu.webp":RK,"../assets/monuments/moais.webp":FK,"../assets/monuments/msm.webp":$K,"../assets/monuments/muraille.webp":qK,"../assets/monuments/neuschwanstein.webp":_K,"../assets/monuments/notredame.webp":IK,"../assets/monuments/pantheon.webp":OK,"../assets/monuments/parthenon.webp":UK,"../assets/monuments/persepolis.webp":QK,"../assets/monuments/petra.webp":NK,"../assets/monuments/pise.webp":jK,"../assets/monuments/pontcharles.webp":GK,"../assets/monuments/pontdugard.webp":zK,"../assets/monuments/potala.webp":VK,"../assets/monuments/sagrada.webp":JK,"../assets/monuments/saintesophie.webp":WK,"../assets/monuments/shwedagon.webp":HK,"../assets/monuments/stonehenge.webp":YK,"../assets/monuments/tajmahal.webp":XK,"../assets/monuments/templeduciel.webp":KK,"../assets/monuments/towerbridge.webp":ZK,"../assets/portraits/bach.webp":eZ,"../assets/portraits/balzac.webp":tZ,"../assets/portraits/baudelaire.webp":nZ,"../assets/portraits/beethoven.webp":oZ,"../assets/portraits/berlioz.webp":rZ,"../assets/portraits/bernhardt.webp":sZ,"../assets/portraits/catherine2.webp":iZ,"../assets/portraits/chopin.webp":aZ,"../assets/portraits/curie.webp":cZ,"../assets/portraits/darwin.webp":lZ,"../assets/portraits/dumas.webp":uZ,"../assets/portraits/eiffel.webp":fZ,"../assets/portraits/einstein.webp":dZ,"../assets/portraits/elisabeth1.webp":hZ,"../assets/portraits/freud.webp":pZ,"../assets/portraits/galilee.webp":mZ,"../assets/portraits/hugo.webp":gZ,"../assets/portraits/lavoisier.webp":yZ,"../assets/portraits/lincoln.webp":bZ,"../assets/portraits/liszt.webp":xZ,"../assets/portraits/louis14.webp":vZ,"../assets/portraits/lovelace.webp":MZ,"../assets/portraits/marie-antoinette.webp":wZ,"../assets/portraits/marx.webp":AZ,"../assets/portraits/mendeleiev.webp":kZ,"../assets/portraits/mozart.webp":CZ,"../assets/portraits/napoleon.webp":LZ,"../assets/portraits/newton.webp":EZ,"../assets/portraits/nightingale.webp":SZ,"../assets/portraits/pasteur.webp":PZ,"../assets/portraits/rembrandt.webp":TZ,"../assets/portraits/rousseau.webp":DZ,"../assets/portraits/sand.webp":BZ,"../assets/portraits/shakespeare.webp":RZ,"../assets/portraits/sissi.webp":FZ,"../assets/portraits/tesla.webp":$Z,"../assets/portraits/tolstoi.webp":qZ,"../assets/portraits/van-gogh.webp":_Z,"../assets/portraits/verne.webp":IZ,"../assets/portraits/voltaire.webp":OZ}),QZ={portraits:{prefixe:"por-",dossier:"portraits"},monuments:{prefixe:"mon-",dossier:"monuments"},constellations:{prefixe:"cst-",dossier:"constellations"}},NZ=(()=>{const e={};for(const[t,n]of Object.entries(UZ)){const o=/assets\/([^/]+)\/([^/]+)\.(webp|svg)$/.exec(t);o&&(e[`${o[1]}/${o[2]}`]={src:n,cadre:o[3]==="webp"})}return e})();function jZ(e){const t=QZ[e.famille];return t?`${t.dossier}/${e.id.slice(t.prefixe.length)}`:null}function GZ(e){const t=jZ(e);return t?NZ[t]??null:null}function zZ(e){return e==="monuments"?"Monument à reconnaître":e==="constellations"?"Constellation à reconnaître":"Portrait à reconnaître"}const dP=[{id:"sav-portee",famille:"savoirs",domaine:"Musique",niveau:1,question:"Combien de lignes compte la portée de la notation musicale moderne ?",bonne:"Cinq",fausses:["Quatre","Six","Sept"],explication:"La portée moderne a cinq lignes. Le chant grégorien, lui, s'écrit encore sur une portée de quatre."},{id:"sav-bechamel",famille:"savoirs",domaine:"Gastronomie",niveau:1,question:"Quelle sauce se prépare avec du lait lié par un roux blanc ?",bonne:"La béchamel",fausses:["Le velouté","La sauce espagnole","La hollandaise"],explication:"La béchamel est un roux blanc mouillé au lait. Le velouté se mouille d'un fond blanc, l'espagnole d'un fond brun."},{id:"sav-esperluette",famille:"savoirs",domaine:"Langue",niveau:2,question:"Quel signe appelle-t-on « esperluette » ?",bonne:"&",fausses:["@","§","#"],explication:"L'esperluette & se lit « et » ; on l'appelle aussi perluète ou « et commercial »."},{id:"sav-perihelie",famille:"savoirs",domaine:"Astronomie",niveau:3,question:"Comment appelle-t-on le point de l'orbite d'une planète le plus proche du Soleil ?",bonne:"Le périhélie",fausses:["L'aphélie","Le périgée","L'apogée"],explication:"Au périhélie, la planète est au plus près du Soleil, à l'aphélie au plus loin. Périgée et apogée se disent d'une orbite autour de la Terre."},{id:"sav-cogito",famille:"savoirs",domaine:"Philosophie",niveau:4,question:"Dans quel ouvrage, paru en 1637, Descartes écrit-il « Je pense, donc je suis » ?",bonne:"Discours de la méthode",fausses:["Méditations métaphysiques","Principes de la philosophie","Les Passions de l'âme"],explication:"La formule paraît en 1637 dans le Discours de la méthode, écrit en français ; les Méditations (1641) et les Principes (1644) viennent après."},{id:"sav-quinte",famille:"savoirs",domaine:"Musique",niveau:5,question:"Combien de demi-tons compte une quinte juste ?",bonne:"Sept",fausses:["Cinq","Six","Huit"],explication:"De do à sol, une quinte juste, on compte sept demi-tons ; la quarte juste en compte cinq."},{id:"nat-araignee",famille:"nature",domaine:"Zoologie",niveau:1,question:"Combien de pattes compte une araignée ?",bonne:"Huit",fausses:["Six","Dix","Douze"],explication:"L'araignée est un arachnide : elle a huit pattes, soit quatre paires. Les insectes n'en ont que six."},{id:"nat-cumulonimbus",famille:"nature",domaine:"Météorologie",niveau:2,question:"Quel nuage, souvent coiffé d'une enclume, donne les orages ?",bonne:"Le cumulonimbus",fausses:["Le cirrus","Le stratus","L'altocumulus"],explication:"Le cumulonimbus s'élève parfois jusqu'au sommet de la troposphère, où il s'étale en enclume ; c'est le nuage d'orage."},{id:"nat-levraut",famille:"nature",domaine:"Zoologie",niveau:2,question:"Comment appelle-t-on le petit du lièvre ?",bonne:"Le levraut",fausses:["Le lapereau","Le marcassin","L'ourson"],explication:"Le levraut est le petit du lièvre ; le lapereau celui du lapin, le marcassin celui du sanglier."},{id:"nat-granite",famille:"nature",domaine:"Géologie",niveau:3,question:"Laquelle de ces roches naît du refroidissement lent d'un magma en profondeur ?",bonne:"Le granite",fausses:["Le basalte","Le calcaire","Le marbre"],explication:"Le granite, roche plutonique, cristallise lentement en profondeur, d'où ses gros cristaux ; le basalte se fige vite en surface."},{id:"nat-akenes",famille:"nature",domaine:"Botanique",niveau:4,question:"Botaniquement, que sont les petits grains à la surface d'une fraise ?",bonne:"Des akènes",fausses:["Des sépales","Des étamines","Des stomates"],explication:"Chaque grain est un akène, le vrai fruit, qui renferme une graine ; la chair rouge est le réceptacle de la fleur, gonflé."},{id:"nat-champignons",famille:"nature",domaine:"Biologie",niveau:5,question:"Dans l'arbre du vivant, de quel groupe les vrais champignons sont-ils le plus proches ?",bonne:"Les animaux",fausses:["Les plantes","Les bactéries","Les algues vertes"],explication:"Les vrais champignons (eumycètes) sont, comme les animaux, des opisthocontes : ils sont plus proches des animaux que des plantes."},{id:"art-carats",famille:"arts",domaine:"Orfèvrerie",niveau:1,question:"Combien de carats titre l'or pur ?",bonne:"24",fausses:["18","22","32"],explication:"L'or pur fait 24 carats ; l'or à 18 carats en contient 18 parts sur 24, soit 750 millièmes."},{id:"art-kaolin",famille:"arts",domaine:"Céramique",niveau:2,question:"Quelle argile blanche est la base de la porcelaine dure ?",bonne:"Le kaolin",fausses:["La bentonite","La terre de Sienne","La marne"],explication:"Le kaolin, argile très blanche, forme le corps de la porcelaine dure, avec le feldspath (fondant) et le quartz."},{id:"art-empattements",famille:"arts",domaine:"Typographie",niveau:2,question:"En typographie, comment appelle-t-on les petits traits qui terminent les lettres de certaines polices ?",bonne:"Les empattements",fausses:["Les ligatures","Les approches","Les crénages"],explication:"Les empattements sont les petits traits qui terminent les lettres ; une police qui n'en a pas est dite « sans empattement »."},{id:"art-ame",famille:"arts",domaine:"Lutherie",niveau:3,question:"Quelle petite tige de bois, coincée dans le violon, relie la table au fond ?",bonne:"L'âme",fausses:["Le chevalet","La barre","Le sillet"],explication:"L'âme, tenue sans colle entre la table et le fond, transmet les vibrations ; la barre, collée sous la table, la renforce."},{id:"art-epicea",famille:"arts",domaine:"Lutherie",niveau:4,question:"Quel bois sert traditionnellement à la table d'harmonie du violon ?",bonne:"L'épicéa",fausses:["L'érable","L'ébène","Le buis"],explication:"La table est en épicéa ; le fond, les éclisses et le manche sont en érable, la touche en ébène."},{id:"art-nerfs",famille:"arts",domaine:"Reliure",niveau:5,question:"En reliure, comment appelle-t-on les cordelettes de couture qui forment des reliefs en travers du dos d'un livre ?",bonne:"Les nerfs",fausses:["Les tranchefiles","Les coiffes","Les mors"],explication:"Les nerfs sont les cordelettes ou lanières sur lesquelles on coud les cahiers ; ils saillent au dos. Les tranchefiles bordent le dos en tête et en queue."},{id:"met-tribord",famille:"metiers",domaine:"Marine",niveau:1,question:"Sur un navire, comment appelle-t-on le côté droit quand on regarde vers l'avant ?",bonne:"Tribord",fausses:["Bâbord","La poupe","La proue"],explication:"Tribord est à droite en regardant vers l'avant, bâbord à gauche. La proue est l'avant du navire, la poupe l'arrière."},{id:"met-parer",famille:"metiers",domaine:"Boucherie",niveau:2,question:"En boucherie, que fait-on quand on « pare » une pièce de viande ?",bonne:"On ôte nerfs et graisse",fausses:["On l'entoure de lard","On la pique de lardons","On la ficelle"],explication:"Parer, c'est ôter nerfs, graisse et peau en trop. L'entourer de lard, c'est la barder ; la piquer de lardons, la larder."},{id:"met-marcottage",famille:"metiers",domaine:"Jardinage",niveau:3,question:"Quelle technique fait s'enraciner une tige encore attachée à la plante mère ?",bonne:"Le marcottage",fausses:["Le bouturage","Le greffage","Le semis"],explication:"La marcotte n'est détachée qu'une fois enracinée ; la bouture, elle, est détachée avant de s'enraciner."},{id:"met-echappement",famille:"metiers",domaine:"Horlogerie",niveau:3,question:"Dans une montre mécanique, quel organe libère l'énergie du ressort par petites impulsions régulières ?",bonne:"L'échappement",fausses:["Le barillet","Le remontoir","La masse oscillante"],explication:"L'échappement libère le rouage pas à pas, au rythme du balancier ; le barillet, lui, contient le ressort."},{id:"met-mortaise",famille:"metiers",domaine:"Menuiserie",niveau:2,question:"Dans un assemblage à tenon et mortaise, quelle est la partie creusée ?",bonne:"La mortaise",fausses:["Le tenon","L'épaulement","L'arasement"],explication:"La mortaise est la cavité qui reçoit le tenon, la partie saillante de l'autre pièce."},{id:"met-panneresse",famille:"metiers",domaine:"Maçonnerie",niveau:4,question:"Dans un mur, comment appelle-t-on une pierre posée en long, qui montre sa longueur en façade ?",bonne:"Une panneresse",fausses:["Une boutisse","Un claveau","Une clé de voûte"],explication:"La panneresse montre sa longueur en façade ; la boutisse, posée en travers du mur, n'en montre que le bout."},{id:"met-tourbillon",famille:"metiers",domaine:"Horlogerie",niveau:5,question:"Quel dispositif horloger fait tourner échappement et balancier dans une cage pour compenser la pesanteur ?",bonne:"Le tourbillon",fausses:["Le quantième perpétuel","La répétition minutes","Le chronographe"],explication:"Breveté par Breguet en 1801, le tourbillon fait tourner échappement et balancier dans une cage, pour moyenner les écarts dus à la pesanteur."},{id:"reg-cavalier",famille:"regles",domaine:"Échecs",niveau:1,question:"Aux échecs, quelle pièce se déplace en L ?",bonne:"Le cavalier",fausses:["Le fou","La tour","La dame"],explication:"Le cavalier va de deux cases dans un sens puis d'une de côté ; il peut passer par-dessus les autres pièces."},{id:"reg-newton",famille:"regles",domaine:"Unités",niveau:2,question:"Quelle unité du Système international mesure une force ?",bonne:"Le newton",fausses:["Le joule","Le pascal","Le watt"],explication:"Le newton mesure une force ; le joule une énergie, le pascal une pression, le watt une puissance."},{id:"reg-gueules",famille:"regles",domaine:"Héraldique",niveau:3,question:"En héraldique, quelle couleur désigne le mot « gueules » ?",bonne:"Le rouge",fausses:["Le bleu","Le vert","Le noir"],explication:"Gueules est le rouge du blason ; l'azur est le bleu, le sinople le vert, le sable le noir."},{id:"reg-bissextile",famille:"regles",domaine:"Calendrier",niveau:3,question:"Dans le calendrier grégorien, une année séculaire comme 1900 n'est bissextile que si elle est divisible par…",bonne:"400",fausses:["100","200","300"],explication:"1900 n'était pas bissextile, 2000 l'était : une année séculaire ne l'est que si elle est divisible par 400."},{id:"reg-unites",famille:"regles",domaine:"Unités",niveau:4,question:"Combien d'unités de base compte le Système international d'unités ?",bonne:"Sept",fausses:["Cinq","Six","Neuf"],explication:"Mètre, kilogramme, seconde, ampère, kelvin, mole et candela : toutes les autres unités en dérivent."},{id:"reg-contrariete",famille:"regles",domaine:"Héraldique",niveau:5,question:"Sur un champ d'azur, quel émail la règle du blason interdit-elle pour une pièce ?",bonne:"Gueules",fausses:["Or","Argent","Hermine"],explication:"Pas de couleur sur couleur ni de métal sur métal : azur et gueules sont des couleurs ; or et argent, des métaux ; l'hermine, une fourrure."},{id:"sav-mercure",famille:"savoirs",domaine:"Astronomie",niveau:1,question:"Quelle planète est la plus proche du Soleil ?",bonne:"Mercure",fausses:["Vénus","Mars","La Terre"],explication:"Mercure est la première planète du Système solaire en partant du Soleil ; viennent ensuite Vénus, la Terre et Mars."},{id:"sav-alphabet",famille:"savoirs",domaine:"Langue",niveau:1,question:"Combien de lettres compte l'alphabet français ?",bonne:"26",fausses:["24","25","28"],explication:"L'alphabet français compte vingt-six lettres, de A à Z ; les lettres accentuées n'en font pas de nouvelles."},{id:"sav-colomb",famille:"savoirs",domaine:"Histoire",niveau:1,question:"En quelle année Christophe Colomb atteint-il l'Amérique pour la première fois ?",bonne:"1492",fausses:["1453","1515","1789"],explication:"Parti d'Espagne en août 1492, Christophe Colomb aborde une île des Bahamas le 12 octobre 1492."},{id:"sav-eiffel",famille:"savoirs",domaine:"Histoire",niveau:1,question:"Quel monument parisien a été construit pour l'Exposition universelle de 1889 ?",bonne:"La tour Eiffel",fausses:["L'Arc de triomphe","Le Sacré-Cœur","Le Panthéon"],explication:"La tour Eiffel a été élevée pour l'Exposition universelle de 1889, qui célébrait le centenaire de la Révolution."},{id:"sav-hexagone",famille:"savoirs",domaine:"Géométrie",niveau:1,question:"Combien de côtés compte un hexagone ?",bonne:"Six",fausses:["Cinq","Sept","Huit"],explication:"Un hexagone a six côtés et six angles ; le mot vient du grec hexagônos, « à six angles »."},{id:"nat-pacifique",famille:"nature",domaine:"Géographie",niveau:1,question:"Quel est le plus grand océan du monde ?",bonne:"L'océan Pacifique",fausses:["L'océan Atlantique","L'océan Indien","L'océan Arctique"],explication:"Le Pacifique est le plus vaste des océans : il couvre à lui seul près du tiers de la surface de la Terre."},{id:"nat-dauphin",famille:"nature",domaine:"Zoologie",niveau:1,question:"Lequel de ces animaux marins est un mammifère ?",bonne:"Le dauphin",fausses:["Le requin","Le saumon","La tortue de mer"],explication:"Le dauphin respire de l'air par des poumons et allaite ses petits : c'est un mammifère, comme la baleine."},{id:"nat-photosynthese",famille:"nature",domaine:"Botanique",niveau:1,question:"Quel gaz les plantes absorbent-elles pour faire la photosynthèse ?",bonne:"Le dioxyde de carbone",fausses:["L'oxygène","L'azote","L'hélium"],explication:"À la lumière, les plantes vertes absorbent le dioxyde de carbone de l'air et rejettent de l'oxygène."},{id:"nat-dents",famille:"nature",domaine:"Corps humain",niveau:1,question:"Combien de dents compte la dentition complète d'un adulte, dents de sagesse comprises ?",bonne:"32",fausses:["28","30","36"],explication:"L'adulte a trente-deux dents définitives, dont les quatre dents de sagesse ; l'enfant a vingt dents de lait."},{id:"nat-loire",famille:"nature",domaine:"Géographie",niveau:1,question:"Quel est le plus long fleuve de France ?",bonne:"La Loire",fausses:["La Seine","Le Rhône","La Garonne"],explication:"Avec environ 1 000 km, la Loire est le plus long fleuve de France ; elle se jette dans l'Atlantique."},{id:"art-joconde",famille:"arts",domaine:"Peinture",niveau:1,question:"Qui a peint La Joconde ?",bonne:"Léonard de Vinci",fausses:["Michel-Ange","Raphaël","Botticelli"],explication:"La Joconde est l'œuvre de Léonard de Vinci, au début du XVIe siècle ; elle est au musée du Louvre."},{id:"art-guitare",famille:"arts",domaine:"Musique",niveau:1,question:"Combien de cordes compte une guitare classique ?",bonne:"Six",fausses:["Quatre","Cinq","Sept"],explication:"La guitare classique a six cordes, aujourd'hui en nylon."},{id:"art-miserables",famille:"arts",domaine:"Littérature",niveau:1,question:"Qui a écrit Les Misérables ?",bonne:"Victor Hugo",fausses:["Émile Zola","Alexandre Dumas","Honoré de Balzac"],explication:"Les Misérables, roman de Victor Hugo, paraît en 1862 ; on y suit Jean Valjean, Cosette et Gavroche."},{id:"art-penseur",famille:"arts",domaine:"Sculpture",niveau:1,question:"Quel sculpteur a créé Le Penseur ?",bonne:"Auguste Rodin",fausses:["Camille Claudel","Aristide Maillol","Auguste Bartholdi"],explication:"Le Penseur est d'Auguste Rodin ; il a d'abord été conçu pour La Porte de l'Enfer."},{id:"art-beethoven",famille:"arts",domaine:"Musique",niveau:1,question:"Quel compositeur a écrit la musique de l'hymne européen ?",bonne:"Ludwig van Beethoven",fausses:["Wolfgang Amadeus Mozart","Jean-Sébastien Bach","Frédéric Chopin"],explication:"L'hymne européen reprend le prélude de l'« Ode à la joie », quatrième mouvement de la Neuvième Symphonie de Beethoven."},{id:"reg-football",famille:"regles",domaine:"Football",niveau:1,question:"Au football, combien de joueurs chaque équipe compte-t-elle au plus sur le terrain ?",bonne:"Onze",fausses:["Neuf","Dix","Douze"],explication:"Chaque équipe aligne au plus onze joueurs, dont un gardien de but."},{id:"reg-stop",famille:"regles",domaine:"Code de la route",niveau:1,question:"En France, quelle forme a le panneau « Stop » ?",bonne:"Un octogone",fausses:["Un triangle","Un cercle","Un losange"],explication:"Le panneau « Stop » est un octogone rouge portant le mot STOP en blanc : il impose l'arrêt."},{id:"reg-echiquier",famille:"regles",domaine:"Échecs",niveau:1,question:"Combien de cases compte un échiquier ?",bonne:"64",fausses:["49","81","100"],explication:"L'échiquier a huit rangées de huit cases, soit soixante-quatre cases, claires et foncées en alternance."},{id:"reg-kilogramme",famille:"regles",domaine:"Unités",niveau:1,question:"Combien de grammes compte un kilogramme ?",bonne:"1 000",fausses:["100","500","10 000"],explication:"Le préfixe kilo- multiplie par mille : un kilogramme vaut mille grammes."},{id:"reg-essai",famille:"regles",domaine:"Rugby",niveau:1,question:"Au rugby à XV, combien de points rapporte un essai ?",bonne:"Cinq",fausses:["Trois","Quatre","Six"],explication:"Un essai vaut cinq points, et la transformation qui peut le suivre en ajoute deux."},{id:"sav-or-2",famille:"savoirs",domaine:"Chimie",niveau:2,question:"Quel est le symbole chimique de l'or ?",bonne:"Au",fausses:["Or","Ag","Go"],explication:"Le symbole de l'or, Au, vient de son nom latin, aurum ; Ag est celui de l'argent."},{id:"sav-palindrome-2",famille:"savoirs",domaine:"Langue",niveau:2,question:"Comment appelle-t-on un mot qui se lit de la même façon dans les deux sens, comme « radar » ?",bonne:"Un palindrome",fausses:["Une anagramme","Un homonyme","Un oxymore"],explication:"Un palindrome se lit pareil de gauche à droite et de droite à gauche ; une anagramme, elle, mélange les lettres d'un autre mot."},{id:"sav-roi-soleil-2",famille:"savoirs",domaine:"Histoire",niveau:2,question:"Quel roi de France fut surnommé le Roi-Soleil ?",bonne:"Louis XIV",fausses:["Louis XIII","Louis XV","Henri IV"],explication:"Louis XIV, roi de France de 1643 à 1715, avait choisi le soleil pour emblème."},{id:"sav-pi-2",famille:"savoirs",domaine:"Mathématiques",niveau:2,question:"Quelle lettre grecque désigne le rapport de la circonférence d'un cercle à son diamètre ?",bonne:"π (pi)",fausses:["φ (phi)","Σ (sigma)","Ω (oméga)"],explication:"Le nombre π, environ 3,14, est le rapport constant de la circonférence d'un cercle à son diamètre."},{id:"sav-jupiter-2",famille:"savoirs",domaine:"Astronomie",niveau:2,question:"Quelle est la plus grande planète du Système solaire ?",bonne:"Jupiter",fausses:["Saturne","Neptune","Uranus"],explication:"Jupiter, géante gazeuse, est la plus grande et la plus massive des planètes du Système solaire."},{id:"nat-chrysalide-2",famille:"nature",domaine:"Zoologie",niveau:2,question:"Entre la chenille et l'adulte, comment appelle-t-on le stade immobile du papillon ?",bonne:"La chrysalide",fausses:["Le têtard","L'imago","L'asticot"],explication:"La chrysalide est la nymphe du papillon : la chenille s'y transforme en adulte, qu'on appelle l'imago."},{id:"nat-coeur-2",famille:"nature",domaine:"Corps humain",niveau:2,question:"Combien de cavités compte le cœur humain ?",bonne:"Quatre",fausses:["Deux","Trois","Six"],explication:"Le cœur compte deux oreillettes, en haut, et deux ventricules, en bas."},{id:"nat-chlorophylle-2",famille:"nature",domaine:"Botanique",niveau:2,question:"Quel pigment donne leur couleur verte aux feuilles des plantes ?",bonne:"La chlorophylle",fausses:["Le carotène","La mélanine","L'hémoglobine"],explication:"La chlorophylle, pigment vert des plantes, capte la lumière nécessaire à la photosynthèse."},{id:"nat-stalactite-2",famille:"nature",domaine:"Géologie",niveau:2,question:"Dans une grotte, comment appelle-t-on la concrétion qui pend du plafond ?",bonne:"La stalactite",fausses:["La stalagmite","La moraine","Le menhir"],explication:"La stalactite descend de la voûte ; la stalagmite, elle, s'élève du sol."},{id:"nat-ornithorynque-2",famille:"nature",domaine:"Zoologie",niveau:2,question:"Lequel de ces mammifères pond des œufs ?",bonne:"L'ornithorynque",fausses:["Le kangourou","Le koala","Le tatou"],explication:"L'ornithorynque est un monotrème : un mammifère qui pond des œufs, puis allaite ses petits."},{id:"art-corbeau-2",famille:"arts",domaine:"Littérature",niveau:2,question:"Qui a écrit le vers « Maître Corbeau, sur un arbre perché » ?",bonne:"Jean de La Fontaine",fausses:["Charles Perrault","Molière","Pierre Corneille"],explication:"Ce vers ouvre « Le Corbeau et le Renard », la deuxième fable du premier livre des Fables de La Fontaine (1668)."},{id:"art-monet-2",famille:"arts",domaine:"Peinture",niveau:2,question:"Quel peintre a signé Impression, soleil levant, le tableau qui a donné son nom à l'impressionnisme ?",bonne:"Claude Monet",fausses:["Édouard Manet","Paul Cézanne","Edgar Degas"],explication:"Exposé en 1874, le tableau de Claude Monet inspira au critique Louis Leroy, par moquerie, le nom du mouvement."},{id:"art-saxophone-2",famille:"arts",domaine:"Musique",niveau:2,question:"Lequel de ces instruments, pourtant en métal, est classé parmi les bois ?",bonne:"Le saxophone",fausses:["La trompette","Le trombone","Le tuba"],explication:"Le saxophone, inventé par Adolphe Sax, produit le son par une anche, comme la clarinette : c'est un bois."},{id:"art-gothique-2",famille:"arts",domaine:"Architecture",niveau:2,question:"De quel style architectural relève la cathédrale Notre-Dame de Paris ?",bonne:"Gothique",fausses:["Roman","Baroque","Classique"],explication:"Bâtie sur l'île de la Cité, Notre-Dame de Paris est un chef-d'œuvre de l'art gothique."},{id:"reg-tennis-2",famille:"regles",domaine:"Sport",niveau:2,question:"Au tennis, dans un jeu, on compte les points 15, 30, puis…",bonne:"40",fausses:["35","45","50"],explication:"Dans un jeu, le premier point vaut 15, le deuxième 30 et le troisième 40."},{id:"reg-romain-2",famille:"regles",domaine:"Numération",niveau:2,question:"En chiffres romains, que vaut la lettre M ?",bonne:"1 000",fausses:["100","500","5 000"],explication:"En numération romaine, M vaut mille, D cinq cents et C cent."},{id:"reg-octet-2",famille:"regles",domaine:"Informatique",niveau:2,question:"Combien de bits compte un octet ?",bonne:"Huit",fausses:["Quatre","Dix","Seize"],explication:"Un octet est un groupe de huit bits."},{id:"reg-sos-2",famille:"regles",domaine:"Signaux",niveau:2,question:"En morse, quel signal de détresse s'écrit trois points, trois traits, trois points ?",bonne:"SOS",fausses:["Mayday","CQD","Pan-pan"],explication:"En morse, S s'écrit trois points et O trois traits ; SOS s'émet d'un seul tenant : ··· – – – ···."},{id:"sav-nantes-3",famille:"savoirs",domaine:"Histoire",niveau:3,question:"Quel roi de France a signé l'édit de Nantes en 1598 ?",bonne:"Henri IV",fausses:["Henri III","Louis XIII","Louis XIV"],explication:"Par l'édit de Nantes, Henri IV accorde aux protestants la liberté de culte, sous conditions. Louis XIV le révoque en 1685."},{id:"sav-potassium-3",famille:"savoirs",domaine:"Chimie",niveau:3,question:"Quel élément chimique a pour symbole K ?",bonne:"Le potassium",fausses:["Le krypton","Le calcium","Le phosphore"],explication:"Le symbole K vient de kalium, nom latin du potassium. Le krypton s'écrit Kr, le calcium Ca, le phosphore P."},{id:"sav-hyperbole-3",famille:"savoirs",domaine:"Langue",niveau:3,question:"Quelle figure de style exagère pour frapper l'esprit, comme « mourir de rire » ?",bonne:"L'hyperbole",fausses:["La litote","L'euphémisme","La métonymie"],explication:"L'hyperbole grossit l'expression. La litote et l'euphémisme, au contraire, disent moins pour suggérer davantage ou adoucir."},{id:"sav-hypotenuse-3",famille:"savoirs",domaine:"Géométrie",niveau:3,question:"Dans un triangle rectangle, comment appelle-t-on le côté opposé à l'angle droit ?",bonne:"L'hypoténuse",fausses:["La médiane","La bissectrice","La hauteur"],explication:"L'hypoténuse est le côté opposé à l'angle droit ; c'est le plus long des trois côtés."},{id:"sav-titan-3",famille:"savoirs",domaine:"Astronomie",niveau:3,question:"Autour de quelle planète tourne Titan ?",bonne:"Saturne",fausses:["Jupiter","Uranus","Neptune"],explication:"Titan est le plus grand satellite de Saturne. Ganymède est celui de Jupiter, Triton celui de Neptune."},{id:"nat-bile-3",famille:"nature",domaine:"Corps humain",niveau:3,question:"Quel organe produit la bile ?",bonne:"Le foie",fausses:["La vésicule biliaire","Le pancréas","L'estomac"],explication:"La bile est fabriquée par le foie ; la vésicule biliaire la stocke entre les repas."},{id:"nat-pieuvre-3",famille:"nature",domaine:"Zoologie",niveau:3,question:"Combien de cœurs possède une pieuvre ?",bonne:"Trois",fausses:["Un","Deux","Huit"],explication:"La pieuvre a trois cœurs : deux poussent le sang dans les branchies, le troisième l'envoie dans le reste du corps."},{id:"nat-etamine-3",famille:"nature",domaine:"Botanique",niveau:3,question:"Quelle partie de la fleur produit le pollen ?",bonne:"L'étamine",fausses:["Le pistil","Le sépale","Le pétale"],explication:"Le pollen se forme dans l'anthère, au sommet de l'étamine, l'organe mâle de la fleur. Le pistil en est l'organe femelle."},{id:"nat-ozone-3",famille:"nature",domaine:"Météorologie",niveau:3,question:"Dans quelle couche de l'atmosphère se trouve l'essentiel de l'ozone ?",bonne:"La stratosphère",fausses:["La troposphère","La mésosphère","La thermosphère"],explication:"Environ 90 % de l'ozone atmosphérique se trouve dans la stratosphère : c'est la couche d'ozone."},{id:"nat-salamandre-3",famille:"nature",domaine:"Zoologie",niveau:3,question:"Lequel de ces animaux est un amphibien ?",bonne:"La salamandre",fausses:["L'orvet","Le gecko","Le lézard vert"],explication:"La salamandre est un amphibien. L'orvet, malgré son allure de serpent, est un lézard sans pattes."},{id:"art-baudelaire-3",famille:"arts",domaine:"Littérature",niveau:3,question:"Quel poète a écrit Les Fleurs du mal ?",bonne:"Charles Baudelaire",fausses:["Paul Verlaine","Arthur Rimbaud","Stéphane Mallarmé"],explication:"Les Fleurs du mal paraissent en 1857 et valent à Baudelaire une condamnation pour outrage à la morale publique."},{id:"art-meduse-3",famille:"arts",domaine:"Peinture",niveau:3,question:"Quel peintre a réalisé Le Radeau de La Méduse ?",bonne:"Théodore Géricault",fausses:["Eugène Delacroix","Jacques-Louis David","Gustave Courbet"],explication:"Exposé au Salon de 1819, le tableau de Géricault montre les naufragés de la frégate La Méduse. Il est au Louvre."},{id:"art-sacre-3",famille:"arts",domaine:"Musique",niveau:3,question:"Quel compositeur a écrit Le Sacre du printemps, créé à Paris en 1913 ?",bonne:"Igor Stravinsky",fausses:["Claude Debussy","Maurice Ravel","Sergueï Prokofiev"],explication:"Créé au théâtre des Champs-Élysées le 29 mai 1913, le ballet de Stravinsky fait scandale le soir de sa première."},{id:"art-transept-3",famille:"arts",domaine:"Architecture",niveau:3,question:"Dans une église, comment appelle-t-on le vaisseau transversal qui forme les bras de la croix ?",bonne:"Le transept",fausses:["L'abside","Le chœur","Le narthex"],explication:"Le transept sépare la nef du chœur et donne à l'église son plan en croix."},{id:"art-unites-3",famille:"arts",domaine:"Théâtre",niveau:3,question:"Quelle règle du théâtre classique veut une seule action, en un seul lieu, en une seule journée ?",bonne:"La règle des trois unités",fausses:["La bienséance","La vraisemblance","La catharsis"],explication:"Unité d'action, de lieu et de temps : Boileau la résume par « Qu'en un lieu, qu'en un jour, un seul fait accompli »."},{id:"reg-birdie-3",famille:"regles",domaine:"Golf",niveau:3,question:"Au golf, comment appelle-t-on un trou joué en un coup de moins que le par ?",bonne:"Un birdie",fausses:["Un bogey","Un eagle","Un albatros"],explication:"Un birdie, c'est un coup sous le par ; un eagle, deux ; un albatros, trois. Un bogey est un coup au-dessus."},{id:"reg-mega-3",famille:"regles",domaine:"Unités",niveau:3,question:"Quel préfixe du Système international multiplie une unité par un million ?",bonne:"Méga",fausses:["Giga","Kilo","Téra"],explication:"Méga (M) vaut 10⁶. Kilo vaut mille, giga un milliard, téra mille milliards."},{id:"reg-dames-3",famille:"regles",domaine:"Jeux",niveau:3,question:"Aux dames internationales, combien de cases compte le damier ?",bonne:"100",fausses:["81","96","121"],explication:"Le damier international compte cent cases, cinquante claires et cinquante foncées ; chaque joueur y a vingt pions."},{id:"reg-roque-3",famille:"regles",domaine:"Échecs",niveau:3,question:"Aux échecs, quel coup déplace à la fois le roi et une tour ?",bonne:"Le roque",fausses:["Le pat","La prise en passant","La promotion"],explication:"Au roque, le roi se déplace de deux cases vers une tour, puis cette tour passe de l'autre côté du roi."},{id:"sav-villers-cotterets-4",famille:"savoirs",domaine:"Histoire",niveau:4,question:"Quelle ordonnance de François Ier, en 1539, impose le français dans les actes de justice et les actes notariés ?",bonne:"L'ordonnance de Villers-Cotterêts",fausses:["L'édit de Nantes","L'édit de Fontainebleau","Le concordat de Bologne"],explication:"Promulguée par François Ier en 1539, l'ordonnance de Villers-Cotterêts impose l'usage du français dans les actes judiciaires et notariés."},{id:"sav-westphalie-4",famille:"savoirs",domaine:"Histoire",niveau:4,question:"Quels traités, signés en 1648, mettent fin à la guerre de Trente Ans ?",bonne:"Les traités de Westphalie",fausses:["Le traité d'Utrecht","Le traité de Ryswick","Le traité de Vervins"],explication:"Les traités de Westphalie, conclus à Münster et à Osnabrück en 1648, mettent fin, dans l'espace germanique, à la guerre de Trente Ans, commencée en 1618."},{id:"sav-kepler-4",famille:"savoirs",domaine:"Astronomie",niveau:4,question:"Quel astronome a énoncé les trois lois du mouvement des planètes autour du Soleil ?",bonne:"Johannes Kepler",fausses:["Galilée","Nicolas Copernic","Tycho Brahe"],explication:"Kepler a tiré ses trois lois des observations de Tycho Brahe : les planètes décrivent des ellipses dont le Soleil occupe un foyer."},{id:"sav-tungstene-4",famille:"savoirs",domaine:"Chimie",niveau:4,question:"Quel est le symbole chimique du tungstène ?",bonne:"W",fausses:["Ti","Ta","Tg"],explication:"Le tungstène a pour symbole W, de son autre nom, wolfram. Ti est le symbole du titane, Ta celui du tantale."},{id:"sav-fortiori-4",famille:"savoirs",domaine:"Langue",niveau:4,question:"Que signifie la locution latine « a fortiori » ?",bonne:"À plus forte raison",fausses:["Après coup","Avant toute expérience","Par la force"],explication:"« A fortiori » veut dire « à plus forte raison ». « Après coup » se dit « a posteriori »."},{id:"sav-icosaedre-4",famille:"savoirs",domaine:"Mathématiques",niveau:4,question:"Combien de faces compte un icosaèdre ?",bonne:"20",fausses:["8","12","24"],explication:"Un icosaèdre est un polyèdre à vingt faces ; l'icosaèdre régulier a vingt faces triangulaires."},{id:"nat-hypophyse-4",famille:"nature",domaine:"Anatomie",niveau:4,question:"Quelle petite glande, logée à la base du cerveau, commande de nombreuses autres glandes endocrines ?",bonne:"L'hypophyse",fausses:["La thyroïde","L'épiphyse","La glande surrénale"],explication:"L'hypophyse règle par ses hormones l'activité de la thyroïde, de la corticosurrénale et des glandes sexuelles."},{id:"nat-talc-4",famille:"nature",domaine:"Minéralogie",niveau:4,question:"Quel minéral, le plus tendre, occupe le premier rang de l'échelle de dureté de Mohs ?",bonne:"Le talc",fausses:["Le gypse","La calcite","Le quartz"],explication:"L'échelle de Mohs va du talc (1) au diamant (10) ; le gypse est 2, la calcite 3, le quartz 7."},{id:"nat-ovaire-4",famille:"nature",domaine:"Botanique",niveau:4,question:"Au sens botanique, quelle partie de la fleur devient le fruit après la fécondation ?",bonne:"L'ovaire",fausses:["Le stigmate","Le sépale","Le pétale"],explication:"Après la fécondation, l'ovaire se transforme en fruit et les ovules qu'il contient en graines."},{id:"nat-caillette-4",famille:"nature",domaine:"Zoologie",niveau:4,question:"Chez les ruminants, quelle poche de l'estomac sécrète le suc gastrique ?",bonne:"La caillette",fausses:["La panse","Le bonnet","Le feuillet"],explication:"L'estomac des ruminants a quatre poches ; la caillette, la dernière, est l'estomac proprement dit : elle sécrète le suc gastrique."},{id:"nat-faine-4",famille:"nature",domaine:"Botanique",niveau:4,question:"Quel arbre donne les faines ?",bonne:"Le hêtre",fausses:["Le châtaignier","Le charme","Le noisetier"],explication:"La faine est le fruit du hêtre."},{id:"art-stendhal-4",famille:"arts",domaine:"Littérature",niveau:4,question:"Quel était le vrai nom de l'écrivain Stendhal ?",bonne:"Henri Beyle",fausses:["François-Marie Arouet","Aurore Dupin","Jean-Baptiste Poquelin"],explication:"Stendhal est le pseudonyme d'Henri Beyle. Arouet est Voltaire, Aurore Dupin George Sand, Poquelin Molière."},{id:"art-harpagon-4",famille:"arts",domaine:"Théâtre",niveau:4,question:"Dans quelle comédie de Molière Harpagon est-il le personnage principal ?",bonne:"L'Avare",fausses:["Le Misanthrope","Tartuffe","Le Bourgeois gentilhomme"],explication:"Harpagon est l'avare de la comédie de Molière, créée en 1668."},{id:"art-carmen-4",famille:"arts",domaine:"Musique",niveau:4,question:"Quel compositeur a écrit l'opéra Carmen ?",bonne:"Georges Bizet",fausses:["Charles Gounod","Jules Massenet","Giuseppe Verdi"],explication:"Carmen, opéra de Georges Bizet, a été créé à l'Opéra-Comique en 1875."},{id:"art-pei-4",famille:"arts",domaine:"Architecture",niveau:4,question:"Quel architecte a conçu la pyramide du Louvre ?",bonne:"Ieoh Ming Pei",fausses:["Jean Nouvel","Renzo Piano","Frank Gehry"],explication:"La pyramide du Louvre, inaugurée en 1989, est l'œuvre de l'architecte Ieoh Ming Pei."},{id:"art-fresque-4",famille:"arts",domaine:"Peinture",niveau:4,question:"Quelle technique de peinture murale se pratique sur un enduit encore frais ?",bonne:"La fresque",fausses:["La détrempe","La gouache","L'encaustique"],explication:"La fresque se peint sur un enduit frais : les pigments, délayés à l'eau, font corps avec lui en séchant."},{id:"reg-penalty-4",famille:"regles",domaine:"Football",niveau:4,question:"Au football à onze, à quelle distance du but se trouve le point de réparation ?",bonne:"11 mètres",fausses:["12 mètres","13 mètres","16 mètres"],explication:"Le point de réparation est à 11 mètres du milieu de la ligne de but, à égale distance des poteaux."},{id:"reg-en-passant-4",famille:"regles",domaine:"Échecs",niveau:4,question:"Aux échecs, qui seul peut être pris « en passant » ?",bonne:"Le pion",fausses:["Le cavalier","Le fou","La tour"],explication:"Seul un pion qui vient d'avancer de deux cases peut être pris en passant, par un pion adverse voisin, au coup suivant seulement, comme s'il n'avait avancé que d'une case."},{id:"reg-participe-4",famille:"regles",domaine:"Grammaire",niveau:4,question:"Avec l'auxiliaire « avoir », avec quoi le participe passé s'accorde-t-il ?",bonne:"Le complément d'objet direct placé avant",fausses:["Le sujet","Le complément d'objet direct placé après","Le complément d'objet indirect"],explication:"Avec « avoir », le participe passé s'accorde avec le complément d'objet direct quand celui-ci le précède : « les fleurs que j'ai cueillies »."},{id:"reg-mille-marin-4",famille:"regles",domaine:"Mesures",niveau:4,question:"Combien de mètres mesure un mille marin ?",bonne:"1 852",fausses:["1 500","1 609","2 000"],explication:"Le mille marin vaut 1 852 mètres ; un nœud, c'est un mille marin par heure."},{id:"reg-volley-4",famille:"regles",domaine:"Volley-ball",niveau:4,question:"Au volley-ball en salle, combien de touches une équipe a-t-elle au plus pour renvoyer le ballon, contre non compté ?",bonne:"Trois",fausses:["Deux","Quatre","Cinq"],explication:"Chaque équipe dispose de trois touches pour renvoyer le ballon, en plus du contact du contre."},{id:"sav-hapax-5",famille:"savoirs",domaine:"Langue",niveau:5,question:"Comment appelle-t-on un mot ou un emploi qui n'apparaît qu'une seule fois dans un corpus ?",bonne:"Un hapax",fausses:["Un néologisme","Un archaïsme","Un barbarisme"],explication:"Un hapax est un mot ou une forme dont on ne connaît qu'une seule occurrence dans un corpus donné."},{id:"sav-bouvines-5",famille:"savoirs",domaine:"Histoire",niveau:5,question:"En quelle année Philippe Auguste remporte-t-il la bataille de Bouvines ?",bonne:"1214",fausses:["1187","1302","1356"],explication:"Le 27 juillet 1214, à Bouvines, Philippe Auguste bat l'empereur Otton IV et ses alliés."},{id:"sav-verdun-5",famille:"savoirs",domaine:"Histoire",niveau:5,question:"Quel traité, en 843, partage l'empire carolingien entre les trois petits-fils de Charlemagne ?",bonne:"Le traité de Verdun",fausses:["Le traité de Troyes","Le traité d'Aix-la-Chapelle","Le traité de Saint-Clair-sur-Epte"],explication:"En 843, le traité de Verdun partage l'empire entre Lothaire, Louis le Germanique et Charles le Chauve."},{id:"sav-litote-5",famille:"savoirs",domaine:"Langue",niveau:5,question:"Quelle figure dit moins pour faire entendre plus, comme « Va, je ne te hais point » ?",bonne:"La litote",fausses:["L'hyperbole","L'anaphore","La métonymie"],explication:"La litote atténue l'expression pour en dire davantage : dans Le Cid, Chimène fait ainsi entendre à Rodrigue qu'elle l'aime."},{id:"sav-euclide-5",famille:"savoirs",domaine:"Mathématiques",niveau:5,question:"Quel mathématicien grec a donné son nom à l'algorithme qui calcule le plus grand commun diviseur de deux nombres ?",bonne:"Euclide",fausses:["Pythagore","Archimède","Thalès"],explication:"L'algorithme d'Euclide permet de trouver le plus grand commun diviseur (PGCD) de deux nombres entiers."},{id:"sav-avogadro-5",famille:"savoirs",domaine:"Physique",niveau:5,question:"Le nombre d'entités élémentaires contenues dans une mole porte le nom de quel savant ?",bonne:"Avogadro",fausses:["Boltzmann","Faraday","Planck"],explication:"Une mole contient exactement 6,022 140 76 × 10²³ entités élémentaires : c'est le nombre d'Avogadro."},{id:"nat-dioique-5",famille:"nature",domaine:"Botanique",niveau:5,question:"Comment dit-on d'une espèce végétale dont les fleurs mâles et les fleurs femelles poussent sur des pieds différents ?",bonne:"Dioïque",fausses:["Monoïque","Hermaphrodite","Épiphyte"],explication:"Une espèce dioïque porte ses fleurs mâles et ses fleurs femelles sur des pieds distincts ; chez une espèce monoïque, elles sont sur le même pied."},{id:"nat-marbre-5",famille:"nature",domaine:"Géologie",niveau:5,question:"Quelle roche métamorphique naît de la transformation d'un calcaire ?",bonne:"Le marbre",fausses:["L'ardoise","Le gneiss","Le quartzite"],explication:"Le marbre est un calcaire (ou une dolomie) transformé par le métamorphisme ; le quartzite, lui, résulte du métamorphisme des grès."},{id:"nat-holometabole-5",famille:"nature",domaine:"Entomologie",niveau:5,question:"Comment dit-on d'un insecte à métamorphose complète, comme le papillon ?",bonne:"Holométabole",fausses:["Hémimétabole","Amétabole","Ovovivipare"],explication:"Chez l'insecte holométabole, la métamorphose est complète : œuf, larve, nymphe, adulte, et l'adulte est tout différent de la larve."},{id:"nat-moho-5",famille:"nature",domaine:"Géologie",niveau:5,question:"Comment appelle-t-on la limite entre la croûte terrestre et le manteau ?",bonne:"La discontinuité de Mohorovičić",fausses:["La discontinuité de Gutenberg","La discontinuité de Lehmann","La zone de Benioff"],explication:"La discontinuité de Mohorovičić, ou Moho, sépare la croûte du manteau ; celle de Gutenberg sépare le manteau du noyau."},{id:"nat-hematie-5",famille:"nature",domaine:"Biologie",niveau:5,question:"Chez l'être humain, lesquelles de ces cellules du sang n'ont plus de noyau une fois mûres ?",bonne:"Les globules rouges",fausses:["Les lymphocytes","Les monocytes","Les granulocytes"],explication:"Les globules rouges, ou hématies, perdent leur noyau en mûrissant ; les globules blancs (lymphocytes, monocytes, granulocytes) en ont un."},{id:"art-outremer-5",famille:"arts",domaine:"Peinture",niveau:5,question:"Quel pigment bleu les peintres anciens tiraient-ils du lapis-lazuli ?",bonne:"L'outremer",fausses:["Le bleu de Prusse","Le smalt","Le bleu de cobalt"],explication:"L'outremer naturel est extrait du lapis-lazuli ; le smalt est un verre coloré au cobalt, le bleu de Prusse un pigment de synthèse."},{id:"art-tragiques-5",famille:"arts",domaine:"Littérature",niveau:5,question:"Quel poète a écrit Les Tragiques, épopée des guerres de Religion ?",bonne:"Agrippa d'Aubigné",fausses:["Pierre de Ronsard","Joachim du Bellay","François de Malherbe"],explication:"Agrippa d'Aubigné, protestant, compose Les Tragiques sur les guerres de Religion ; l'œuvre paraît en 1616."},{id:"art-carpeaux-5",famille:"arts",domaine:"Sculpture",niveau:5,question:"Quel sculpteur a réalisé La Danse pour la façade de l'Opéra Garnier ?",bonne:"Jean-Baptiste Carpeaux",fausses:["Auguste Rodin","François Rude","Auguste Bartholdi"],explication:"Carpeaux sculpte La Danse pour la façade de l'Opéra de Charles Garnier ; l'original est aujourd'hui au musée d'Orsay."},{id:"art-corinthien-5",famille:"arts",domaine:"Architecture",niveau:5,question:"Quel ordre d'architecture antique se reconnaît à son chapiteau orné de feuilles d'acanthe ?",bonne:"Le corinthien",fausses:["Le dorique","L'ionique","Le toscan"],explication:"Le chapiteau corinthien est orné de feuilles d'acanthe ; celui du dorique est nu."},{id:"art-developpement-5",famille:"arts",domaine:"Musique",niveau:5,question:"Dans la forme sonate classique, comment appelle-t-on la partie centrale où les thèmes exposés sont travaillés et transformés ?",bonne:"Le développement",fausses:["L'exposition","La réexposition","La coda"],explication:"La forme sonate enchaîne l'exposition des thèmes, leur développement, puis la réexposition."},{id:"reg-cinquante-5",famille:"regles",domaine:"Échecs",niveau:5,question:"Aux échecs, après combien de coups de chaque camp sans prise ni mouvement de pion un joueur peut-il réclamer la nulle ?",bonne:"50",fausses:["25","30","40"],explication:"Selon les règles de la FIDE, la nulle peut être réclamée quand les cinquante derniers coups de chaque joueur se sont joués sans prise ni mouvement de pion."},{id:"reg-kilo-5",famille:"regles",domaine:"Radiocommunications",niveau:5,question:"Dans l'alphabet d'épellation radio international (OTAN, OACI), quel mot désigne la lettre K ?",bonne:"Kilo",fausses:["King","Kappa","Kansas"],explication:"L'alphabet d'épellation de l'OACI et de l'OTAN épelle K « Kilo », comme A « Alfa » et B « Bravo »."},{id:"reg-chelem-5",famille:"regles",domaine:"Bridge",niveau:5,question:"Au bridge, combien de levées un camp doit-il réaliser pour un petit chelem ?",bonne:"12",fausses:["10","11","13"],explication:"Le petit chelem, c'est douze levées sur treize ; le grand chelem, les treize."},{id:"reg-tarot-5",famille:"regles",domaine:"Jeux de cartes",niveau:5,question:"Combien de cartes compte le jeu de tarot français ?",bonne:"78",fausses:["52","54","64"],explication:"Le tarot français se joue avec 78 cartes, dont 21 atouts et l'Excuse."},{id:"reg-oeil-5",famille:"regles",domaine:"Orthographe",niveau:5,question:"Quel est le pluriel de « œil-de-bœuf », la petite fenêtre ronde ?",bonne:"Des œils-de-bœuf",fausses:["Des yeux-de-bœuf","Des œils-de-bœufs","Des yeux-de-bœufs"],explication:"Dans les noms composés comme œil-de-bœuf, le pluriel d'œil est « œils » : des œils-de-bœuf."},{id:"sav-diese-m1",famille:"savoirs",domaine:"Musique",niveau:1,question:"Quel signe, placé devant une note, a pour rôle de la hausser d'un demi-ton ?",bonne:"Le dièse",fausses:["Le bémol","Le bécarre","Le point d'orgue"],explication:"Le dièse hausse la note d'un demi-ton, le bémol l'abaisse d'un demi-ton, le bécarre annule l'un ou l'autre."},{id:"art-vivaldi-m1",famille:"arts",domaine:"Musique",niveau:1,question:"Quel compositeur a écrit Les Quatre Saisons ?",bonne:"Antonio Vivaldi",fausses:["Jean-Sébastien Bach","Georg Friedrich Haendel","Wolfgang Amadeus Mozart"],explication:"Les Quatre Saisons sont des concertos d'Antonio Vivaldi."},{id:"sav-ronde-m2",famille:"savoirs",domaine:"Musique",niveau:2,question:"Dans la notation musicale, combien de noires vaut une ronde ?",bonne:"Quatre",fausses:["Deux","Trois","Huit"],explication:"Une ronde vaut deux blanches, soit quatre noires."},{id:"art-flute-m2",famille:"arts",domaine:"Musique",niveau:2,question:"Quel compositeur a écrit l'opéra La Flûte enchantée ?",bonne:"Wolfgang Amadeus Mozart",fausses:["Joseph Haydn","Ludwig van Beethoven","Franz Schubert"],explication:"La Flûte enchantée, opéra en allemand de Mozart, a été créée à Vienne en 1791."},{id:"sav-crescendo-m3",famille:"savoirs",domaine:"Musique",niveau:3,question:"Quel terme italien demande de jouer de plus en plus fort ?",bonne:"Crescendo",fausses:["Decrescendo","Staccato","Legato"],explication:"Crescendo demande d'augmenter progressivement l'intensité ; decrescendo, de la diminuer."},{id:"art-bolero-m3",famille:"arts",domaine:"Musique",niveau:3,question:"Quel compositeur a écrit le Boléro, créé à l'Opéra de Paris en 1928 ?",bonne:"Maurice Ravel",fausses:["Claude Debussy","Erik Satie","Paul Dukas"],explication:"Le Boléro de Ravel, commandé par Ida Rubinstein, a été créé en ballet à l'Opéra de Paris en 1928."},{id:"sav-chromatique-m4",famille:"savoirs",domaine:"Musique",niveau:4,question:"Comment appelle-t-on la gamme qui procède uniquement par demi-tons ?",bonne:"La gamme chromatique",fausses:["La gamme diatonique","La gamme par tons","La gamme pentatonique"],explication:"La gamme chromatique compte douze demi-tons ; la gamme diatonique mêle tons et demi-tons."},{id:"art-cygne-m4",famille:"arts",domaine:"Musique",niveau:4,question:"Dans Le Carnaval des animaux de Saint-Saëns, quel instrument chante Le Cygne ?",bonne:"Le violoncelle",fausses:["Le violon","La flûte","La clarinette"],explication:"Le Cygne est une page pour violoncelle, accompagné à l'origine par deux pianos."},{id:"sav-dominante-m5",famille:"savoirs",domaine:"Musique",niveau:5,question:"Comment appelle-t-on le cinquième degré de la gamme diatonique ?",bonne:"La dominante",fausses:["La sous-dominante","La médiante","La sensible"],explication:"En do majeur, la dominante est le sol ; la médiante est le troisième degré, la sous-dominante le quatrième."},{id:"art-rameau-m5",famille:"arts",domaine:"Musique",niveau:5,question:"Quel compositeur a écrit Les Indes galantes, créées à Paris en 1735 ?",bonne:"Jean-Philippe Rameau",fausses:["Jean-Baptiste Lully","François Couperin","Marc-Antoine Charpentier"],explication:"Les Indes galantes, opéra-ballet de Rameau sur un livret de Fuzelier, ont été créées à l'Académie royale de musique en 1735."},{id:"por-napoleon",famille:"portraits",domaine:"Histoire",niveau:1,question:"Qui est-ce ?",bonne:"Napoléon Bonaparte",fausses:["Talleyrand","Louis XVIII","Le maréchal Ney"],explication:"Peint par Jacques-Louis David, 1812."},{id:"por-einstein",famille:"portraits",domaine:"Sciences",niveau:1,question:"Qui est-ce ?",bonne:"Albert Einstein",fausses:["Max Planck","Niels Bohr","Sigmund Freud"],explication:"Photographié par Underwood & Underwood, 1921."},{id:"por-hugo",famille:"portraits",domaine:"Littérature",niveau:1,question:"Qui est-ce ?",bonne:"Victor Hugo",fausses:["Jules Verne","Émile Zola","Alexandre Dumas"],explication:"Photographié par Étienne Carjat, 1876."},{id:"por-mozart",famille:"portraits",domaine:"Musique",niveau:1,question:"Qui est-ce ?",bonne:"Wolfgang Amadeus Mozart",fausses:["Joseph Haydn","Antonio Salieri","Franz Schubert"],explication:"Peint après sa mort par Barbara Krafft, 1819."},{id:"por-louis14",famille:"portraits",domaine:"Histoire",niveau:1,question:"Qui est-ce ?",bonne:"Louis XIV",fausses:["Louis XIII","Louis XV","Henri IV"],explication:"Peint par Hyacinthe Rigaud et son atelier, 1702."},{id:"por-curie",famille:"portraits",domaine:"Sciences",niveau:1,question:"Qui est-ce ?",bonne:"Marie Curie",fausses:["Ada Lovelace","Florence Nightingale","Lise Meitner"],explication:"Portrait de la Fondation Nobel, prix de chimie 1911."},{id:"por-beethoven",famille:"portraits",domaine:"Musique",niveau:1,question:"Qui est-ce ?",bonne:"Ludwig van Beethoven",fausses:["Franz Schubert","Johannes Brahms","Frédéric Chopin"],explication:"Peint par Joseph Karl Stieler, 1820."},{id:"por-pasteur",famille:"portraits",domaine:"Sciences",niveau:1,question:"Qui est-ce ?",bonne:"Louis Pasteur",fausses:["Claude Bernard","Robert Koch","Joseph Lister"],explication:"Photographié par l'atelier Nadar."},{id:"por-lincoln",famille:"portraits",domaine:"Histoire",niveau:2,question:"Qui est-ce ?",bonne:"Abraham Lincoln",fausses:["George Washington","Ulysses S. Grant","Thomas Jefferson"],explication:"Photographié par Alexander Gardner, 1863."},{id:"por-bach",famille:"portraits",domaine:"Musique",niveau:2,question:"Qui est-ce ?",bonne:"Jean-Sébastien Bach",fausses:["Georg F. Haendel","Antonio Vivaldi","Joseph Haydn"],explication:"Peint par Elias Gottlob Haussmann, vers 1746-1748."},{id:"por-darwin",famille:"portraits",domaine:"Sciences",niveau:2,question:"Qui est-ce ?",bonne:"Charles Darwin",fausses:["Louis Pasteur","Gregor Mendel","Alfred R. Wallace"],explication:"Photographié par Herbert Rose Barraud, 1881."},{id:"por-shakespeare",famille:"portraits",domaine:"Littérature",niveau:2,question:"Qui est-ce ?",bonne:"William Shakespeare",fausses:["Molière","Miguel de Cervantes","Christopher Marlowe"],explication:"Gravé par Martin Droeshout, 1623."},{id:"por-freud",famille:"portraits",domaine:"Sciences",niveau:2,question:"Qui est-ce ?",bonne:"Sigmund Freud",fausses:["Carl Gustav Jung","Alfred Adler","Jean-Martin Charcot"],explication:"Photographié par Max Halberstadt, vers 1921."},{id:"por-van-gogh",famille:"portraits",domaine:"Peinture",niveau:2,question:"Qui est-ce ?",bonne:"Vincent van Gogh",fausses:["Paul Gauguin","Paul Cézanne","Claude Monet"],explication:"Autoportrait, 1889."},{id:"por-marx",famille:"portraits",domaine:"Philosophie",niveau:2,question:"Qui est-ce ?",bonne:"Karl Marx",fausses:["Friedrich Engels","Mikhaïl Bakounine","Pierre-Joseph Proudhon"],explication:"Photographié par John Mayall, 1875."},{id:"por-sissi",famille:"portraits",domaine:"Histoire",niveau:2,question:"Qui est-ce ?",bonne:"Sissi",fausses:["L'impératrice Eugénie","La reine Victoria","Charlotte de Belgique"],explication:"Peinte par Franz Xaver Winterhalter, 1865."},{id:"por-elisabeth1",famille:"portraits",domaine:"Histoire",niveau:3,question:"Qui est-ce ?",bonne:"Élisabeth Ire",fausses:["Marie Stuart","Catherine de Médicis","Marie Tudor"],explication:"Peinte par un artiste inconnu (portrait Darnley), vers 1575."},{id:"por-marie-antoinette",famille:"portraits",domaine:"Histoire",niveau:3,question:"Qui est-ce ?",bonne:"Marie-Antoinette",fausses:["Joséphine de Beauharnais","Madame de Pompadour","Madame du Barry"],explication:"Peinte par Élisabeth Vigée Le Brun, 1783."},{id:"por-newton",famille:"portraits",domaine:"Sciences",niveau:3,question:"Qui est-ce ?",bonne:"Isaac Newton",fausses:["Galilée","Johannes Kepler","Gottfried Leibniz"],explication:"Peint par Godfrey Kneller, 1689."},{id:"por-chopin",famille:"portraits",domaine:"Musique",niveau:3,question:"Qui est-ce ?",bonne:"Frédéric Chopin",fausses:["Franz Liszt","Robert Schumann","Felix Mendelssohn"],explication:"Photographié par Louis-Auguste Bisson, vers 1849."},{id:"por-sand",famille:"portraits",domaine:"Littérature",niveau:3,question:"Qui est-ce ?",bonne:"George Sand",fausses:["Madame de Staël","Marie d'Agoult","Juliette Drouet"],explication:"Peinte par Auguste Charpentier, vers 1838."},{id:"por-baudelaire",famille:"portraits",domaine:"Littérature",niveau:3,question:"Qui est-ce ?",bonne:"Charles Baudelaire",fausses:["Paul Verlaine","Gérard de Nerval","Arthur Rimbaud"],explication:"Photographié par Étienne Carjat, vers 1862."},{id:"por-verne",famille:"portraits",domaine:"Littérature",niveau:3,question:"Qui est-ce ?",bonne:"Jules Verne",fausses:["H. G. Wells","Alexandre Dumas","Émile Zola"],explication:"Photographié par Félix Nadar."},{id:"por-balzac",famille:"portraits",domaine:"Littérature",niveau:3,question:"Qui est-ce ?",bonne:"Honoré de Balzac",fausses:["Gustave Flaubert","Stendhal","Victor Hugo"],explication:"Daguerréotype de Louis-Auguste Bisson, 1842."},{id:"por-voltaire",famille:"portraits",domaine:"Philosophie",niveau:4,question:"Qui est-ce ?",bonne:"Voltaire",fausses:["Jean-Jacques Rousseau","Denis Diderot","Montesquieu"],explication:"Peint par Nicolas de Largillierre, entre 1718 et 1724."},{id:"por-tolstoi",famille:"portraits",domaine:"Littérature",niveau:4,question:"Qui est-ce ?",bonne:"Léon Tolstoï",fausses:["Fiodor Dostoïevski","Ivan Tourgueniev","Anton Tchekhov"],explication:"Peint par Ivan Kramskoï, 1873."},{id:"por-galilee",famille:"portraits",domaine:"Sciences",niveau:4,question:"Qui est-ce ?",bonne:"Galilée",fausses:["Nicolas Copernic","Johannes Kepler","Tycho Brahe"],explication:"Attribué à Justus Sustermans, vers 1640."},{id:"por-tesla",famille:"portraits",domaine:"Sciences",niveau:4,question:"Qui est-ce ?",bonne:"Nikola Tesla",fausses:["Thomas Edison","Guglielmo Marconi","Alexander Graham Bell"],explication:"Photographié par Napoleon Sarony, vers 1890."},{id:"por-liszt",famille:"portraits",domaine:"Musique",niveau:4,question:"Qui est-ce ?",bonne:"Franz Liszt",fausses:["Niccolò Paganini","Hector Berlioz","Richard Wagner"],explication:"Photographié par l'atelier Nadar, 1886."},{id:"por-eiffel",famille:"portraits",domaine:"Ingénierie",niveau:4,question:"Qui est-ce ?",bonne:"Gustave Eiffel",fausses:["Ferdinand de Lesseps","Le baron Haussmann","Fulgence Bienvenüe"],explication:"Photographié par l'atelier Nadar, 1888."},{id:"por-dumas",famille:"portraits",domaine:"Littérature",niveau:4,question:"Qui est-ce ?",bonne:"Alexandre Dumas",fausses:["Eugène Sue","Théophile Gautier","Honoré de Balzac"],explication:"Photographié par Nadar, 1855."},{id:"por-rembrandt",famille:"portraits",domaine:"Peinture",niveau:4,question:"Qui est-ce ?",bonne:"Rembrandt",fausses:["Johannes Vermeer","Pierre Paul Rubens","Frans Hals"],explication:"Autoportrait, 1659."},{id:"por-nightingale",famille:"portraits",domaine:"Histoire",niveau:5,question:"Qui est-ce ?",bonne:"Florence Nightingale",fausses:["Clara Barton","Mary Seacole","Ada Lovelace"],explication:"Photographiée par Henry Hering."},{id:"por-catherine2",famille:"portraits",domaine:"Histoire",niveau:5,question:"Qui est-ce ?",bonne:"Catherine II",fausses:["Marie-Thérèse d'Autriche","Élisabeth de Russie","Marie-Antoinette"],explication:"Peinte d'après Alexandre Roslin, années 1780."},{id:"por-lovelace",famille:"portraits",domaine:"Sciences",niveau:5,question:"Qui est-ce ?",bonne:"Ada Lovelace",fausses:["Mary Shelley","Mary Somerville","Florence Nightingale"],explication:"Aquarelle attribuée à Alfred Edward Chalon, vers 1840."},{id:"por-bernhardt",famille:"portraits",domaine:"Théâtre",niveau:5,question:"Qui est-ce ?",bonne:"Sarah Bernhardt",fausses:["Réjane","Eleonora Duse","Rachel Félix"],explication:"Photographiée par Nadar, vers 1864."},{id:"por-mendeleiev",famille:"portraits",domaine:"Sciences",niveau:5,question:"Qui est-ce ?",bonne:"Dmitri Mendeleïev",fausses:["Alexandre Boutlerov","Ivan Pavlov","Lothar Meyer"],explication:"Peint à l'aquarelle par Ilia Répine, 1885."},{id:"por-lavoisier",famille:"portraits",domaine:"Sciences",niveau:5,question:"Qui est-ce ?",bonne:"Antoine Lavoisier",fausses:["Joseph Priestley","Claude Berthollet","Henry Cavendish"],explication:"Peint par Jacques-Louis David, avec son épouse, 1788."},{id:"por-rousseau",famille:"portraits",domaine:"Philosophie",niveau:5,question:"Qui est-ce ?",bonne:"Jean-Jacques Rousseau",fausses:["Denis Diderot","Voltaire","Jean d'Alembert"],explication:"Pastel de Maurice Quentin de La Tour, réplique de son portrait du Salon de 1753."},{id:"por-berlioz",famille:"portraits",domaine:"Musique",niveau:5,question:"Qui est-ce ?",bonne:"Hector Berlioz",fausses:["Charles Gounod","Georges Bizet","Camille Saint-Saëns"],explication:"Photographié par Pierre Petit, 1863."},{id:"cst-ori",famille:"constellations",domaine:"Astronomie",niveau:1,question:"Quelle est cette constellation ?",bonne:"Orion",fausses:["La Grande Ourse","Cassiopée","Le Scorpion"],explication:"Le Chasseur : ses trois étoiles alignées forment le Baudrier."},{id:"cst-uma",famille:"constellations",domaine:"Astronomie",niveau:1,question:"Quelle est cette constellation ?",bonne:"La Grande Ourse",fausses:["La Petite Ourse","Orion","Cassiopée"],explication:"Sept de ses étoiles forment la Grande Casserole, aussi appelée le Grand Chariot."},{id:"cst-cas",famille:"constellations",domaine:"Astronomie",niveau:1,question:"Quelle est cette constellation ?",bonne:"Cassiopée",fausses:["Orion","La Grande Ourse","Le Lion"],explication:"Ses cinq étoiles principales dessinent un W."},{id:"cst-cru",famille:"constellations",domaine:"Astronomie",niveau:1,question:"Quelle est cette constellation ?",bonne:"La Croix du Sud",fausses:["Orion","Cassiopée","Le Scorpion"],explication:"La plus petite des 88 constellations ; c'est une constellation du ciel austral."},{id:"cst-sco",famille:"constellations",domaine:"Astronomie",niveau:1,question:"Quelle est cette constellation ?",bonne:"Le Scorpion",fausses:["Le Sagittaire","Le Lion","Orion"],explication:"Son étoile la plus brillante est Antarès, une supergéante rouge."},{id:"cst-umi",famille:"constellations",domaine:"Astronomie",niveau:2,question:"Quelle est cette constellation ?",bonne:"La Petite Ourse",fausses:["La Grande Ourse","Le Dragon","Cassiopée"],explication:"Le bout de sa queue est l'étoile Polaire."},{id:"cst-cyg",famille:"constellations",domaine:"Astronomie",niveau:2,question:"Quelle est cette constellation ?",bonne:"Le Cygne",fausses:["La Croix du Sud","L'Aigle","La Lyre"],explication:"Son étoile la plus brillante, Deneb, est l'un des trois sommets du Triangle d'été."},{id:"cst-leo",famille:"constellations",domaine:"Astronomie",niveau:2,question:"Quelle est cette constellation ?",bonne:"Le Lion",fausses:["La Vierge","Le Cancer","Le Taureau"],explication:"Son étoile la plus brillante est Régulus."},{id:"cst-tau",famille:"constellations",domaine:"Astronomie",niveau:2,question:"Quelle est cette constellation ?",bonne:"Le Taureau",fausses:["Le Bélier","Orion","Les Gémeaux"],explication:"Son étoile la plus brillante est Aldébaran ; l'amas des Pléiades est dans ses limites."},{id:"cst-gem",famille:"constellations",domaine:"Astronomie",niveau:2,question:"Quelle est cette constellation ?",bonne:"Les Gémeaux",fausses:["Le Cancer","Le Taureau","Le Cocher"],explication:"Ses deux étoiles les plus brillantes portent le nom des jumeaux de la mythologie, Castor et Pollux."},{id:"cst-peg",famille:"constellations",domaine:"Astronomie",niveau:3,question:"Quelle est cette constellation ?",bonne:"Pégase",fausses:["Andromède","Le Verseau","Céphée"],explication:"Trois de ses étoiles et une d'Andromède forment le Grand Carré."},{id:"cst-sgr",famille:"constellations",domaine:"Astronomie",niveau:3,question:"Quelle est cette constellation ?",bonne:"Le Sagittaire",fausses:["Le Scorpion","Le Capricorne","Le Verseau"],explication:"Le centre de notre galaxie se trouve dans sa direction."},{id:"cst-lyr",famille:"constellations",domaine:"Astronomie",niveau:3,question:"Quelle est cette constellation ?",bonne:"La Lyre",fausses:["L'Aigle","Le Cygne","Hercule"],explication:"Son étoile la plus brillante est Véga."},{id:"cst-aql",famille:"constellations",domaine:"Astronomie",niveau:3,question:"Quelle est cette constellation ?",bonne:"L'Aigle",fausses:["Le Cygne","La Lyre","Le Dauphin"],explication:"Son étoile la plus brillante est Altaïr."},{id:"cst-and",famille:"constellations",domaine:"Astronomie",niveau:3,question:"Quelle est cette constellation ?",bonne:"Andromède",fausses:["Pégase","Persée","Cassiopée"],explication:"Elle abrite la galaxie d'Andromède, la galaxie géante la plus proche de la nôtre."},{id:"cst-per",famille:"constellations",domaine:"Astronomie",niveau:4,question:"Quelle est cette constellation ?",bonne:"Persée",fausses:["Andromède","Le Cocher","Cassiopée"],explication:"Les étoiles filantes des Perséides semblent venir de sa direction."},{id:"cst-boo",famille:"constellations",domaine:"Astronomie",niveau:4,question:"Quelle est cette constellation ?",bonne:"Le Bouvier",fausses:["La Couronne boréale","Hercule","La Vierge"],explication:"Son étoile la plus brillante est Arcturus."},{id:"cst-aur",famille:"constellations",domaine:"Astronomie",niveau:4,question:"Quelle est cette constellation ?",bonne:"Le Cocher",fausses:["Persée","Les Gémeaux","Le Taureau"],explication:"Son étoile la plus brillante est Capella."},{id:"cst-dra",famille:"constellations",domaine:"Astronomie",niveau:4,question:"Quelle est cette constellation ?",bonne:"Le Dragon",fausses:["La Petite Ourse","Céphée","Le Serpent"],explication:"Il serpente entre la Grande Ourse et la Petite Ourse."},{id:"cst-her",famille:"constellations",domaine:"Astronomie",niveau:4,question:"Quelle est cette constellation ?",bonne:"Hercule",fausses:["Le Bouvier","Ophiuchus","La Lyre"],explication:"Elle abrite l'amas globulaire M13."},{id:"cst-cep",famille:"constellations",domaine:"Astronomie",niveau:5,question:"Quelle est cette constellation ?",bonne:"Céphée",fausses:["Cassiopée","Le Dragon","La Girafe"],explication:"Elle a donné leur nom aux céphéides, des étoiles variables, d'après Delta Cephei."},{id:"cst-crb",famille:"constellations",domaine:"Astronomie",niveau:5,question:"Quelle est cette constellation ?",bonne:"La Couronne boréale",fausses:["La Couronne australe","Le Dauphin","La Flèche"],explication:"Ses étoiles principales dessinent un arc de cercle."},{id:"cst-del",famille:"constellations",domaine:"Astronomie",niveau:5,question:"Quelle est cette constellation ?",bonne:"Le Dauphin",fausses:["La Flèche","Le Petit Cheval","L'Aigle"],explication:"Une petite constellation boréale, au sud du Cygne."},{id:"cst-cma",famille:"constellations",domaine:"Astronomie",niveau:5,question:"Quelle est cette constellation ?",bonne:"Le Grand Chien",fausses:["Le Petit Chien","Orion","La Licorne"],explication:"Son étoile la plus brillante, Sirius, est la plus brillante du ciel nocturne."},{id:"cst-crv",famille:"constellations",domaine:"Astronomie",niveau:5,question:"Quelle est cette constellation ?",bonne:"Le Corbeau",fausses:["La Coupe","La Vierge","L'Hydre"],explication:"Ses quatre étoiles principales dessinent un quadrilatère, au sud de la Vierge."},{id:"mon-eiffel",famille:"monuments",domaine:"Monuments",niveau:1,question:"Quel est ce monument ?",bonne:"La tour Eiffel",fausses:["La tour de Pise","Big Ben","L'Empire State Building"],explication:"À Paris, élevée pour l'Exposition universelle de 1889."},{id:"mon-liberte",famille:"monuments",domaine:"Monuments",niveau:1,question:"Quel est ce monument ?",bonne:"La statue de la Liberté",fausses:["Le Christ Rédempteur","La Petite Sirène","Le Manneken-Pis"],explication:"À New York, offerte par la France aux États-Unis et inaugurée en 1886."},{id:"mon-colisee",famille:"monuments",domaine:"Monuments",niveau:1,question:"Quel est ce monument ?",bonne:"Le Colisée",fausses:["Le Parthénon","Les arènes de Nîmes","Le Panthéon de Rome"],explication:"Le plus grand amphithéâtre de la Rome antique, inauguré en 80."},{id:"mon-gizeh",famille:"monuments",domaine:"Monuments",niveau:1,question:"Quel est ce monument ?",bonne:"Les pyramides de Gizeh",fausses:["Chichén Itzá","La pyramide du Louvre","Les temples d'Abou Simbel"],explication:"La grande pyramide, celle de Khéops, est la seule des Sept Merveilles du monde antique encore debout."},{id:"mon-tajmahal",famille:"monuments",domaine:"Monuments",niveau:1,question:"Quel est ce monument ?",bonne:"Le Taj Mahal",fausses:["La mosquée Bleue d'Istanbul","L'Alhambra","Le palais du Potala"],explication:"À Agra, mausolée de marbre blanc élevé par l'empereur Shah Jahan pour son épouse."},{id:"mon-pise",famille:"monuments",domaine:"Monuments",niveau:1,question:"Quel est ce monument ?",bonne:"La tour de Pise",fausses:["Big Ben","La tour Eiffel","Le campanile de Saint-Marc"],explication:"Le clocher de la cathédrale de Pise, penché depuis sa construction."},{id:"mon-bigben",famille:"monuments",domaine:"Monuments",niveau:1,question:"Quel est ce monument ?",bonne:"Big Ben",fausses:["La tour de Pise","La tour de Londres","Le campanile de Saint-Marc"],explication:"La tour de l'horloge du palais de Westminster, à Londres ; Big Ben est le nom de sa grande cloche."},{id:"mon-arc",famille:"monuments",domaine:"Monuments",niveau:1,question:"Quel est ce monument ?",bonne:"L'Arc de triomphe",fausses:["La porte de Brandebourg","L'arc de Constantin","La Grande Arche de la Défense"],explication:"À Paris, place Charles-de-Gaulle ; la tombe du Soldat inconnu est sous sa voûte."},{id:"mon-sagrada",famille:"monuments",domaine:"Monuments",niveau:2,question:"Quel est ce monument ?",bonne:"La Sagrada Família",fausses:["La cathédrale de Cologne","Notre-Dame de Paris","La cathédrale de Milan"],explication:"À Barcelone, basilique d'Antoni Gaudí ; le chantier commence en 1882 et Gaudí le dirige dès 1883."},{id:"mon-msm",famille:"monuments",domaine:"Monuments",niveau:2,question:"Quel est ce monument ?",bonne:"Le Mont-Saint-Michel",fausses:["La cité de Carcassonne","Rocamadour","Le château de Chambord"],explication:"Une abbaye sur un îlot rocheux, à la limite de la Normandie et de la Bretagne."},{id:"mon-muraille",famille:"monuments",domaine:"Monuments",niveau:2,question:"Quel est ce monument ?",bonne:"La Grande Muraille",fausses:["Le mur d'Hadrien","La Cité interdite","Le Machu Picchu"],explication:"En Chine ; une suite de murailles bâties au fil des siècles pour défendre le nord de l'empire."},{id:"mon-parthenon",famille:"monuments",domaine:"Monuments",niveau:2,question:"Quel est ce monument ?",bonne:"Le Parthénon",fausses:["Le Panthéon de Rome","La Maison carrée de Nîmes","Le Colisée"],explication:"Le temple d'Athéna sur l'Acropole d'Athènes, au Ve siècle avant notre ère."},{id:"mon-machupicchu",famille:"monuments",domaine:"Monuments",niveau:2,question:"Quel est ce monument ?",bonne:"Le Machu Picchu",fausses:["Petra","Angkor Vat","Chichén Itzá"],explication:"Une cité inca dans les Andes, au Pérou."},{id:"mon-notredame",famille:"monuments",domaine:"Monuments",niveau:2,question:"Quel est ce monument ?",bonne:"Notre-Dame de Paris",fausses:["Le Sacré-Cœur","La cathédrale de Chartres","La Sainte-Chapelle"],explication:"Cathédrale gothique sur l'île de la Cité, à Paris."},{id:"mon-goldengate",famille:"monuments",domaine:"Monuments",niveau:2,question:"Quel est ce monument ?",bonne:"Le pont du Golden Gate",fausses:["Le pont de Brooklyn","Tower Bridge","Le pont du port de Sydney"],explication:"À San Francisco, pont suspendu ouvert en 1937."},{id:"mon-towerbridge",famille:"monuments",domaine:"Monuments",niveau:2,question:"Quel est ce monument ?",bonne:"Tower Bridge",fausses:["Le pont de Brooklyn","Le pont Charles","Le pont du Golden Gate"],explication:"À Londres, pont basculant sur la Tamise, ouvert en 1894."},{id:"mon-stonehenge",famille:"monuments",domaine:"Monuments",niveau:3,question:"Quel est ce monument ?",bonne:"Stonehenge",fausses:["Les alignements de Carnac","Newgrange","Les moaïs de l'île de Pâques"],explication:"Un cercle de pierres dressées de la préhistoire, dans le sud de l'Angleterre."},{id:"mon-basile",famille:"monuments",domaine:"Monuments",niveau:3,question:"Quel est ce monument ?",bonne:"La cathédrale Saint-Basile",fausses:["La cathédrale du Christ-Sauveur","Sainte-Sophie","Le palais d'Hiver"],explication:"À Moscou, sur la place Rouge, achevée au XVIe siècle sous Ivan le Terrible."},{id:"mon-alhambra",famille:"monuments",domaine:"Monuments",niveau:3,question:"Quel est ce monument ?",bonne:"L'Alhambra",fausses:["L'Alcazar de Séville","La mosquée de Cordoue","Le palais du Potala"],explication:"À Grenade, palais et forteresse des souverains nasrides."},{id:"mon-angkor",famille:"monuments",domaine:"Monuments",niveau:3,question:"Quel est ce monument ?",bonne:"Angkor Vat",fausses:["Borobudur","Le temple du Ciel","La pagode Shwedagon"],explication:"Au Cambodge, temple khmer élevé au XIIe siècle par Suryavarman II, chef-d'œuvre de l'art d'Angkor."},{id:"mon-petra",famille:"monuments",domaine:"Monuments",niveau:3,question:"Quel est ce monument ?",bonne:"Petra",fausses:["Les temples d'Abou Simbel","Persépolis","Palmyre"],explication:"En Jordanie, cité nabatéenne aux façades taillées dans le grès."},{id:"mon-pantheon",famille:"monuments",domaine:"Monuments",niveau:3,question:"Quel est ce monument ?",bonne:"Le Panthéon de Rome",fausses:["Le Parthénon","Le Colisée","La Maison carrée de Nîmes"],explication:"Un temple romain couvert d'une coupole, percée en son sommet d'un oculus."},{id:"mon-neuschwanstein",famille:"monuments",domaine:"Monuments",niveau:3,question:"Quel est ce monument ?",bonne:"Le château de Neuschwanstein",fausses:["Le château de Chambord","Le château de Pierrefonds","Le château de Hohenzollern"],explication:"En Bavière, bâti pour le roi Louis II ; les travaux commencent en 1868."},{id:"mon-pontdugard",famille:"monuments",domaine:"Monuments",niveau:3,question:"Quel est ce monument ?",bonne:"Le pont du Gard",fausses:["Le viaduc de Millau","Le pont Valentré","Le pont d'Avignon"],explication:"Un pont-aqueduc romain à trois étages, dans le Gard."},{id:"mon-chichen",famille:"monuments",domaine:"Monuments",niveau:4,question:"Quel est ce monument ?",bonne:"Chichén Itzá",fausses:["Teotihuacan","Tikal","Les pyramides de Gizeh"],explication:"Au Mexique, cité maya ; sa grande pyramide, le temple de Kukulcán, est appelée El Castillo."},{id:"mon-moais",famille:"monuments",domaine:"Monuments",niveau:4,question:"Quel est ce monument ?",bonne:"Les moaïs de l'île de Pâques",fausses:["Les alignements de Carnac","Le Sphinx de Gizeh","Les têtes olmèques"],explication:"Des statues monumentales taillées par les Rapa Nui, sur l'île de Pâques, au Chili."},{id:"mon-saintesophie",famille:"monuments",domaine:"Monuments",niveau:4,question:"Quel est ce monument ?",bonne:"Sainte-Sophie",fausses:["La cathédrale Saint-Basile","Le Taj Mahal","La basilique Saint-Pierre de Rome"],explication:"À Istanbul, basilique byzantine du VIe siècle, devenue mosquée."},{id:"mon-chambord",famille:"monuments",domaine:"Monuments",niveau:4,question:"Quel est ce monument ?",bonne:"Le château de Chambord",fausses:["Le château de Versailles","Le château de Chenonceau","Le château de Fontainebleau"],explication:"Le plus grand des châteaux de la Loire, voulu par François Ier."},{id:"mon-citeinterdite",famille:"monuments",domaine:"Monuments",niveau:4,question:"Quel est ce monument ?",bonne:"La Cité interdite",fausses:["Le temple du Ciel","Le palais du Potala","Le château de Himeji"],explication:"À Pékin, le palais des empereurs de Chine sous les Ming et les Qing."},{id:"mon-brandebourg",famille:"monuments",domaine:"Monuments",niveau:4,question:"Quel est ce monument ?",bonne:"La porte de Brandebourg",fausses:["L'Arc de triomphe","La porte d'Alcalá","L'arc de Constantin"],explication:"À Berlin, porte néoclassique surmontée d'un quadrige."},{id:"mon-aboussimbel",famille:"monuments",domaine:"Monuments",niveau:4,question:"Quel est ce monument ?",bonne:"Les temples d'Abou Simbel",fausses:["Petra","Le temple de Karnak","Les pyramides de Gizeh"],explication:"En Égypte, temples creusés dans la roche sous Ramsès II, découpés et remontés plus haut pour échapper aux eaux du barrage d'Assouan."},{id:"mon-carcassonne",famille:"monuments",domaine:"Monuments",niveau:4,question:"Quel est ce monument ?",bonne:"La cité de Carcassonne",fausses:["Le Mont-Saint-Michel","Les remparts d'Ávila","Le château de Chambord"],explication:"Une cité médiévale fortifiée, dans l'Aude, entourée d'une double enceinte."},{id:"mon-borobudur",famille:"monuments",domaine:"Monuments",niveau:5,question:"Quel est ce monument ?",bonne:"Borobudur",fausses:["Angkor Vat","Prambanan","Bagan"],explication:"Sur l'île de Java, en Indonésie, un grand temple bouddhique."},{id:"mon-persepolis",famille:"monuments",domaine:"Monuments",niveau:5,question:"Quel est ce monument ?",bonne:"Persépolis",fausses:["Palmyre","Pasargades","Petra"],explication:"En Iran, l'une des capitales de l'empire perse achéménide, fondée par Darius Ier."},{id:"mon-djenne",famille:"monuments",domaine:"Monuments",niveau:5,question:"Quel est ce monument ?",bonne:"La grande mosquée de Djenné",fausses:["La grande mosquée de Kairouan","La Koutoubia","La mosquée Hassan-II"],explication:"Au Mali, une grande mosquée bâtie en terre, au cœur de la ville ancienne de Djenné."},{id:"mon-potala",famille:"monuments",domaine:"Monuments",niveau:5,question:"Quel est ce monument ?",bonne:"Le palais du Potala",fausses:["La Cité interdite","Le monastère de Taktsang","Le temple du Ciel"],explication:"À Lhassa, au Tibet, ancienne résidence des dalaï-lamas."},{id:"mon-shwedagon",famille:"monuments",domaine:"Monuments",niveau:5,question:"Quel est ce monument ?",bonne:"La pagode Shwedagon",fausses:["Borobudur","Le Wat Arun","Le temple d'Or d'Amritsar"],explication:"À Rangoun, en Birmanie, un stupa couvert d'or."},{id:"mon-templeduciel",famille:"monuments",domaine:"Monuments",niveau:5,question:"Quel est ce monument ?",bonne:"Le temple du Ciel",fausses:["La Cité interdite","Le palais d'Été","Le Pavillon d'or de Kyoto"],explication:"À Pékin, où l'empereur priait pour de bonnes récoltes."},{id:"mon-himeji",famille:"monuments",domaine:"Monuments",niveau:5,question:"Quel est ce monument ?",bonne:"Le château de Himeji",fausses:["Le Pavillon d'or de Kyoto","La Cité interdite","Le temple du Ciel"],explication:"Au Japon, surnommé le château du Héron blanc."},{id:"mon-pontcharles",famille:"monuments",domaine:"Monuments",niveau:5,question:"Quel est ce monument ?",bonne:"Le pont Charles",fausses:["Le Ponte Vecchio","Le pont des Chaînes","Le pont Neuf de Paris"],explication:"À Prague, pont gothique sur la Vltava, bordé de statues."}];function VZ(e,t,n=dP){const o=JZ(),r=o?n.filter(c=>c.famille===o):n,s=r.filter(c=>c.niveau===e),i=s.length?s:r;if(o)return xh("pansophie",i,c=>c.id);const a=i.filter(c=>c.famille!==t);return xh("pansophie",a.length?a:i,c=>c.id)}function JZ(){const e=new URLSearchParams(location.search).get("famille");return dP.find(t=>t.famille===e)?.famille??null}function WZ(e){const t=[e.bonne,...e.fausses];for(let n=t.length-1;n>0;n--){const o=Math.min(n,Math.floor(Be()*(n+1)));[t[n],t[o]]=[t[o],t[n]]}return t}const HZ=3,YZ=5,XZ=45e3;let hs=!1,En=!1,bl=1,Hf=3,qv=0,Lu=0,xl=[],jy=0,vl=null,Ra=!1,Gy=null,hP=0;const $1=new Set;function KZ(e,t){const n=setTimeout(()=>{$1.delete(n),e()},t);$1.add(n)}function Yf(){for(const e of $1)clearTimeout(e);$1.clear()}const zl=Nf({duration:XZ,onExpire:()=>{hs&&!Ra&&Xf(null)}});function ZZ(){const e=k("pa_remain");if(!En){e.style.display="none";return}const t=_a(xl);e.textContent=Ia(t),e.style.display="",H.showDiamonds(t)}function _v(){us("pa_lives",Hf,En?Dt:3),ZZ()}function Iv(){return zn("#pa_props .pa-prop")}function pP(e){const t=e?GZ(e):null,n=t?.cadre===!0;k("pa_play").classList.toggle("avec-portrait",t!==null),k("pa_portrait").classList.toggle("encadre",n),k("pa_question").classList.toggle("sr-only",n);const o=k("pa_visage");if(!e||!t){o.removeAttribute("src");return}o.src=t.src,o.alt=zZ(e.famille)}function mP(){if(!hs)return;Yf();const e=VZ(bl,Gy);vl=e,Gy=e.famille,Ra=!1,k("pa_question").textContent=e.question,pP(e);const t=k("pa_props");oe(t),WZ(e).forEach((n,o)=>{const r=document.createElement("button");r.type="button",r.className="pa-prop",r.textContent=n,r.dataset.i=String(o+1),r.addEventListener("click",()=>Xf(r)),t.append(r)}),hP=performance.now(),zl.resume()}function Xf(e){if(!hs||Ra||!vl)return;Ra=!0,zl.pause();const t=vl,n=e!==null&&e.textContent===t.bonne;let o=null;for(const r of Iv())r.disabled=!0,r.textContent===t.bonne?(r.classList.add("juste"),o=r):r===e?r.classList.add("faux"):r.classList.add("eteinte");if(H.signaler(n?"manche-gagnee":"manche-ratee",n?null:o),n&&mt.mesurer("pansophie",Math.round(performance.now()-hP)),n){Lu++;const r=bl*(En?1:Ci(Lu));qv+=r,En||jy++,Ga({gain:r,anchor:k("pa_lecture"),combo:Lu,perfect:!0})}else Lu=0,Hf--;En&&xl.push(n),_v(),En||(bl=Math.min(YZ,1+Math.floor(jy/HZ))),KZ(eee,n?Aa:Zr)}function eee(){if(!hs||!Ra)return;(En?zr(xl)||H.ecoule:Hf<=0)?tee():mP()}function tee(){hs=!1,zl.stop(),Yf();const e=En&&!H.ecoule&&Bl(xl);Qa("pa_result",e),En?(H.report(e),k("pa_finalScore").textContent=`${xl.filter(Boolean).length} / ${xi}`,k("pa_finalLevel").textContent=""):(k("pa_finalScore").textContent=`Score ${qv}`,k("pa_finalLevel").textContent=`Niveau ${bl}`),k("pa_result").classList.add("show")}function gP(){k("pa_question").textContent="",oe(k("pa_props")),pP(null)}function zy(){Yf(),En=H.active,bl=En?H.level:1,Hf=En?Dt:3,qv=0,Lu=0,xl=[],jy=0,vl=null,Ra=!1,Gy=null,hs=!0,gP(),k("pa_intro").classList.remove("show"),k("pa_play").style.display="",k("pa_result").classList.remove("show"),_v(),zl.start(En),mP()}function nee(){hs=!1,zl.stop(),Yf(),k("pa_play").style.display="none",k("pa_intro").classList.add("show"),k("pa_result").classList.remove("show"),gP(),bl=1,Hf=3,En=!1,_v()}function oee(){hs=!1,zl.stop(),Yf(),k("pa_result").classList.remove("show")}function ree(){Xf(null)}function see(){if(!vl)return;const e=Iv().find(t=>t.textContent===vl?.bonne)??null;e&&Xf(e)}let Vw=!1;function iee(){Vw||(Vw=!0,k("pa_goBtn").addEventListener("click",zy),za("pa_againBtn",zy),Jo(e=>{if(e.key==="Enter"||e.code==="NumpadEnter")return k("pa_result").classList.contains("show")?(e.preventDefault(),k("pa_againBtn").click(),!0):k("pa_intro").classList.contains("show")?(e.preventDefault(),k("pa_goBtn").click(),!0):!1;if(!hs||Ra||!/^[1-4]$/.test(e.key))return!1;const t=Iv().find(n=>n.dataset.i===e.key);return t?(e.preventDefault(),Xf(t),!0):!1},{section:"pansophie"}))}const aee={key:"pansophie",section:"pansophie",hudSelector:".pa-hud",againButtonId:"pa_againBtn",open:nee,stop:oee,begin:zy,passer:ree,reussir:see},we={duree:3200,vitesse:.26,anneaux:3,ecart:205,decroit:.7,amorti:.24,encre:.18,trait:1,affine:.13,traitMin:.7,reflets:.6,filet:2.2,clapotis:{anneaux:2,part:.6,ecart:.8},flex:1.5,tau:140,rais:960,cases:96,contour:192,cadre:{creux:1.5,course:200,battement:280,tenue:380,largeur:14,fin:450,maille:4}},cee=-Math.SQRT1_2,lee=-Math.SQRT1_2,Eu=we.vitesse*we.duree+1;function uee(e,t,n,o,r){let s=t,i=n,a=o,c=r;const u={x:[s],y:[i],s:[0],ux:[],uy:[],b:[],coups:[],bords:[]};let f=0,d=0;for(let h=0;h<90&&f<Eu;h++){let p=1/0,m=1/0;a>1e-9?p=(e.w-s)/a:a<-1e-9&&(p=-s/a),c>1e-9?m=(e.h-i)/c:c<-1e-9&&(m=-i/c);let g=Math.min(p,m),y=!1;const v=s-e.cx,M=i-e.cy,b=v*a+M*c,w=v*v+M*M-e.R*e.R;if(b<0&&w>-.001){const A=b*b-w;if(A>0){const C=-b-Math.sqrt(A);C>1e-6&&C<g&&(g=C,y=!0)}}if(u.ux.push(a),u.uy.push(c),u.b.push(d),f+g>=Eu){g=Eu-f,u.x.push(s+a*g),u.y.push(i+c*g),u.s.push(Eu);break}if(s+=a*g,i+=c*g,f+=g,u.x.push(s),u.y.push(i),u.s.push(f),y){const A=(s-e.cx)/e.R,C=(i-e.cy)/e.R,E=a*A+c*C;a-=2*E*A,c-=2*E*C,u.coups.push({s:f,ang:Math.atan2(C,A),b:d})}else{const A=p<=g+1e-6?a>0?1:3:c>0?2:0;u.bords.push({s:f,x:s,y:i,b:d,cote:A}),p<=g+1e-6&&(a=-a),m<=g+1e-6&&(c=-c)}d++}return u}function yP(e,t=we.rais){const n=[];let o=1/0;for(let r=0;r<t;r++){const s=2*Math.PI*r/t,i=uee(e,e.cx+e.R*Math.cos(s),e.cy+e.R*Math.sin(s),Math.cos(s),Math.sin(s)),a=i.coups[0];a&&a.s<o&&(o=a.s),n.push(i)}return{scene:e,rais:n,retour:o}}function fee(e,t,n){const o=e.s,r=o.length-1;if(t<0||t>o[r])return!1;let s=0;for(;s<r-1&&o[s+1]<=t;)s++;const i=o[s],a=o[s+1]-i,c=a>0?(t-i)/a:0,u=e.x[s],f=e.y[s];return n.x=u+(e.x[s+1]-u)*c,n.y=f+(e.y[s+1]-f)*c,n.ux=e.ux[s],n.uy=e.uy[s],n.b=e.b[s],!0}function bP(e){return e<0||e>=we.duree?0:Math.pow(1-e/we.duree,1.6)}function xP(e){const t=we.clapotis;return[{delai:0,nb:we.anneaux,ecart:we.ecart,amp0:1,k0:0},{delai:e.retour/we.vitesse,nb:t.anneaux,ecart:we.ecart*t.ecart,amp0:t.part*(1-we.amorti),k0:2}]}function vP(e,t){const n=bP(t);if(n<=0)return[];const o=[],r=we.vitesse;for(const s of xP(e))if(Number.isFinite(s.delai))for(let i=0;i<s.nb;i++){const a=t-s.delai-i*s.ecart;if(a<0)continue;const c=r*a;if(c>Eu)continue;const u=we.encre*s.amp0*Math.pow(we.decroit,i)*n;if(u<.004)continue;const f=Math.max(we.traitMin,we.trait*(1-we.affine*(i+s.k0)));o.push({d:c,amp:u,w:f})}return o}function dee(e,t,n){const o=e.rais,r=o.length,s=2*Math.PI/r,i=1-we.amorti,a=o.map(()=>({x:0,y:0,ux:0,uy:0,b:0})),c=new Uint8Array(r);for(const{d:u,amp:f,w:d}of vP(e,t)){for(let m=0;m<r;m++)c[m]=fee(o[m],u,a[m])?1:0;const h=Math.max(1.5,(e.scene.R+u)*s),p=Math.max(18,h*4);for(let m=0;m<r;m++){const g=(m+1)%r;if(!c[m]||!c[g])continue;const y=a[m],v=a[g],M=Math.hypot(v.x-y.x,v.y-y.y);if(M>p)continue;let b=f*Math.pow(i,Math.min(y.b,v.b));b*=Math.min(1,Math.sqrt(h/Math.max(M,.001)));const w=y.ux*cee+y.uy*lee;if(b*=1-we.reflets*.5*w,w>.15){const A=we.filet;n(!0,d*.9,Math.min(1,we.reflets*w*Math.min(1,f*2.6)),y.x-y.ux*A,y.y-y.uy*A,v.x-v.ux*A,v.y-v.uy*A)}n(!1,d,b,y.x,y.y,v.x,v.y)}}}function hee(e,t){const n=we.cases,o=we.tau,r=we.vitesse,s=1-we.amorti,i=new Float64Array(n),a=e.rais.length/n*.2;let c=!0;for(const{d:f,amp:d}of vP(e,t))for(const h of e.rais)for(const p of h.coups){const m=f-p.s;if(m<0)break;const g=m/r;if(g>3*o)continue;const y=d*Math.pow(s,p.b)*Math.sin(Math.PI*g/o)*Math.exp(-g/o)/a,v=Math.floor((p.ang+Math.PI)/(2*Math.PI)*n)%n;i[v]=i[v]+y,c=!1}if(c)return null;const u=new Float64Array(n);for(let f=0;f<3;f++){for(let d=0;d<n;d++)u[d]=(i[(d+n-1)%n]+2*i[d]+i[(d+1)%n])/4;i.set(u)}for(let f=0;f<n;f++)i[f]=Math.max(-1.5,Math.min(1.5,i[f]/(we.encre*.3)))*we.flex;return i}function pee(e,t){if(!e)return 0;const n=e.length,o=((t+Math.PI)/(2*Math.PI)*n+n)%n,r=Math.floor(o)%n,s=(r+1)%n,i=o-Math.floor(o);return e[r]*(1-i)+e[s]*i}function mee(e,t,n){const o=e.w+t,r=e.h+t,s=Math.max(.01,n-t/2),i=o-2*s,a=r-2*s,c=Math.PI*s/2,u=2*i+2*a+4*c,f=Math.round(u/we.cadre.maille),d=u/f,h=new Float32Array(f),p=new Float32Array(f),m=new Float32Array(f),g=new Float32Array(f),y=(A,C,E,L,S)=>{h[A]=C-t/2,p[A]=E-t/2,m[A]=L,g[A]=S},v=(A,C,E,L)=>y(A,C+s*Math.cos(L),E+s*Math.sin(L),-Math.cos(L),-Math.sin(L)),M=[i,c,a,c,i,c,a,c];for(let A=0;A<f;A++){let C=A*d,E=0;for(;E<7&&C>=M[E];)C-=M[E++];E===0?y(A,s+C,0,0,1):E===1?v(A,o-s,s,-Math.PI/2+C/s):E===2?y(A,o,s+C,-1,0):E===3?v(A,o-s,r-s,C/s):E===4?y(A,o-s-C,r,0,-1):E===5?v(A,s,r-s,Math.PI/2+C/s):E===6?y(A,0,r-s-C,1,0):v(A,s,s,Math.PI+C/s)}const b=(A,C,E)=>A<s?-c*(s-A)/s:A>C-s?E+c*(A-(C-s))/s:A-s;return{n:f,pas:d,x:h,y:p,nx:m,ny:g,indice:A=>{const C=A.x+t/2,E=A.y+t/2,L=A.cote===0?b(C,o,i):A.cote===1?i+c+b(E,r,a):A.cote===2?i+a+2*c+b(o-C,o,i):2*i+a+3*c+b(r-E,r,a);return(Math.round(L/u*f)%f+f)%f}}}const lu=1e3/240;function gee(e,t){const n=we.cadre,{n:o,pas:r}=t,s=Math.ceil(we.duree/lu),i=new Float32Array((s+1)*o),a=1-we.amorti,c=Math.max(.6,n.largeur/2/r),u=Math.ceil(3*c),f=[];for(let A=-u;A<=u;A++)f.push(Math.exp(-A*A/(2*c*c)));for(const A of xP(e))if(Number.isFinite(A.delai))for(let C=0;C<A.nb;C++){const E=A.amp0*Math.pow(we.decroit,C),L=A.delai+C*A.ecart;for(const S of e.rais)for(const P of S.bords){const T=L+P.s/we.vitesse;if(T>=we.duree)break;const F=Math.round(T/lu)*o,B=t.indice(P),R=E*bP(T)*Math.pow(a,P.b);for(let q=-u;q<=u;q++){const $=F+(B+q+o)%o;i[$]=i[$]+R*f[q+u]}}}const d=lu/1e3,h=n.course*n.course,p=2*Math.PI/(n.battement/1e3),m=d/(n.tenue/1e3);let g=new Float32Array(o),y=new Float32Array(o),v=new Float32Array(o);const M=Math.floor(s/2)+1,b=new Float32Array(M*o);let w=1e-9;for(let A=1;A<=s;A++){for(let P=0;P<o;P++){const T=y[P],F=(y[(P+o-1)%o]-2*T+y[(P+1)%o])/(r*r);v[P]=(2*T-g[P]*(1-m)+d*d*(h*F-p*p*T))/(1+m)+i[(A-1)*o+P]*d}const C=Math.min(1,Math.max(0,(we.duree-A*lu)/n.fin)),E=C*C*(3-2*C),L=A%2===0;for(let P=0;P<o;P++){const T=v[P]*E;Math.abs(T)>w&&(w=Math.abs(T)),L&&(b[A/2*o+P]=T)}const S=g;g=y,y=v,v=S}for(let A=0;A<b.length;A++)b[A]=b[A]/w*n.creux;return{n:o,pas:lu*2,lignes:M,table:b}}function yee(e,t,n){const o=Math.max(0,Math.min(e.lignes-1,t/e.pas)),r=Math.min(e.lignes-2,Math.floor(o)),s=o-r;for(let i=0;i<e.n;i++)n[i]=e.table[r*e.n+i]*(1-s)+e.table[(r+1)*e.n+i]*s}let o0=0,ah=!1;function MP(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function Ov(){ah=!1,D("pecho")?.parentElement?.classList.remove("sur-echo")}function wP(){o0&&typeof cancelAnimationFrame=="function"&&cancelAnimationFrame(o0),o0=0;const e=D("pecho");e?.getContext("2d")?.clearRect(0,0,e.width,e.height),D("psquare")?.classList.remove("sur-echo"),Ov()}function AP(){const e=D("pecho"),t=D("psquare"),n=e?.parentElement;if(!e||!t||!n)return null;const o=e.getBoundingClientRect(),r=t.getBoundingClientRect();if(!(o.width>0)||!(r.width>0))return null;const s=e.clientWidth||o.width,i=e.clientHeight||o.height,a=s/o.width,c=n.clientWidth?(s-n.clientWidth)/2:0,u=n.clientHeight?(i-n.clientHeight)/2:0,f={w:s-2*c,h:i-2*u,cx:(r.left+r.width/2-o.left)*a-c,cy:(r.top+r.height/2-o.top)*a-u,R:r.width/2*a};return{cv:e,rond:t,cadre:n,boite:o,sq:r,w:s,h:i,k:a,mx:c,my:u,scene:f}}let Pd=null;function kP(e,t,n){const o=getComputedStyle(t),r=parseFloat(o.borderTopWidth)||1.5,s=parseFloat(o.borderTopLeftRadius)||10,i=[e.w,e.h,e.cx,e.cy,e.R,r,s].map(Math.round).join("|");if(Pd?.cle===i)return Pd;const a=mee(e,r,s);return Pd={cle:i,contour:a,ondulation:gee(n??yP(e),a)},Pd}function bee(){if(MP())return;const e=AP();e&&kP(e.scene,e.cadre)}function xee(){if(wP(),MP())return!1;const e=AP();if(!e)return!1;const{cv:t,rond:n,cadre:o,boite:r,sq:s,w:i,h:a,k:c,mx:u,my:f}=e,d=t.getContext("2d");if(!d)return!1;const h=yP(e.scene),{contour:p,ondulation:m}=kP(e.scene,o,h),g=new Float32Array(p.n),y=getComputedStyle(n),v=y.borderTopColor,M=parseFloat(y.borderTopWidth)||1.5,b=getComputedStyle(o),w=b.borderTopColor,A=parseFloat(b.borderTopWidth)||1.5,C=y.getPropertyValue("--voile-fond").trim()||"rgb(251 251 249)";n.classList.add("sur-echo"),o.classList.add("sur-echo"),ah=!0;const E=window.devicePixelRatio||1;t.width=Math.round(i*E),t.height=Math.round(a*E);const L=()=>{d.beginPath();for(let B=0;B<p.n;B++){const R=g[B],q=p.x[B]+p.nx[B]*R,$=p.y[B]+p.ny[B]*R;B===0?d.moveTo(q,$):d.lineTo(q,$)}d.closePath()},S=new Map,P=(B,R,q,$,z,I,Y)=>{if(q<.004)return;const N=Math.min(1,Math.round(q*48)/48);if(N<=0)return;const W=`${B?1:0}|${R.toFixed(2)}|${N}`;let ie=S.get(W);ie||(ie={papier:B,w:R,a:N,pts:[]},S.set(W,ie)),ie.pts.push($,z,I,Y)},T=performance.now(),F=()=>{const B=performance.now()-T;if(d.setTransform(E,0,0,E,0,0),d.clearRect(0,0,i,a),B>=we.duree){o0=0,n.classList.remove("sur-echo"),Ov();return}d.setTransform(E,0,0,E,u*E,f*E),d.save(),ah&&(yee(m,B,g),L(),d.clip()),S.clear(),dee(h,B,P),d.lineCap="butt",d.lineJoin="round";for(const W of S.values()){d.strokeStyle=W.papier?dn(C,W.a):dn(v,W.a),d.lineWidth=W.w,d.beginPath();const ie=W.pts;let Ae=NaN,V=NaN;for(let G=0;G<ie.length;G+=4)(ie[G]!==Ae||ie[G+1]!==V)&&d.moveTo(ie[G],ie[G+1]),Ae=ie[G+2],V=ie[G+3],d.lineTo(Ae,V);d.stroke()}d.restore(),ah&&(L(),d.strokeStyle=dn(w,1),d.lineWidth=A,d.stroke());const R=n.getBoundingClientRect(),q=R.width/s.width||1,$=(R.left+R.width/2-r.left)*c-u,z=(R.top+R.height/2-r.top)*c-f,I=(R.width-M*q)/2*c,Y=hee(h,B),N=we.contour;d.beginPath();for(let W=0;W<=N;W++){const ie=-Math.PI+2*Math.PI*W/N,Ae=I-pee(Y,ie)*q;W===0?d.moveTo($+Ae*Math.cos(ie),z+Ae*Math.sin(ie)):d.lineTo($+Ae*Math.cos(ie),z+Ae*Math.sin(ie))}d.closePath(),d.strokeStyle=dn(v,1),d.lineWidth=M*q*c,d.stroke(),o0=requestAnimationFrame(F)};return F(),!0}const vee=[[2e3,3200],[3400,5e3],[5200,6800]],Jw=[{blind:!1,tol:1250},{blind:!1,tol:1e3},{blind:!0,tol:1e3},{blind:!0,tol:750},{blind:!0,tol:500}];let q1="A",rs=0,dr="idle";function yr(e){dr=e,k("pstage").dataset.phase=e}let Ww=0,Ml=3,jr=0,Ft=!1,Su=1,Ri=0,ch=0,Fa=[],Vy=[];const _1=new Set;function Uv(e,t){const n=setTimeout(()=>{_1.delete(n),e()},t);_1.add(n)}let lh=null;function CP(e,t){Qv(),lh=setInterval(e,t)}function Qv(){lh!==null&&(clearInterval(lh),lh=null)}function ps(){for(const e of _1)clearTimeout(e);_1.clear(),Qv()}function Mee(){if(Ft){const e=Jw[H.level-1]??Jw[0],t=Vy[Math.min(Vy.length-1,jr)]??[3e3,5e3];return{blind:e.blind,mul:1,tol:e.tol,lo:t[0],hi:t[1]}}return jr<=1?{blind:!1,mul:1,tol:0,lo:1e3,hi:8e3}:jr<=3?{blind:!1,mul:.8,tol:0,lo:1e3,hi:8e3}:{blind:!0,mul:.8,tol:0,lo:800,hi:1e4}}function wee(){const e=D("pRemain");if(!e)return;if(!Ft){e.style.display="none",e.textContent="";return}const t=_a(Fa);e.textContent=Ia(t),e.style.display="",H.showDiamonds(t)}function Nv(){k("pHudRounds").textContent=String(jr);const e=D("pHudRoundsWrap");e&&(e.style.display=Ft?"none":""),us("pLives",Ml,Ft?Dt:3),wee()}function LP(){xee()||pa(k("pwave"),"go")}function Aee(){pa(k("psquare"),"pulse")}function Jc(e){return(e/1e3).toFixed(2).replace(".",",")}function jv(){ps(),yr("countdown");const e=Mee();q1=e.blind?"B":"A",Su=e.mul,Ri=e.tol,rs=e.lo+Math.floor(Be()*(e.hi-e.lo+1)),k("pstart").style.display="none",k("pHud").style.display="",k("presult").classList.remove("show"),k("pstage").classList.add("show"),k("psquare").classList.remove("pulse"),k("pinstr").textContent=Ft?"":e.blind?"Prépare-toi · à l'aveugle":"Prépare-toi";let t=3;k("pnum").textContent=String(t),CP(()=>{t--,t>=1?(k("pnum").textContent=String(t),bee()):(Qv(),kee())},Ft?1e3:760)}function kee(){yr("target"),k("pinstr").textContent="",k("psquare").classList.remove("pulse"),k("pnum").textContent=q1==="A"?Jc(0):"",LP();const e=Date.now();q1==="A"&&CP(()=>{const t=Date.now()-e;t<rs&&(k("pnum").textContent=Jc(t))},40),Uv(Cee,rs)}function Cee(){ps(),yr("wait"),q1==="A"&&(k("pnum").textContent=Jc(rs)),Aee(),Uv(()=>{k("pnum").textContent="",yr("ready")},600)}function Hw(){if(dr==="ready")yr("running"),k("pnum").textContent="",LP(),Ww=Date.now();else if(dr==="running")yr("result"),Gv(Date.now()-Ww);else return!1;return!0}function Lee(e,t){const n=k("prows");oe(n);const o=document.createElement("div");o.className=`p-verdict ${e?"good":"bad"}`,o.textContent=e?"Réussi":"Manqué";const r=document.createElement("div");r.className="p-gauge";const s=document.createElement("div");s.className="p-gauge-track";for(const a of["p-gauge-band","p-gauge-mid"]){const c=document.createElement("div");c.className=a,s.appendChild(c)}const i=document.createElement("div");i.className=e?"p-gauge-mark":"p-gauge-mark miss",s.appendChild(i),r.append(s),n.append(o,r),i.offsetWidth,requestAnimationFrame(()=>{i.style.left=`${t}%`})}function Eee(e,t,n,o){const r=k("prows");oe(r);const s=document.createElement("div");s.className=t?`p-verdict ${t}`:"p-verdict",s.textContent=e;const i=o>0?"+":o<0?"−":"",a=o>0?" ↑":o<0?" ↓":"",c=document.createElement("div");c.className="p-detail",c.textContent=`cible ${Jc(rs)} s · toi ${Jc(n)} s · écart ${i}${Jc(Math.abs(o))} s${a}`,r.append(s,c)}function Gv(e){ps();const t=e-rs,n=Math.abs(t)/rs;let o,r="";if(Ri>0){const i=Math.abs(t);i<=Ri*.2?(o="Parfait",r="good"):i<=Ri*.4?(o="Excellent",r="good"):i<=Ri*.7?o="Bien":i<=Ri?o="Presque":o="Loin"}else n<=.04*Su?(o="Parfait",r="good"):n<=.08*Su?(o="Excellent",r="good"):n<=.15*Su?o="Bien":n<=.25*Su?o="Presque":o="Loin";jr++;const s=o!=="Loin";if(H.signaler(s?"manche-gagnee":"manche-ratee"),s&&mt.mesurer("parfait",Math.abs(t)),s?(ch++,Ga({scoreEl:k("pHudRounds"),scoreValue:jr,host:k("pHud"),combo:Ft?0:ch,anchor:k("psquare"),perfect:o==="Parfait",tone:"good"})):(ch=0,Ml--,ja(k("pHud"))),Ft&&Fa.push(s),Nv(),Ft){const i=Ri*2,a=Math.max(1.5,Math.min(98.5,50+t/i*50));Lee(s,a)}else Eee(o,r,e,t);if(k("pstage").classList.remove("show"),k("presult").classList.add("show"),k("pinstr").textContent="",Ft){Uv(()=>{zr(Fa)?EP():jv()},Zr);return}k("pnextBtn").textContent=Ml<=0?"Voir le score":"Suivant"}function EP(){ps(),Ov(),Ft||k("presult").classList.remove("show");const e=Ft&&Bl(Fa);Qa("pOver",e),Ft?(H.report(e),k("pOverScore").textContent=`${Fa.filter(Boolean).length} / ${xi}`):k("pOverScore").textContent=`${jr} instants saisis`,k("pOver").classList.add("show")}function See(){ps(),yr("idle"),Ml=3,jr=0,Fa=[],Nv(),k("pHud").style.display="none",k("pOver").classList.remove("show"),k("pstart").style.display="",k("pstage").classList.remove("show"),k("presult").classList.remove("show"),k("pnum").textContent="",k("pinstr").textContent="",k("psquare").classList.remove("pulse")}function Pee(){ps(),wP(),yr("idle"),k("pstage").classList.remove("show"),k("presult").classList.remove("show"),k("pOver").classList.remove("show"),k("pHud").style.display="none",k("pstart").style.display="",k("pnum").textContent="",k("pinstr").textContent="",k("parfait").classList.remove("pdefi")}function Jy(){Ft=H.active,Fa=[],Ml=Ft?Dt:3,jr=0,ch=0,Vy=Qt(vee),k("parfait").classList.toggle("pdefi",Ft),Nv(),jv()}let Yw=!1;function Tee(){Yw||(Yw=!0,k("pgoBtn").addEventListener("click",Jy),k("pnextBtn").addEventListener("click",()=>{Ml<=0?EP():jv()}),za("pOverAgain",()=>{k("pOver").classList.remove("show"),Jy()}),Uo("#parfait .g-cadre").addEventListener("pointerdown",e=>{e.target instanceof Element&&e.target.closest("button")||Hw()&&e.preventDefault()}),Jo(e=>e.key!=="Enter"&&e.key!==" "&&e.code!=="Space"||dr!=="ready"&&dr!=="running"?!1:(e.preventDefault(),Hw(),!0),{section:"parfait",allowWhileTyping:!0}),Mb(()=>{dr!=="idle"&&ps()}))}function Dee(){!Ft||dr==="idle"||dr==="result"||(ps(),yr("result"),Gv(rs*3))}function Bee(){!Ft||dr==="idle"||dr==="result"||(ps(),yr("result"),Gv(rs))}const Ree={key:"parfait",section:"parfait",hudSelector:".g-hud",againButtonId:"pOverAgain",open:See,stop:Pee,begin:Jy,passer:Dee,reussir:Bee},Fee=.995,Wy=e=>parseFloat(e)||0;function I1(e,t){for(const n of Array.from(e.children)){const o=getComputedStyle(n);if(o.position==="absolute"||o.position==="fixed")continue;if(o.display==="contents"){I1(n,t);continue}const r=n.getBoundingClientRect();r.height<=0||(r.top<t.haut&&(t.haut=r.top),r.bottom>t.bas&&(t.bas=r.bottom),n.scrollHeight>n.clientHeight&&I1(n,t))}return t}function $ee(e){const t=getComputedStyle(e),n=e.getBoundingClientRect().top+Wy(t.borderTopWidth),{bas:o}=I1(e,{haut:1/0,bas:n});return o>n?o-n+Wy(t.paddingBottom):0}function qee(e){const t=e.clientHeight;if(t<=0)return 0;const n=e.parentElement;return t+(n?Wy(getComputedStyle(n).paddingBottom):0)}function _ee(e,t){const n=e.getBoundingClientRect(),{haut:o,bas:r}=I1(e,{haut:1/0,bas:-1/0});if(!(r>o))return n.height/2;const s=(o+r)/2-n.top;return(n.height/2-s*t)/(1-t)}function Iee(e){let t=0;return()=>{e.style.transform="",e.style.transformOrigin="",e.style.justifyContent="flex-start";const n=qee(e),o=$ee(e);if(e.style.justifyContent="",n<=0||o<=0){t=0;return}t=Math.max(t,o);const r=n/t;if(r>=Fee)return;const s=Math.round(_ee(e,r)*10)/10||0;e.style.transformOrigin=`50% ${s}px`,e.style.transform=`scale(${r.toFixed(4)})`}}let Xw=!1;function Oee(){if(Xw)return;Xw=!0;const e=zn(".g-cadre > .g-plateau");if(!e.length)return;const t=n=>{const o=Iee(n);let r=!1;const s=()=>{r||(r=!0,requestAnimationFrame(()=>{r=!1,o()}))},i=a=>a.target===n&&a.attributeName==="style";new MutationObserver(a=>{a.every(c=>i(c)||hH(c))||s()}).observe(n,{childList:!0,subtree:!0,attributes:!0,attributeFilter:["class","style"]}),new ResizeObserver(s).observe(n),o()};for(const n of e)t(n)}const An={longueur:34,epais:2,poids:3e3,air:2.5,brise:90,segments:9,noeud:1.25},Ti=1/240,Kw=.25,Uee=12;class SP{grains=[];t=0;get vide(){return this.grains.length===0}pendre(t,n,o=1){const r=An.longueur*o/An.segments;this.reprendre(Array.from({length:An.segments+1},(s,i)=>({x:0,y:i*r})),t,n)}reprendre(t,n,o){this.grains=t.map(r=>({x:n.x+r.x,y:n.y+r.y,px:n.x+r.x,py:n.y+r.y})),this.t=o}avancer(t,n,o=1,r=!0){if(this.vide){this.pendre(n(t),t,o);return}for(t-this.t>Kw&&(this.t=t-Kw);this.t+Ti<=t;)this.t+=Ti,this.pas(n(this.t),o,r)}pas(t,n,o){const r=this.grains,s=An.segments,i=An.longueur*n/s,a=Math.max(0,1-An.air*Ti),c=this.t;r[0].x=r[0].px=t.x,r[0].y=r[0].py=t.y;for(let u=1;u<=s;u++){const f=r[u],d=(f.x-f.px)*a,h=(f.y-f.py)*a,p=o?An.brise*n*(u/s)*(.8*Math.sin(c*.63+1.3)+.6*Math.sin(c*1.7-u*.35)):0;f.px=f.x,f.py=f.y,f.x+=d+p*Ti*Ti,f.y+=h+An.poids*n*Ti*Ti}for(let u=0;u<Uee;u++)for(let f=0;f<s;f++){const d=r[f],h=r[f+1],p=h.x-d.x,m=h.y-d.y,g=Math.hypot(p,m)||1e-6,y=(g-i)/g;f===0?(h.x-=p*y,h.y-=m*y):(d.x+=p*y*.5,d.y+=m*y*.5,h.x-=p*y*.5,h.y-=m*y*.5)}}points(){return this.grains.map(({x:t,y:n})=>({x:t,y:n}))}relatifs(t,n=1){return this.grains.map(({x:o,y:r})=>({x:(o-t.x)/n,y:(r-t.y)/n}))}}const vs=e=>Math.round(e*100)/100;function PP(e){if(e.length<2)return"";const t=e;let n=`M${vs(t[0].x)} ${vs(t[0].y)}`;for(let r=1;r<t.length-1;r++){const s={x:(t[r].x+t[r+1].x)/2,y:(t[r].y+t[r+1].y)/2};n+=`Q${vs(t[r].x)} ${vs(t[r].y)} ${vs(s.x)} ${vs(s.y)}`}const o=t[t.length-1];return`${n}L${vs(o.x)} ${vs(o.y)}`}function Qee(e,t,n,o){if(t.length<2||typeof Path2D>"u")return;const r=t[t.length-1];e.save(),e.strokeStyle=o,e.fillStyle=o,e.lineWidth=An.epais*n,e.lineCap="round",e.lineJoin="round",e.stroke(new Path2D(PP(t))),e.beginPath(),e.arc(r.x,r.y,An.epais*An.noeud*n,0,2*Math.PI),e.fill(),e.restore()}const Pc={descente:1,galbeCol:.5,galbeEcrit:.8,marge:.15},uh={tenu:0,souplesse:.5,suit:1.4},Pu=[12,18.5],Nee=12-2.6,Zn={trait:1,tranche:.7,ecrit:.6},O1=new WeakSet,Hy=(e,t)=>{const n=[e,[e[0]+(t[0]-e[0])/3,e[1]+(t[1]-e[1])/3],[e[0]+(t[0]-e[0])*2/3,e[1]+(t[1]-e[1])*2/3],t];return O1.add(n),n},Td=([e,t])=>[24-e,t],zv=e=>{const t=[Td(e[0]),Td(e[1]),Td(e[2]),Td(e[3])];return O1.has(e)&&O1.add(t),t},jee=[[12,16.2],[10,15.1],[6.5,14.9],[2.6,15.5]],Zw=[jee,Hy([2.6,15.5],[2.6,20]),[[2.6,20],[6.5,19.4],[10,19.6],[12,20.8]],Hy([12,20.8],[12,16.2])],eA=[Hy([2.6,20],[2.6,21.6]),[[2.6,20.8],[6.5,20.2],[10,20.4],[12,21.6]],[[2.6,21.6],[6.5,21],[10,21.2],[12,22.4]]],U1=[[[4.3,16.48],[5.7,16.32],[8.7,16.36],[10.5,16.72]],[[4.3,17.58],[5.5,17.42],[8,17.45],[9.6,17.73]],[[4.3,18.68],[5.3,18.56],[6.6,18.56],[7.8,18.6]]],tA=[zv(U1[0]),[[13.5,17.82],[15,17.48],[17.2,17.42],[18.6,17.5]],[[13.5,18.92],[14.5,18.7],[15.5,18.62],[16.4,18.61]]],Gee=[[12,20.8],[12,22.4]],zee=["M5.9 2.2C6 7.6 11 11.2 11.6 11.2H12.4C13 11.2 18 7.6 18.1 2.2","M5.4 2.2H18.6","M5.98 3.2H18.02","M7.83 7.78C6.43 7.18 3.9 5.58 3.9 1.6C3.9 0.4 4.8 -0.1 5.6 0.2C6.2 0.4 6.1 1.3 5.5 1.4","M16.17 7.78C17.57 7.18 20.1 5.58 20.1 1.6C20.1 0.4 19.2 -0.1 18.4 0.2C17.8 0.4 17.9 1.3 18.5 1.4","M12 11.2V12.25","M10.6 12.7a1.4 0.45 0 1 0 2.8 0a1.4 0.45 0 1 0-2.8 0","M12 13.15V14.4","M11.4 14.4H12.6"],TP=(e,t)=>{const n=1-t,o=n*n*n,r=3*n*n*t,s=3*n*t*t,i=t*t*t;return[o*e[0][0]+r*e[1][0]+s*e[2][0]+i*e[3][0],o*e[0][1]+r*e[1][1]+s*e[2][1]+i*e[3][1]]},Vee=(e,t)=>{const n=1-t,o=r=>3*n*n*(e[1][r]-e[0][r])+6*n*t*(e[2][r]-e[1][r])+3*t*t*(e[3][r]-e[2][r]);return[o(0),o(1)]},DP=e=>e*e*(3-2*e),nA=e=>Math.max(0,Math.min(1,e));function h2(e,t){const n=[];for(const o of e){const r=O1.has(o)?1:16;for(let s=n.length?1:0;s<=r;s++)n.push(TP(o,s/r))}return t&&n.pop(),n}function BP(e){const t=nA(Math.abs(e-Pu[0])/Nee);return DP(nA((t-uh.tenu)/(1-uh.tenu)))**uh.souplesse}function RP([e,t],n){if(n===0)return[e,t];const o=n*Math.PI/180,r=e-Pu[0],s=t-Pu[1],i=Math.cos(o),a=Math.sin(o);return[Pu[0]+r*i-s*a,Pu[1]+r*a+s*i]}const p2=(e,t)=>RP(e,t*BP(e[0]));function Jee(){const e=U1[0],t=e[3],n=Vee(e,1),o=Math.hypot(n[0],n[1]),r=[11.4,14.4+Pc.descente];return[r,[r[0],r[1]+Pc.galbeCol],[t[0]+n[0]/o*Pc.galbeEcrit,t[1]+n[1]/o*Pc.galbeEcrit],t]}const FP=Jee(),Wee=zv(FP);function oA(e,t){const n=t*BP(e[3][0]),o=[];for(let r=0;r<=24;r++){const s=r/24;o.push(RP(TP(e,s),n*s**uh.suit))}return o}function $P(e,t){const n=(c,u,f=!1)=>({pts:h2(c,f).map(d=>p2(d,e)),k:u,ferme:f}),o=(c,u,f=!1)=>({pts:h2(c.map(zv),f).map(d=>p2(d,-t)),k:u,ferme:f}),r=(c,u)=>({pts:h2([c],!1).map(f=>p2(f,-t)),k:u,ferme:!1}),s=[n(Zw,Zn.trait,!0),o(Zw,Zn.trait,!0),...eA.map(c=>n([c],Zn.tranche)),...eA.map(c=>o([c],Zn.tranche)),...U1.slice(1).map(c=>n([c],Zn.ecrit)),...tA.slice(1).map(c=>r(c,Zn.ecrit))],i=oA(FP,e),a=oA(Wee,-t);return{pages:s,ecrits:[n([U1[0]],Zn.ecrit),r(tA[0],Zn.ecrit)],bords:[i,a],gomme:[...i.slice().reverse(),...a]}}function qP(e,t,n){const o=[],r=[],s=e.length-1;return e.forEach((i,a)=>{const c=e[Math.max(0,a-1)],u=e[Math.min(s,a+1)],f=u[0]-c[0],d=u[1]-c[1],h=Math.hypot(f,d)||1,p=(t+(n-t)*DP(a/s))/2;o.push([i[0]-d/h*p,i[1]+f/h*p]),r.push([i[0]+d/h*p,i[1]-f/h*p])}),[...o,...r.reverse()]}const rA=e=>Math.round(e*1e3)/1e3;function $r(e,t=!1){return"M"+e.map(n=>`${rA(n[0])} ${rA(n[1])}`).join("L")+(t?"Z":"")}const Lr={taille:56,soufflePeriode:2.4,pages:2.4,periode:2.8,premierReflet:.4,refletDuree:.9,refletEcart:.3,refletLong:.14},sA=[{de:.22,a:.84,l:1},{de:.12,a:.72,l:1},{de:.08,a:.86,l:.8}],iA=1.5*24/Lr.taille,aA=[12,22.4],Hee=e=>e<=0?0:e>=1?1:e<.5?2*e*e:1-Math.pow(-2*e+2,2)/2,Yee=(e,t,n)=>{const o=Math.max(0,Math.min(1,(n-e)/(t-e)));return o*o*(3-2*o)};function cA(e,t=!1){const n={dy:0,aile:0,reflets:sA.map(()=>null)};if(t||e<0)return n;const o=Math.sin(2*Math.PI*e/Lr.soufflePeriode)*Yee(0,.8,e);n.dy=-3*o,n.aile=Lr.pages*o;const r=e-Lr.premierReflet;if(r>=0){const s=r%Lr.periode;sA.forEach((i,a)=>{const c=(s-a*Lr.refletEcart)/Lr.refletDuree;c>=0&&c<1&&(n.reflets[a]={debut:i.de+Hee(c)*(i.a-i.de),long:Lr.refletLong*i.l})})}return n}let Yy=!1,lA=0,Dd=!1;const Bd=new SP;let fh=null;function Xee(e){const t=D("accueilCarnet");if(!t)return;const n=e.dy*24/Lr.taille;t.querySelector(".coupe-corps")?.setAttribute("transform",`translate(0 ${n})`),Kee(t,e.aile),t.querySelectorAll(".coupe-reflet").forEach((o,r)=>{const s=e.reflets[r];o.style.opacity=s?"1":"0",s&&(o.style.strokeDasharray=`0 ${s.debut} ${s.long} 2`)})}let uA=0;function Kee(e,t){if(t===uA)return;uA=t;const n=$P(t,t),o=e.querySelectorAll(".coupe-page");n.pages.forEach((i,a)=>o[a]?.setAttribute("d",$r(i.pts,i.ferme)));const r=e.querySelectorAll(".coupe-ecrit-pied");n.ecrits.forEach((i,a)=>r[a]?.setAttribute("d",$r(i.pts)));const s=e.querySelectorAll(".coupe-pied");n.bords.forEach((i,a)=>s[a]?.setAttribute("d",$r(qP(i,iA,iA*Zn.ecrit),!0))),e.querySelector(".coupe-gomme")?.setAttribute("d",$r(n.gomme,!0))}function Zee(e){const t=D("accueilCarnet"),n=e[e.length-1];if(!t||!n)return;const o=24/48,r=e.map(a=>({x:aA[0]+a.x*o,y:aA[1]+a.y*o})),s=t.querySelector(".coupe-ficelle");s?.setAttribute("d",PP(r)),s?.setAttribute("stroke-width",String(An.epais*o));const i=t.querySelector(".coupe-noeud");i?.setAttribute("cx",String(r[r.length-1].x)),i?.setAttribute("cy",String(r[r.length-1].y)),i?.setAttribute("r",String(An.epais*An.noeud*o))}function ete(e){fh=e}function tte(e,t){if(e&&!Yy&&(lA=t,Dd=typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches,fh&&!Dd?Bd.reprendre(fh,{x:0,y:0},0):Bd.pendre({x:0,y:0},0),fh=null),Yy=e,!e)return;const n=(t-lA)/1e3;Xee(cA(n,Dd)),Dd||Bd.avancer(n,o=>({x:0,y:cA(o).dy})),Zee(Bd.points())}function nte(){Yy=!1}const Io={largeur:9.5,hauteur:16.5,trait:.6,pied:.75,sousMot:4,ouverture:60,perspective:.19,nuit:.16,fuiteX:.5,fuiteY:.55,poignee:2.2,poigneeEpais:.7,poigneeY:.51,decalage:210,sautSurPlace:3,dureeSurPlace:220,appui:80,ecrasement:.4,etirement:.17,pas:9,hauteurPas:2.5,dureePas:190,sortie:6.5,descente:7,dureeDescente:120,devant:3,enjambee:1.5,dureeSeuil:220,profondeur:10,chemin:40,dureeFond:420,fermeture:220,claque:12,tenue:700,reouverture:500,revient:3,periode:1e4,premier:3e3},_P="http://www.w3.org/2000/svg",ote="retour",uu="RETOUR",$a=11,fA=1.3,rte=.2*11,ste=[3.7,13,22.1,32.1,42.5,52.5],ite=56.2,IP=e=>e*e*(3-2*e),dA=e=>1-(1-e)**3,Tc=e=>Math.max(0,Math.min(1,e)),Xy=e=>e*Math.PI/180;function ate(e,t,n,o,r){if(n>=t)return`M${t} ${o}H${e}V${r}H${t}Z`;const s=Math.max(e,n);return`M${s} ${o}H${e}V${r}H${s}`}function cte(){return Math.min(Io.largeur,Io.largeur*(1-Math.cos(Xy(Io.ouverture))))}function hA(e,t){const n=Io,o=Math.max(e,n.largeur+n.trait),r=o/2,s=r-e/2,i=r-n.largeur/2,a=$a+n.sousMot,c=a+n.hauteur;return{large:o,lettres:t.map(u=>s+u),bout:s-n.sortie,x0:i,xR:i+n.largeur,yT:a,yB:c,yS:c-n.pied,vx:i+n.fuiteX*cte(),vy:a+n.fuiteY*n.hauteur}}function lte(e,t){const n=Io,o=[];let r=0;const s=p=>{o.push({genre:"appui",p,t:r,d:n.appui}),r+=n.appui},i=(p,m,g,y)=>{s(p),o.push({genre:"bond",a:p,b:m,h:g,t:r,d:y}),r+=y},a={x:e.lettres[t],y:$a};i(a,a,n.sautSurPlace,n.dureeSurPlace);const c=a.x-e.bout,u=Math.max(1,Math.round(c/n.pas));let f=a;for(let p=1;p<=u;p+=1){const m={x:a.x-c*p/u,y:$a};i(f,m,n.hauteurPas,n.dureePas),f=m}const d={x:e.x0-n.devant,y:e.yS},h={x:e.vx,y:e.yS};return i(f,d,n.descente,n.dureeDescente),i(d,h,n.enjambee,n.dureeSeuil),s(h),o.push({genre:"fond",t:r,d:n.dureeFond}),{etapes:o,duree:r+n.dureeFond}}function ute(e,t,n,o){const r=Io;if(o<0)return{x:e.lettres[t],y:$a,sx:1,sy:1,opacite:1,dedans:!1};const s=(i,a)=>i>e.x0&&a>e.yT;for(const i of n.etapes){if(o>=i.t+i.d)continue;const a=Tc((o-i.t)/Math.max(1,i.d));if(i.genre==="appui"){const f=Math.sin(Math.PI*a);return{x:i.p.x,y:i.p.y,sx:1+r.ecrasement*.6*f,sy:1-r.ecrasement*f,opacite:1,dedans:s(i.p.x,i.p.y)}}if(i.genre==="bond"){const f=i.a.x+(i.b.x-i.a.x)*a,d=i.a.y+(i.b.y-i.a.y)*a-i.h*4*a*(1-a),h=r.etirement*Math.sin(Math.PI*a);return{x:f,y:d,sx:1-h*.5,sy:1+h,opacite:1,dedans:s(f,d)}}const c=r.chemin*a**1.4,u=r.profondeur/(r.profondeur+c);return{x:e.vx,y:e.vy+(e.yS-e.vy)*u,sx:u,sy:u,opacite:1-IP(Tc((c-r.chemin*.45)/(r.chemin*.55))),dedans:!0}}return{x:e.vx,y:e.vy,sx:0,sy:0,opacite:0,dedans:!0}}function Tu(e){return{angle:Io.ouverture,lettres:e.lettres.map(t=>({x:t,y:$a,sx:1,sy:1,opacite:1,dedans:!1}))}}function OP(e){return Math.max(...e.map((t,n)=>n*Io.decalage+t.duree))}function fte(e){const t=Io;return OP(e)+t.fermeture*1.9+t.tenue+t.reouverture}function dte(e,t,n){const o=Io,r=OP(t),s=r+o.fermeture,i=s+o.fermeture*.9,a=i+o.tenue,c=a+o.reouverture;if(n<0||n>=c)return Tu(e);if(n<r)return{angle:o.ouverture,lettres:t.map((f,d)=>ute(e,d,f,n-d*o.decalage))};if(n<a){const f=e.lettres.map(d=>({x:d,y:$a,sx:1,sy:1,opacite:0,dedans:!1}));return n<s?{angle:o.ouverture*(1-Tc((n-r)/o.fermeture)**2),lettres:f}:n<i?{angle:o.claque*Math.sin(Math.PI*Tc((n-s)/(i-s))),lettres:f}:{angle:0,lettres:f}}const u=Tc((n-a)/o.reouverture);return{angle:o.ouverture*dA(u),lettres:e.lettres.map(f=>({x:f,y:$a-o.revient*(1-dA(u)),sx:1,sy:1,opacite:IP(Tc(u*1.4-.25)),dedans:!1}))}}function go(e,t){const n=document.createElementNS(_P,e);return n.setAttribute("class",t),n}function Ms(e,t){for(const[n,o]of Object.entries(t))e.setAttribute(n,String(o))}const hte=()=>{try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}};function pte(e){const t=Io;oe(e),e.setAttribute("aria-label",ote);const n=document.createElementNS(_P,"svg");n.setAttribute("class","porte-retour"),n.setAttribute("aria-hidden","true");const o=go("clipPath",""),r="porteRetourCoupe";o.id=r;const s=go("rect","");o.append(s);const i=go("rect","porte-embrasure"),a=go("g","porte-lettres"),c=go("g","porte-lettres");c.setAttribute("clip-path",`url(#${r})`);const u=[...uu].map(S=>{const P=go("text","porte-lettre");return P.textContent=S,P}),f=go("path","porte-trait"),d=go("path","porte-trait"),h=go("circle","porte-poignee"),p=go("line","porte-bec");i.setAttribute("fill-opacity",String(t.nuit)),f.setAttribute("stroke-width",String(t.trait)),d.setAttribute("stroke-width",String(t.trait)),n.append(o,i,a,c,f,d,h,p),e.append(n);let m=ste,g=ite;function y(){const S=go("text","porte-lettre porte-mesure");n.append(S);const P=F=>(S.textContent=F,S.getComputedTextLength?.()??0),T=P(uu);if(T>0){const F=Number.parseFloat(getComputedStyle(S).letterSpacing),B=Number.isFinite(F)?F:rte;g=T-B,m=[...uu].map((R,q)=>P(uu.slice(0,q))+(P(uu[q])-B)/2)}S.remove()}let v=hA(g,m),M=[],b=0;function w(){v=hA(g,m),M=v.lettres.map((T,F)=>lte(v,F)),b=fte(M);const S=t.perspective*t.largeur*Math.sin(Xy(t.ouverture)),P=v.yB+S+t.trait;Ms(n,{viewBox:`0 0 ${v.large} ${P}`,width:v.large*fA,height:P*fA})}function A(S){const{x0:P,xR:T,yT:F,yB:B}=v,R=Xy(S.angle),q=T-t.largeur*Math.cos(R),$=t.perspective*t.largeur*Math.sin(R),z=Math.max(0,Math.min(q,T)-P);Ms(i,{x:P,y:F,width:z,height:t.hauteur}),Ms(s,{x:P-30,y:F-3,width:z+30,height:t.hauteur+6}),Ms(d,{d:`M${T} ${F}L${T} ${B}L${q} ${B+$}L${q} ${F-$}Z`}),Ms(f,{d:ate(P,T,q,F,B)});const I=Math.abs(T-q)/t.largeur,Y=.2,N=q+(T-q)*Y,W=F-$*(1-Y),ie=W+(B+$*(1-Y)-W)*t.poigneeY,Ae=I>=.2;Ms(h,{cx:N,cy:ie,r:t.poigneeEpais*.75,opacity:Ae?1:0}),Ms(p,{x1:N,y1:ie,x2:N+(Math.sign(T-q)||1)*t.poignee*I,y2:ie,"stroke-width":t.poigneeEpais,opacity:Ae?1:0}),u.forEach((V,G)=>{const X=S.lettres[G],K=X.dedans?c:a;V.parentNode!==K&&K.append(V),Ms(V,{transform:`translate(${X.x} ${X.y}) scale(${X.sx} ${X.sy})`,opacity:X.opacite})})}let C=0,E=!1;const L=vi({step(){C+=1},draw(){const S=C*1e3/Vn-t.premier,P=S<0?-1:S%t.periode,T=P<0||P>=b;T&&E||(E=T,A(T?Tu(v):dte(v,M,P)))}});return w(),A(Tu(v)),{demarrer(){y(),w(),A(Tu(v)),C=0,E=!0,!hte()&&!L.running&&L.start()},arreter(){L.stop(),A(Tu(v))}}}const Q1="http://www.w3.org/2000/svg",K0=" ",Gr={stats:"carnetStats",films:"carnetFilms",pays:"carnetPays",jour:"carnetJour"},mte={stats:"Stats",films:"Titres",pays:"Pays",jour:"Vol du jour"},Du={haut:82,pas:8,rayon:21,coeur:14.5,bord:27,grains:22,largeur:340};let oi=!1,Z0=null,wl="pixele",Ss=null,Ki="",Vv=null,UP=()=>{};function ce(e,t,n){const o=document.createElement(e);return t&&(o.className=t),n!==void 0&&(o.textContent=n),o}function fu(e,t,n){const o=document.createElementNS(Q1,e);o.setAttribute("class",t);for(const[r,s]of Object.entries(n))o.setAttribute(r,String(s));return o}const Sn=(e,t=0)=>e.toLocaleString("fr-FR",{minimumFractionDigits:t,maximumFractionDigits:t}),yi=(e,t,n)=>`${Sn(e)} ${e>1?n:t}`;function N1(e,t,n){const o=ce("p","carnet-legende");return o.append(ce("b","",t),n),e.append(o),o}const gte=[["duree","Plus long vol"],["distance","Plus longue distance"],["score","Meilleur score"]];function yte(e,t){const n=Math.floor(t/60),o=String(t%60).padStart(n?2:1,"0");n&&e.append(String(n),ce("small","","min")),e.append(o,ce("small","","s"))}const bte=e=>e>=60?`${Math.floor(e/60)} min ${String(e%60).padStart(2,"0")} s`:`${e} s`;function xte(){const e=ce("div","carnet-vol"),t={duree:Ru(j9),score:Ru("zephyr"),distance:Ru(N9)},n=mt.dernierVol;for(const[o,r]of gte){const s=t[o],i=ce("div","carnet-vol-case");i.append(ce("div","carnet-etq",r));const a=ce("div",s>0?"carnet-grand":"carnet-grand rien");if(s<=0?a.textContent="—":o==="duree"?yte(a,s):o==="distance"?a.append(Sn(s),ce("small","","m")):a.textContent=Sn(s),i.append(a),s>0&&n){const c=n[o],u=c>=s,f=ce("div",u?"carnet-suite battu":"carnet-suite"),d=ce("div","carnet-jauge");d.setAttribute("aria-hidden","true");const h=ce("i","");h.style.width=`${Math.min(1,c/s)*100}%`,d.append(h);const p=o==="duree"?bte(c):o==="distance"?`${Sn(c)} m`:Sn(c);f.append(d,ce("div","carnet-dernier",u?"record battu au dernier vol":`dernier vol${K0}: ${p}`)),i.append(f)}e.append(i)}return e}function vte(){const{n:e,nuls:t}=mt.vols;if(e===0)return null;const n=`sur${K0}${Sn(e)}`,o=t===0?`aucun vol fini à 0 ${n}`:`${Sn(t)} vol${t>1?"s":""} ${n} fini${t>1?"s":""} à 0`;return ce("div","carnet-nuls",o)}function QP(e,t,n=!1){const o=ce("button","carnet-plus");o.type="button",o.dataset.feuille=e,o.setAttribute("aria-label",`Ouvrir : ${t}`);const r=ce("i","carnet-croix");return r.setAttribute("aria-hidden","true"),o.append(r),n&&o.append(ce("span","carnet-etq",t)),o.addEventListener("click",s=>{s.stopPropagation(),e==="pays"&&Ki&&(Ki="",j1()),Jv(e),k("carnetFermer").focus({preventScroll:!0})}),o}function NP(){const e=new Map(Ko.map(t=>[t.title,t.year==="—"?"":t.year]));return{titres:mt.reconnus("pixele").filter(t=>e.has(t)),annees:e}}function Mte(e){if(e==="pixele"){const t=NP().titres.length;return["films",t>0?yi(t,"titre","titres"):"titres"]}if(e==="carte"){const t=mt.reconnus("carte").length;return["pays",t>0?yi(t,"pays","pays"):"pays"]}return null}const wte=e=>e.gagnes>0?"v":e.joues>0?"t":"n";function Ate(){const e=ce("div","carnet-liste");for(const t of Yc){const n=mt.niveaux(t),o=ce("div",t===wl?"carnet-jeu ouvert":"carnet-jeu");o.dataset.jeu=t;const r=ce("button","carnet-jeu-nom",oy[t]);r.type="button",r.setAttribute("aria-pressed",String(t===wl));const s=n.filter(u=>u.gagnes>0).length;r.setAttribute("aria-label",`${oy[t]}, ${yi(s,"niveau validé","niveaux validés")} sur ${n.length}`);const i=ce("span","carnet-jeu-tete");i.append(r);const a=Mte(t);a&&i.append(QP(a[0],a[1]));const c=ce("span","carnet-pts");c.setAttribute("aria-hidden","true");for(const u of n)c.append(ce("i",wte(u)));o.append(i,c),o.addEventListener("click",()=>Lte(t)),e.append(o)}return e}function kte(e,t){const{haut:n,rayon:o,bord:r}=Du,s=2*Math.PI*o,i=t/e.length,a=u=>[(u+.5)*i,n-o-4-u*Du.pas],c=document.createElementNS(Q1,"svg");c.setAttribute("viewBox",`0 0 ${t} ${n}`),c.setAttribute("role","img"),c.setAttribute("aria-label","Les cinq niveaux");for(let u=0;u+1<e.length;u++){const[f,d]=a(u),[h,p]=a(u+1),m=Math.hypot(h-f,p-d),g=(h-f)/m,y=(p-d)/m,v=(e[u]?.gagnes??0)>0&&(e[u+1]?.gagnes??0)>0;c.append(fu("line",v?"carnet-lien fait":"carnet-lien",{x1:f+g*r,y1:d+y*r,x2:h-g*r,y2:p-y*r}))}return e.forEach((u,f)=>{const[d,h]=a(f);if(u.joues===0)c.append(fu("circle","carnet-piste jamais",{cx:d,cy:h,r:o,"stroke-dasharray":`0.1 ${s/Du.grains-.1}`}));else{const m=u.gagnes>0;c.append(fu("circle",m?"carnet-piste valide":"carnet-piste",{cx:d,cy:h,r:o})),m&&c.append(fu("circle","carnet-coeur",{cx:d,cy:h,r:Du.coeur}))}const p=fu("text",u.gagnes>0?"carnet-chiffre":"carnet-chiffre gris",{x:d,y:h+.5});p.textContent=String(f+1),c.append(p)}),c}function jP(){const e=D("carnetMontee");e&&(oe(e),e.append(kte(mt.niveaux(wl),e.clientWidth||Du.largeur)))}const du=e=>`moy. ${Sn(e/1e3,1)}${K0}s`,Cte={pixele:du,memoire:du,carte:du,compte:du,pansophie:du,code:e=>`${Sn(e,1)} ${e<2?"essai":"essais"}`,parfait:e=>`±${K0}${Sn(e/1e3,2)}${K0}s`};function GP(){const e=k("carnetDetail");oe(e);const t=ce("div","carnet-anneaux");t.id="carnetMontee";const n=ce("div","carnet-chiffres");for(const o of mt.niveaux(wl)){const r=ce("div","carnet-chiffre-niveau");o.gagnes>0&&(r.append(ce("span","",yi(o.joues,"joué","joués")),ce("span","",yi(o.gagnes,"validé","validés"))),o.moyenne!==null&&r.append(ce("b","",Cte[wl](o.moyenne)))),n.append(r)}e.append(t,n),jP()}function Lte(e){wl=e;for(const t of zn(".carnet-jeu",k(Gr.stats))){const n=t.dataset.jeu===e;t.classList.toggle("ouvert",n),t.querySelector(".carnet-jeu-nom")?.setAttribute("aria-pressed",String(n))}GP()}function Ete(){const e=k(Gr.stats);oe(e);const t=ce("div","carnet-sous-vol"),n=vte();n&&t.append(n),t.append(QP("jour","vol du jour",!0));const o=ce("div","carnet-tete-vol");o.append(xte(),t);const r=ce("div","carnet-jeux"),s=ce("div","carnet-detail");s.id="carnetDetail",r.append(Ate(),s),e.append(o,r),GP()}function Ste(){const e=k(Gr.films);oe(e);const{titres:t,annees:n}=NP();if(t.length===0){N1(e,"Aucun titre",` reconnu sur ${Sn(Ko.length)}`),e.append(ce("p","carnet-vide","Les titres reconnus dans Oracle s’écrivent ici."));return}N1(e,yi(t.length,"titre","titres"),`${t.length>1?" reconnus":" reconnu"} sur ${Sn(Ko.length)}`);const o=ce("div","carnet-films");for(const r of t.slice().reverse()){const s=ce("div","carnet-film");s.append(ce("span","carnet-titre",r),ce("span","carnet-an",n.get(r))),o.append(s)}e.append(o)}function Pte(e){const t=ES(e),[n,o,r,s]=t.vb,i=Math.max(r,s),a=document.createElementNS(Q1,"svg");a.setAttribute("viewBox",`${n+r/2-i/2} ${o+s/2-i/2} ${i} ${i}`),a.setAttribute("aria-hidden","true");const c=document.createElementNS(Q1,"path");return c.setAttribute("d",t.d),a.append(c),a}function j1(){const e=k(Gr.pays);oe(e);const t=new Set(mt.reconnus("carte")),n=Ss?Ss.filter(i=>t.has(i.fr)).length:t.size,o=Ss?` sur ${Sn(Ss.length)}`:"",r=n>0?N1(e,yi(n,"pays","pays"),`${n>1?" reconnus":" reconnu"}${o}`):N1(e,"Aucun pays",` reconnu${o}`);if(Ki&&t.has(Ki)&&r.append(` · ${Ki}`),!Ss)return;const s=ce("div","carnet-pays carnet-corps");for(const i of Ss){if(!t.has(i.fr)){const c=ce("div","carnet-case");c.append(ce("span","carnet-point")),s.append(c);continue}const a=ce("button","carnet-case");a.type="button",a.setAttribute("aria-label",i.fr),a.append(Pte(i)),a.addEventListener("click",()=>{Ki=i.fr;const c=e.scrollTop;j1(),e.scrollTop=c}),s.append(a)}e.append(s)}function Tte(){const e=k(Gr.jour);oe(e);const t=ce("div","carnet-jour"),n=Js.resultat(),o=ce("div","carnet-ligne");n.essais===0?o.append(ce("span","","pas encore volé aujourd’hui")):o.append(n.meilleur>0?`Meilleur du jour ${Sn(n.meilleur)}`:"Aucun vol fini",ce("span","",` · ${yi(n.essais,"essai","essais")}`));const r=ce("button","btn carnet-voler","Voler");r.type="button",r.addEventListener("click",()=>{G1(),Js.armer(),UP()}),t.append(ce("div","carnet-date",new Date().toLocaleDateString("fr-FR",{weekday:"long",day:"numeric",month:"long"})),o,r),e.append(t)}function Jv(e,t=!0){const n=Gr[e??"stats"],o=Gr[Z0??"stats"],r=k(n);if(!(n===o&&r.classList.contains("ouverte"))){k("carnet").style.setProperty("--sens",e?"1":"-1");for(const s of Object.values(Gr)){const i=k(s);i.classList.toggle("part",t&&s===o&&s!==n),s!==n&&i.classList.remove("ouverte")}t&&r.offsetWidth,r.classList.add("ouverte"),r.scrollTop=0,Z0=e,k("carnetTitre").textContent=mte[e??"stats"]}}function pA(){const e=Z0;e&&(Jv(null),k(Gr.stats).querySelector(`.carnet-plus[data-feuille="${e}"]`)?.focus({preventScroll:!0}))}function Dte(){return oi}function Wv(e){tte(e,performance.now()),D("accueilCarnet")?.classList.toggle("on",e)}function Bte(){const e=D("carnet");oi||!e||(oi=!0,Ki="",Ete(),Ste(),j1(),Tte(),Ss||LS().then(t=>{Ss=t,oi&&j1()},()=>{}),Jv(null,!1),e.classList.add("ouvert"),e.setAttribute("aria-hidden","false"),Vv?.demarrer(),D("home")?.classList.add("feuillete"),e.focus({preventScroll:!0}))}function G1(e=!1){if(!oi)return;oi=!1;const t=D("carnet");t?.classList.remove("ouvert"),t?.setAttribute("aria-hidden","true"),D("home")?.classList.remove("feuillete"),Vv?.arreter(),nte(),e&&D("accueilCarnet")?.focus({preventScroll:!0})}function Rte(e){UP=e;const t=k("accueilCarnet");t.addEventListener("click",n=>{n.stopPropagation(),t.classList.contains("on")&&Bte()}),Vv=pte(k("carnetFermer")),k("carnetFermer").addEventListener("click",()=>{Z0?pA():G1(!0)}),window.addEventListener("resize",()=>{oi&&jP()}),Jo(n=>!oi||n.key!=="Escape"?!1:(Z0?pA():G1(!0),!0),{section:"home",priority:1})}const Rd={fenetre:450,appui:120,lent:400};function mA(e){let t=0,n=0;for(const o of e)t+=o.p.pitch,n+=o.p.roll;return{pitch:t/e.length,roll:n/e.length}}class Fte{ecart={pitch:0,roll:0};mesures=[];lent=null;dernier=null;ajouter(t,n){const o=this.dernier===null?0:Math.max(0,Math.min(100,n-this.dernier));for(this.dernier=n,this.mesures.push({t:n,p:t});this.mesures.length>1&&n-this.mesures[0].t>Rd.fenetre*2;)this.mesures.shift();const r=this.lent===null?1:1-Math.exp(-o/Rd.lent);this.lent=this.lent?{pitch:this.lent.pitch+(t.pitch-this.lent.pitch)*r,roll:this.lent.roll+(t.roll-this.lent.roll)*r}:{...t},this.ecart={pitch:t.pitch-this.lent.pitch,roll:t.roll-this.lent.roll}}reference(t){const n=this.mesures.filter(r=>r.t<=t),o=n.filter(r=>r.t>=t-Rd.fenetre&&r.t<=t-Rd.appui);return o.length?mA(o):n.length?mA(n):null}}const dh=3e3,zP=1.2,Ky=60,ws=20,Sr=.75,ef=42*Sr,VP=23*Sr;function $te(e){let t=e;return()=>{t=t+1831565813|0;let n=Math.imul(t^t>>>15,1|t);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}}const qte=(()=>{const e=$te(7),t=[],n=6;let o=[];const r=()=>{if(o.length===0){o=Array.from({length:n},(s,i)=>i);for(let s=n-1;s>0;s--){const i=Math.floor(e()*(s+1));[o[s],o[i]]=[o[i]??0,o[s]??0]}}return((o.pop()??0)+e())/n};for(let s=40;s<dh-20;){const i=e();let a=0;if(i<.14)t.push({t:"gate",x:s,y:.3+e()*.4,gap:50+e()*40}),a=ef/Sr;else if(i<.4)t.push({t:"dot",x:s,y:r(),s:(9+e()*14)*Sr});else if(i<.6)t.push({t:"square",x:s,y:r(),s:(9+e()*14)*Sr});else if(i<.8)t.push({t:"diamond",x:s,y:r(),s:(9+e()*14)*Sr});else{const c=(25+e()*33)*Sr,u=(9+e()*9)*Sr;t.push(e()<.5?{t:"bar",x:s,y:r(),w:c,h:u}:{t:"bar",x:s,y:r(),w:u,h:c})}s+=32+e()*30+a}return t})();function _te(e,t){return((e.x-t)%dh+dh)%dh-Ky}function JP(e,t){const n=[];for(const o of qte){const r=_te(o,e);r<-Ky||r>t+Ky||n.push({...o,x:r})}return n}function gA(e,t,n,o,r,s){e.beginPath(),e.moveTo(t+s,n),e.arcTo(t+o,n,t+o,n+r,s),e.arcTo(t+o,n+r,t,n+r,s),e.arcTo(t,n+r,t,n,s),e.arcTo(t,n,t+o,n,s),e.closePath()}function yA(e,t,n,o){for(const r of JP(o,t)){const s=r.x,i=r.y*n;if(r.t==="gate"){const a=r.gap/2+VP;e.fillStyle=We;for(const c of[-1,1])e.beginPath(),e.moveTo(s,i+c*a),e.lineTo(s+ef,i+c*a),e.lineTo(s+ef/2,i+c*r.gap/2),e.closePath(),e.fill()}else{if(e.fillStyle=J,r.t==="dot")e.beginPath(),e.arc(s,i,r.s/2,0,7);else if(r.t==="square")gA(e,s-r.s/2,i-r.s/2,r.s,r.s,4*Sr);else if(r.t==="diamond"){const a=r.s*.62;e.beginPath(),e.moveTo(s,i-a),e.lineTo(s+a,i),e.lineTo(s,i+a),e.lineTo(s-a,i),e.closePath()}else r.t==="bar"&&gA(e,s-r.w/2,i-r.h/2,r.w,r.h,Math.min(r.w,r.h)/2);e.fill()}}}const rc=.5;class Ite{constructor(t){this.cv=t}dessiner(t,n,o,r,s,i="droit"){if(this.cv.style.opacity=String(s),s<=.005||t<=0||n<=0)return;const a=this.cv.getContext("2d");if(!a)return;const c=Math.ceil((t+2*ws)*rc),u=Math.ceil((n+2*ws)*rc);(this.cv.width!==c||this.cv.height!==u)&&(this.cv.width=c,this.cv.height=u),a.setTransform(rc,0,0,rc,ws*rc,ws*rc),a.globalAlpha=1,a.clearRect(-ws,-ws,t+2*ws,n+2*ws),!(r<=.005)&&(a.globalAlpha=r,i==="couche"?(a.transform(0,1,-1,0,t,0),yA(a,n,t,o)):yA(a,t,n,o),a.globalAlpha=1)}cacher(){this.cv.style.opacity="0"}}const qe=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)},Al=e=>1-(1-Math.max(0,Math.min(1,e)))**3,kl=e=>{const t=Math.max(0,Math.min(1,e));return t<.5?4*t*t*t:1-(-2*t+2)**3/2},Ote=e=>{const t=Math.max(0,Math.min(1,e))-1;return 1+2.2*t*t*t+1.2*t*t};function WP(){return{dx:0,dy:0,saut:0,sx:1,sy:1,rot:0,queue:0,ouv:1,peur:0,regard:[1,0],rieur:!1}}const io={descente:56,remontee:38,pose:40},Kf=(()=>{let e=0;const t={};for(const n of Object.keys(io))t[n]=e,e+=io[n];return t.fin=e,t})(),Ute=Kf.fin,bA=440,xA=22,Qte=.82;function HP(e,t){const n=Kf,o=-t*Qte;if(e<n.remontee){const r=e/io.descente;return bA+(o-bA)*Math.sin(Math.PI/2*r)}if(e<n.pose){const r=(e-n.remontee)/io.remontee;return o+(xA-o)*kl(r)}if(e<n.fin){const r=(e-n.pose)/io.pose;return xA*(1-kl(r))-5*Math.sin(Math.PI*r)*(1-r)}return 0}function Nte(e,t){const n=WP(),o=Kf;if(n.saut=HP(e,t),e<o.remontee){const r=e/io.descente,s=qe((r-.45)/.55);n.rot=.18*(1-s)-.3*s,n.sy=1+.1*(1-s)-.04*s,n.sx=1-.05*(1-s)+.06*s,n.peur=.35*(1-s),n.regard=s<.5?[.3,1]:[.6,-.6],n.queue=(1.2+2*s)*Math.sin(e*(.45+.35*s))}else if(e<o.pose){const r=(e-o.remontee)/io.remontee,s=Math.sin(Math.PI*r);n.rot=-.3+.3*qe(r),n.sy=.96+.04*qe(r/.3)+.08*s,n.sx=2-n.sy,n.regard=r<.6?[.5,-.8]:[.8,.3],n.queue=1.6*Math.sin(e*.5)*(1-r)+.6*Math.sin(e*.2)}else if(e<o.fin){const r=(e-o.pose)/io.pose,s=1-qe(r);n.rot=.06*Math.sin(r*Math.PI*2)*s,n.sy=1+.04*Math.sin(Math.PI*r)*s,n.sx=2-n.sy,n.regard=r<.5?[.8,.3]:[1,0],n.queue=.6*Math.sin(e*.2)*s}return n}function jte(e,t){const n=Kf,o=[],r=HP(e,t);if(e<n.pose){const s=1/(1+Math.max(0,r+t)/70),i=e<n.remontee?qe(e/io.descente*1.6):1-qe((e-n.remontee)/io.remontee*1.6);o.push([t,s,i])}if(e>=n.remontee){const s=(e-n.remontee)/(io.remontee+io.pose);o.push([0,1/(1+Math.max(0,r)/70),qe((s-.4)/.6)])}return o}const sc=[[0,[1,0]],[50,[.3,-1]],[118,[1,.35]],[180,[-.8,.2]],[232,[.5,1]],[290,[1,-.3]],[345,[.35,.25]]];function Gte(e){const t=(e%400+400)%400;let n=0;for(;n+1<sc.length&&sc[n+1][0]<=t;)n++;const o=sc[(n+sc.length-1)%sc.length][1],[r,s]=sc[n],i=qe((t-r)/6);return[o[0]+(s[0]-o[0])*i,o[1]+(s[1]-o[1])*i]}function vA(e){return e>=0&&e<9?Math.abs(e-4.5)/4.5:1}const Zy=170,YP=300,hh=34;function zte(e,t){const n=Math.sin(e*2*Math.PI/80),o={dx:0,dy:3.5*Math.sin(e*2*Math.PI/156),saut:0,sx:1+.025*n,sy:1-.025*n,rot:.06*Math.sin(e*2*Math.PI/222+1)-.06*Math.sin(1),queue:.9*Math.sin(e*.11)*(.55+.45*Math.sin(e*.013)),ouv:Math.min(vA(e%197),vA(e%431-14)),peur:0,regard:Gte(e),rieur:!1};if(t&&e>=Zy){const r=(e-Zy)%YP;if(r<10){const s=qe(r/10);o.sy*=1-.16*s,o.sx*=1+.1*s}else if(r<hh){const s=(r-10)/24,i=Math.cos(Math.PI*s);o.saut=96*s*(1-s),o.sy*=1+.12*i,o.sx*=1-.06*i,o.rot-=.14*Math.sin(Math.PI*s),o.regard=[.6,-.6]}else if(r<hh+10){const s=Math.sin(Math.PI*(r-hh)/10);o.sy*=1-.14*s,o.sx*=1+.1*s}}return o}const vn={trace:24,fleche:30,flecheTrace:16,rotation:62,rotationDuree:34,flecheFin:112,rappel:162,rappelPeriode:110},Hv=Math.PI/2;function Vte(e){return-Hv*Ote((e-vn.rotation)/vn.rotationDuree)}const Jte=!1;function XP(e,t){return 0}function Wte(e){const t=(n,o)=>({k:Al(n/vn.flecheTrace),alpha:1-qe((n-o)/14)});if(e>=vn.fleche&&e<vn.flecheFin+14)return t(e-vn.fleche,vn.flecheFin-vn.fleche);if(e>=vn.rappel){const n=(e-vn.rappel)%vn.rappelPeriode;if(n<56)return t(n,42)}return{k:0,alpha:0}}function KP(e){return e===270||e===-90?1:-1}const Fi={toursMax:1,oiseau:1,dureeMin:54,dureeMax:84,freinage:3};function ZP(e,t=Math.random){const n=()=>({tours:Math.min(Fi.toursMax,Math.floor(t()*(Fi.toursMax+1)))+.25,duree:Math.round(Fi.dureeMin+t()*(Fi.dureeMax-Fi.dureeMin))});return{oiseau:{...n(),tours:Fi.oiseau},lettres:Array.from({length:e},n)}}function Hte(e){return 1-(1-Math.max(0,Math.min(1,e)))**Fi.freinage}function e7(e,t,n=.25){return t*n*4*Hv*(1-Hte(e))}const t7={ecart:5};function Yte(e){return Math.max(0,...e.lettres.map((t,n)=>n*t7.ecart+t.duree))}function Xte(e,t,n,o){return e7((t-e*t7.ecart)/o.duree,n,o.tours)}const eb=34;function Kte(e,t,n){return(e+t*Hv)*(1-kl(n/eb))}const Zte=34;function ene(e,t,n){if(!(n||!(t>=0&&t<Zte))){if(t<7){const o=Al(t/7);e.sy*=1-.22*o,e.sx*=1+.14*o}else if(t<24){const o=(t-7)/17;e.saut+=72*o*(1-o),e.sy*=1+.1*Math.cos(Math.PI*o)}else{const o=Math.sin(Math.PI*(t-24)/10);e.sy*=1-.1*o,e.sx*=1+.07*o}t>=3&&t<30&&(e.rieur=!0)}}const z1=60;function tne(e){return e===null||e<=0?1:1-2*qe((e-10)/35)}function Yv(e,t){return t.h>0?e.h/t.h:1}function nne(e,t,n,o){const r=Yv(t,n),s=o>0,i=d=>(d-t.w/2)/r+n.w/2,a=d=>(d-t.h/2)/r+n.h/2,c=d=>s?t.w-d:d,u=d=>s?t.h-d:d,f=[];for(const d of JP(e,t.w)){const h=d.y*t.h;if(d.t==="gate"){const p=s?c(d.x+ef):d.x;f.push({t:"gate",x:i(p),w:ef/r,cy:a(u(h)),gap:d.gap/r,half:(d.gap/2+VP)/r,scored:!1,flash:0})}else d.t==="bar"?f.push({t:"bar",x:i(c(d.x)),y:a(u(h)),w:d.w/r,h:d.h/r}):f.push({t:d.t,x:i(c(d.x)),y:a(u(h)),s:d.s/r})}return f}function one(e,t){return zP/Yv(e,t)}function rne(e,t,n){const o=Yv(t,n),r=(s,i)=>s+(i-s)*e;return{echelle:r(o,1),cx:r(t.w/2,n.x+n.w/2),cy:r(t.h/2,n.y+n.h/2)}}function sne(e){return kl(e/z1)}function ine(e){return qe((e-z1*.4)/(z1*.6))}const kt={entre:.3,touche:2.8,cote:1,ecart:40,battements:4,ailes:38,freinage:45,balance:10,maladresse:1};function n7(){const e=kt.touche-kt.entre,t=kt.touche,n=t+.32,o=n+.3,r=o+.38;return{entre:kt.entre,plane:kt.entre+e*.38,freine:kt.entre+e*.68,touche:t,saut:n,reTouche:o,repos:r,fin:r+.4}}const o7=(22.4-12)/24,Wn=(e,t,n)=>{const o=Math.max(0,Math.min(1,(n-e)/(t-e)));return o*o*(3-2*o)};function m2(e,t){const n=e.length;if(t<=e[0][0])return e[0][1];if(t>=e[n-1][0])return e[n-1][1];let o=0;for(;e[o+1][0]<t;)o++;const r=p=>p===0||p===n-1?0:(e[p+1][1]-e[p-1][1])/(e[p+1][0]-e[p-1][0]),[s,i]=e[o],[a,c]=e[o+1],u=a-s,f=(t-s)/u,d=f*f,h=d*f;return i*(2*h-3*d+1)+r(o)*u*(h-2*d+f)+c*(-2*h+3*d)+r(o+1)*u*(h-d)}function Fd(e,t){const n=e.length-1,o=Math.max(0,Math.min(1,t))*n,r=Math.min(n-1,Math.floor(o)),s=o-r,i=h=>e[Math.max(0,Math.min(n,h))],[a,c,u,f]=[i(r-1),i(r),i(r+1),i(r+2)],d=h=>.5*(2*c[h]+(-a[h]+u[h])*s+(2*a[h]-5*c[h]+4*u[h]-f[h])*s*s+(-a[h]+3*c[h]-3*u[h]+f[h])*s*s*s);return[d(0),d(1)]}function MA(e){const t=kt.cote,n=e.taille/2,o=e.cible.x,r=Math.max(e.nom.droite+n+10,o+140),s=Math.max(n+4,Math.min(e.w-n-4,r)),i=t>0?e.oiseau.droite+kt.ecart+n:e.oiseau.gauche-kt.ecart-n,a={x:e.cible.x+8*kt.maladresse*t,y:e.cible.y};return{aCote:a,cles:[[s+6*t,-e.taille],[s,e.nom.haut+15],[i+18*t,e.oiseau.haut-10],[i,(e.oiseau.haut+e.oiseau.bas)/2+25],[o+(i-o)*.5,Math.max(e.oiseau.bas+10,a.y-34)],[a.x,a.y]]}}function ane(e){return[[e.entre,kt.battements],[e.plane-.06,kt.battements],[e.plane+.06,1.4],[e.freine-.06,1.4],[e.freine+.06,4.4],[e.touche,4.4],[e.touche+.1,3.4],[e.saut+.1,3.4],[e.reTouche,3],[e.repos,1]]}function cne(e){return[[e.entre,kt.ailes],[e.plane-.06,kt.ailes],[e.plane+.1,2],[e.freine-.06,2],[e.freine+.08,kt.freinage],[e.touche-.02,0],[e.touche+.08,0],[e.saut-.04,0],[e.saut+.04,24],[e.reTouche-.04,20],[e.reTouche+.08,0]]}function lne(e){return[[e.entre,10],[e.plane-.06,10],[e.plane+.12,22],[e.freine-.06,20],[e.freine+.08,18],[e.touche-.02,16],[e.touche+.07,-8],[e.touche+.22,3],[e.saut-.04,3],[e.saut+.06,14],[e.reTouche-.02,12],[e.reTouche+.07,-5],[e.reTouche+.22,2],[e.repos,0]]}const ic=1/240;class une{constructor(t){this.scene=t}horaire=n7();signature="";phases=[];parcours=[];longueurs=[];ficelle=new SP;relayee=!1;get k(){return this.scene.taille/48}attache(t){const n=this.etat(Math.max(t,this.horaire.entre));return{x:n.x,y:n.y+o7*this.scene.taille}}avancerFicelle(t){const n=this.horaire;t<n.entre||this.ficelle.avancer(Math.min(t,n.fin),o=>this.attache(o),this.k)}relaisFicelle(){return this.relayee||this.ficelle.vide?null:(this.relayee=!0,this.avancerFicelle(this.horaire.fin),this.ficelle.relatifs(this.attache(this.horaire.fin),this.k))}table(){const t=JSON.stringify(this.scene);if(t===this.signature)return;this.signature=t;const n=this.horaire,o=ane(n),r=Math.ceil((n.fin-n.entre)/ic)+2,s=[],i=[];let a=0,c=0;for(let m=0;m<r;m++){const g=n.entre+m*ic;s.push(a),i.push(c);const y=Math.max(0,-Math.cos(a));let v=0;g<n.plane?v=1+.55*y:g<n.freine?v=1-.25*Wn(n.plane,n.freine,g):g<n.touche&&(v=.75*Math.pow(1-(g-n.freine)/(n.touche-n.freine),.9)*(1-.6*y)),c+=v*ic,a+=2*Math.PI*m2(o,g)*ic}const u=i[Math.round((n.touche-n.entre)/ic)]||1;this.phases=s,this.parcours=i.map(m=>Math.min(1,m/u));const{cles:f}=MA(this.scene),d=[0];let h=Fd(f,0);for(let m=1;m<=400;m++){const g=Fd(f,m/400);d.push(d[m-1]+Math.hypot(g[0]-h[0],g[1]-h[1])),h=g}const p=d[400]||1;this.longueurs=d.map(m=>m/p)}parametre(t){const n=this.longueurs;if(t<=0)return 0;if(t>=1)return 1;let o=0,r=n.length-1;for(;r-o>1;){const i=o+r>>1;n[i]<t?o=i:r=i}const s=(t-n[o])/(n[r]-n[o]||1);return(o+s)/(n.length-1)}lire(t,n){const o=(n-this.horaire.entre)/ic;if(o<=0)return t[0]??0;const r=Math.min(t.length-2,Math.floor(o)),s=o-r;return t[r]+(t[r+1]-t[r])*s}etat(t){const n=this.horaire;if(t<n.entre)return null;this.table();const o=this.scene,{cles:r,aCote:s}=MA(o),i=kt.maladresse,a=(t-n.entre)/(n.touche-n.entre),c=a>=1?1:this.parametre(this.lire(this.parcours,t));let[u,f]=Fd(r,c);const d=Fd(r,Math.min(1,c+.01))[0]-u,h=this.lire(this.phases,t);let p=m2(cne(n),t);t>n.freine+.08&&t<n.touche&&(p=kt.freinage*Math.pow(1-(t-n.freine)/(n.touche-n.freine),.9));let m=m2(lne(n),t)+p*Math.sin(h);const g=i*26*Wn(n.touche-.02,n.touche+.06,t)*(1-Wn(n.saut-.14,n.saut-.02,t));let y=m+g,v=0,M=1,b=1;if(a<1){const w=.18-.1*Wn(n.freine-.05,n.freine+.15,t);f+=w*p*Math.sin(h),v=Math.max(-8,Math.min(8,d*2))*(1-Wn(n.freine-.1,n.freine+.1,t)),v+=-13*Wn(n.freine-.06,n.freine+.2,t)*(1-Wn(n.touche-.1,n.touche,t));const A=Wn(n.plane-.05,n.plane+.15,t)*(1-Wn(n.freine-.15,n.freine,t))*Wn(o.nom.bas+20,o.nom.bas+110,f),C=2*Math.PI*(t-n.plane)/1.4;u+=kt.balance*Math.sin(C)*A,v+=7*Math.cos(C)*A,y+=5*Math.cos(C)*A,m-=5*Math.cos(C)*A}else{const w=(L,S)=>t>=L?S*Math.exp(-(t-L)/.08)*Math.cos((t-L)*30):0,A=w(n.touche,.14)+w(n.reTouche,.08);b=1-A,M=1+.6*A;const C=(L,S,P)=>t>=L?S*Math.exp(-(t-L)/.28)*Math.sin((t-L)*P):0;if(v=C(n.touche,-11*i,13)+C(n.reTouche,kt.cote*4*i,15),t<n.saut)u=s.x,f=s.y;else if(t<n.reTouche){const L=(t-n.saut)/(n.reTouche-n.saut);u=s.x+(o.cible.x-s.x)*L*L*(3-2*L),f=o.cible.y-9*i*4*L*(1-L)}else u=o.cible.x,f=o.cible.y;const E=Wn(n.repos,n.fin,t);v*=1-E,M=1+(M-1)*(1-E),b=1+(b-1)*(1-E)}if(y=Math.max(-35,Math.min(70,y)),m=Math.max(-35,Math.min(70,m)),t>=n.repos){const w=Wn(n.repos,n.fin,t);y*=1-w,m*=1-w}return{x:u,y:f,rot:v,ex:M,ey:b,aG:y,aD:m,fini:t>=n.fin}}}let wA=null;function fne(){return typeof Path2D>"u"?null:(wA??=zee.map(e=>new Path2D(e)),wA)}let ac=null;function dne(e){return ac??=document.createElement("canvas"),(ac.width!==e.width||ac.height!==e.height)&&(ac.width=e.width,ac.height=e.height),ac.getContext("2d")}function hne(e,t,n,o,r){const s=fne();if(!s||t.fini)return;const i=dne(e.canvas);if(!i)return;const a=n/24,c=o/a,u=w=>{w.strokeStyle=r,w.fillStyle=r,w.lineCap="round",w.lineJoin="round",w.translate(t.x,t.y+o7*n),w.rotate(t.rot*Math.PI/180),w.scale(t.ex*a,t.ey*a),w.translate(-12,-22.4)},f=e.getTransform(),d=1.3*n*Math.max(Math.hypot(f.a,f.b),Math.hypot(f.c,f.d)),h=f.a*t.x+f.c*t.y+f.e,p=f.b*t.x+f.d*t.y+f.f,m=Math.max(0,Math.floor(h-d)),g=Math.max(0,Math.floor(p-d)),y=Math.min(i.canvas.width,Math.ceil(h+d))-m,v=Math.min(i.canvas.height,Math.ceil(p+d))-g;if(y<=0||v<=0)return;i.setTransform(1,0,0,1,0,0),i.clearRect(m,g,y,v),i.setTransform(f),i.save(),u(i);const M=$P(t.aG,t.aD);for(const w of M.pages)i.lineWidth=c*w.k,i.stroke(new Path2D($r(w.pts,w.ferme)));i.lineWidth=c*Zn.tranche,i.stroke(new Path2D($r(Gee))),i.globalCompositeOperation="destination-out";const b=new Path2D($r(M.gomme,!0));i.lineWidth=c+2*Pc.marge,i.fill(b),i.stroke(b),i.restore(),i.globalCompositeOperation="source-over",e.save(),e.setTransform(1,0,0,1,0,0),e.drawImage(i.canvas,m,g,y,v,m,g,y,v),e.restore(),e.save(),u(e),e.lineWidth=c*Zn.ecrit;for(const w of M.ecrits)e.stroke(new Path2D($r(w.pts)));for(const w of M.bords)e.fill(new Path2D($r(qP(w,c,c*Zn.ecrit),!0)));e.translate(0,Pc.descente),e.lineWidth=c;for(const w of s)e.stroke(w);e.restore()}const to={texte:"ZÉPHYR",taille:46,esp:.34,poids:200},pne='system-ui, -apple-system, "Helvetica Neue", Helvetica, Arial, sans-serif',mne=44,r7=30,s7=34,i7=9;(to.texte.length-1)*i7+r7+s7;function gne(e,t){return`${e.poids} ${t}px ${pne}`}function a7(e,t,n){e.font=gne(t,n);let o=0;for(const r of t.texte)o+=e.measureText(r).width;return o+t.esp*n*(t.texte.length-1)}function AA(e,t,n,o,r){const s=a7(e,n,o);let i=t-s/2,a=0;for(const c of n.texte){const u=e.measureText(c).width;if(a===r)return{x:i,w:u};i+=u+n.esp*o,a++}return{x:i,w:0}}function kA(e,t,n,o,r,s,i,a){if(i<=.005)return;const c=a7(e,o,r);let u=t-c/2;e.save(),e.textBaseline="alphabetic",e.textAlign="left",e.lineJoin="round",e.lineCap="round";let f=0;for(const d of o.texte){const h=s-f*i7,p=Math.max(0,Math.min(1,h/mne)),m=Math.max(0,Math.min(1,(h-r7)/s7)),g=m*m*(3-2*m),y=e.measureText(d).width,v=a?.(f)??0,M=u,b=()=>{p>0&&g<1&&(e.setLineDash([p*r*5,9999]),e.globalAlpha=i*(1-g)*.9,e.strokeStyle=J,e.lineWidth=.7,e.strokeText(d,M,n)),g>0&&(e.setLineDash([]),e.globalAlpha=i*g,e.fillStyle=J,e.fillText(d,M,n))};if(e.save(),v!==0){const w=r*.36;e.translate(u+y/2,n-w),e.rotate(v),e.translate(-(u+y/2),-(n-w))}b(),e.restore(),u+=y+o.esp*r,f++}e.restore()}const qr=3,tf=20,CA=tf+Kf.remontee,Cl=tf+Ute,g2=n7().fin*60,c7=Cl-30,yne=12,bne=72,l7=60,xne=40,vne=90,_e={elan:12,pose:58,titre:[2,40],titreReel:28,voile:[10,50],cadre:[34,78],bande:46,fin:80};let ri=null,br=null,tb=null,u7=0,se=0,ve="repos",Te=!1,V1=0;const Tt=1/0;let Ll=Tt,El=Tt,Vo=Tt,r0=-1,J1=0,f7=Math.random,ha=ZP([...to.texte].length,f7),nf=0,W1=0,y2=null,Oo=Tt,am=Tt,Zf=Tt,ed=Tt,H1=Tt,cm=!1,Y1=null,$n=null,si=null,ao=null,Po={x:0,y:0},of=!1,rf=!1,_n=null,s0=!1,co=!1,Xv=Tt,lm=0,ph=1,nb=0,i0=null,sf=!1,ii=null,af=!1;function ss(){return typeof matchMedia=="function"&&matchMedia(mf).matches}function Mne(){if(!co)return null;if(ii)return ii.hautCadre;const e=document.querySelector("#taw .g-cadre")?.getBoundingClientRect();return e&&e.height>0?e.top:null}const wne=56;function mn(){const e=br?.width??0,t=br?.height??0,n=t>e,o=t/2,r=Mne();return{w:e,h:t,cx:e/2,cy:o,port:n,titreY:r!==null?r+wne:Math.max(46,o-(n?180:150)),titreEch:!n&&t<500?.82:1,texteY:o+(n?150:112),sous:n?104:102}}function d7(e){return e.h/2-11*qr-(e.port?56:22)}function h7(e){const t=D("accueilCarnet")?.querySelector("svg");if(!br||!t)return null;const n=br.ctx,o=to.taille*e.titreEch,r=AA(n,e.cx,to,o,0),s=AA(n,e.cx,to,o,[...to.texte].length-1),i=n.measureText("Z").actualBoundingBoxAscent||o*.72,a=t.getBoundingClientRect(),c=D("accueilCanvas")?.getBoundingClientRect()??{left:0,top:0},u=11*qr;return{nom:{gauche:r.x,droite:s.x+s.w,haut:e.titreY-i,bas:e.titreY},oiseau:{gauche:e.cx-u,droite:e.cx+u,haut:e.cy-u,bas:e.cy+u},cible:{x:a.left+a.width/2-c.left,y:a.top+a.height/2-c.top},taille:a.width||48,w:e.w}}function LA(e,t){if(!Te&&e<tf)return null;let n=t.cx,o=t.cy,r=qr,s;Te?s=WP():e<Cl?s=Nte(e-tf,d7(t)):s=zte(e-Cl,ve==="repos"),n+=s.dx,Te||ene(s,e-Ll,ss());let i=0;if(e>=El&&e<Vo){const h=e-El;i=XP();const p=(h-vn.rotation)/vn.rotationDuree;!Te&&p>0&&p<1&&(s.regard=[.3,.9])}const a=e-Vo;if(a>=0&&!Te&&Jte){i=Kte(J1,r0,a);const h=Math.abs(J1+r0*(Math.PI/2));if(h>.1&&a<eb){const p=a/eb;s.saut+=26*(h/Math.PI)*Math.sin(Math.PI*p),s.peur=Math.max(s.peur,.4*(1-qe(p*1.4)))}}else if(a>=0&&!Te&&a<ha.oiseau.duree){const h=a/ha.oiseau.duree;i=e7(h,r0,ha.oiseau.tours),s.ouv=Math.min(s.ouv,.25+.75*qe((h-.75)/.25))}ve==="calibre"&&e>=Oo&&(n+=Po.x,o+=Po.y,s.regard=[.45,.3],s.peur=Math.max(s.peur,.25*Math.min(1,Math.hypot(Po.x,Po.y)/12)));const c=e-Zf;!Te&&c>=0&&c<l7&&(c<14?s.rot+=.3*Math.sin(Math.PI*c/14):c<26&&(s.rot+=.18*Math.sin(Math.PI*(c-14)/12)),c>=2&&c<30&&(s.rieur=!0));let u=1;const f=e-ed;if(f>=0&&$n)if(f<_e.elan){const h=qe(f/_e.elan);s.sy*=1-.16*h,s.sx*=1+.1*h,s.rot-=.1*h,s.regard=[1,0]}else{const h=Math.min(1,(f-_e.elan)/(_e.pose-_e.elan)),p=kl(h);n=$n.de.x+($n.vers.x-$n.de.x)*p,o=$n.de.y+($n.vers.y-$n.de.y)*p,r=qr+(1-qr)*p,s.saut=34*Math.sin(Math.PI*h)*(1-h*.3),s.dy*=1-h,s.rot=-.18*Math.sin(Math.PI*h)+s.rot*(1-h),s.regard=[1,0],s.sx=1+.12*Math.sin(Math.PI*h),s.sy=1-.08*Math.sin(Math.PI*h),s.queue*=1-h,s.peur=0,s.ouv=1,u=1-qe(h*2)}let d=o+s.dy*(r/qr)-s.saut*(r/qr)+10*r*(1-s.sy);if(i!==0){const h=n-s.dx,[p,m]=[n-h,d-o],[g,y]=[Math.cos(i),Math.sin(i)];n=h+p*g-m*y,d=o+p*y+m*g;const v=Math.abs(Math.atan2(Math.sin(i),Math.cos(i)));u*=Math.max(0,1-v/.8)}return{x:n,y:d,tour:i,base:o,s:r,o:s,ombre:u}}function Ane(e,t,n=1){e.save(),e.globalAlpha=n,e.translate(t.x,t.y),e.rotate(t.tour+t.o.rot),e.scale(t.s*t.o.sx,t.s*t.o.sy),e.fillStyle=J,lp(e,t.o.queue),e.fill(),t.o.rieur?JD(e):yf(e,t.o.ouv,t.o.peur,t.o.regard),e.restore()}function kne(e,t,n){if(t.ombre<=0)return;const o=se-tf;if(!Te&&o>=0&&se<Cl){for(const[i,a,c]of jte(o,d7(n)))c<=0||(e.save(),e.globalAlpha=.11*a*c,e.fillStyle=J,e.beginPath(),e.ellipse(t.x,t.base+i+11*t.s+3,25*a,3.6*a,0,0,7),e.fill(),e.restore());return}const r=t.base+11*t.s+3,s=1/(1+t.o.saut/70);e.save(),e.globalAlpha=.11*s*t.ombre,e.fillStyle=J,e.beginPath(),e.ellipse(t.x,r,25*s*(t.s/qr),3.6*s*(t.s/qr),0,0,7),e.fill(),e.restore()}function Cne(){const e=[],t=Math.min(Ll,se);for(let n=Cl+Zy+hh;n<t;n+=YP)e.push([n,.45]);return ss()||e.push([Ll+24,.35]),e}function Lne(e,t){const n=t.base+11*t.s+3;for(const[o,r]of Cne()){const s=se-o;if(!(s>=0&&s<=22))continue;const i=s/22;e.save(),e.fillStyle=We;for(let a=0;a<6;a++){const c=a%2?1:-1,u=a>>1;e.globalAlpha=.55*r*(1-i),e.beginPath(),e.arc(t.x+c*(16+u*9+26*Al(i)*(.6+u*.3)),n-2-6*Al(i)*(1+u*.4),(1.4+u*.7)*(1+i*.6),0,7),e.fill()}e.restore()}}function Ene(e,t,n,o,r,s){e.beginPath(),e.moveTo(t+s,n),e.arcTo(t+o,n,t+o,n+r,s),e.arcTo(t+o,n+r,t,n+r,s),e.arcTo(t,n+r,t,n,s),e.arcTo(t,n,t+o,n,s),e.closePath()}function Sne(e,t){if(se<El)return;const n=(1-nf)*(1-Math.min(1,Math.max(0,se-Vo)/10));if(n<=0)return;const o=se-El,r=Te?-Math.PI/2:Vte(o),s=118,i=196;e.save(),e.translate(t.cx,t.cy),e.rotate(r),e.globalAlpha=.5*n,e.strokeStyle=J,e.lineWidth=1,e.lineCap="round";const a=Te?1:Math.min(1,o/vn.trace);if(e.setLineDash([a*640,9999]),Ene(e,-s/2,-i/2,s,i,20),e.stroke(),e.setLineDash([]),e.globalAlpha=.5*n*(Te?1:qe((o-18)/8)),e.beginPath(),e.moveTo(-12,-i/2+11),e.lineTo(12,-i/2+11),e.stroke(),e.restore(),se>=Vo)return;const c=Te?{k:1,alpha:1}:Wte(o),u=n*c.alpha;if(u<=.01||c.k<=0)return;const f=128,d=.55,h=d-.85*c.k;e.save(),e.globalAlpha=.55*u,e.strokeStyle=J,e.fillStyle=J,e.lineWidth=1,e.lineCap="round",e.beginPath(),e.arc(t.cx,t.cy,f,d,h,!0),e.stroke(),e.translate(t.cx+f*Math.cos(h),t.cy+f*Math.sin(h)),e.rotate(h-Math.PI/2),e.globalAlpha=.55*u*qe((c.k-.6)/.4),e.beginPath(),e.moveTo(0,0),e.lineTo(-7,-3.2),e.lineTo(-7,3.2),e.closePath(),e.fill(),e.restore()}function Pne(e,t){if(ve==="calibre"&&se>=Oo){const r=se-Oo;for(const s of[0,12]){const i=(r-s)%90;if(i<0||i>50)continue;const a=i/50;e.save(),e.globalAlpha=.3*(1-a)*(s?.6:1),e.strokeStyle=J,e.lineWidth=.8,e.beginPath(),e.arc(t.cx,t.cy,50+34*Al(a),0,7),e.stroke(),e.restore()}return}const o=se-Zf;if(o>=0&&o<26){const r=o/26;e.save(),e.globalAlpha=1-qe(r),e.strokeStyle=J,e.lineWidth=1.5*(1-r)+.4,e.beginPath(),e.arc(t.cx,t.cy,62+12*Al(r),0,7),e.stroke(),e.restore()}}function Tne(e,t){const n=$n?.cadre;if(!n)return;const o=qe(t/.5),r=qe((t-.4)/.5);if(o<=0)return;const s=n.bord/2,i=n.x+s,a=n.y+s,c=n.w-n.bord,u=n.h-n.bord,f=Math.max(0,n.r-s);e.save(),e.strokeStyle=J,e.lineWidth=n.bord,e.lineCap="round";const d=(c/2-f)*o,h=i+c/2;e.beginPath();for(const p of[a,a+u])e.moveTo(h-d,p),e.lineTo(h+d,p);if(e.stroke(),r>0){const p=(u/2-f)*r;e.beginPath();for(const[m,g]of[[i+f,-1],[i+c-f,1]])e.moveTo(m,a),e.arc(m,a+f,f,-Math.PI/2,g<0?Math.PI:0,g<0),e.lineTo(m+g*f,a+f+p),e.moveTo(m,a+u),e.arc(m,a+u-f,f,Math.PI/2,g<0?Math.PI:0,g>0),e.lineTo(m+g*f,a+u-f-p);e.stroke()}e.restore()}let Dc=0,EA=-1;function p7(e){Math.abs(e-EA)<.004||(EA=e,document.documentElement.style.setProperty("--voile-accueil",e.toFixed(3)))}function SA(e,t,n){Dc=1-(1-Dc)*(1-.16*n),e.save(),e.globalAlpha=.16*n,e.fillStyle="rgb(251,251,249)",e.fillRect(0,0,t.w,t.h);const o=Math.max(t.w,t.h)*.5,r=e.createRadialGradient(t.cx,t.cy,0,t.cx,t.cy,o);r.addColorStop(0,"rgba(251,251,249,0.82)"),r.addColorStop(.55,"rgba(251,251,249,0.55)"),r.addColorStop(1,"rgba(251,251,249,0)"),e.globalAlpha=n,e.fillStyle=r,e.fillRect(0,0,t.w,t.h),e.restore()}function Kv(){if(!br)return;const e=br.ctx,t=mn();e.clearRect(0,0,t.w,t.h),Dc=0;const n=se-ed;let o=n>=0?1-qe((n-_e.voile[0])/(_e.voile[1]-_e.voile[0])):1;if(co){o=Math.min(o,1-qe((se-am)/vne));const i=1-qe((se-Xv)/30);i>.005&&o>0&&(e.save(),e.globalAlpha=i*o,Dc=1-(1-Dc)*(1-i*o),e.fillStyle=Ie,e.fillRect(0,0,t.w,t.h),e.restore()),o>0&&SA(e,t,o),tb?.cacher()}else{const i=Te?1:qe(se/50);sf=t.port&&ss(),tb?.dessiner(t.w,t.h,lm,i*.85,o,sf?"couche":"droit"),o>0&&SA(e,t,o)}n>=0&&!co&&Tne(e,(n-_e.cadre[0])/(_e.cadre[1]-_e.cadre[0]));const r=_n&&n<0?_n.etat(se/60):null;if(Te||se>=CA){const i=to.taille*t.titreEch;if(n<_e.titre[0]||!$n?.titre)n<_e.titre[0]&&kA(e,t.cx,t.titreY,to,i,Te?1/0:se-CA,s0?0:1,Dne());else{const a=kl((n-_e.titre[0])/(_e.titre[1]-_e.titre[0])),c=$n.titre,u={...to,esp:to.esp+(c.esp-to.esp)*a};kA(e,t.cx+(c.cx-t.cx)*a,t.titreY+(c.base-t.titreY)*a,u,i+(c.taille-i)*a,1/0,s0?0:1-qe((a-.7)/.3))}}const s=LA(se,t);if(s&&of===!1){if(kne(e,s,t),n<0&&Lne(e,s),Sne(e,t),Pne(e,t),n>=_e.elan&&n<_e.pose+12){e.save(),e.fillStyle=We;for(let i=1;i<=5;i++){const a=LA(se-i*3,t);a&&(e.globalAlpha=.35*(1-i/6)*(1-qe((n-_e.elan-30)/28)),e.beginPath(),e.arc(a.x-12*a.s,a.y+(i%2?2:-2)*a.s,(1+a.s*.9)*(1-i/8),0,7),e.fill())}e.restore()}Ane(e,s)}r&&_n&&!r.fini&&!s0&&(Qee(e,_n.ficelle.points(),_n.scene.taille/48,J),hne(e,r,_n.scene.taille,1.5,J)),p7(Dc)}function Dne(){const e=se-Vo;if(!(Te||!(e>=0)||e>Yte(ha)))return t=>Xte(t,e,r0,ha.lettres[t])}let ob="";function m7(e){const t=D("accueilMot");if(!t)return;let n="",o="";ve==="tourne"?n="Tourne ton téléphone":ve==="calibre"&&se>=Oo?(n="Calibre ton téléphone",o="Appuie sur l’écran"):ve==="note"&&(n="C’est noté"),t.classList.toggle("attend",ve==="calibre"&&!Te&&se-Oo<xne);const r=`${n}|${o}`;if(t.style.top=`${Math.round(e.texteY)}px`,r===ob)return;ob=r;const[s,i]=[t.querySelector(".l1"),t.querySelector(".l2")];n&&(s&&(s.textContent=n),i&&(i.textContent=o)),t.classList.toggle("on",n!=="")}function Bne(){if(mn().port&&ss()){g7();return}y7()}function g7(){ve="tourne",El=se,am=Tt,Vo=Tt,nf=W1=0,y2=null,i0=null,ao?.(),ao=cm?p9(e=>{if(ve!=="tourne")return;y2??=e.roll,i0=e.roll-y2;const t=Math.abs(i0);W1=Math.max(0,Math.min(1,(t-12)/30))}):null}function y7(){if(!cm||af){ib(TA());return}ve="calibre",Oo=se+TA(),am=Oo,si=new Fte,H1=Tt,ao?.(),ao=p9((e,t)=>{ve!=="calibre"||!si||se<Oo||(si.ajouter(e,t),H1=se)})}function b7(e){if(!ri||!br||ve==="depart"||ve==="parti")return;const t=!Te&&ss()&&!e.port;if(t&&!co){const n=sf;sf=!1;const o=KP(k7());ri.ouvrirApercu(n?(r,s)=>Rne(e,o,r,s):void 0),co=!0,Xv=n?-Tt:se,D("taw")?.classList.add("apercu","entree-titre"),v7()}else!t&&co&&(um(),D("taw")?.classList.remove("apercu","entree-titre"),ri.fermerApercu(),co=!1)}function PA(e,t,n){const o=document.querySelector(e)?.getBoundingClientRect();return o&&o.height>0?new DOMRect(o.left-t,o.top-n,o.width,o.height):null}function Rne(e,t,n,o){const r=D("accueilCanvas")?.getBoundingClientRect(),[s,i]=r?[r.left,r.top]:[0,0],a={w:e.w,h:e.h},c=PA("#tawCanvas",s,i),u=PA("#taw .g-cadre",s,i),f={x:c?c.x:(a.w-n)/2,y:c?c.y:(a.h-o)/2,w:n,h:o};return ii={t:se,ecran:a,canevas:f,origine:{x:f.x-(u?u.x:f.x)+n/2,y:f.y-(u?u.y:f.y)+o/2},hautCadre:u?u.y+i:null},{obs:nne(lm,a,f,t),allure:one(a,f)}}const Zv=()=>document.querySelector("#taw .g-cadre"),x7=()=>document.querySelector("#taw .g-bande");function v7(){if(!ii)return;const e=se-ii.t,t=Zv(),n=x7();if(e>=z1||!t){um();return}const{canevas:o,ecran:r,origine:s}=ii,i=sne(e),a=rne(i,r,o),c=ine(e);D("taw")?.classList.add("liaison"),t.style.transformOrigin=`${s.x}px ${s.y}px`,t.style.transform=`translate(${a.cx-(o.x+o.w/2)}px, ${a.cy-(o.y+o.h/2)}px) scale(${a.echelle})`,t.style.borderColor=`color-mix(in srgb, var(--ink) ${(c*100).toFixed(1)}%, transparent)`,t.style.borderRadius=`calc(var(--cadre-r) * ${(i/a.echelle).toFixed(4)})`,n&&(n.style.opacity=String(c))}function um(){ii=null,D("taw")?.classList.remove("liaison");const e=Zv();if(e)for(const n of["transform","transformOrigin","borderColor","borderRadius"])e.style[n]="";const t=x7();t&&(t.style.opacity="")}function Fne(e){const t=Zv();if(!ii||!t)return e();const n=t.style.transform;t.style.transform="";try{return e()}finally{t.style.transform=n}}function $ne(){const e=Math.max(0,se-nb);if(nb=se,Te)return;const t=ve==="tourne"&&cm?tne(i0):1;ph+=(t-ph)*.3,lm+=zP*ph*e}let rb=!1;function M7(e){const t=rb&&!e.port;rb=e.port,!(!t||!ss())&&(ve==="repos"||ve==="demande"||ve==="tourne")&&w7()}function w7(){J1=ve==="tourne"?XP():0,Vo=se,r0=KP(k7()),ha=ZP([...to.texte].length,f7)}function TA(){return Vo===Tt?0:Math.max(0,Vo+ha.oiseau.duree+yne-se)}function A7(e){s0=ss()&&!e.port&&ve!=="repos"&&ve!=="demande"}function sb(){$ne(),M7(mn()),b7(mn()),v7(),rf&&ve==="repos"&&se>=c7&&X1();const e=mn();if(ve==="demande")Y1!==null&&(Te||ss()||se-Ll>=24)&&Bne();else if(ve==="tourne")nf+=(W1-nf)*.3,e.port||(Vo===Tt&&w7(),ao?.(),ao=null,y7());else if(ve==="calibre"&&si){if(e.port&&ss()){g7();return}const t=si.ecart,n={x:Math.max(-18,Math.min(18,t.roll*2.2)),y:Math.max(-18,Math.min(18,t.pitch*2.2))};Po={x:Po.x+(n.x-Po.x)*.3,y:Po.y+(n.y-Po.y)*.3},se-Oo>bne&&H1===Tt&&(ao?.(),ao=null,ib())}else if(ve==="note")se-Zf>=(Te?20:l7)&&ib();else if(ve==="depart"){const t=se-ed,n=D("taw");co&&t>=_e.voile[0]&&n?.classList.remove("apercu"),t>=_e.titreReel&&n?.classList.remove("entree-titre"),t>=_e.bande&&n?.classList.remove("entree-bande"),t>=_e.pose&&!of&&(of=!0,co?_t.finApercu({garderTenue:af}):_t.envol()),t>=_e.cadre[1]&&n?.classList.remove("entree-cadre"),t>=_e.fin&&C7()}}function k7(){if(typeof screen<"u"&&screen.orientation)return screen.orientation.angle;const e=window.orientation;return typeof e=="number"?e:void 0}function qne(){if(ve!=="calibre"||!si||se<Oo)return;const e=si.reference(performance.now());e&&pV(e),af=!0,ao?.(),ao=null,ve="note",Zf=se,Po={x:0,y:0}}function ib(e=0){if(!ri)return;if(ve="depart",ed=se+e,co){_t.choisirDepart(_e.pose+e),D("taw")?.classList.add("entree","entree-titre"),D("home")?.classList.add("depart"),$n=Fne(DA);return}if(Te){ri.ouvrirVol(af),_t.envol(),of=!0,C7();return}D("taw")?.classList.add("entree","entree-titre","entree-bande","entree-cadre"),D("home")?.classList.add("depart"),ri.ouvrirVol(af),$n=DA()}function DA(){const e=mn(),t=_t.placeDeDepart();let n=null;const o=document.querySelector("#taw .g-head h2");if(o?.firstChild){const i=document.createRange();i.selectNodeContents(o);const a=typeof i.getBoundingClientRect=="function"?i.getBoundingClientRect():o.getBoundingClientRect(),c=getComputedStyle(o),u=parseFloat(c.fontSize)||15,f=parseFloat(c.letterSpacing)||0;a.width>0&&(n={cx:a.left+(a.width-f)/2,base:a.top+a.height/2+.35*u,taille:u,esp:f/u})}let r=null;const s=document.querySelector("#taw .g-cadre");if(s){const i=s.getBoundingClientRect(),a=getComputedStyle(s);i.width>0&&(r={x:i.left,y:i.top,w:i.width,h:i.height,r:parseFloat(a.borderTopLeftRadius)||0,bord:parseFloat(a.borderTopWidth)||1.5})}return{de:{x:e.cx,y:e.cy},vers:t,titre:n,cadre:r}}function C7(){ve="parti",p7(0),um(),co=!1,D("taw")?.classList.remove("apercu"),cancelAnimationFrame(V1),ao?.(),ao=null,D("taw")?.classList.remove("entree","entree-titre","entree-bande","entree-cadre"),D("home")?.classList.remove("depart"),ri?.fermerAccueil()}function L7(e){if(ve==="parti"||(se=Te?se+1:(e-u7)/1e3*60,sb(),ve==="parti"))return;if(A7(mn()),_n&&se<g2&&(_n.scene=h7(mn())??_n.scene),_n?.avancerFicelle(se/60),_n&&se>=g2){const n=_n.relaisFicelle();n&&ete(n)}Kv(),m7(mn());const t=D("accueilJouer");t&&(t.disabled=ve!=="repos"),Wv(ve==="repos"&&!rf&&(Te||se>=Math.max(Cl,g2))),V1=requestAnimationFrame(L7)}function X1(){if(!(ve!=="repos"||Dte())){if(Wv(!1),!Te&&se<c7){rf=!0,u1();return}rf=!1,Ll=se,ve="demande",Y1=null,u1().then(e=>{cm=e,Y1=e,Te&&sb()}),Te&&sb()}}function _ne(){if(!br)return;br.measure(),rb=mn().port,cancelAnimationFrame(V1),Te=typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches,u7=performance.now(),se=0,ve="repos",Ll=El=Vo=Oo=am=Zf=ed=Tt,nf=W1=0,J1=0,s0=!1,H1=Tt,Y1=null,$n=null,si=null,of=!1,rf=!1,co=!1,Xv=Tt,um(),lm=0,ph=1,nb=0,i0=null,sf=!1,D("taw")?.classList.remove("apercu"),Po={x:0,y:0},ob="",D("accueilMot")?.classList.remove("on"),Js.quitter(),G1();const e=Te?null:h7(mn());_n=e?new une(e):null,Wv(Te),Kv(),V1=requestAnimationFrame(L7)}function Ine(e){ri=e,tb=new Ite(k("accueilFond")),br=vb(k("accueilCanvas"),()=>{ve!=="parti"&&(b7(mn()),A7(mn()),M7(mn()),Kv(),m7(mn()))}),k("home").addEventListener("click",X1),k("home").addEventListener("pointerdown",qne),Jo(t=>t.key!=="Enter"&&t.key!==" "||t.target instanceof HTMLButtonElement?!1:(X1(),!0),{section:"home"})}const One=new Set(["parfait"]),Une=8e3;let Sl=null,a0=0,Hn=null;function E7(){return Sl?D(Sl.section):null}function S7(){return!!E7()?.querySelector(".g-over.show")}function Qne(){Hn?.classList.remove("on")}function Nne(){if(a0=0,!Sl||S7())return;const e=E7()?.querySelector(".g-cadre");e&&(Hn||(Hn=document.createElement("button"),Hn.type="button",Hn.className="link g-passe",Hn.textContent="Je passe",Hn.addEventListener("click",t=>{t.preventDefault(),t.stopPropagation(),jne()})),Hn.parentElement!==e&&e.appendChild(Hn),Hn.offsetWidth,Hn.classList.add("on"))}function jne(){const e=Sl;!e||S7()||e.passer()}function Gne(e){eM(),!One.has(e.key)&&(Sl=e,a0=setTimeout(Nne,Une))}function eM(){a0&&clearTimeout(a0),a0=0,Qne(),Hn?.remove(),Sl=null}const K1=(e,t=0,n=1)=>Math.min(n,Math.max(t,e));function zne(e,t){if(t<0)return null;const[n,o,r,s,i,a,c]=e.h,u=lt.vie[0]+(lt.vie[1]-lt.vie[0])*r;if(t>u)return null;const f=t/1e3,d=e.x-e.ox,h=e.y-e.oy,p=Math.hypot(d,h)||1,m=lt.force*(.55+.9*s)*(.6+Math.min(1,p/90)*.6),g=Math.atan2(h,d)+(i-.5)*.9,y=Math.cos(g)*m,v=Math.sin(g)*m-(lt.monte[0]+(lt.monte[1]-lt.monte[0])*a),M=lt.frein,b=lt.gravite/M,w=1-Math.exp(-M*f),A=Math.sin(f*(5+4*c)+o*20)*lt.flotte*K1(f*2),C=t/u;return{x:e.x+y*w/M+A,y:e.y+b*f+(v-b)*w/M,rot:i*6+f*(6+10*a)*(c<.5?-1:1),bascule:Math.cos(f*(9+8*r)+n*10),alpha:C<.75?1:1-(C-.75)/.25}}const Vne=lt.effrite+lt.vie[1],Jne={cote:150,haut:140,bas:260};let mh=null;function ab(){mh?.boucle.stop(),mh?.cv.remove(),mh=null}function Wne(){return Mh.map(e=>tx(e,1))}function Hne(e,t){return lt.effrite*K1(e+(t-.5)*.25)}function Yne(e,t){const n=K1(e/(t*lt.vert));return{vire:n*n*(3-2*n),installe:K1(e/lt.installe)}}const Xne=e=>[1,3,5].map(t=>parseInt(e.slice(t,t+2),16));function Kne(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function Zne(e){if(ab(),Kne())return!1;const t=yC(e,Jne);if(!t)return!1;const{c:n,dpr:o,cw:r,lu:s,xs:i,ys:a,haut:c,bas:u,gauche:f,droite:d}=t,h=(f+d)/2/o,p=(c+u)/2/o,m=[];for(let P=0;P<i.length;P++)m.push(a[P]*r+i[P]);const{morceaux:g}=aE(s,r,t.ch,m,{forme:"papier",petite:lt.petit*o,grande:lt.grand*o,long:lt.long},Math.random),y=lE(s,r,m,t);if(!y||!g.length)return!1;let v=1;for(const P of g)v=Math.max(v,Math.hypot(P.cx/o-h,(P.cy/o-p)*2));const M=cE(g),b=Wne(),w=g.map((P,T)=>{const F=P.cx/o,B=P.cy/o,R=[0,0,0,0,0,0,0].map(()=>Math.random()),q=b[Math.floor(Math.random()*b.length)]??"#16160F";return{p:{x:F,y:B,ox:h,oy:p,h:R},m:P,place:M.places[T]??{x:0,y:0},depart:Hne(Math.hypot(F-h,(B-p)*2)/v,Math.random()),teinte:q,papier:P.pixels.length>=o*o,parti:!1}}),A=jg(s,r,g,M),C=jg(s,r,g,M,P=>Xne(w[P]?.teinte??"#16160F"));if(!A||!C)return!1;let E=0;const L=()=>{n.setTransform(1,0,0,1,0,0),n.clearRect(0,0,t.cw,t.ch),n.drawImage(y.cv,y.x,y.y);for(const P of w){const T=zne(P.p,E-P.depart);if(!T)continue;const F=lt.vie[0]+(lt.vie[1]-lt.vie[0])*P.p.h[2],{vire:B,installe:R}=Yne(E-P.depart,F),q=P.m,$=q.x1-q.x0+1,z=q.y1-q.y0+1,I=$/o,Y=z/o,N=q.x0/o-P.p.x,W=q.y0/o-P.p.y;if(n.setTransform(o,0,0,o,0,0),n.translate(T.x,T.y),n.rotate(T.rot*R),n.scale(1,1-(1-Math.max(.12,Math.abs(T.bascule)))*R),B<1&&(n.globalAlpha=T.alpha*(1-B),n.drawImage(A,P.place.x,P.place.y,$,z,N,W,I,Y)),!(B<=0))if(P.papier){n.globalAlpha=T.alpha*B*(1-B),n.drawImage(C,P.place.x,P.place.y,$,z,N,W,I,Y),n.globalAlpha=T.alpha*B,n.fillStyle=P.teinte;const ie=q.long?2:3,Ae=q.long?4.5:3,V=I+(ie-I)*B,G=Y+(Ae-Y)*B;n.fillRect(-V/2,-G/2,V,G)}else n.globalAlpha=T.alpha*B,n.drawImage(C,P.place.x,P.place.y,$,z,N,W,I,Y)}n.globalAlpha=1},S=vi({step(){E+=1e3/Vn;for(const P of w)P.parti||E<P.depart||(P.parti=!0,y.retirer(P.m));return E<Vne?!0:(ab(),!1)},draw:L});return bC(t,"zconfettis"),L(),mh={boucle:S,cv:t.cv},S.start(),!0}const eoe=420,BA=280,toe=50,fm=380,tM=160,cc=560,P7=180,T7=tM+20+fm,b2=T7+P7,Ps=tM+20+fm,cb=eoe,noe=380,x2=170,hu=1900,D7="rgba(22,22,15,0.08)",B7="var(--slow)",R7="var(--bouclier)",Va=new Map,lb=new Map;let fo=null,F7=null;function ooe(e,t){for(const n of e)Va.set(n.key,n);F7=t}function ub(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function nM(){D("defiBanner")?.classList.remove("on")}let Fs=null,Pl=!1,c0=null,Ts=null,oM="0%",Z1="0%",fb=0;function roe(){Pl&&dm();const e=D("tawSlowBar"),t=D("tawWipeBar");if(!e||!t)return;const n=e.getBoundingClientRect(),o=t.getBoundingClientRect();if(!(n.width>0)||(e.classList.remove("ready"),t.classList.remove("ready"),c0=e.parentElement,!c0))return;Ts=document.createElement("div"),Ts.dataset.zspacer="1",Ts.style.height=`${o.bottom-n.top}px`,Ts.style.width="100%",Ts.style.pointerEvents="none",c0.insertBefore(Ts,e);const r=(c,u,f)=>{c.style.position="fixed",c.style.zIndex="70",c.style.margin="0",c.style.left=`${u.left}px`,c.style.top=`${u.top}px`,c.style.width=`${u.width}px`,c.style.height=`${u.height}px`,c.style.borderRadius=f,c.style.overflow="hidden",c.style.background=D7};r(e,n,"3px 0 0 3px"),r(t,o,"0 3px 3px 0"),fb=n.width;const s=D("tawSlowFill"),i=D("tawWipeFill"),a=c=>c&&(c.style.width||getComputedStyle(c).width)||"0%";oM=a(s),Z1=a(i),s&&(s.style.height="100%",s.style.background=B7),i&&(i.style.height="100%",i.style.background=R7,i.style.marginLeft="auto"),document.body.append(e,t),Fs=e,Pl=!0,_t.holdGauges(!0)}function dm(){if(Pl){const e=s=>{if(s)for(const i of["position","zIndex","left","top","width","height","margin","transition","transform","opacity","visibility","background","backgroundColor","borderRadius","overflow"])s.style.removeProperty(i.replace(/[A-Z]/g,a=>`-${a.toLowerCase()}`))},t=D("tawSlowBar"),n=D("tawWipeBar");e(t),e(n);const o=[["tawSlowFill",oM],["tawWipeFill",Z1]];for(const[s,i]of o){const a=D(s);a&&(a.style.transition="",a.style.background="",a.style.backgroundColor="",a.style.marginLeft="",a.style.width=i,a.style.height="")}const r=D("tawStage")?.querySelector(".g-bande")??c0;if(r){const s=r.querySelector(".taw-hud"),i=s?.parentElement===r?s.nextSibling:r.firstChild;t&&r.insertBefore(t,i),n&&r.insertBefore(n,i)}Ts?.remove()}D("zTimebar")?.remove(),_t.holdGauges(!1),Fs=null,Pl=!1,c0=null,Ts=null}let dt=null,In=null,Bu=null,Wc=null;function soe(){const e=D("tawStage")?.querySelector(".taw-hud"),t=D("tawScore"),n=D("tawLives");if(!e||!t||!n)return;const o=e.getBoundingClientRect(),r=t.getBoundingClientRect(),s=n.getBoundingClientRect();o.width>0&&(hm(),dt=document.createElement("div"),dt.id="zHud",dt.style.left=`${o.left}px`,dt.style.top=`${o.top}px`,dt.style.width=`${o.width}px`,dt.style.height=`${o.height}px`,In=t.cloneNode(!0),In.removeAttribute("id"),In.removeAttribute("aria-live"),In.style.left=`${r.left+r.width/2-o.left}px`,Bu=n.cloneNode(!0),Bu.removeAttribute("id"),Bu.style.left=`${s.left+s.width/2-o.left}px`,dt.append(In,Bu),document.body.appendChild(dt),document.body.classList.add("zhud"),Wc=e,e.style.visibility="hidden")}let rM=!1,l0=null;function ioe(){const e=parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--paire-ecart"));return Number.isFinite(e)?e:19}function cf(){if(!rM||!dt||!In)return;const e=parseFloat(dt.style.left)||0,t=parseFloat(dt.style.top)||0,n=e+(parseFloat(dt.style.width)||0)/2,o=In.getBoundingClientRect().width,r=st.bloc(),s=r?r.getBoundingClientRect().width:0,i=r?ioe():0,a=s+i+o;In.style.left=`${n+a/2-o/2-e}px`,r&&st.placer(n-a/2+s/2,t)}function aoe(){if(sM(),!(!dt||!In)){if(rM=!0,typeof ResizeObserver=="function"){l0=new ResizeObserver(()=>cf()),l0.observe(In);const e=st.bloc();e&&l0.observe(e)}cf()}}function sM(){l0?.disconnect(),l0=null,rM=!1}function coe(){const e=Wc,t=dt;boe(),e&&(e.style.transition="none",e.style.opacity="0",e.style.visibility="",e.offsetWidth,e.style.transition=`opacity ${x2}ms ease`,e.style.opacity="1"),t&&(t.style.transition=`opacity ${x2}ms ease`,t.style.opacity="0"),Wc=null,window.setTimeout(()=>{hm(),e&&(e.style.transition="",e.style.opacity="")},x2)}function hm(){sM(),D("zHud")?.remove(),document.body.classList.remove("zhud"),Wc&&(Wc.style.visibility=""),Wc=null,dt=null,In=null,Bu=null}function iM(){return fo?Va.get(fo)??null:null}function aM(){const e=iM();return e?!!D(e.section)?.querySelector(".g-over.show"):!1}function db(e){if(!Fs||!fo||aM())return;const t=iM();if(!t)return;const n=D(t.section),o=n?.querySelector(".g-timebar")??n?.querySelector(".o-timebar")??null;if(!o)return;const r=o.getBoundingClientRect();r.width>0&&(e?(Fs.style.transition="top .30s cubic-bezier(.42,0,.18,1)",Fs.offsetWidth):Fs.style.transition="none",Fs.style.top=`${r.top}px`)}function hb(e){if(!dt||!fo||aM())return;const t=iM();if(!t)return;const n=D(t.section)?.querySelector(t.hudSelector);if(!n)return;const o=n.getBoundingClientRect();o.width>0&&(e?(dt.style.transition="top .30s cubic-bezier(.42,0,.18,1)",dt.offsetWidth):dt.style.transition="none",dt.style.top=`${o.top}px`,cf())}function RA(){db(!1),hb(!1)}function FA(e){return e.filter(t=>t==="plein").length}function $A(e,t){oe(e),t.forEach((n,o)=>{o>0&&e.append(" ");const r=document.createElement("span");r.className=`joyau ${n}`,r.textContent=n==="vide"?"◇":"◆",e.append(r)})}function loe(e){return Array.from(e.querySelectorAll(".joyau")).map(t=>t.classList.contains("plein")?"plein":t.classList.contains("rate")?"rate":"vide")}function uoe(e){e.classList.remove("eclair"),e.offsetWidth,e.classList.add("eclair")}const foe={diamonds(e){if(!In)return;const t=In;if(t.classList.contains("dia")){const n=FA(loe(t));$A(t,e),FA(e)>n&&uoe(t),cf();return}t.style.opacity="0",setTimeout(()=>{t.classList.add("dia"),$A(t,e),t.style.opacity="1",cf()},170)},entame(e){st.entamer(e)},time(e){const t=Fs?.firstElementChild;t&&(t.style.width=`${Math.max(0,Math.min(1,e))*100}%`)},verdict(e){(e||H.miseGardee)&&st.acquire(),Poe()}};function doe(){const e=D("taw")?.querySelector(".g-head h2");e&&(e.style.transition="opacity 340ms ease, transform 340ms ease",e.style.opacity="0",e.style.transform="translateY(-7px)")}function hoe(e,t,n){if(t.textAlign!=="left"&&t.textAlign!=="start")return e.left+e.width/2;const o=document.createElement("div");o.textContent=n,Object.assign(o.style,{position:"fixed",visibility:"hidden",whiteSpace:"nowrap",fontFamily:t.fontFamily,fontSize:t.fontSize,fontWeight:t.fontWeight,letterSpacing:t.letterSpacing,textIndent:t.textIndent,textTransform:t.textTransform}),document.body.appendChild(o);const r=o.getBoundingClientRect().width;return o.remove(),e.left+r/2}function poe(){const e=_t.nameInfo(),t=D("taw")?.querySelector(".g-head h2");if(!e||!t)return null;const n=t.getBoundingClientRect();if(!(n.width>0))return null;const o=getComputedStyle(t),r=document.createElement("div");r.className="zmorph-title",r.textContent=e.txt,r.style.fontFamily=o.fontFamily||e.fam,r.style.textTransform=o.textTransform||"uppercase",r.style.fontWeight=e.weight,r.style.fontSize=`${e.fs}px`,r.style.letterSpacing=e.track,r.style.textIndent=e.track,r.style.left=`${e.x}px`,r.style.top=`${e.y}px`,document.body.appendChild(r),_t.hideName(),r.offsetWidth;const s="cubic-bezier(.42,0,.16,1)";return r.style.transition=[`left ${cc}ms ${s}`,`top ${cc}ms ${s}`,`font-size ${cc}ms ${s}`,`letter-spacing ${cc}ms ${s}`,`text-indent ${cc}ms ${s}`,`font-weight ${cc}ms ${s}`].join(", "),r.style.left=`${hoe(n,o,e.txt)}px`,r.style.top=`${n.top+n.height/2}px`,r.style.fontSize=o.fontSize||"15px",r.style.fontWeight=o.fontWeight||"600",r.style.letterSpacing=o.letterSpacing||"0.34em",r.style.textIndent=o.textIndent||"0.34em",r}function moe(){const e=D("tawLives");e&&zn(".heart",e).forEach((t,n)=>{const o=90+n*toe;t.style.transition=[`transform ${BA}ms cubic-bezier(.42,0,.2,1) ${o}ms`,`opacity ${BA}ms ease ${o}ms`].join(", "),t.style.transform="scale(.7)",t.style.opacity="0"})}function goe(){const e=D("tawSlowBar"),t=D("tawWipeBar");if(!e||!t)return;e.classList.remove("ready"),t.classList.remove("ready");const n=e.getBoundingClientRect(),o=t.getBoundingClientRect(),r="cubic-bezier(.42,0,.18,1)",s=tM+20+fm;for(const[i,a]of[[e,D("tawSlowFill")],[t,D("tawWipeFill")]])i.style.transition=`background-color ${s}ms ease`,i.style.backgroundColor="var(--line)",a&&(a.style.transition=`background-color ${s*.7}ms ease, width ${s}ms ${r}`,a.style.backgroundColor="var(--ink)",a.style.width="100%");setTimeout(()=>{e.style.transition="none",e.style.width=`${o.right-n.left}px`,e.style.borderRadius="3px";const i=D("tawSlowFill");i&&(i.style.transition="width .25s linear",i.style.width="100%"),t.style.visibility="hidden"},s)}function yoe(){const e=D("tawSlowBar"),t=D("tawWipeBar"),n=D("tawSlowFill"),o=D("tawWipeFill");if(!e||!t||!n||!o)return;const r="cubic-bezier(.42,0,.18,1)",s=e.getBoundingClientRect().width,i=fb>0?fb:s/2,a=Math.min(s,n.getBoundingClientRect().width),c=i>0?Math.min(1,a/i)*100:0,u=i>0?Math.max(0,(a-i)/i)*100:0;for(const f of[e,t,n,o])f.style.transition="none";e.style.width=`${i}px`,e.style.borderRadius="3px 0 0 3px",n.style.width=`${c}%`,t.style.visibility="",t.style.opacity="1",t.style.transform="none",o.style.marginLeft="0%",o.style.width=`${u}%`,t.offsetWidth;for(const f of[e,t])f.style.transition=`background-color ${Ps}ms ease`,f.style.backgroundColor=D7;n.style.transition=`background-color ${Ps}ms ease, width ${Ps}ms ${r}`,n.style.backgroundColor=B7,n.style.width=oM,o.style.transition=[`background-color ${Ps*.6}ms ease`,`width ${Ps}ms ${r}`,`margin-left ${Ps}ms ${r}`].join(", "),o.style.backgroundColor=R7,o.style.width=Z1,o.style.marginLeft=`calc(100% - ${Z1})`}function boe(){const e=D("tawLives");if(e)for(const t of zn(".heart",e))t.style.transition="none",t.style.transform="scale(.7)",t.style.opacity="0"}function xoe(){const e=D("tawLives");if(e)for(const t of zn(".heart",e))t.style.transition=[`transform ${cb}ms cubic-bezier(.42,0,.2,1)`,`opacity ${cb*.6}ms ease`].join(", "),t.style.transform="",t.style.opacity=""}function voe(){for(const e of["tawSlowBar","tawWipeBar"]){const t=D(e);t&&(t.classList.remove("ready"),t.style.transition=`opacity ${fm}ms ease`,t.offsetWidth,t.style.opacity="0")}}function Moe(){for(const e of["tawSlowBar","tawWipeBar"]){const t=D(e);t&&(t.style.transition=`opacity ${Ps}ms ease`,t.style.opacity="1")}}function Tl(){const e=D("taw")?.querySelector(".g-head h2");e&&(e.style.transition="",e.style.opacity="",e.style.transform="");const t=D("tawLives");if(t)for(const o of zn(".heart",t))o.style.transition="",o.style.transform="",o.style.opacity="";for(const o of["tawSlowBar","tawWipeBar","tawSlowFill","tawWipeFill","tawCanvas"]){if(Pl&&o!=="tawCanvas")continue;const r=D(o);r&&(r.style.transition="",r.style.transform="",r.style.opacity="",r.style.height="",r.style.backgroundColor="")}const n=D("taw");n&&(n.style.transition="",n.style.opacity="",n.classList.remove("zfade"));for(const o of zn(".zmorph-title"))o.remove()}let pb=null;function $7(e="taw"){lf();const t=D(e)?.querySelector(".g-cadre");if(!t)return;const n=t.getBoundingClientRect();if(!(n.width>0))return;const o=document.createElement("div");o.className="zcadre",o.style.left=`${n.left}px`,o.style.top=`${n.top}px`,o.style.width=`${n.width}px`,o.style.height=`${n.height}px`,document.body.appendChild(o),pb=o}function lf(){pb?.remove(),pb=null}let mb=null;function woe(e,t,n){if(cM(),!e||!t||!(t.width>0))return;const o=Aoe(e);if(o.style.left=`${t.left}px`,o.style.top=`${t.top}px`,o.style.width=`${t.width}px`,o.style.height=`${t.height}px`,document.body.appendChild(o),mb=o,n?Zne(o):fE(o,"meles","zbulles")){o.style.visibility="hidden";return}Array.from(o.children).forEach((r,s)=>{r.style.setProperty("--rang",String(s))}),o.offsetWidth,o.style.transition=`background-color ${noe}ms ease`,o.style.backgroundColor="transparent",o.classList.add("evapore")}function Aoe(e){const t=e.cloneNode(!0);t.removeAttribute("id");for(const n of zn("[id]",t))n.removeAttribute("id");for(const n of zn("button",t))n.remove();return t.className="zover",KF(t),t}function cM(){mb?.remove(),mb=null}function koe(){dm(),hm(),lf(),cM(),Tl(),document.body.classList.remove("zdefi")}let Bc=null;const Coe="(orientation: landscape) and (max-height: 500px)";function Loe(e){const t=Va.get(e);if(!t)return;if(lM(),dt){aoe();return}const n=D(t.section)?.querySelector(".g-head h2");if(!n)return;Bc=document.createElement("div"),Bc.className="zscore-slot",n.insertAdjacentElement("afterend",Bc);const o=Bc,r=st.origine();window.matchMedia(Coe).matches&&r&&Object.assign(o.style,{position:"fixed",left:`${r.left}px`,top:`${r.top}px`,width:`${r.width}px`,height:"18px",margin:"0"}),requestAnimationFrame(()=>st.toEl(o))}function lM(){sM(),Bc?.remove(),Bc=null}function Eoe(e){if(lb.has(e.key))return;const t=D(e.againButtonId);lb.set(e.key,{onClick:()=>e.begin(),label:t?.textContent??"Rejouer"})}function q7(e){const t=Va.get(e),n=lb.get(e);if(!t||!n)return;const o=D(t.againButtonId);o&&(o.textContent=n.label,o.classList.remove("btn-retour"),o.style.display="",o.onclick=null)}function Soe(e,t=1){const n=Va.get(e),o=F7;if(!n||!o)return;fo=n.key,Eoe(n);const r=D(n.againButtonId);r&&(r.onclick=u=>{u.preventDefault(),fM()},r.style.display="none"),bi("defi"),H.begin(n.key,t),mt.ramasser(n.key,t),H.setPresenter(foe),document.body.classList.add("zdefi"),nM();const s=D("taw"),i=()=>{s&&(s.style.transition="",s.style.opacity=""),H.setInjecting(!0),o(n.key),H.setInjecting(!1),n.begin(),Gne(n);const u=D(n.section);u&&!ub()&&(u.classList.remove("zin"),u.offsetWidth,u.classList.add("zin"),setTimeout(()=>u.classList.remove("zin"),360)),Loe(n.key),requestAnimationFrame(()=>{db(!0),hb(!0)}),setTimeout(()=>{db(!1),hb(!1)},430)};if(ub()){i();return}uf(!0),setTimeout(()=>uf(!1),b2+480),roe(),$7(),$G(),doe();const a=poe();moe(),n.key==="parfait"?voe():goe();const c=D("tawCanvas");c&&(c.style.transition="opacity 300ms ease 100ms",c.style.opacity="0"),setTimeout(()=>{soe(),s&&(s.style.transition=`opacity ${P7}ms ease`,s.style.opacity="0")},T7),setTimeout(lf,b2+380),setTimeout(()=>{i(),a?(a.style.transition=`${a.style.transition}, opacity 280ms ease`,a.style.opacity="0",setTimeout(Tl,320)):setTimeout(Tl,120)},b2)}let u0=0;function uM(){u0&&window.clearTimeout(u0),u0=0}function Poe(){uM(),u0=window.setTimeout(()=>{u0=0,fM()},HF)}function uf(e){document.body.classList.toggle("zbascule",e)}let ep=!1,gb=[];function Toe(){for(const e of gb)clearTimeout(e);gb=[],ep=!1}function fM(){if(uM(),!fo||ep)return;const e=fo,t=Va.get(e),n=t?D(t.section)?.querySelector(".g-over.show")??null:null,o=n?.getBoundingClientRect()??null;eM(),t?.stop(),q7(e);const r=H.erreurs,s=H.miseGardee,i=H.end();if(mt.clore(i&&r===0),H.setPresenter(null),nM(),ub()||!Pl){lf(),qA(e,i,0,r,s),dm(),hm(),Tl();return}ep=!0,uf(!0),$7(t?.section),woe(n,o,i),qA(e,i,hu,r,s),Tl(),coe(),gb=[window.setTimeout(()=>{e==="parfait"?Moe():yoe()},hu-Ps),window.setTimeout(xoe,hu-cb),window.setTimeout(()=>Doe(),hu),window.setTimeout(lf,hu+380)]}function qA(e,t,n,o=0,r=t){const s=Va.get(e),i=s?D(s.section):null;i&&(i.style.transition="",i.style.opacity=""),document.body.classList.remove("zdefi");for(const a of["home","game","memoire","carte","code","compte","parfait","pansophie"]){const c=D(a);c&&(a==="home"?c.style.display="none":c.classList.remove("show"))}if(k("taw").classList.add("show"),!r){const a=n>0?Math.max(0,n-mE):0;a>0?window.setTimeout(()=>st.evaporate(),a):st.evaporate()}lM(),fo=null,_t.resumeFromInjection(t,n,o,r)}function Doe(){ep=!1,uf(!1),dm(),cM(),Tl()}function Boe(){Toe(),sG(),ab(),_t.arreterSpectateur(),uM(),uf(!1),eM(),koe(),st.kill(),lM(),fo&&(q7(fo),fo=null),H.end(),mt.clore(!1),H.setPresenter(null),nM()}let _A=!1;function Roe(){_A||(_A=!0,KI(),window.addEventListener("resize",RA),window.addEventListener("scroll",RA,{passive:!0}),Jo(e=>e.key!=="Enter"||!fo||!aM()?!1:(e.preventDefault(),e.stopPropagation(),fM(),!0),{section:null,priority:100,allowWhileTyping:!0}))}const pm=[GH,rY,NY,tX,NX,Ree,aee],dM=["home","taw",...pm.map(e=>e.section)],_7={home:"Zéphyr",taw:"Zéphyr — Déclic",game:"Oracle — Déclic",memoire:"Réminiscence — Déclic",carte:"Méridien — Déclic",code:"Arcane — Déclic",compte:"Abaque — Déclic",parfait:"Clepsydre — Déclic",pansophie:"Pansophie — Déclic"};function Foe(){for(const e of dM){const t=D(e);t&&(e==="home"?t.style.display="none":t.classList.remove("show"))}}function mm(){$oe();for(const e of pm)e.stop();H.injecting?_t.suspend():(_t.stop(),st.kill())}function I7(e){Foe(),e==="home"?k("home").style.display="":k(e).classList.add("show"),document.title=_7[e]??"Déclic"}function gh(){Boe(),mm(),I7("home"),_ne()}let f0=0;function $oe(){f0&&window.clearTimeout(f0),f0=0,Uo("main").classList.remove("cede")}function qoe(){if(f0)return;const e=Uo("main");if(H.injecting||document.body.classList.contains("zbascule"))return gh();e.classList.remove("monte"),e.classList.add("cede");const t=xb(e);if(!(t>1))return gh();f0=window.setTimeout(()=>{gh(),e.classList.add("monte")},t)}function _oe(e){mm();for(const t of dM)t!=="home"&&D(t)?.classList.remove("show");k("taw").classList.add("show"),_t.preparer({garderTenue:e})}function Ioe(e){mm();for(const t of dM)t!=="home"&&D(t)?.classList.remove("show");k("taw").classList.add("show"),_t.apercu(e)}function Ooe(){_t.stop(),k("taw").classList.remove("show")}function Uoe(){k("home").style.display="none",document.title=_7.taw??"Déclic"}function Qoe(e){const t=pm.find(n=>n.key===e);t&&(mm(),I7(t.section),t.begin())}function Noe(){Ine({ouvrirVol:_oe,ouvrirApercu:Ioe,fermerApercu:Ooe,fermerAccueil:Uoe}),ooe(pm,Qoe);for(const t of["tawBackBtn","tawPauseHome","tawResultHome","backBtn","mbackBtn","cbackBtn","kbackBtn","co_backBtn","pbackBtn","pa_backBtn"])D(t)?.addEventListener("click",qoe);const e=Uo("main");e.addEventListener("animationend",t=>{t.target===e&&e.classList.remove("monte")})}let Pr=null,v2=null;function joe(e){if(!pN()||hI())return;const t=D("tawCanvas");if(!t)return;const n=t.getBoundingClientRect(),o=e.getBoundingClientRect();_.origine.x=n.left+t.clientLeft-o.left,_.origine.y=n.top+t.clientTop-o.top}function Goe(e){let t=0,n=0,o=0,r=0;for(let s=0;s+3<e.length;s+=4)e[s+3]<128||(t+=e[s],n+=e[s+1],o+=e[s+2],r++);return r?`rgb(${Math.round(t/r)} ${Math.round(n/r)} ${Math.round(o/r)})`:null}function zoe(e,t,n){const o=e-1;return!(t>0)||!(n>0)?Math.max(0,o):Math.max(0,Math.min(o,Math.round(t*n)-1))}const O7=30,Voe=3;let IA=O7,OA="",UA=null;function Joe(e,t){return!e||e.length!==t.length?!0:t.some((n,o)=>Math.abs(n-e[o])>=Voe)}function Woe(e){if(++IA<O7)return;const t=e.canvas;if(!t||t.width<1||t.height<1)return;const n=document.documentElement.clientHeight,o=[...mN(),n,t.width,t.height];if(!Joe(UA,o)||bB())return;IA=0;let r=null;try{const s=Math.min(t.width,64),i=t.clientHeight>0?t.height/t.clientHeight:1,a=zoe(t.height,n,i);r=Goe(e.getImageData(Math.floor((t.width-s)/2),a,s,1).data)}catch{return}r&&(UA=o,r!==OA&&(OA=r,document.documentElement.style.setProperty("--lavis-bas",r)))}function M2(){if(Pr){joe(Pr.ctx.canvas);const e=HA(),t=e?performance.now():0;MN(Pr.ctx,Pr.width,Pr.height),e?.("lavis",performance.now()-t),pI(),Woe(Pr.ctx)}c$()}function Hoe(){if(v2)return;const e=k("lavisFond");Pr=vb(e,(t,n)=>{_.largeur=t,_.hauteur=n,M2()}),_.largeur=Pr.width,_.hauteur=Pr.height,Fg(),document.addEventListener("visibilitychange",()=>{document.hidden||Fg()}),v2=vi({step:nN,draw:M2}),v2.start(),M2()}const Yoe=8,Xoe=90;function Koe(e){if(!e.autonome)return 0;const t=e.portrait?Math.max(e.largeur,e.hauteur):Math.min(e.largeur,e.hauteur),n=Math.round(t-e.vue);return n>=Yoe&&n<=Xoe?n:0}function Zoe(){return{autonome:navigator.standalone===!0||matchMedia("(display-mode: standalone)").matches||matchMedia("(display-mode: fullscreen)").matches,portrait:matchMedia("(orientation: portrait)").matches,largeur:screen.width,hauteur:screen.height,vue:innerHeight}}function QA(e=Zoe()){document.documentElement.classList.toggle("ampute",Koe(e)>0)}let NA=!1;function ere(){NA||(NA=!0,QA(),window.addEventListener("resize",()=>QA()))}function tre(){G7(),_t.install(),QH(),tY(),OY(),KY(),OX(),iee(),Tee(),J8({onLaunch:Soe}),_t.features.relics=!0,Roe(),Oee(),Hoe(),ere(),Noe(),Rte(X1),gh(),document.documentElement.classList.add("pret"),OS().catch(()=>{})}tre();yb(()=>import("./essai-Box4l9kR.js"),[],import.meta.url).then(e=>e.installEssai());export{$N as A,qN as B,Oe as C,nre as D,CR as E,tc as F,Yc as G,Xh as H,Xr as I,Ai as J,Rb as K,Bb as L,V9 as M,oy as N,pre as O,ore as P,fre as Q,cre as R,Vn as S,no as V,ire as a,are as b,wR as c,K6 as d,H as e,dre as f,yre as g,hre as h,ure as i,oe as j,lre as k,rre as l,kR as m,v8 as n,pm as o,sre as p,Ma as q,mre as r,gre as s,X1 as t,D as u,bre as v,l as w,fM as x,d3 as y,m3 as z};
