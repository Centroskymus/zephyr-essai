(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))o(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const i of s.addedNodes)i.tagName==="LINK"&&i.rel==="modulepreload"&&o(i)}).observe(document,{childList:!0,subtree:!0});function n(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function o(r){if(r.ep)return;r.ep=!0;const s=n(r);fetch(r.href,s)}})();const MD="modulepreload",wD=function(e,t){return new URL(e,t).href},b3={},ux=function(t,n,o){let r=Promise.resolve();if(n&&n.length>0){let i=function(f){return Promise.all(f.map(d=>Promise.resolve(d).then(h=>({status:"fulfilled",value:h}),h=>({status:"rejected",reason:h}))))};const a=document.getElementsByTagName("link"),c=document.querySelector("meta[property=csp-nonce]"),u=c?.nonce||c?.getAttribute("nonce");r=i(n.map(f=>{if(f=wD(f,o),f in b3)return;b3[f]=!0;const d=f.endsWith(".css"),h=d?'[rel="stylesheet"]':"";if(!!o)for(let g=a.length-1;g>=0;g--){const y=a[g];if(y.href===f&&(!d||y.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${f}"]${h}`))return;const m=document.createElement("link");if(m.rel=d?"stylesheet":MD,d||(m.as="script"),m.crossOrigin="",m.href=f,u&&m.setAttribute("nonce",u),document.head.appendChild(m),d)return new Promise((g,y)=>{m.addEventListener("load",g),m.addEventListener("error",()=>y(new Error(`Unable to preload CSS for ${f}`)))})}))}function s(i){const a=new Event("vite:preloadError",{cancelable:!0});if(a.payload=i,window.dispatchEvent(a),!a.defaultPrevented)throw i}return r.then(i=>{for(const a of i||[])a.status==="rejected"&&s(a.reason);return t().catch(s)})},Hu=[];function AD(e){const t=document.getElementById(e);return t?e==="home"?t.style.display!=="none":t.classList.contains("show"):!1}function CD(e){return e instanceof HTMLElement?e instanceof HTMLInputElement||e instanceof HTMLTextAreaElement||e.isContentEditable:!1}function rr(e,{section:t,priority:n=0,allowWhileTyping:o=!1}){const s={section:t,handler:i=>!o&&CD(i.target)?!1:e(i),priority:n};return Hu.push(s),Hu.sort((i,a)=>a.priority-i.priority),()=>{const i=Hu.indexOf(s);i>=0&&Hu.splice(i,1)}}let x3=!1;function kD(){x3||(x3=!0,document.addEventListener("keydown",e=>{for(const t of Hu)if(!(t.section!==null&&!AD(t.section))&&t.handler(e)===!0)return},!0))}function zo(e){let t=e>>>0;return()=>{t=t+1831565813|0;let n=Math.imul(t^t>>>15,1|t);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}}function Jp(e){let t=2166136261;for(let n=0;n<e.length;n++)t^=e.charCodeAt(n),t=Math.imul(t,16777619);return t>>>0}let wl=null,i1=null;const Z0=new Map;function fx(e){wl=e,Z0.clear(),i1=e===null?null:zo(Jp(`${e}:depart`))}function v3(){return wl!==null}function Ni(e){if(wl===null)return;const t=Z0.get(e)??0;Z0.set(e,t+1),i1=zo(Jp(`${wl}:${e}:${t}`))}function a1(e){if(wl===null)return Math.random;const t=Z0.get(e)??0;return Z0.set(e,t+1),zo(Jp(`${wl}:${e}:${t}`))}function $e(){return i1?i1():Math.random()}const n8="zephyr:",o8=new Map;function au(e){try{return localStorage.getItem(n8+e)}catch{return o8.get(e)??null}}function cu(e,t){try{localStorage.setItem(n8+e,t)}catch{o8.set(e,t)}}function x0(e){const t=au(`best:${e}`);if(t===null)return 0;const n=Number.parseInt(t,10);return Number.isFinite(n)&&n>=0?n:0}function i2(e,t){const n=Math.max(0,Math.floor(t));return n<=x0(e)?!1:(cu(`best:${e}`,String(n)),!0)}function r8(e){const t=au(e);if(t===null)return{};try{const n=JSON.parse(t);return n!==null&&typeof n=="object"?n:{}}catch{return{}}}function LD(){return r8("reussis")}function ED(e){cu("reussis",JSON.stringify(e))}function SD(){return au("reussis")!==null}function PD(){return r8("bandes")}function TD(e){const t=au(`vus:${e}`);if(t===null)return[];try{const n=JSON.parse(t);return Array.isArray(n)?n.filter(o=>typeof o=="string"):[]}catch{return[]}}function DD(e,t){cu(`vus:${e}`,JSON.stringify(t))}function BD(){const e=au("carnet");if(e===null)return{};try{const t=JSON.parse(e);return t!==null&&typeof t=="object"?t:{}}catch{return{}}}function RD(e){cu("carnet",JSON.stringify(e))}function FD(){const e=au("jour");if(e===null)return{};try{const t=JSON.parse(e);return t!==null&&typeof t=="object"?t:{}}catch{return{}}}function M3(e){cu("jour",JSON.stringify(e))}function $D(e){cu("modeTube",e)}const Al=["pixele","memoire","carte","code","compte","parfait","pansophie"];function Xf(e){return Math.min(5,Math.max(1,Math.floor(e)||1))}const ID=.2,_t=3;function s8(e,t){const n=Math.max(0,_t-Math.max(0,Math.floor(t)));return Math.round(e*n/_t)}const Qi=_t;function ec(e,t=Qi){const n=[];for(let o=0;o<t;o++){const r=e[o];n.push(r===void 0?"vide":r?"plein":"rate")}return n}function tc(e){return e.map(t=>t==="plein"?"◆":t==="rate"?"✕":"◇").join(" ")}function ls(e){return e.length>=Qi}function lu(e){return ls(e)&&e.every(t=>t)}const ue={active:!1,injecting:!1,level:1,outcome:null,game:null,chronoBas:!1,erreurs:0,ecoule:!1};let Cu=null;const pg=new Set;function a2(e,t=null){if(ue.active)for(const n of pg)n({signal:e,cible:t})}const Fc=new Map;function w3(e,t){for(const[n,o]of Object.entries(e))typeof o!="number"||!Al.includes(n)||o-t<1||Fc.set(n,Xf(o-t))}SD()?w3(LD(),0):w3(PD(),1);function A3(){ED(Object.fromEntries(Fc))}let c2=!1;const H={get active(){return ue.active},get injecting(){return ue.injecting},get level(){return ue.level},meilleur(e){return Fc.get(e)??0},jour(e){c2=e},get duJour(){return c2},get game(){return ue.game},get erreurs(){return ue.erreurs},get ecoule(){return ue.ecoule},get miseGardee(){return ue.outcome!==null&&!ue.ecoule&&ue.erreurs<_t},get outcome(){return ue.outcome},begin(e,t=1){ue.active=!0,ue.game=e,ue.outcome=null,ue.level=t,ue.chronoBas=!1,ue.erreurs=0,ue.ecoule=!1},setInjecting(e){ue.injecting=e},report(e){ue.outcome=e,ue.active&&Cu?.verdict(e),a2(e?"gagne":"perdu")},signaler(e,t=null,n=1){e==="manche-ratee"&&ue.active&&!ue.ecoule&&ue.outcome===null&&(ue.erreurs=Math.min(_t,ue.erreurs+Math.max(1,Math.floor(n))),Cu?.entame(ue.erreurs)),a2(e,t)},ecouter(e){return pg.add(e),()=>pg.delete(e)},end(){const e=ue.outcome===!0;return e&&ue.erreurs===0&&ue.game&&!c2&&ue.level>(Fc.get(ue.game)??0)&&(Fc.set(ue.game,ue.level),A3()),ue.active=!1,ue.injecting=!1,ue.outcome=null,ue.game=null,ue.level=1,ue.erreurs=0,ue.ecoule=!1,e},oublierReussis(){Fc.clear(),A3()},setPresenter(e){Cu=e},showDiamonds(e){ue.active&&Cu?.diamonds(e)},showTime(e){if(!ue.active)return;Cu?.time(e),e<=0&&(ue.ecoule=!0);const t=e<=ID;t!==ue.chronoBas&&(ue.chronoBas=t,a2(t?"chrono-bas":"chrono-repris"))}},i8=["pixele","carte"],qD=5,mg=()=>({joues:0,gagnes:0,n:0,somme:0,meilleur:0}),gg=()=>Array.from({length:qD},mg),Ur=new Map,$c=new Map,ra={pixele:[],carte:[]};let ts=null,ti={n:0,nuls:0},Wi=null;function Qn(e){return typeof e=="number"&&Number.isFinite(e)&&e>0?Math.floor(e):0}function C3(e){return typeof e=="number"&&Number.isFinite(e)&&e>0?e:0}function _D(e){if(!Array.isArray(e))return mg();const t=Qn(e[0]);if(t===0)return mg();const n=Qn(e[2]),o=n>0?C3(e[3]):0;return{joues:t,gagnes:Math.min(t,Qn(e[1])),n,somme:o,meilleur:n>0?Math.min(C3(e[4]),o/n):0}}function OD(){const e=BD(),t=e.reliques;if(t!==null&&typeof t=="object")for(const[i,a]of Object.entries(t)){if(!Al.includes(i)||!Array.isArray(a))continue;const c=Qn(a[0]);c!==0&&Ur.set(i,{ramassees:c,gagnees:Math.min(c,Qn(a[1]))})}const n=e.niveaux;if(n!==null&&typeof n=="object")for(const[i,a]of Object.entries(n)){if(!Al.includes(i)||!Array.isArray(a))continue;const c=gg().map((u,f)=>_D(a[f]));c.some(u=>u.joues>0)&&$c.set(i,c)}const o=e.vol;Array.isArray(o)&&(ts={duree:Qn(o[0]),score:Qn(o[1]),distance:Qn(o[2])});const r=e.vols;if(Array.isArray(r)){const i=Qn(r[0]);ti={n:i,nuls:Math.min(i,Qn(r[1]))}}const s=e.reconnus;if(s!==null&&typeof s=="object")for(const i of i8){const a=s[i];if(!Array.isArray(a))continue;const c=a.filter(u=>typeof u=="string");ra[i]=[...new Set(c)].slice(-600)}}OD();function fc(){RD({reliques:Object.fromEntries([...Ur].map(([e,t])=>[e,[t.ramassees,t.gagnees]])),niveaux:Object.fromEntries([...$c].map(([e,t])=>[e,t.map(n=>[n.joues,n.gagnes,n.n,n.somme,n.meilleur])])),...ts?{vol:[ts.duree,ts.score,ts.distance]}:{},...ti.n>0?{vols:[ti.n,ti.nuls]}:{},reconnus:ra})}const Mt={ramasser(e,t=1){const n=Ur.get(e)??{ramassees:0,gagnees:0};n.ramassees++,Ur.set(e,n);let o=null;if(!H.duJour){const r=$c.get(e)??gg();$c.set(e,r),o=r[Xf(t)-1]??null,o&&o.joues++}Wi={jeu:e,cumul:o},fc()},clore(e){const t=Wi;if(Wi=null,!t||!e)return;const n=Ur.get(t.jeu);if(!n)return;n.gagnees=Math.min(n.ramassees,n.gagnees+1);const{cumul:o}=t;o&&(o.gagnes=Math.min(o.joues,o.gagnes+1)),fc()},mesurer(e,t){const n=Wi?.jeu===e?Wi.cumul:null;!n||!Number.isFinite(t)||t<0||(n.meilleur=n.n>0?Math.min(n.meilleur,t):t,n.n++,n.somme+=t,fc())},reconnaitre(e,t){Wi?.jeu!==e||ra[e].includes(t)||(ra[e]=[...ra[e],t].slice(-600),fc())},compte(e){return Ur.get(e)??{ramassees:0,gagnees:0}},niveaux(e){return($c.get(e)??gg()).map(t=>({joues:t.joues,gagnes:t.gagnes,moyenne:t.n>0?t.somme/t.n:null,meilleur:t.n>0?t.meilleur:null}))},rencontre(e){return(Ur.get(e)?.ramassees??0)>0},noterVol(e){ts={duree:Qn(e.duree),score:Qn(e.score),distance:Qn(e.distance)},ti.n++,ts.score===0&&ti.nuls++,fc()},get vols(){return{...ti}},get dernierVol(){return ts},get ramassees(){let e=0;for(const t of Ur.values())e+=t.ramassees;return e},reconnus(e){return ra[e]},oublier(){Ur.clear(),$c.clear(),ts=null,ti={n:0,nuls:0};for(const e of i8)ra[e]=[];Wi=null,fc()}};function k(e){const t=document.getElementById(e);if(!t)throw new Error(`Element introuvable : #${e}`);return t}function D(e){return document.getElementById(e)}function Xo(e,t=document){const n=t.querySelector(e);if(!n)throw new Error(`Selecteur sans correspondance : ${e}`);return n}function eo(e,t=document){return Array.from(t.querySelectorAll(e))}function Fa(e,t){e.classList.remove(t),e.offsetWidth,e.classList.add(t)}function dx(e){const t=getComputedStyle(e).transitionDuration.split(",")[0]?.trim()??"",n=Number.parseFloat(t);return Number.isFinite(n)?t.endsWith("ms")?n:n*1e3:0}function re(e){for(;e.firstChild;)e.removeChild(e.firstChild)}function k3(e=new Date){const t=n=>String(n).padStart(2,"0");return`${e.getFullYear()}-${t(e.getMonth()+1)}-${t(e.getDate())}`}function UD(e){return Jp(`zephyr:${e}`)}function L3(e){return typeof e=="number"&&Number.isFinite(e)&&e>0?Math.floor(e):0}function l2(e){const t=FD();return t.date!==e?{date:e,meilleur:0,essais:0}:{date:e,meilleur:L3(t.meilleur),essais:L3(t.essais)}}let _r=null;const pi={get actif(){return _r!==null},armer(e=new Date){_r=k3(e)},quitter(){_r=null},commencer(){if(_r===null)return null;const e=l2(_r);return M3({...e,essais:e.essais+1}),UD(_r)},finir(e){if(_r===null)return!1;const t=l2(_r),n=Math.max(0,Math.floor(e));return n<=t.meilleur?!1:(M3({...t,meilleur:n}),!0)},resultat(e=new Date){return l2(_r??k3(e))}},ND=.5;function QD(e,t,n,o){if(e.length===0)throw new Error("choisir : vivier vide");const r=new Map;n.forEach((a,c)=>r.set(a,c));let s=e.filter(a=>!r.has(t(a)));if(s.length===0){const a=Math.max(1,Math.floor(e.length*ND));s=e.slice().sort((c,u)=>(r.get(t(c))??0)-(r.get(t(u))??0)).slice(0,a)}const i=Math.min(s.length-1,Math.floor(o()*s.length));return s[i]}function jD(e,t){return[...e.filter(n=>n!==t),t].slice(-600)}function c1(e,t,n,o=$e){const r=TD(e),s=QD(t,n,v3()?E3(e):r,o);return v3()&&E3(e).push(n(s)),DD(e,jD(r,n(s))),s}const yg=new Map;function E3(e){let t=yg.get(e);return t||yg.set(e,t=[]),t}function GD(){yg.clear()}const zD=520,VD=460;function hx(e,t){const n=e.getContext("2d");if(!n)throw new Error(`Contexte 2D indisponible sur #${e.id}`);const o=n;let r=0,s=0;function i(){const f=e.clientWidth||zD,d=e.clientHeight||VD,h=window.devicePixelRatio||1,p=Math.round(f*h),m=Math.round(d*h),g=e.width!==p||e.height!==m;g&&(e.width=p,e.height=m),r=f,s=d,o.setTransform(h,0,0,h,0,0),g&&t?.(r,s)}i();const a=new ResizeObserver(()=>i());a.observe(e);const c=window.matchMedia(`(resolution: ${window.devicePixelRatio}dppx)`),u=()=>i();return c.addEventListener("change",u),{ctx:o,get width(){return r},get height(){return s},measure:i,dispose(){a.disconnect(),c.removeEventListener("change",u)}}}let a8=null;function Hie(e){a8=e}function c8(){return a8}const to=60,Ic=1e3/to,S3=5,JD=600,P3=.01,WD=1e-6;function HD(e){const t=[...e].sort((n,o)=>n-o);return t[t.length>>1]}function YD(e){const t=HD(e);let n=0,o=0;for(const u of e){const f=Math.max(1,Math.round(u/t));f>4||(n+=u,o+=f)}const r=o?n/o:t,s=Ic/r,i=Math.round(s);if(i>=1&&Math.abs(s-i)<P3*i)return Ic/i;const a=r/Ic,c=Math.round(a);return c>=2&&Math.abs(a-c)<P3*c?Ic*c:r}function ji(e){let t=0,n=0,o=0;const r=[];let s=0,i=0;function a(f){t=requestAnimationFrame(a);const d=f-n;for(n=f,r.push(d),s+=d;r.length>2&&s-r[0]>=JD;)s-=r.shift();const h=YD(r),p=Math.round((f-i)/h),m=f-i-p*h;p>=1&&Math.abs(m)<h/4?(o+=p*h,i+=p*h+m/20):(o+=d,i=f);let g=Math.floor(o/Ic+WD);g>S3?(g=S3,o=0):o=Math.max(0,o-g*Ic);for(let y=0;y<g;y++)if(e.step()===!1){e.draw(),u();return}e.draw()}function c(){t||(n=performance.now(),i=n,o=0,r.length=0,s=0,t=requestAnimationFrame(a))}function u(){t&&(cancelAnimationFrame(t),t=0)}return{start:c,stop:u,get running(){return t!==0}}}function XD(e){let t=1,n=0;return{pas(){if(t>=1)return e();for(n+=t;n>=1;)if(n-=1,e()===!1)return!1},regler(o){t=Math.min(1,Math.max(.05,o)),n=0},get allure(){return t}}}const bg=new Set;let T3=!1;function D3(){for(const e of bg)e()}function px(e){return bg.add(e),KD(),()=>bg.delete(e)}function KD(){T3||(T3=!0,document.addEventListener("visibilitychange",()=>{document.visibilityState==="hidden"&&D3()}),window.addEventListener("blur",D3))}const De=7,Tt=4,ge=36,an=0,mi=3,l8=.7,ef={largeur:655,hauteur:323,min:.85,max:1.5},ha={mort:2,plein:7,courbe:.6,lissage:.35,prise:330},mx={reaction:12,allure:.8},xg={garde:40},tt={apres:4,declic:.72,garde:40,presage:24,recul:45,distMin:70,distMax:120,reculMin:40,declicFonce:.9,foncerMin:30,foncerMax:50,gardeFonce:110,libre:36,eclats:7,eclatVie:26},l1={attente:300,descente:800,lecture:700},st={ecart:39,rayon:2.6,largeur:56,repere:.5,fondu:.9,sensibilite:1,elan:220,raideur:320,amorti:.62,elastique:.35,molette:.8,badge:.7,cranEchelle:1.03,cranMs:400,vibre:6,bouton:76,boutonHaut:.5,boutonBord:22,lancer:180},u8=58,gx=460,cn={force:2.5,fond:1.6,courbe:1.2,chase:.5,coeur:16,dessin:1.2,portee:410,vit:1.2,halo:3.6,pouss:1.2,rupture:198,frag:1.4},B3={pas:30,devant:40},R3=.35,ZD=1.6,eB=6,wh=70,tB=55,nB=1.4,jd={ecartMin:40,ecartMax:70,premierMin:50,premierMax:70},f8=6,mn={duree:900,repit:60,cadence:1,ecartHaut:70,intervalleMin:4,carrees:.7,gigognes:.4,muettes:.35,pres:90,loin:200,mecheMin:40},oe={blanc:0,arriveeMax:240,freinage:30,porte:30,sortie:{recadre:26,recadreFin:80,efface:54,effaceFin:72,revient:78,revientFin:96,crache:102,atterrit:116,mue:120,fin:168,portee:48,hauteur:16},effondre:24,hauteur:.86,largeur:.5,rapport:1.1,goulot:26,pente:.06,cases:[24,22,20],chrono:[20,22,24],prime:10,boule:5,mue:90,roulade:72,paniqueMonte:20,elan:.16,frottement:.035,vMax:4.2,rebond:.35,mouDebut:.15},Wt={bosses:.18,lobes:3,rapport:1.15,hauteur:.86,largeur:.62,desordre:.8,detente:2,portee:3.2,voronoi:1.25,passage:.45,ploieMin:2,suite:.75,porte:0,recolle:10},Hi={hauteur:.9,largeur:.62,coeur:1,premier:6,dedouble:1.8},ee={dur:360,r:30,swaySpeed:.17,push:7,debLife:90,endWin:150,vit:1.55,vitIn:40,vitOut:60,fisDur:6,ptsMur:10,ptsObjet:4,trophMur:3,trophObjet:1,trophMax:36,popR0:90,popParTroph:2.2,popRMax:170,popDetruit:.65,popRepit:45,chaleurR:120,ondeImplo:32,ondeExplo:46,pluie:7,penteMin:-.3,penteMax:.65},vg=5,oB=1500,rB=2400,sB=1e3,iB=1300,aB=1.2,cB=.82,lB=1200,d8=1200,uB=60,fB=60,dB=8,hB=80,fn={trajet:42,etalement:36,elan:.6,depassement:.5,tache:2.4,diffusion:22,pigment:.5,bond:.5,bondPas:18},h8=26,u1=["#12649A","#008A8E","#44A766","#9468BF","#BB8D0C","#E583B7","#594AA1","#996B06","#0F6435","#962F11","#F4A354"],p8={devant:.55,teinte:.87},We={ecart:110,effrite:380,petite:2.5,grande:7,encre:.35,eclat:[2.5,8],vie:[1e3,1600],montee:80,lancer:.28,balance:3.5,rythme:1.6,cerne:{gris:.55,faux:.5},reflet:.85},mt={effrite:320,petit:2,grand:5,long:.6,vert:.2,installe:180,force:110,frein:3.2,gravite:260,monte:[70,130],flotte:6,vie:[900,1500]},m8="500",pB=46,mB=.78,g8="0.022em",W="#16160F",Ze="#FBFBF9",gB="#0F6435",yx="#962F11",yB="#006467",Pi="#9468BF",Ti="#12649A",uu="#008A8E",$a="#44A766",Ia="#BB8D0C",Wp=1.9,Rr={motes:5,motesOpacite:.85,motesTaille:2.1,portee:2.1,tremble:16,ampl:1.4,affoleVitesse:2.6,affoleEcart:1.25,arcs:3,fente:.32,ecart:.8,rotation:.2,eclats:4,onde:.5,ondeDepart:.6,ondeVie:22,ondePortee:2.2,rejet:2.5,rejetTrainee:.95,rejetVie:40,terniT:45,gris:.85,terniOpacite:.55},vr={...Rr,ondeDepart:1,vrille:.25,eclats:6,rotation:.2},fu="#AF484D",gi={large:.9,encre:.25,opacite:.6},Hp={lavis:{centre:.62,milieu:.82},cueilli:{centre:.92,milieu:1}},F3=14.4,bB=240,xB=2700,Mg={jusqua:25,ecart:.15,voisins:2},vB=25,sn={part:1/6,taille:1.3,cadence:66,ampleur:.16,cerne:7,rayon:34,anneau:42,trait:1.5,encre:.75,second:.35},dr={detache:36,elan:12,gonfle:.25,relais:10,recadre:80,recadreFin:150,cadreRef:323,arret:92,tenue:80,accroche:130,hisse:152,coups:4,coup:37,pose:26,creux:5,depasse:4,cede:7,queue:92,pesanteur:.93,masse:3,raideur:.14,freinCoeur:1.1,raideurQueue:2.2,freinQueue:.12,freinBalance:.992,formation:48,efface:10,tient:10,retrait:28,reprise:14,fane:30,descend:10,feuille:160,coute:.28,largeur:26,pointe:260/24,chute:140,vaEtVient:1.8,balance:16,incline:.55,penche:.35,dessous:88,sous:30,flanche:68,tombeDernier:88,feuilleDernier:100,finPartie:188,repli:{remonte:112,mue:202,fin:250}},f1={elan:8,gonfle:.25,hauteur:120,duree:78,poids:.6,balance:7,vaEtVient:1.5,incline:14,derive:.25,taille:1.3,encre:1,fondu:.35},Wn={rayon:26,anneau:33,trait:1.5,encre:.35,rentre:6,yeuxApres:2,yeux:42},ni={premier:.9,plafond:1,encre:.8,montee:12,retour:6,tenue:150,effacement:90},Te={portee:1.8,haut:.35,aller:6,tenue:30,taille:4,encre:.5,gonfle:.8,elan:1.6,monte:.5,vie:36,retard:4,emporte:.6},u2={bouffees:3,ecart:6},Xe={portee:.8,loin:66,pres:8.4,maxi:3,duree:39,corps:11,grossit:.3,elan:36,eventail:120,penche:12,rebond:.25,papier:.95,yeux:.55,pressent:.5},Ot={portee:180/655,videLoin:7200,videPres:600,plafond:.5,maxi:3,cadLoin:30,cadPres:4.8,chute:66,tours:.6,arrache:10,corps:11,grossit:.35,rougit:12},bx=22,zn={portee:120/11.235,plein:36,monte:1.6,longueur:16,partie:3,pince:.6,courbe:.45,onde:.3,tension:12,retour:27,rebond:.35,yeux:.45,marge:4},et="#9A9A90",xx=360,v0={ralenti:.3,relique:.25,entree:.15,sortie:.075,seuil:.002},MB=1800,wB=2700,Qt={dur:xx,rStart:7,rEnd:700,fillFrac:.275,seedRate:7,contre:.5,meandre:16,meandre2:6,meandre2T:1200,rive:50,veines:[.24,.56,.83],veineL:.065,lent:.7,vif:1.2,lumBord:.62,lumVeine:1.15,scint:.18,scintT:[150,300],ecluseAmont:220,ecluseAval:110,capte:.6,marge:5,voileAmont:24,voileAval:16,caillouPad:14,caillouAmont:3.5,caillouAval:2.8,caillouAcc:.7,caillouPousse:1.4,caillouPousseR:42,viteMax:1.7,fuiteMax:1,glisse:2,moteMax:320,seedSpeed:1.1,fadeIn:.06,fadeOut:.035,pushR:52,pushForce:1.4,spring:.008,damp:.9},Ke={ref:600,max:220,traineeDebit:2,traineePas:9,bris:14,fumee:.55,fumeeCote:.45,dedans:.4,grainAlpha:.85,coudeR:16.5,coudeCote:300,coudeTrait:1.6,coudeGomme:2.2,coudeTombe:1/8,coinBas:10,basLong:60,fonduDepuis:.5},Ee={points:48,sous:8,iterations:12,raideur:.55,lisse:.2,g:1240,amorti:.993,amortiChute:.9995,bombe:660,pend:450,fouet:310,tord:220,tordY:120,decolle:.4,cedeBleue:.7125,cedeRouge:.7625,necrose:33,jonction:4,boutMin:15,boutMax:30,defaitMin:18,defaitMax:51,boutVieMin:27,boutVieMax:42,poussiereColle:6,poussiereTientMin:14,poussiereTientMax:28,grains:500},ct={course:90,duree:90,montee:10,emission:36,debit:4,tombe:1/8,vieMin:40,vieMax:75,elanMin:.6,elanMax:1.6,frein:.965,errance:.04,erranceMax:.35,rMin:.8,rMax:2.2,grainAlpha:.75},Yn={coin:34,coinTel:30,tige:28,debut:24,arrivee:439,vitrail:{debut:25,duree:202,pose:[0,40],serre:[44,52],ferme:[48,56],monte:[62,124],arret:[124,140],elan:[130,142],touche:[142,148],casse:150,lance:[150,156],enroule:[156,164],raccord:[180,202],escortes:20,rayonLache:30},retour:56,suitGeste:150},AB={epaisseur:4,portee:26,prise:.45,amorti:.82,biais:.15,tour:.5,sortieMax:4,arcMin:.15},CB={retrait:.88,nait:14,souffle:{periode:120,ampl:.04,entree:20},petale:{angle:0,pointe:0,effile:0,tremble:0,vite:[1.1,1.9],min:0},murmure:{vagues:[{amp:0,nombre:2.4,allure:.075,tour:.013,ph:0},{amp:0,nombre:3.3,allure:-.055,tour:-.009,ph:2}],serre:0,entree:30},chaos:{ecart:0,seuil:.35,entree:24},miette:{taille:[1.4,2.6],pese:.09,frein:.985,elan:.7,cadence:1/0,auSouffle:0},pese:.35,feuille:{pese:.14,frein:.955,freinX:.94},rond:{frottement:0,rotation:3,spin:.006,bascule:.012,amortiSpin:.94,amortiBascule:.92}},Bt={graine:63717,contraste:.25,brume:.3,flou:3.25,duree:300,heure0:.1,vols:1.5,passage:.8,freinDefi:.85,paliDefi:.25,paliDedale:.6,allureCalme:1.2,lissage:.04},bn={encre:1.25,portee:.55,debout:1,flou:2,brume:.65,brumeHaut:.3,respire:1,gouttes:90,encreGouttes:.55,chute:.8,glisse:.8,resserre:4,retombee:.9},jt={part:.6,passage:.22,haut:.4,horizon:.14,monts:1.3,suit:1,teinte:.13,lueur:.5,lueurPortee:120,lunaison:8},Rt={graine:4111,force:.6,eclairs:10,traits:.8,eclats:4,lointains:29,grondement:1,charge:.7,pluie:.75,ecart:50,fonceHaut:.45,fonceBas:.18,nuee:.5,encreCiel:5.6,encreMin:4.6,defi:.7},pn={oiseaux:11,plan:1,encre:1.6,retard:30,traversee:250,etale:26,depuis:.24,cime:.24,battement:2,serre:.3},rs={force:.25,bords:.15,encre:.1,monte:7,tient:6,retombe:54},fe={gouttes:280,trait:{court:3.5,long:9},encre:.45,penche:.68,sautes:.45,lenteur:3,emport:.2,bleu:{point:1.4,remonte:.3,encre:.3},rouge:{couchee:4,encre:.1},pigment:.85,fondu:1,tour:.95,profondeur:1,plans:4,ecartPente:.35,ecartVitesse:.6,coups:{force:.3,tous:8,largeur:220,vitesse:4},flotte:{ampleur:.4,rythme:3},rideaux:{part:.3,largeur:300}},ne={montee:9,effondrement:1.5,entree:1,ecranRef:375,rMontee:32,accel:5,douceur:.3,seuil:{r:.35,duree:.4,ralenti:1,marge:.05,eteint:1.2},x:.62,y:.33},pt={sombre:.85,noircit:1,ondule:3,bandes:64,onduleFine:1,allonge:.14,echos:4,traineReduite:.5,traineGarde:.65,tours:0,tourDuree:2.6},y8={a:360,garde:40},Ct={duree:11,calme:3,entre:1,onde:{fin:3,creux:16,garde:.6,longueur:60,queue:2,couture:1.2},point:{coeur:6,contour:1.1,encre:.8,parait:.15,naissance:.3,grandit:.5,serre:.35,serreEn:.08,tenue:.33,coeurAcoup:1.6,monte:.05,retombe:.1}},$3={debut:1.85,echelon:.8,fondu:.3},be={ciel:{debut:.15,duree:.9,ondulation:5,perle:6,traine:50},page:{lavage:.45,bavure:2,retardVrai:.15,masque:24},monts:{debut:.85,ecart:.35,traversee:.35,descente:.7,sechage:.65,ondulation:4,perle:.4,perleLarg:9,traine:28,mouille:.1,granulation:.3,douceur:3},zephyr:{naissanceDebut:.1,naissanceDuree:.3,naissanceRayon:7,voyage:1,arc:.25,deroule:.55,souffle:2,plane:.05,peur:.35},reserve:{lisere:1.6,filLarg:.6,filAlpha:.22,extinction:2.4},bandeau:$3,cadre:{debut:$3.debut,fondu:.6},rampe:1,pluie:1,stick:.3},Cl={fil:0,filLargeur:1.2,anneau:1,lumiere:[255,255,255],pluie:[2,14]},us={etire:2.2,mince:.55,echos:[[.08,.14],[.04,.28]],echoDes:.15},kB={irregulier:.45,lent:1.6},Qe={de:.6,fin:27,accelere:{fin:8.8,doublement:1.5},elan:{part:.1,duree:.3},pas:2,bloc:3,morceaux:.1,envolFin:.35,bouge:.6,proche:.9,envol:.3,densite:1,lisere:{force:.55,largeur:1,part:.35,min:.5},zephyr:1.5,echos:!1},M0={bouchee:.35,pouls:.012,poulsMax:1.2},So={duree:1.1,obstacle:.5,loin:6,ecart:1.4,tourne:1.5,fonte:.8,grain:.7,opacite:.55,petit:.5,grandit:4.5},Oe={bandeau:{de:.22,a:1,densite:.55},bordCoeur:.57,eclats:{n:320,de:.03,a:1,densite:2.2,marge:30,bout:6,taille:1,tailleEnPlus:1.5,mur:22},elan:1,fils:{bleue:.42,rouge:.56},fil:{points:26,mince:.9,minceEn:2,vide:2,effrite:{de:.2,duree:2.5,grain:2.5}},retraitEmbout:1,relais:2,palit:1,cadre:{pas:6,envol:.7,densite:1,avance:.25},efface:.9},_e={bordNoir:.5,obstacles:{pres:20,bord:12,margeSphere:4,avale:.2},bandeau:{de:.02,fenetre:.06,hasard:.02},pas:7,bougeX:.72,bougeY:.5,anneauxMin:1,partsMin:{rond:5,carre:4,forme:4},pointsRond:20,pointsCoin:4,fleches:.25,zephyr:{peurDe:.5,peurMontee:.6,peurEn:1/3,rouleDe:.12,rouleEn:.12,spirale:.22,lisereDe:.5,lisereEn:.4,regardTube:.5,peurTube:.35,peurRetombe:.5,marge:13.5,borneDouce:14,borneEn:.3,fond:.35,retrecit:.35,tours:3,plat:.55,prise:.3}},Er={duree:4.5,elan:2,elanEn:2.5,pesanteur:10.5,frottement:.82,amorti:.4,choc:.53,pas:1/120,guide:.9,reforme:.75},Ah={braise:.25,fil:3,grainMin:1.5,grainMax:6},it={actif:!1,pas:2.5,boite:{x0:-15,x1:15,y0:-12.5,y1:12.5},corps:{queue:-13,bec:11},hasard:.6,reforme:Er.reforme*Er.duree,lisere:.7,lisereA:.75,loin:140,plusLoin:160,oeil:5,oeilDe:.02,oeilEn:.96,detacheApres:.08,detacheEn:.12,chevauche:.45,rentre:.8},q={vitesse:4.8,rotation:.77,reponse:.12,roulis:.1,roulisMax:.5,cases:14,longueur:.45,boule:.17,profondeur:1.8,horizon:.4,bas:.84,proche:.25,loin:17,voile:.06,lisere:.22,paroi:{voile:1.5,joint:9,jointForce:.45,lignes:{n:6,force:.34,largeur:1.1,fine:.3,epaisse:1.6,fuite:.9,filet:{ecart:.045,force:.14,largeur:.55}}},verre:[222,230,242],clair:[205,214,224],sombre:[4,5,9],lumiere:[240,244,250],derive:2.4,densite:.6,ecart:2,bouge:.3,parts:{epars:.55,spirale:.15},epars:.55,immobile:2.2,prevenance:.5,entree:6,sansTrou:12.75,marge:.5,tolerance:.15,peur:5,chute:60,grace:72,eclair:21,graceImmortel:18,givre:10,brume:.6,filets:14,pointe:[215,228,240],pointeTrait:[230,240,250],cristal:[240,248,255],brumeTeinte:[232,238,244]},tn={points:240,couture:{large:.04,force:1,forme:.68},flou:.4,volume:.8,bord:.6,reflet:.45,verre:.45,ecrase:.04,cahots:.025,tremble:.05},LB=42,xo={evenements:3,pentes:.4,douceur:11,droit:LB,courbe:.5,glisse:.5,leve:.35,finSansTrou:4,retenir:{evenements:7,droit:14}},lo={fond:20,bosse:5,bosseLong:4,plongeLong:4,bosses:.6,gravite:6,allureFond:1,plancher:1,plafond:1.5},As={de:.2,vient:.3,tenue:2.7,disperse:1.6,ecart:.4,pas:.12,fuite:.6,eclat:{r:.95,halo:1.6,force:.2},etoile:{r:.7,force:.7}},fs={cote:.8,hauteur:.42,corps:.072,pas:.09,interligne:1.75,fuite:.25,allume:.5,entre:.45,ecart:.9,etoile:{r:.12,halo:.5,bat:1.4,force:.6,rayons:.35,long:.7},teinte:.35,cible:10,arret:.35,repart:.6,couleurs:{esquiver:"140,215,195",retenir:"240,205,125",deux:"200,175,245",meme:"240,205,125",non:"240,150,150"}},b8={fondu:.4,etiquette:{vient:.25,part:.6}},Gi={avant:2.2,depart:{verre:1.4,efface:{de:.25,en:1.1},etoiles:{ligne:9,max:320,allume:.15,entre:.3,long:.55,defait:.7,tenue:.35,vol:1.9,r:.6,halo:1.6,vif:.55,calme:.4},carte:{de:.3,ecrase:.85,ecraseA:.35,flou:26}}},ie={prime:240,parait:2.1,ecrit:1.1,decale:.1,vient:.55,couche:.9,coucheEn:.6,carte:{dessus:6,pied:32,ratio:1.45,marge:120,espace:22,hMin:80,pile:{dy:8,s:.035,pale:.2,max:3},sortie:30,case:{cote:18,marge:12},numero:{corps:26,marge:10,force:.9},remplit:.82,seuil:.18,vite:1.5,bascule:.32,resiste:.3,rayon:10,fond:.92,bord:.3,bordPris:.95},couleurs:{trait:"#C4D4F0",juste:"#5FC98C",faux:"#E8795A"},ombre:.22,fils:.45,filsPas:3,filsLarge:1,trainee:.18,tour:{cote:90,parHauteur:.8},regard:40,zoomMin:1,zoomMax:5,haut:52,question:{verdictDe:.5,verdictEn:.4},encre:1.6,droit:14.5,relief:{long:9,angle:40}},qe={fond:"#0b0e16",fondRgb:[11,14,22],nebuleuses:["110,125,190","165,115,165"],lueurs:["225,222,210","200,190,230"],etoiles:["245,242,232","205,215,245"],poussiere:"8,10,16",planete:"#c9c4b6",lune:{terminateur:.5,flou:.16,cendree:.06,halo:{r:2.1,a:.12},lueur:"232,226,206",mer:"96,98,108",mers:[[-.38,-.32,.36],[.1,-.38,.24],[.3,-.02,.26],[.66,-.2,.15],[.5,.36,.2],[-.55,.12,.34],[-.12,.38,.22],[.12,.6,.14]],crateres:26},brillantes:{n:15,lueur:6,rais:9},filantes:{periode:6,duree:.75,course:.32,trainee:.45,largeur:1.6}};function Kf(e,t=$e){for(let n=e.length-1;n>0;n--){const o=t()*(n+1)|0,r=e[n],s=e[o];e[n]=s,e[o]=r}return e}function Jt(e){return Kf(e.slice())}function EB(e){if(e.length===0)throw new Error("pickOne : collection vide");return e[$e()*e.length|0]}function Po(e,t){return e+($e()*(t-e+1)|0)}function Xn(e,t){return e+$e()*(t-e)}const SB=Math.PI*2,x8=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],d1=e=>{const t=Math.hypot(e[0],e[1],e[2])||1;return[e[0]/t,e[1]/t,e[2]/t]};function v8(){return new Float64Array([1,0,0,0,1,0,0,0,1])}function M8(e,t){const n=Math.hypot(e[0],e[1],e[2])*t;if(!(n>1e-12))return v8();const o=d1(e),r=Math.cos(n),s=Math.sin(n),i=1-r;return new Float64Array([r+o[0]*o[0]*i,o[0]*o[1]*i-o[2]*s,o[0]*o[2]*i+o[1]*s,o[1]*o[0]*i+o[2]*s,r+o[1]*o[1]*i,o[1]*o[2]*i-o[0]*s,o[2]*o[0]*i-o[1]*s,o[2]*o[1]*i+o[0]*s,r+o[2]*o[2]*i])}function w8(e,t,n){const o=new Float64Array(9);for(let r=0;r<3;r++)for(let s=0;s<3;s++)o[r*3+s]=e[r*3]*t[s]+e[r*3+1]*t[3+s]+e[r*3+2]*t[6+s];n.set(o)}function PB(e){const t=d1([e[0],e[3],e[6]]),n=[e[1],e[4],e[7]],o=t[0]*n[0]+t[1]*n[1]+t[2]*n[2],r=d1([n[0]-o*t[0],n[1]-o*t[1],n[2]-o*t[2]]),s=x8(t,r);e.set([t[0],r[0],s[0],t[1],r[1],s[1],t[2],r[2],s[2]])}function vx(e){const t=-Math.PI/2+e;return{dx:Math.cos(t),dy:-Math.sin(t)}}function Yp(e,t,n){const o=-Math.PI/2+n,r=[Math.cos(o),Math.sin(o),0],s=[-t*r[1],t*r[0],e],i=x8(r,s);return[i[0]/q.boule,i[1]/q.boule,i[2]/q.boule]}function wg(e,t,n,o=0){w8(M8(t,n),e,e),o%60===0&&PB(e)}function TB(e,t,n){const o=new Float64Array(9);return w8(M8(t,-n),e,o),o}function I3(e,t){return[e[0]*t[0]+e[1]*t[1]+e[2]*t[2],e[3]*t[0]+e[4]*t[1]+e[5]*t[2],e[6]*t[0]+e[7]*t[1]+e[8]*t[2]]}const f2=(()=>{const e=tn.couture.forme,t=1-e,n=[];for(let o=0;o<tn.points;o++){const r=o/tn.points*SB;n.push(d1([e*Math.cos(r)+t*Math.cos(3*r),e*Math.sin(r)-t*Math.sin(3*r),2*Math.sqrt(e*t)*Math.sin(2*r)]))}return n})();function DB(e){return e<.25?0:e<.55?1:2}function BB(e,t){const n=[[],[],[]],o=f2.length;let r=I3(e,f2[o-1]);for(let s=0;s<o;s++){const i=I3(e,f2[s]);i[2]>0&&r[2]>0&&n[DB(Math.min(i[2],r[2]))].push(r[0]*t,-r[1]*t,i[0]*t,-i[1]*t),r=i}return n}function xe(e,t,n,o){let r=Math.imul(e^739982445,695872825);return r=Math.imul(r^t+1663821227,2246822507),r=Math.imul(r^n+668265263,3266489909),r=Math.imul(r^o+374761393,2654435761),r^=r>>>16,r=Math.imul(r,2146121005),r^=r>>>15,r=Math.imul(r,2221713035),r^=r>>>16,(r>>>0)/4294967296}const w0=Gi,nl=w0.depart.etoiles,Mx=1/60,A8=e=>e<=0?0:e>=1?1:e*e*(3-2*e);function C8(e,t){return{pas:0,s0:e,v0:Math.max(.1,t)}}function RB(e,t){return{s:e.s0+e.v0*Math.max(0,t),v:e.v0}}function k8(e){return RB(e,e.pas*Mx).s-q.profondeur}function wx(e,t=!1){if(e<0)return{verre:1};const n=e*Mx,{verre:o,efface:r}=w0.depart;if(t)return{verre:1-A8((n-r.de)/r.en)};const s=1-n/o;return{verre:s<=0?0:s*s*(3-2*s)}}function L8(e){return Math.round(e.fin*997)+31*e.iVrai}function E8(e,t){const n=xe(12,e,21,t);let o=0;for(let r=0;r<q.paroi.lignes.n;r++){if(r===e)continue;const s=xe(12,r,21,t);(s<n||s===n&&r<e)&&o++}return nl.allume+nl.entre*(o+(xe(12,e,22,t)-.5)*.6)}function FB(e,t,n,o=!1){return e<0?1:o?wx(e,!0).verre:1-A8((e*Mx-E8(t,n))/nl.defait)}const S8=Math.max(w0.depart.efface.de+w0.depart.efface.en,w0.depart.verre,nl.allume+nl.entre*(q.paroi.lignes.n-1+.3)+nl.defait),q3=1,_3=5;function zr(e,t,n,o){let r=(Math.imul(e,73856093)^Math.imul(t,19349663)^Math.imul(n,83492791)^Math.imul(o,2654435761))>>>0;return r=Math.imul(r^r>>>13,1274126177)>>>0,((r^r>>>16)>>>0)/4294967296}const $B=[[0,0,1,0,-1,0],[1,1,0,1,1,0],[0,1,0,0,0,-1],[1,0,1,1,0,1]],IB=(e,t)=>(e%t+t)%t;function qB(e,t,n,o){const r=t.length,s=[],i=[],a=(c,u)=>{const f=c<0?n:c>0?o:t;return!!f&&f[IB(u,r)]===1};for(let c=0;c<r;c++)t[c]===1&&$B.forEach(([u,f,d,h,p,m],g)=>{if(a(p,c+m))return;const y=M=>c+u+(d-u)*M,b=M=>f+(h-f)*M;for(let M=0;M<q3;M++){const x=(M+.25+.5*zr(e,c,g,M))/q3,A=.06+.05*zr(e,c,g,M+7),w=.12+.2*zr(e,c,g,M+3),C=y(x)+(c+.5-y(x))*w*2,E=b(x)+(.5-b(x))*w*2;s.push(y(x-A),b(x-A),C,E,y(x+A),b(x+A))}for(let M=0;M<_3;M++){const x=(M+zr(e,c,g+30,M))/_3,A=y(x),w=b(x),C=c+.5-A,E=.5-w,L=Math.hypot(C,E)||1,T=(zr(e,c,g+40,M)-.5)*1.1,P=Math.cos(T),S=Math.sin(T),$=(C*P-E*S)/L,F=(C*S+E*P)/L,R=.06+.12*zr(e,c,g+50,M);i.push(A,w,A+$*R,w+F*R);for(const I of[.4,.7]){const B=A+$*R*I,O=w+F*R*I;for(const U of[-.7,.7]){const J=Math.cos(U),G=Math.sin(U);i.push(B,O,B+($*J-F*G)*R*.35,O+($*G+F*J)*R*.35)}}}});return!s.length&&!i.length?null:{pointes:Float32Array.from(s),cristaux:Float32Array.from(i)}}const Ax=Math.PI/2,Cx=Math.PI/4,P8=e=>xo.douceur*Math.abs(e)/Ax;function _B(e){return e.k==="g"?P8(e.a):e.a>0?lo.bosseLong:lo.plongeLong}function T8(e){return(e.a>0?lo.bosse+lo.fond:-8)*Math.PI/180}const Gd=12;function D8(e,t=!1){const n=[];for(let o=0;o<=e.v.length;o++){const r=e.d[o]??0;n.push({len:t?r*ie.droit/xo.droit:r,dth:0,dps:0});const s=e.v[o];if(!s)break;if(s.k==="g"){const i=P8(s.a);n.push({len:i,dth:s.a/i,dps:0})}else{const i=ie.relief,a=(t?i.long:_B(s))/Gd,c=t?Math.sign(s.a)*i.angle*Math.PI/180:T8(s);for(let u=0;u<Gd;u++){const f=c*(Math.sin(Math.PI*(u+1)/Gd)-Math.sin(Math.PI*u/Gd));n.push({len:a,dth:0,dps:f/a})}}}return n}function OB(e,t,n,o=!1){let r=0,s=0,i=0,a=0,c=0;for(const{len:u,dth:f,dps:d}of D8(e,o)){const h=Math.max(1,Math.ceil(u/t)),p=u/h;for(let m=0;m<h;m++){a+=f*p/2,c+=d*p/2;const g=Math.cos(c)*p;r+=Math.sin(a)*g,s-=Math.cos(a)*g,i+=Math.sin(c)*p,a+=f*p/2,c+=d*p/2,n(r,s,i,a,c)}}}function kx(e,t=.5,n=!1){const o=[{x:0,y:0,z:0}];return OB(e,t,(r,s,i)=>o.push({x:r,y:s,z:i}),n),o}function B8(e){const t=(o,r,s)=>(r.x-o.x)*(s.y-o.y)-(r.y-o.y)*(s.x-o.x),n=(o,r,s,i)=>t(o,r,s)*t(o,r,i)<0&&t(s,i,o)*t(s,i,r)<0;for(let o=0;o<e.length-1;o++)for(let r=o+3;r<e.length-1;r++)if(n(e[o],e[o+1],e[r],e[r+1]))return!0;return!1}const UB=()=>[Cx,Ax];function R8(e){const t=UB();return{k:"g",a:(e()<.5?-1:1)*t[Math.floor(e()*t.length)]}}function F8(e){const t={k:"p",a:e()<lo.bosses?1:-1};return t.a=T8(t),t}const $8=e=>e()<xo.pentes?F8(e):R8(e);function NB(e){let t=0;for(const n of e.v)n.k==="g"&&(n.a=(t<=0?1:-1)*Math.abs(n.a),t+=n.a)}function O3(e,t,n){const o=t?.evenements??xo.evenements,r=i=>t&&i>0?t.droit:xo.droit;let s={v:[],d:[]};for(let i=0;i<100;i++){s={v:[],d:[]};for(let a=0;a<o;a++)s.v.push($8(e));o>=2&&!s.v.some(a=>a.k==="p")&&(s.v[Math.floor(e()*s.v.length)]=F8(e)),o>=2&&!s.v.some(a=>a.k==="g")&&(s.v[Math.floor(e()*s.v.length)]=R8(e));for(let a=0;a<=o;a++)s.d.push(r(a)*(.6+.8*e()));if(n?.v[0]&&(s.v[0]={...n.v[0]},s.d[0]=n.d[0]),!B8(kx(s,.5,!0)))return s}return NB(s),s}const Ag=e=>e.k==="g"?`g${Math.round(e.a/Cx)}`:e.a>0?"m":"d";function U3(e){return e.v.map(Ag).join(",")}const ku=(e,t)=>[...e.v.keys()].filter(n=>e.v[n].k===t),Ch=(e,t)=>e[Math.floor(t()*e.length)];function d2(e,t){e.v.splice(t,1),e.d.splice(t,2,(e.d[t]+e.d[t+1])*.6)}function N3(e,t,n){e.v.splice(t,0,n),e.d.splice(t,1,e.d[t]*.6,e.d[t]*.6)}const Q3=["miroir","echange","moins","plus","sens","quart","inverse","pentes","plat","deplacee"];function QB(e,t,n){switch(e){case"miroir":{const o=ku(t,"g");if(!o.length)return null;for(const r of o)t.v[r].a=-t.v[r].a;return t}case"echange":{const o=[...t.v.keys()].slice(0,-1).filter(s=>Ag(t.v[s])!==Ag(t.v[s+1]));if(!o.length)return null;const r=Ch(o,n);return[t.v[r],t.v[r+1]]=[t.v[r+1],t.v[r]],t}case"moins":return t.v.length<=2?null:(d2(t,Math.floor(n()*t.v.length)),t);case"plus":return N3(t,Math.floor(n()*(t.v.length+1)),$8(n)),t;case"sens":{if(t.v.length<2)return null;const o=t.v[Math.floor(n()*t.v.length)];return o.a=-o.a,t}case"quart":{const o=ku(t,"g");if(!o.length)return null;const r=t.v[Ch(o,n)];return r.a=Math.sign(r.a)*(Math.abs(r.a)>1?Cx:Ax),t}case"inverse":return t.v.reverse(),t.d.reverse(),t;case"pentes":{const o=ku(t,"p");if(!o.length)return null;for(const r of o)t.v[r].a=-t.v[r].a;return t}case"plat":{const o=ku(t,"p");if(!o.length||t.v.length-o.length<1)return null;for(const r of o.reverse())d2(t,r);return t}case"deplacee":{const o=ku(t,"p");if(!o.length||t.v.length<2)return null;const r=Ch(o,n),s=t.v[r];d2(t,r);let i;do i=Math.floor(n()*(t.v.length+1));while(i===r&&t.v.length>0);return N3(t,i,s),t}}}const jB=e=>({v:e.v.map(t=>({...t})),d:e.d.slice()});function GB(e,t){const n=new Set([U3(e)]),o=[],r=Kf([...Q3],t);for(let s=0;o.length<5&&s<400;s++){const i=s<r.length?r[s]:Ch(Q3,t),a=QB(i,jB(e),t);if(!a)continue;const c=U3(a);n.has(c)||B8(kx(a,.5,!0))||(n.add(c),o.push({chemin:a,par:i}))}return o}const zd=.05;function zB(e){const t=D8(e),n=t.reduce((f,d)=>f+d.len,0),o=Math.floor(n/zd)+2,r=new Float64Array(o),s=new Float64Array(o);let i=0,a=0,c=0,u=0;for(const{len:f,dth:d,dps:h}of t){for(;i<o&&i*zd<=a+f;i++){const p=Math.max(0,i*zd-a);r[i]=c+d*p,s[i]=u+h*p}a+=f,c+=d*f,u+=h*f}for(;i<o;i++)r[i]=c,s[i]=u;return{caps:r,pentes:s,ds:zd,longueur:n}}function I8(e,t,n){if(n<=0)return 0;const o=n/t,r=Math.floor(o);return r>=e.length-1?e[e.length-1]:e[r]+(e[r+1]-e[r])*(o-r)}function Cg(e,t){return I8(e.caps,e.ds,t)}function h1(e,t){return I8(e.pentes,e.ds,t)}const q8=Math.PI/180,h2=.05;function VB(e,t){return h1(e,t)-lo.fond*q8}function JB(e,t){const n=q.vitesse,o=lo.allureFond*n,r=lo.gravite*Math.sin(lo.fond*q8)/(o*o);let s=-6*Math.sin(t)-r*e*e;const i=lo.plancher*n,a=lo.plafond*n;return s<0&&(s*=Math.max(0,Math.min(1,(e-i)/(.25*i)))),s>0&&(s*=Math.max(0,Math.min(1,(a-e)/(.15*a)))),s}function WB(e,t,n){const o=t-q.profondeur,r=Math.max(2,Math.ceil(o/h2)+2),s=new Float64Array(r);let i=0,a=q.vitesse,c=0,u=0;for(s[0]=a;c<r-1;){const f=i+a*n,d=Math.max(1e-6,a+JB(a,VB(e,f+q.profondeur-q.entree))*n);for(;c+1<r&&(c+1)*h2<=f;)s[++c]=d;i<o&&u++,i=f,a=d}return{v:s,ds:h2,pas:u}}function kl(e,t){if(!(t>0))return e.v[0];const n=t/e.ds,o=Math.floor(n);return o>=e.v.length-1?e.v[e.v.length-1]:e.v[o]+(e.v[o+1]-e.v[o])*(n-o)}const _=1/60,p1=Math.PI*2,ss=(e,t)=>(e%t+t)%t,Xp=(e,t,n)=>Math.max(t,Math.min(n,e));function HB(e=q.vitesse){const t=e/q.longueur;return q.rotation*q.cases/t*q.marge}function j3(e,t=!1,n=0,o=null){const r=o?O3(e,xo.retenir,o):O3(e),s=GB(r,e).map(h=>h.chemin),i=Kf([r,...s],e),a=zB(r),c=q.entree+a.longueur,u=WB(a,c,_);let f=q.sansTrou;for(let h=Math.round(n/_);h>0;h--)f+=kl(u,f-q.sansTrou)*_;const d={avance:0,vitesse:q.vitesse,tour:0,vitesseTour:0,roulis:0,balle:v8(),age:0,rangees:[],base:0,suivante:0,sure:0,sureCible:0,motifs:[],ouvertes:[],heure:0,alea:e,chute:-1,grace:0,eclair:0,chutes:0,peur:0,immortel:t,chemin:r,table:a,fin:c,allure:u,traces:i,iVrai:i.indexOf(r),arret:null,sortie:-1,sansTrou:f,elan:null,attend:!1,retenue:1,sansTrous:!1};return d.sure=d.sureCible=Math.floor(_8(d)),Zf(d),d}function yi(e,t){return t<e.base||t>=e.suivante?null:e.rangees[t-e.base]??null}function dc(e,t,n){const o=yi(e,t);return!!o&&o.trous[ss(Math.floor(n),q.cases)]===1}function _8(e){return ss(-Math.PI/2+e.roulis-e.tour,p1)/(p1/q.cases)}function O8(e){return(e.avance+q.profondeur)/q.longueur}function U8(e){return e.avance+q.profondeur-q.entree}function YB(e,t){const n=q.densite,o=eR(n),r=ZB(n),s=oR(n),i=e.alea(),a=c=>{e.motifs.push({motif:c,i:0,parti:!1})};if(i<q.parts.epars)a({type:"calme",n:Math.ceil(o/2)}),a({type:"epars",n:Math.round(6+8*n),demi:1,p:r});else if(i<q.parts.epars+q.parts.spirale){a({type:"calme",n:Math.ceil(o/2)});const c=G3(e,e.alea()*2-1);a({type:"spirale",n:10,demi:s+1,pas:c*t*.8})}else{const c=Math.max(1,Math.floor(t*o*.8)),u=e.alea()*2-1,f=Math.max(q.ecart,Math.round(Math.abs(u)*c));a({type:"calme",n:o,cible:G3(e,u)*f});const d=KB(f,t)-o;d>0&&a({type:"epars",n:d,demi:1,p:r,suit:!0}),a({type:"rangee",n:2+Math.round(e.alea()*2*n),demi:s})}}const XB=.7;function KB(e,t){return Math.max(0,Math.ceil(e/Math.max(t*.8,.05)))}function ZB(e){return(.08+.22*e)*q.epars}function eR(e){return Math.max(1,Math.round(3.5*(1.3-e)))}function tR(e,t){const n=e.motifs[0]?.motif;if(!n||n.type!=="epars"&&n.type!=="calme"||nR(n))return;const o=q.cases,r=Math.floor(o/2),s=1+q.ecart,i=Math.round(e.sure),a=ss(i-t+r,o)-r,c=ss(Math.round(e.sureCible)-t+r,o)-r;if(Math.abs(c)>=s&&(a===0||Math.sign(c)===Math.sign(a)))return;const u=a===0?e.alea()<.5?-1:1:Math.sign(a);e.sureCible=i+u*(s-Math.abs(a))}function G3(e,t){const n=e.ouvertes[0],o=q.cases,r=Math.floor(o/2),s=n?ss(Math.round(e.sure)-n.c+r,o)-r:0;return s!==0?Math.sign(s):t<0?-1:1}function nR(e){return e.type==="calme"&&e.cible!==void 0||e.type==="epars"&&!!e.suit}function oR(e){return Xp(Math.round(1.6-1.2*(e-.5)),0,3)}function rR(e,t){const n=q.cases,o=new Uint8Array(n),r=t*q.longueur;if(e.sansTrous||r<Math.max(q.entree,e.sansTrou)||r>e.fin-xo.finSansTrou)return e.ouvertes.length=0,{trous:o,sure:Math.round(e.sure),givre:null};const s=kl(e.allure,r-q.profondeur),i=HB(s);e.motifs.length||YB(e,i);const a=e.motifs[0];a.parti||(a.parti=!0,a.motif.type==="calme"&&a.motif.cible!==void 0&&(e.sureCible=e.sure+a.motif.cible));const c=Math.round(e.sure);a.motif.type==="spirale"&&(e.sureCible=e.sure+a.motif.pas),a.motif.type==="epars"&&!a.motif.suit&&e.alea()<q.bouge&&(e.sureCible=e.sure+(e.alea()*2-1)*i*3);const u=e.ouvertes[0];u&&e.heure-u.depuis>=q.immobile-q.prevenance&&tR(e,u.c);const f=a.motif.type==="epars"?i*XB:i;if(e.sure+=Xp(e.sureCible-e.sure,-f,f),a.motif.type==="epars")for(let b=0;b<n;b++)e.alea()<a.motif.p&&(o[b]=1);else(a.motif.type==="rangee"||a.motif.type==="spirale")&&o.fill(1);const d=Math.round(e.sure),h=Math.floor(n/2),p=ss(d-c+h,n)-h,m=a.motif.type==="calme"?1:a.motif.demi,g=Math.min(0,p)-m,y=Math.max(0,p)+m;for(const b of e.ouvertes)e.heure-b.depuis>=q.immobile&&(o[b.c]=1);for(let b=g;b<=y;b++)o[ss(c+b,n)]=0;e.ouvertes=e.ouvertes.filter(b=>o[b.c]!==1);for(let b=g;b<=y;b++){const M=ss(c+b,n);e.ouvertes.some(x=>x.c===M)||e.ouvertes.push({c:M,depuis:e.heure})}return e.heure+=q.longueur/Math.max(s,.1),a.i++,a.i>=a.motif.n&&e.motifs.shift(),{trous:o,sure:d,givre:null}}function N8(e,t){const n=yi(e,t);n&&(n.givre=qB(t,n.trous,yi(e,t-1)?.trous??null,yi(e,t+1)?.trous??null))}function Zf(e){const t=q.longueur;for(;e.suivante*t<e.avance+q.loin+t;)e.rangees.push(rR(e,e.suivante)),e.suivante++,N8(e,e.suivante-2);for(;e.rangees.length&&(e.base+3)*t<e.avance+q.proche;)e.rangees.shift(),e.base++}function sR(e,t){t.age=e.age,t.tour=e.tour,t.vitesseTour=e.vitesseTour,t.roulis=e.roulis,t.vitesse=e.vitesse,t.retenue=e.retenue,t.peur=e.peur,t.grace=e.grace,t.eclair=e.eclair,t.elan=e.elan,t.balle.set(e.balle),Kp(t,e.avance)}function Lx(e){e.sansTrous=!0;for(const t of e.rangees)t.trous.fill(0),t.givre=null;e.ouvertes.length=0}function Kp(e,t){t>e.avance&&(e.avance=t,Zf(e))}function iR(e,t=q.roulis){return Math.max(-.5,Math.min(q.roulisMax,e*t))}const hr=1-q.boule,aR=Math.round(Er.duree/_),cR=e=>{const t=Xp(e,0,1);return t*t*(3-2*t)};function lR(e,t){const n=-Math.PI/2+t*_;e.elan={x:hr*Math.cos(n),y:hr*Math.sin(n),vx:t*hr*Math.sin(n),vy:-t*hr*Math.cos(n),pas:0,w:[0,0,0]},e.roulis=n+Math.PI/2}function kg(e){const t=Er,n=cR((e.pas*_-(t.duree-t.guide))/t.guide);return{x:e.x*(1-n),y:e.y+(-hr-e.y)*n}}function uR(e,t){const n=Er;e.vy-=n.pesanteur*t,e.x+=e.vx*t,e.y+=e.vy*t;const o=Math.hypot(e.x,e.y)||1;if(o<hr)return;const r=e.x/o,s=e.y/o;e.x=r*hr,e.y=s*hr;const i=e.vx*r+e.vy*s;let a=e.vx-i*r,c=e.vy-i*s;const u=Math.hypot(a,c),f=u>0?Math.max(0,u-n.frottement*t-n.amorti*u*t)/u:0;a*=f,c*=f;const d=i>0?i>n.choc?-.35*i:0:i;e.vx=a+d*r,e.vy=c+d*s}const fR=.03;function dR(e,t){const n=kg(t),o=Math.max(1,Math.round(_/Er.pas));for(let i=0;i<o;i++)uR(t,_/o);t.pas++;const r=kg(t),s=Math.hypot(r.x,r.y);if(e.roulis=ss(Math.atan2(r.y,r.x)+Math.PI/2+Math.PI,p1)-Math.PI,s>hr-fR){const i=(r.x*(r.y-n.y)-r.y*(r.x-n.x))/s/_;t.w=Yp(e.vitesse,-i,e.roulis)}t.pas>=aR&&(e.elan=null,e.roulis=0)}function hR(e){if(!e.elan)return hr;const t=kg(e.elan);return Math.hypot(t.x,t.y)}function Q8(e){return e.elan?e.elan.w:Yp(e.vitesse,e.vitesseTour,e.roulis)}function pR(e,t){t.pas++,e.avance=Math.max(e.avance,k8(t)),Zf(e),e.vitesse=t.v0;const n=1-Math.exp(-_/.15);e.vitesseTour-=e.vitesseTour*n,e.tour+=e.vitesseTour*_,e.roulis-=e.roulis*n,e.peur-=e.peur*n,e.eclair>0&&e.eclair--,wg(e.balle,Yp(t.v0,e.vitesseTour,e.roulis),_,e.age),e.sortie++}function mR(e,t){if(e.arret||e.sortie>=0)return;let n=e.fin-Gi.avant-q.profondeur;const o=Math.round(t/_);for(let r=0;r<o;r++)n-=kl(e.allure,n)*_;Lx(e),e.elan=null,e.chute=-1,e.grace=0,e.peur=0,e.attend=!1,e.retenue=1,e.age=Math.max(e.age,Math.round(n/q.vitesse/_)),Kp(e,n),e.vitesse=kl(e.allure,e.avance)}function gR(e){if(e.sortie>=0)return;const t=Math.max(e.fin-Gi.avant,e.avance+q.profondeur);e.arret??=C8(t,kl(e.allure,t-q.profondeur)),e.elan=null,e.chute=-1,e.grace=0,e.avance=Math.max(e.avance,k8(e.arret)),Zf(e)}const z3=Math.ceil(q.grace*q.vitesse*lo.plafond*_/q.longueur)+2;function yR(e,t){for(let n=t-1;n<=t+z3;n++)yi(e,n)?.trous.fill(0);for(let n=t-2;n<=t+z3+1;n++)N8(e,n)}function bR(e,t){const n=Xp(t,-1,1);if(e.age++,e.arret){pR(e,e.arret);return}const o=e.attend&&!e.elan?0:1;if(e.retenue!==o){const y=o<e.retenue?fs.arret:fs.repart;e.retenue+=(o-e.retenue)*(1-Math.exp(-_/y)),Math.abs(o-e.retenue)<1e-4&&(e.retenue=o)}if(e.vitesse=kl(e.allure,e.avance)*e.retenue,e.avance+=e.vitesse*_,Zf(e),!e.elan&&e.avance+q.profondeur>=e.fin-Gi.avant){e.arret=C8(e.avance+q.profondeur,e.vitesse),e.chute=-1,e.grace=0;return}const r=e.elan,s=r||e.attend?0:-n*q.rotation*p1,i=1-Math.exp(-_/q.reponse);e.vitesseTour+=(s-e.vitesseTour)*i,e.tour+=e.vitesseTour*_,r?(wg(e.balle,r.w,_,e.age),dR(e,r)):(e.roulis+=(iR(e.vitesseTour)-e.roulis)*(1-Math.exp(-_/.15)),wg(e.balle,Yp(e.vitesse,e.vitesseTour,e.roulis),_,e.age)),e.grace>0&&e.grace--,e.eclair>0&&e.eclair--;const a=O8(e),c=Math.floor(a),u=a-c,f=_8(e),d=Math.floor(f),h=f-d;let p=0;for(let y=1;y<=q.peur;y++)if(dc(e,c+y,d)){p=1;break}if(e.peur+=(p-e.peur)*(1-Math.exp(-_/.12)),e.elan)return;if(e.chute>=0){++e.chute>=q.chute&&(yR(e,c),e.chute=-1,e.grace=q.grace);return}if(e.grace>0||!dc(e,c,d))return;const m=q.tolerance;h<m&&!dc(e,c,d-1)||h>1-m&&!dc(e,c,d+1)||u<m&&!dc(e,c-1,d)||u>1-m&&!dc(e,c+1,d)||(e.chutes++,e.immortel?(e.eclair=q.eclair,e.grace=q.graceImmortel):e.chute=0)}function Ex(){return{pieces:[],fils:[],heuresEclats:[],bandeau:[],aCacher:[],restes:[],chiffresNeufs:new Map,heuresCoeurs:new Map,heuresFils:{bleue:m1(Oe.fils.bleue),rouge:m1(Oe.fils.rouge)},coupe:{bleue:!1,rouge:!1},depart:{bleue:-1,rouge:-1},noirZephyr:new Map,noirYeux:new Map}}function m1(e){return Math.round(e*ne.montee/_)}const g1=m1(1)-1;function j8(e){return Math.min(g1,m1(e))}function xR(e){const t=Oe.eclats,n=[];for(let o=0;o<t.n;o++)n.push(j8(t.de+(t.a-t.de)*e()**(1/t.densite)));return n.sort((o,r)=>o-r)}function vR(e,t,n,o,r){const s=Oe.bandeau,i=[],a=c=>{i.push({c,t:j8(s.de+(s.a-s.de)*r()**s.densite),fait:!1})};for(let c=0;c<e;c++)a({sorte:"lettre",rang:c});for(let c=0;c<t;c++)a({sorte:"chiffre",id:"tawScore",rang:c});for(let c=0;c<n;c++)a({sorte:"chiffre",id:"tawSouffle",rang:c});a({sorte:"ferveur"}),a({sorte:"pause"});for(let c=0;c<o;c++)a({sorte:"coeur"});return i}function G8(e,t){const n=[];for(let o=0;o<e;o++)t.has(o)||n.push(o);return n}const MR=["tn","dl","sv"];function Sx(e){return e.tnPhase!=="none"||e.dlPhase!=="none"||e.svPhase!=="none"||e.gcPhase!=="none"||(e.gcOuverture??-1)>=0}function y1(e){return e.gcPhase==="none"&&e.flightFrames>=e.gcA-y8.garde*to}function Px(e){return Sx(e)||y1(e)}function wR(e,t){const n=MR.filter(r=>r!==e),o=Math.min(n.length-1,Math.floor(t()*n.length));return n[o]}function AR(e,t=!1){const[n,o]=t?[jd.premierMin,jd.premierMax]:[jd.ecartMin,jd.ecartMax],r=n+e()*(o-n);return Math.round(r*60)}function ed(e,t,n=$e){Ni("evenement");const o=wR(t,n),r=AR(n,t===null);return e.tnTimer=o==="tn"?r:1/0,e.dlTimer=o==="dl"?r:1/0,e.svTimer=o==="sv"?r:1/0,o}const td="(hover: none) and (pointer: coarse)";let p2=null;function du(){return p2===null&&(p2=typeof matchMedia=="function"&&matchMedia(td).matches),p2}function Lg(e,t){const n=e/t;return Number.isFinite(n)&&n>0?Math.min(ef.max,Math.max(ef.min,n)):1}function z8(e){return du()?l8*Lg(e,ef.largeur):1}function CR(e,t){return du()?l8*Lg(e,ef.largeur)*Lg(t,ef.hauteur):1}function kR(){return du()?iB:sB}function LR(e){return du()?1+2*e/mi:1}const fo=3,Tx=4,l=V8();function V8(){const e={width:0,height:0,birdX:0,birdY:0,lookX:0,lookY:0,obs:[],floats:[],coeursPerdus:[],sauveur:null,porteur:null,coups:0,coupsVus:0,coeurApres:0,defisGagnes:0,cueillette:null,peur:{effroi:0,crie:!1,charge:0,nees:0,bulles:[]},avale:{entree:0,aspire:!1,charge:0,dette:0,perdu:0,chiffres:[],rougit:0},happe:{e:0,ev:0,age:0},smoke:[],sillage:{queue:-1,pointe:null,filPointe:-1,fils:0},traineeMult:1,traineeDe:0,traineeAge:0,slowWave:0,slowMotes:[],slowGraine:0,bouParts:[],bouTroph:[],bouChocs:[],eclatsFente:[],score:0,progress:0,souffle:0,gatesPassed:0,couloirsPassed:0,dernierFendu:!1,flightFrames:0,dureePas:0,mult:1,lives:fo,spawnTimer:14,smokeTimer:0,couloirCD:0,porteCD:0,serieCD:0,fuseTurn:0,mursDus:[],porteDue:null,fenteDue:null,currentSpeed:2.4,currentGap:130,targetSpeed:2.4,targetGap:130,cycleStep:0,cycleNum:0,inRushPhase:!1,intervalMul:1,slowGauge:0,slowActive:!1,slowTimer:0,slowMul:1,frein:1,wipeGauge:0,wipeFlash:0,invulnTimer:0,stunTimer:0,rebuildT:0,relic:null,relicTimer:lB,motesRejetees:[],ondes:[],braise:null,braiseTimer:oB,tn:null,tnPhase:"none",tnWarn:0,tnTimer:1/0,tnScroll:1,tnAffluxT:0,svPhase:"none",svTimer:1/0,svT:0,gcPhase:"none",gcOuverture:-1,gcT:0,gcTube:null,gcChoix:null,gcRetour:-1,gcA:y8.a*to,gcGarde:!1,gcEssais:null,gcQuestion:null,gcDefile:[],gcPremier:Ex(),gcCadre:null,dlPhase:"none",dlTimer:1/0,dlT:0,dlCalmT:0,dlPeurT:0,dlLock:!1,dlCompte:0,dlForme:null,dlLab:null,dlPlan:null,dlS:0,dlXG:0,dlBoule:0,dlFils:[],dlGrains:[],dlFilT:0,dlFilD:1,dlRetrait:{bleue:!1,rouge:!1},dlEchelle:1,dlDebris:[],dlVx:0,dlVy:0,dlRot:[1,0,0,0,1,0,0,0,1],dlChrono:0,dlChronoMax:0,dlJeuT:0,nueeBleue:0,nueeRouge:0,nueeBleueT:-1,nueeRougeT:-1,nueeBleuePret:!1,nueeRougePret:!1,nueeBleueC:-1,nueeRougeC:-1,pretBleu:!1,pretRouge:!1,pretBleuAge:-1,pretRougeAge:-1,serieAge:-1,filetGrains:[],coudes:{bleue:{a:0,e:0,v:1},rouge:{a:0,e:0,v:1}},nueeGrains:[],bouOn:!1,bouT:0,bouPh:0,bouVit:1,bouFond:0,bouOnde:-1,bouPop:-1,bouPopX:0,bouPopY:0,bouPopR:0,gaugesHeld:!1,apercu:!1,spectateur:!1,agite:0,penche:0,injecting:!1,injPhase:"none",injT:0,injName:"",rouletteDone:!1,chosenKey:null,tapArm:!1,mise:0,shards:[],pulses:[],phase:"idle",live:!1};return ed(e,null),e}function Zp(){l.birdX=l.width/3,l.birdY=l.height*.5}function ER(){const{width:e,height:t}=l;Object.assign(l,V8()),l.width=e,l.height=t,Zp(),l.currentSpeed=l.targetSpeed=2.4*z8(e)}function V(e,t,n){return e<t?t:e>n?n:e}function b1(e,t,n,o,r,s,i){const a=V(e,o,o+s),c=V(t,r,r+i),u=e-a,f=t-c;return u*u+f*f<n*n}function Eg(e,t,n,o,r,s,i,a){const c=(e-r)*(o-s)-(n-r)*(t-s),u=(e-i)*(s-a)-(r-i)*(t-a),f=(e-n)*(a-o)-(i-n)*(t-o),d=c<0||u<0||f<0,h=c>0||u>0||f>0;return!(d&&h)}function Dx(e){return e.t==="couloir"||e.t==="gate"?e.x+(e.w??ge)/2:e.x}function Bx(e){return e.t==="couloir"||e.t==="gate"?e.cy??0:e.y??0}function J8(e,t,n){e.x+=t,e.t==="couloir"||e.t==="gate"?e.cy=(e.cy??0)+n:e.y=(e.y??0)+n}function wa(e){const t=e.tnS??1,n=e.tnR??0,o=Math.abs(Math.cos(n)),r=Math.abs(Math.sin(n));let s,i,a,c;if(e.t==="gate"){const d=e.w??ge;s=e.x+d/2,i=e.cy??0,a=d/2*t,c=(e.half??0)*t}else s=e.x,i=e.y??0,a=(e.w??e.s??12)/2*t,c=(e.h??e.s??12)/2*t;const u=a*o+c*r,f=a*r+c*o;return[s-u,i-f,s+u,i+f]}function Cs(e,t){const n=e.cy??0,o=e.gap??0,r=e.w??ge,s=[];return e.pan!=="bas"&&s.push({cote:"haut",rect:[e.x,an,e.x+r,n-o/2]}),e.pan!=="haut"&&s.push({cote:"bas",rect:[e.x,n+o/2,e.x+r,t-an]}),s}function nd(e,t){return Cs(e,t).map(n=>n.rect)}function W8(e){const t=(e.w??0)/2,n=(e.h??0)/2,o=e.dir??1,r=e.y??0,s=r-o*n,i=r+o*n;return[e.x-t,s,e.x+t,s,e.x,i]}const H8={couloir:14,coeurRare:60,serie:15,bombe:25,retour:30,fenteRecule:45,gigogne:60,muette:72,carree:85,fenteFonce:100,carreeGigogne:115,carreeMuette:130};function tf(){return l.flightFrames/to}function Y8(e){return l.flightFrames>=H8[e]*to}const x1={paliers:[{a:59,vitesse:1.2},{a:151,vitesse:1.4},{a:238,vitesse:1.6}],montee:30},Yie=Math.max(...Object.values(H8),...x1.paliers.map(e=>e.a+x1.montee))*to;function SR(e){let t=1;for(const n of x1.paliers){if(e<=n.a)break;const o=Math.min(1,(e-n.a)/x1.montee);t+=(n.vitesse-t)*o}return t}const ko=e=>e*Math.PI/180,Sg=[[ko(-60),0,ko(60)],[0,ko(120),ko(240)],[ko(90),ko(180),ko(270)],[0,ko(75),ko(165)],[0,ko(100),ko(195)]],PR=Math.PI*(3-Math.sqrt(5)),TR=7,V3=4;function v1(e){const t=l.fuseTurn++,n=Sg[t%Sg.length],o=t%TR*PR,r=Y8(e==="bomb"?"muette":"carreeMuette");return{dirs:n.map(s=>s+o),muet:r&&t%V3===V3-1}}function Pg(e){return e.dirs??Sg[0]}function DR(e,t){const n=t-e;return Math.abs(n)<v0.seuil?t:e+n*(n<0?v0.entree:v0.sortie)}function J3(e){return e>=0&&e<9?Math.abs(e-4.5)/4.5:1}const BR=1.4;function RR(e,t,n){const o=Math.max(0,Math.min(1,t)),r=Math.sin(e*.11)*(.55+.45*Math.sin(e*.013)),s=Math.sin(e*2*Math.PI/80);return{queue:1.1*r*(1-.6*o)-BR*Math.max(-1,Math.min(1,n)),ouv:Math.min(J3(e%197),J3(e%431-14)),sx:1+.03*s,sy:1-.03*s,rot:.16*Math.max(-1,Math.min(1,n))}}function FR(e,t,n,o){return{agite:e+((n?1:0)-e)*.12,penche:t+((n?o:0)-t)*.15}}const em=.4;function W3(e){const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}function $R(e){if(e<=1)return 0;const t=Math.min(1,(e-2)/(vg-2));return ni.premier+(ni.plafond-ni.premier)*t}function H3(e,t,n){const o=$R(n),r=o>=e?ni.montee:ni.retour;return(e+(o-e)*(r<=0?1:W3(t/r)))*(1-W3((t-ni.tenue)/ni.effacement))}function IR(){return l.mult!==l.traineeMult?(l.traineeDe=H3(l.traineeDe,l.traineeAge,l.traineeMult),l.traineeMult=l.mult,l.traineeAge=0):l.traineeAge++,H3(l.traineeDe,l.traineeAge,l.traineeMult)}const X8=e=>[1,3,5].map(t=>parseInt(e.slice(t,t+2),16)),qR=X8(et),_R=X8(Pi);function OR(e){return e<=0?et:`rgb(${Rx(e).join(",")})`}function Rx(e){const t=Math.max(0,Math.min(1,e));return qR.map((n,o)=>Math.round(n+((_R[o]??n)-n)*t))}function K8(e,t){return`rgba(${Rx(e).join(",")},${Math.max(0,Math.min(1,t)).toFixed(3)})`}function Z8(e,t){return e*(1+(ni.encre/em-1)*Math.max(0,Math.min(1,t)))}function UR(e=0){return[-11,.75*e]}const NR={haut:[-3,-10],bas:[-3,10]};function tm(e,t=0){e.beginPath(),e.moveTo(-3,-10),e.ellipse(-3,0,14,10,0,-Math.PI/2,Math.PI/2),e.quadraticCurveTo(-2,3,-9,2+t*.5),e.quadraticCurveTo(-13,t,-9,-2+t*.5),e.quadraticCurveTo(-2,-3,-3,-10),e.closePath()}function QR(e=0){const t=[];for(let o=0;o<=64;o++){const r=-Math.PI/2+o/64*Math.PI;t.push([-3+Math.cos(r)*14,Math.sin(r)*10])}const n=(o,r,s,i,a,c)=>{for(let u=1;u<=14;u++){const f=u/14,d=1-f;t.push([d*d*o+2*d*f*s+f*f*a,d*d*r+2*d*f*i+f*f*c])}};return n(-3,10,-2,3,-9,2+e*.5),n(-9,2+e*.5,-13,e,-9,-2+e*.5),n(-9,-2+e*.5,-2,-3,-3,-10),t}function od(e,t,n,o,r){const s=1+.75*n,i=1.6*n,a=1.5*(1-.3*n),c=1+1.6*n;for(const u of[-1,1]){const f=2+.8*i,d=u*(5+i),[h,p]=r?r(f,d):[0,0],m=f+h,g=d+p;t>.15?(e.fillStyle=Ze,e.beginPath(),e.ellipse(m,g,3.5*s,3.5*s*t,0,0,7),e.fill(),n>.05&&(e.strokeStyle=W,e.lineWidth=.4,e.stroke()),e.fillStyle=W,e.beginPath(),e.ellipse(m+o[0]*c,g+o[1]*c*t,a,a*t,0,0,7),e.fill()):(e.strokeStyle=Ze,e.lineWidth=1,e.beginPath(),e.moveTo(m-3*s,g),e.lineTo(m+3*s,g),e.stroke())}}function jR(e){e.strokeStyle=Ze,e.lineWidth=1.1,e.lineCap="round";for(const t of[-1,1]){const n=t*5;e.beginPath(),e.moveTo(-.8,n+1.2),e.lineTo(2,n-1.3),e.lineTo(4.8,n+1.2),e.stroke()}}const eC=800,GR=1.3,zR=8,VR=46,tC=54,nC=36;function Y3(e){const t=V(e,0,1);return t*t*(3-2*t)}function m2(e,t){let n=(e-t)%6.2832;return n>3.1416&&(n-=6.2832),n<-3.1416&&(n+=6.2832),n}function te(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function JR(){if(!l.bouOn||l.tnPhase!=="none")return 1;const e=ee.dur-l.bouT-ee.ondeImplo,t=Y3(e/ee.vitIn),n=Y3((l.bouT-(ee.endWin-ee.vitOut))/ee.vitOut);return 1+(ee.vit-1)*t*n}function Fx(e,t){l.bouChocs.push({an:e,t:0,f:V(t,0,1)}),l.bouChocs.length>zR&&l.bouChocs.shift()}function WR(e,t,n){let o=0,r=0;for(const s of t){const i=s.an-n,a=s.t<3?s.t/3:Math.exp(-(s.t-3)/9),c=m2(e,i);o+=s.f*Math.exp(-c*c/.3)*a;const u=s.t*.14,f=s.f*.2*Math.exp(-s.t/16)*Math.min(1,s.t/3),d=m2(e,i+u),h=m2(e,i-u);r+=f*(Math.exp(-d*d/.08)+Math.exp(-h*h/.08))}return[Math.min(1,o),r]}function A0(e,t,n,o,r,s,i){l.bouParts.length>=eC||l.bouParts.push({k:e,x:t,y:n,vx:o,vy:r,life:s,max:s,s:i})}function nf(e,t,n,o,r){const s=Math.atan2(o,n),i=Math.round(10+16*r);for(let u=0;u<i;u++){const f=s+(Math.random()-.5)*2.4,d=1.2+Math.random()*3.8*(.6+r*.6);A0("braise",e,t,Math.cos(f)*d,Math.sin(f)*d,26+(Math.random()*30|0),1+Math.random()*1.8)}const a=Math.round(4+8*r);for(let u=0;u<a;u++){const f=s+(Math.random()-.5)*1.8,d=5+Math.random()*5;A0("etincelle",e,t,Math.cos(f)*d,Math.sin(f)*d,10+(Math.random()*8|0),1)}const c=Math.round(3+6*r);for(let u=0;u<c;u++){const f=s+(Math.random()-.5)*3,d=.3+Math.random()*.9;A0("cendre",e,t,Math.cos(f)*d,Math.sin(f)*d,60+(Math.random()*40|0),1.2+Math.random()*1.6)}}function X3(e,t){const n=Math.random()*6.2832,o=.6+Math.random()*1.8;A0("braise",e,t,Math.cos(n)*o,Math.sin(n)*o,20+(Math.random()*26|0),.8+Math.random()*1.4)}function HR(){const e=Math.random()<.45?2:1;for(let t=0;t<e;t++){const n=Math.PI+(Math.random()-.5)*1.9,o=ee.r*(1+Math.random()*.15);A0("braise",l.birdX+Math.cos(n)*o,l.birdY+Math.sin(n)*o,-.2-Math.random()*.6,(Math.random()-.5)*.5-.15,28+(Math.random()*26|0),.7+Math.random()*1.2)}}function oC(){return ee.dur-l.bouT}function rC(){const e=oC(),t=.6*Math.sin(e*.045)+.4*Math.sin(e*.11+1.3);return V(.5+.5*t,0,1)}function $x(){const e=oC(),t=.55*Math.sin(e*.021)+.3*Math.sin(e*.057+2)+.15*Math.sin(e*.13+.7);return ee.penteMin+(ee.penteMax-ee.penteMin)*V(.5+.5*t,0,1)}function YR(){if(l.bouOnde>=0&&l.bouOnde<ee.ondeImplo)return;const e=rC(),t=V((l.bouVit-1)/(ee.vit-1),0,1),n=ee.pluie*GR*l.bouFond*(.2+.8*e)*(.6+.4*t),o=Math.floor(n)+(Math.random()<n%1?1:0),r=Math.max(1,l.currentSpeed*l.slowMul),s=$x(),{width:i,height:a}=l;for(let c=0;c<o;c++){if(l.bouParts.length>=eC)return;const u=r*(2.2+e*2.4+Math.random()*1.6),f=30+(Math.random()*30|0),d=u*f;l.bouParts.push({k:"trait",x:Math.random()*(i+d),y:-30+Math.random()*(a+60),vx:-u,vy:u*(s+(Math.random()-.5)*.12),life:f,max:f,s:14+Math.random()*46+e*50,a:.1+Math.random()*.22,rouge:Math.random()<.25})}}function XR(){const e=l.currentSpeed*l.slowMul,t=$x();for(const n of l.bouParts){if(n.life--,n.k==="trait"){n.vy+=(-n.vx*t-n.vy)*.08,n.x+=n.vx,n.y+=n.vy,(n.x+n.s<0||n.y>l.height+40||n.y<-60)&&(n.life=0);continue}if(n.k==="etincelle"){n.x+=n.vx,n.y+=n.vy,n.vx*=.86,n.vy*=.86;continue}const o=n.k==="braise"?.85:.7;n.x+=n.vx-e*o,n.y+=n.vy,n.vx*=.93,n.vy*=.93,n.vy-=n.k==="braise"?.02:.012}l.bouParts=l.bouParts.filter(n=>n.life>0)}function Ix(e,t,n){for(let o=0;o<n;o++){if(l.bouTroph.filter(r=>!r.lache).length>=ee.trophMax)return;l.bouTroph.push({x:e,y:t,a:Math.atan2(t-l.birdY,e-l.birdX)+(Math.random()-.5)*.8,r:ee.r*(1.25+Math.random()*.5),va:(Math.random()<.82?1:-1)*(.025+Math.random()*.03),rot:Math.random()*6.2832,om:(Math.random()-.5)*.2,s:1.8+Math.random()*2,forme:Math.random()*3|0,chaud:1,lache:!1,vx:0,vy:0,life:tC})}}function KR(){return l.bouTroph.filter(e=>!e.lache)}function qx(e){for(const t of l.bouTroph){if(t.lache)continue;const n=Math.atan2(t.y-l.birdY,t.x-l.birdX),o=e*(3.5+Math.random()*4);t.lache=!0,t.vx=Math.cos(n)*o,t.vy=Math.sin(n)*o,t.om*=3,t.chaud=Math.max(t.chaud,e),t.life=tC}}function ZR(){const e=l.currentSpeed*l.slowMul;for(const t of l.bouTroph){if(t.rot+=t.om,t.lache){t.x+=t.vx-e*.5,t.y+=t.vy,t.vx*=.96,t.vy*=.96,t.chaud=Math.max(0,t.chaud-.025),t.life--;continue}t.a+=t.va;const n=l.birdX+Math.cos(t.a)*t.r,o=l.birdY+Math.sin(t.a)*t.r*.9;t.x+=(n-t.x)*.14,t.y+=(o-t.y)*.14,t.chaud=Math.max(.28,t.chaud-.02)}l.bouTroph=l.bouTroph.filter(t=>!t.lache||t.life>0)}function eF(){const e=JR();l.bouVit+=(e-l.bouVit)*.15,Math.abs(e-l.bouVit)<.002&&(l.bouVit=e),l.bouOn&&(HR(),YR()),XR(),ZR();for(const n of l.bouChocs)n.t++;l.bouChocs=l.bouChocs.filter(n=>n.t<VR);const t=l.bouOn?1:0;l.bouFond+=(t-l.bouFond)*(l.bouOn?.08:.05),l.bouFond<.002&&(l.bouFond=0),l.bouOnde>=0&&++l.bouOnde>ee.ondeImplo+ee.ondeExplo&&(l.bouOnde=-1),l.bouPop>=0&&++l.bouPop>nC&&(l.bouPop=-1)}function tF(){l.bouParts=[],l.bouTroph=[],l.bouChocs=[],l.bouVit=1,l.bouFond=0,l.bouOnde=-1,l.bouPop=-1}const nF=(e,t,n)=>[e[0]+(t[0]-e[0])*n,e[1]+(t[1]-e[1])*n,e[2]+(t[2]-e[2])*n],Ll=(e,t=1)=>`rgba(${Math.round(e[0])},${Math.round(e[1])},${Math.round(e[2])},${Math.max(0,Math.min(1,t))})`;function bi(e){const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}const _x=e=>Math.max(0,Math.min(1,e)),M1=(e,t)=>(e%t+t)%t,w1=[228,233,246],oF=[174,185,224],rF=[185,166,204],ds=375,sF=[.05,.15],Tg={retard:30,duree:300},qa={alea:zo(Rt.graine),presence:0,eclairs:[],calme:1/0,traits:[]};function iF(e){return bi((e-.3)/.6)}function rd(){return qa.presence*Rt.charge}function aF(e,t){return e<0?0:e<t.monte?bi((e+1)/(t.monte+1)):Math.exp(-(e-t.monte)/t.tau)}function kh(e,t){let n=0;for(const o of e.eclats)(!t||t(o))&&(n+=o.a*aF(e.age-o.d,o));return n}function nm(e){e.fin=0;for(const t of e.eclats)e.fin=Math.max(e.fin,t.d+t.monte+t.tau*7);return e}function K3(e){let t=0;for(const n of e.eclats)t=Math.max(t,n.a);return e.eclats=[{d:0,a:t*.45,monte:14,tau:28}],e.canal=null,e.age=Math.max(e.age,0),nm(e)}function cF(e,t){const n=ds*.27,o=ds*(t?.82:.68),r=[],s=(i,a,c,u,f,d)=>{let h=i,p=a,m=c,g=f;const y=[[h,p]];for(;p<o&&g>0;){m=Math.max(-.9,Math.min(.9,m+(e()-.5)*.3)),u===0&&(m*=.97);const b=Math.max(-1.35,Math.min(1.35,m+(e()-.5)*1.5)),M=2.5+e()*6.5;if(h+=Math.sin(b)*M,p+=Math.cos(b)*M,g-=M,y.push([h,p]),u<2&&p<o-25&&e()<(u?.035:.075)){const x=e()<.5?-1:1,A=(u?25:45)+e()*(u?40:110);s(h,p,m+x*(.45+e()*.6),u+1,A,d*.5)}}r.push({pts:y,niveau:u,epais:d})};return s(0,n,(e()-.5)*.6,0,1/0,1),{brins:r,y0:n,y1:o}}function lF(e,t,n,o){const r=n==="trait",s={sorte:n,age:r?-6:0,x:t*(.1+.8*e()),y:ds*.3,r:150+e()*110,dx:0,eclats:[],fin:0,prof:1,canal:null,defile0:o};!r&&e()<.3&&(s.dx=(e()<.5?-1:1)*(90+e()*170)),r&&(s.prof=e()<.45?0:1,s.canal=cF(e,s.prof),s.r*=s.prof?1.1:.85,s.eclats.push({d:-5,a:.1,monte:5,tau:1.2,meneur:!0}));const i=1+Math.floor(e()*Rt.eclats);let a=0;for(let c=0;c<i;c++){let u=c===0?1:.4+e()*.5;r||(u*=.5+e()*.4);let f=r?2.2+e()*2.5:4+e()*6;c>0&&e()<.2&&(f=9+e()*7);const d=r?0:1+Math.floor(e()*2);s.eclats.push({d:a,a:u,monte:d,tau:f,premier:c===0}),a+=d+(r?3+e()*5:5+e()*10)}if(r&&s.prof===0)for(const c of s.eclats)c.a*=.75;return nm(s)}function uF(e,t,n){const o={sorte:"loin",age:0,x:t*e(),y:ds*(.5+e()*.08),r:120+e()*140,dx:0,eclats:[],fin:0,prof:0,canal:null,defile0:n},r=1+Math.floor(e()*2);let s=0;for(let i=0;i<r;i++){const a={d:s,a:.25+e()*.2,monte:1+Math.floor(e()*3),tau:6+e()*8};o.eclats.push(a),s+=a.monte+6+e()*12}return nm(o)}function fF(e,t,n){const o={d:0,a:(.05+e()*.1)*(.4+.6*Rt.grondement),monte:3+Math.floor(e()*6),tau:12+e()*16};return nm({sorte:"echo",age:Math.min(0,t.age)-15-Math.floor(e()*110),x:t.x+(e()-.5)*440*(n/667),y:ds*.2,r:200+e()*120,dx:0,eclats:[o],fin:0,prof:1,canal:null,defile0:t.defile0})}function dF(e,t,n,o=!1){const r=qa;r.presence=iF(e);for(const d of r.eclairs)d.age++;r.eclairs.length&&(r.eclairs=r.eclairs.filter(d=>d.age<=d.fin));for(let d=0;d<r.traits.length;d++)r.traits[d]++;r.traits.length&&(r.traits=r.traits.filter(d=>d<Tg.retard+Tg.duree)),r.calme++;const s=r.presence;if(s<=0)return;const i=r.alea,a=te(),c=i(),u=i(),f=i();if(!o&&c<Rt.lointains/3600*s){const d=uF(i,t,n);r.eclairs.push(a?K3(d):d)}if(!o&&r.calme>Rt.ecart&&u<Rt.eclairs/3600*s*s*1.6){const d=lF(i,t,f<Rt.traits?"trait":"nuage",n);if(r.calme=0,d.sorte==="trait"&&r.traits.push(Math.min(0,d.age)),a)r.eclairs.push(K3(d));else{r.eclairs.push(d);const h=Math.round(Rt.grondement*5);for(let p=0;p<h;p++)r.eclairs.push(fF(i,d,t))}}}function hF(){let e=0;for(const t of qa.traits){const n=(t-Tg.retard)/60;n>0&&(e+=.6*bi(n/.8)*(1-bi((n-1.5)/3.5)))}return Rt.pluie*(.8*qa.presence+Math.min(1,e))}function pF(){return qa.eclairs.length>0}function mF(e,t){const n=[];if(e<=0)return n;for(const o of qa.eclairs){const r=kh(o)*Rt.force*e;if(r<.002)continue;const s=o.x+o.dx*t*bi(o.age/Math.max(1,o.fin*.6));n.push({e:o,lum:r,x:s,y:o.y*t})}return n}function gF(e){let t=0;for(const n of e)n.e.sorte!=="echo"&&(t+=n.lum);return Math.min(1,t*.9)}const Ox=[{periode:1800,base:.24,bosse:.06,vit:.06,vent:4,graine:311,part:.7},{periode:2400,base:.33,bosse:.08,vit:.12,vent:9,graine:523,part:.92}];function yF(e){return 1-Ox.reduce((t,n)=>t*(1-Math.min(1,e*n.part)),1)}const qc=3;function bF(e,t,n){const o=zo(e),r=Math.max(1,Math.round(t/n)),s=t/r,i=Math.ceil(ds/n)+2,a=new Float32Array(r*i);for(let c=0;c<a.length;c++)a[c]=o();return(c,u)=>{const f=c/s,d=u/n,h=Math.floor(f),p=Math.max(0,Math.min(i-2,Math.floor(d))),m=f-h,g=_x(d-p),y=m*m*(3-2*m),b=g*g*(3-2*g),M=M1(h,r),x=M1(h+1,r),A=a[p*r+M]+(a[p*r+x]-a[p*r+M])*y,w=a[(p+1)*r+M]+(a[(p+1)*r+x]-a[(p+1)*r+M])*y;return A+(w-A)*b}}function g2(e,t,n,o){const r=[];let s=1,i=0;for(let a=0;a<o;a++)r.push([bF(e+a*97,t,n/Math.pow(2,a)),s]),i+=s,s*=.5;return(a,c)=>{let u=0;for(const[f,d]of r)u+=f(a,c)*d;return _x((u/i-.5)*2.4+.5)}}function xF(e,t,n,o){const r=t.corps(n,o),s=t.detail(n,o),i=ds*(e.base+e.bosse*(t.bord(n,0)-.5)*2)+(s-.5)*34+(r-.5)*26,a=(i-o)/34,c=bi(a)*Math.min(1,.45+.75*r),u=1-bi((i-o)/120),f=bi(a*1.4)*(.2+.8*Math.pow(s,1.3))*(.4+.6*r)*(.5+.9*u);return{d:c,l:Math.min(1,f)}}function vF(e){return{corps:g2(e.graine,e.periode,260,5),detail:g2(e.graine+7,e.periode,70,4),bord:g2(e.graine+13,e.periode,340,3)}}let Vd=null,Z3=!1;function MF(){if(Vd||Z3)return Vd;const e=[];for(const t of Ox){const n=Math.ceil(ds*(t.base+t.bosse+.12)),o=Math.ceil(t.periode/qc),r=Math.ceil(n/qc),s=()=>{const d=document.createElement("canvas");d.width=o,d.height=r;const h=d.getContext("2d");return h?[d,h]:null},i=s(),a=s();if(!i||!a)return Z3=!0,null;const c=i[1].createImageData(o,r),u=a[1].createImageData(o,r),f=vF(t);for(let d=0;d<r;d++)for(let h=0;h<o;h++){const{d:p,l:m}=xF(t,f,h*qc,d*qc),g=(d*o+h)*4;c.data[g+3]=Math.round(255*p),u.data[g+3]=Math.round(255*m)}i[1].putImageData(c,0,0),a[1].putImageData(u,0,0),e.push({sombre:i[0],clair:a[0],haut:n})}return Vd=e,Vd}let hc=null;function sC(e,t){if(hc&&hc.W===e&&hc.H===t)return hc;const n=()=>{const a=document.createElement("canvas");a.width=Math.ceil(e/qc),a.height=Math.ceil(t/qc);const c=a.getContext("2d");return c?[a,c]:null},o=n(),r=n(),s=n(),i=n();return!o||!r||!s||!i?null:(hc={W:e,H:t,a:o[0],ax:o[1],b:r[0],bx:r[1],c:s[0],cx:s[1],d:i[0],dx:i[1]},hc)}function iC(e,t){return e?{x0:Math.min(e.x0,t.x0),y0:Math.min(e.y0,t.y0),x1:Math.max(e.x1,t.x1),y1:Math.max(e.y1,t.y1)}:t}function aC(e,t,n,o,r,s=1){const i=t.width/n,a=t.height/o,c=Math.max(0,Math.floor(r.x0*i)-1),u=Math.max(0,Math.floor(r.y0*a)-1),f=Math.min(t.width,Math.ceil(r.x1*i)+1),d=Math.min(t.height,Math.ceil(r.y1*a)+1);f<=c||d<=u||(e.save(),e.globalCompositeOperation="screen",e.globalAlpha=s,e.drawImage(t,c,u,f-c,d-u,c/i,u/a,(f-c)/i,(d-u)/a),e.restore())}let e5=[];function wF(e,t,n){const o=Ll(n),r=e5[e];if(r&&r.cle===o)return r.toile;const s=r?.toile??document.createElement("canvas");s.width=t.width,s.height=t.height;const i=s.getContext("2d");return i?(i.drawImage(t,0,0),lC(i,t.width,t.height,n),e5[e]={cle:o,toile:s},s):null}let t5=null,Lu=null,Jd=0;const AF=.5/255;function Dg(e,t,n,o,r,s){if(!o.length)return;const i=sC(t,n);if(i){if(t5!==o){t5=o,Lu=null,Jd=0;const a=i.cx;a.setTransform(1,0,0,1,0,0),a.globalCompositeOperation="source-over",a.fillStyle="#000",a.fillRect(0,0,i.c.width,i.c.height),a.globalCompositeOperation="screen";for(const{e:c,lum:u,x:f,y:d}of o){const h=c.sorte==="loin",p=u*(h?.75:c.sorte==="echo"?.5:.55);if(p<.003)continue;const m=h?rF:oF;Jd=Math.min(1,Jd+p*Math.max(...m)/255);const g=c.r*r*(h?1.3:1.7),y=d+(h?0:40*r),b=g*(h?.5:.8);Lu=iC(Lu,{x0:f-g,y0:y-b,x1:f+g,y1:y+b}),a.setTransform(i.c.width/t,0,0,i.c.height/n,0,0),a.translate(f,y),a.scale(1,h?.5:.8);const M=a.createRadialGradient(0,0,0,0,0,g);for(let x=0;x<=6;x++)M.addColorStop(x/6,Ll(m,p*Math.pow(1-x/6,2)));a.fillStyle=M,a.fillRect(-g,-g,2*g,2*g)}}Lu&&Jd*s>=AF&&aC(e,i.c,t,n,Lu,s)}}function CF(e,t,n,o,r,s,i,a){e.setTransform(1,0,0,1,0,0),e.globalCompositeOperation="source-over",e.globalAlpha=1,e.clearRect(0,0,e.canvas.width,e.canvas.height),cC(e,t,n,o,r,s,i,a)}function cC(e,t,n,o,r,s,i,a){e.setTransform(e.canvas.width/t,0,0,e.canvas.height/n,0,0);for(let c=-M1(i,r);c<t;c+=r)e.drawImage(o,c,a,r,s);e.setTransform(1,0,0,1,0,0)}function lC(e,t,n,o){e.globalCompositeOperation="source-in",e.fillStyle=Ll(o),e.fillRect(0,0,t,n),e.globalCompositeOperation="source-over"}function kF(e,t,n,o,r,s,i,a){if(s<=.005)return;const c=MF(),u=sC(t,n);if(!c||!u)return;const f=n/ds,d=-(1-qa.presence)*n*.4;let h=null;const p=u.ax;for(const{e:y,lum:b,x:M,y:x}of o){if(y.sorte==="loin")continue;const A=b*(y.sorte==="echo"?.8:1);if(A<.003)continue;h||(p.setTransform(1,0,0,1,0,0),p.globalCompositeOperation="source-over",p.clearRect(0,0,u.a.width,u.a.height),p.setTransform(u.a.width/t,0,0,u.a.height/n,0,0),p.globalCompositeOperation="lighter");const w=x+d*.6,C=y.r*f;h=iC(h,{x0:M-C,y0:w-C,x1:M+C,y1:w+C});const E=p.createRadialGradient(M,w,0,M,w,C);for(let L=0;L<=6;L++)E.addColorStop(L/6,`rgba(255,255,255,${Math.min(1,A*Math.pow(1-L/6,1.6))})`);p.fillStyle=E,p.fillRect(M-C,w-C,2*C,2*C)}const m=d+Math.max(...c.map(y=>y.haut))*f;h&&(h={x0:Math.max(0,h.x0),y0:Math.max(0,h.y0),x1:Math.min(t,h.x1),y1:Math.min(n,m,h.y1)}),h&&(h.x1<=h.x0||h.y1<=h.y0)&&(h=null);const g=u.dx;h&&(g.setTransform(1,0,0,1,0,0),g.globalCompositeOperation="source-over",g.globalAlpha=1,g.fillStyle="#000",g.fillRect(0,0,u.d.width,u.d.height)),Ox.forEach((y,b)=>{const M=c[b],x=y.periode*f,A=y.vit*i+y.vent*a*f/60,w=wF(b,M.sombre,r);if(w){e.save(),e.globalAlpha=s*y.part;for(let E=-M1(A,x);E<t;E+=x)e.drawImage(w,E,d,x,M.haut*f);e.restore()}if(!h)return;b>0&&(g.globalCompositeOperation="source-over",g.globalAlpha=s*y.part,cC(g,t,n,M.sombre,x,M.haut*f,A,d),g.globalAlpha=1),CF(u.bx,t,n,M.clair,x,M.haut*f,A,d);const C=u.bx;C.globalCompositeOperation="source-in",C.drawImage(u.a,0,0),lC(C,u.b.width,u.b.height,w1),g.globalCompositeOperation="screen",g.drawImage(u.b,0,0),g.globalCompositeOperation="source-over"}),h&&aC(e,u.d,t,n,h)}function LF(e){const t=kh(e,n=>!!n.meneur);return{tronc:Math.min(1,1.5*kh(e,n=>!n.meneur)+3*t),branches:Math.min(1,1.3*kh(e,n=>!!n.premier)+3*t),avance:e.age<0?_x((e.age+5)/5):1}}const uC=[[9,.05],[4,.13],[1.5,.9]];function fC(e,t,n,o,r,s,i){e.lineCap="round",e.lineJoin="round";for(const[a,c]of uC)for(const u of n){const f=o(u);if(f<.01)continue;const d=e.createLinearGradient(0,t.y0,0,t.y0+45);d.addColorStop(0,Ll(r,0)),d.addColorStop(1,Ll(r,c*f)),e.strokeStyle=d,e.lineWidth=Math.max(.5,a*u.epais*s);const h=u.pts,p=u.niveau?4:1,m=Math.ceil(h.length/p);for(let g=0;g<p;g++){e.globalAlpha=1-g/p*.85,e.beginPath();let y=!1;for(let b=g*m;b<=Math.min(h.length-1,(g+1)*m);b++){const[M,x]=h[b];if(x>i)break;y?e.lineTo(M,x):(e.moveTo(M,x),y=!0)}e.stroke()}}}let n5=new WeakMap;function o5(e,t,n,o,r){if(!t.length)return null;let s=1/0,i=1/0,a=-1/0,c=-1/0,u=0;for(const p of t){u=Math.max(u,p.epais);for(const[m,g]of p.pts)s=Math.min(s,m),i=Math.min(i,g),a=Math.max(a,m),c=Math.max(c,g)}const f=uC[0][0]*u*o/2+2;s=Math.floor((s-f)*r)/r,i=Math.floor((i-f)*r)/r;const d=document.createElement("canvas");d.width=Math.max(1,Math.ceil((a+f-s)*r)),d.height=Math.max(1,Math.ceil((c+f-i)*r));const h=d.getContext("2d");return h?(h.setTransform(r,0,0,r,-s*r,-i*r),fC(h,e,t,()=>1,n,o,e.y1),{toile:d,x0:s,y0:i,k:r}):null}function dC(e,t,n,o,r,s,i){const a=Math.min(1,Rt.force/.6)*i;if(a<=0)return;const c=typeof e.getTransform=="function"?e.getTransform():null,u=c?Math.hypot(c.a,c.b):0;for(const{e:f}of t){if(f.prof!==o||!f.canal)continue;const d=LF(f),h=d.tronc*a,p=d.branches*a;if(h<.01)continue;const m=f.canal,g=o===0?.7:1,y=o===0?nF(w1,r,.25):w1;if(e.save(),e.translate(f.x-(s-f.defile0)*sF[o],0),e.scale(n,n),d.avance<1||!(u>0)){const b=m.y0+(m.y1-m.y0)*d.avance;fC(e,m,m.brins,M=>M.niveau===0?h:p,y,g,b)}else{const b=u*n,M=`${Ll(y)}|${b}|${g}`;let x=n5.get(f);(!x||x.cle!==M)&&(x={cle:M,tronc:o5(m,m.brins.filter(w=>w.niveau===0),y,g,b),branches:o5(m,m.brins.filter(w=>w.niveau!==0),y,g,b)},n5.set(f,x));const A=e.getTransform();e.setTransform(1,0,0,1,0,0);for(const[w,C]of[[x.branches,p],[x.tronc,h]])!w||C<.01||(e.globalAlpha=C,e.drawImage(w.toile,Math.round(A.e+A.a*w.x0),Math.round(A.f+A.d*w.y0)))}e.restore()}}const A1={actif:!1};function hC(){return A1.actif&&l.lives<=1}const Eu=.17,y2=.43,Fs=.83,C0=e=>Math.max(0,Math.min(1,e)),xt=e=>{const t=C0(e);return t*t*(3-2*t)},r5=e=>{const t=C0(e);return t<.5?4*t*t*t:1-(-2*t+2)**3/2};function EF(e){const t=xt(e/Eu),n=C0((e-Eu)/(Fs-Eu)),o=.8*xt((e-Eu)/(y2-Eu))+.2*xt((e-Fs)/((1-Fs)*.7)),r=1-xt((e-Fs)/((1-Fs)*.6)),s=C0((e-y2)/(Fs-y2)),i=C0((e-Fs)/(1-Fs)),c=-.3*t*(1-r5(n*3))+3*Math.PI*r5(n),u=t*(1-o),f=1-.1*o*(1-s);return{tasse:t,tour:n,repli:o,yeux:r,saut:s,rond:i,bond:5*Math.sin(Math.PI*s),rot:c,sx:(1+.16*u)*f,sy:(1-.24*u)*f}}function Ux(e,t,n,o=0){const r=(m,g)=>m+(g-m)*t,s=r(-3,0),i=r(14,n),a=r(10,n),c=(m,g,y,b)=>[r(m,y),r(g,b)],u=c(-2,3,-.5*n,n),f=c(-9,2+o*.5,-.92*n,.38*n),d=c(-13,o,-1.02*n,0),h=c(-9,-2+o*.5,-.92*n,-.38*n),p=c(-2,-3,-.5*n,-n);e.beginPath(),e.moveTo(s,-a),e.ellipse(s,0,i,a,0,-Math.PI/2,Math.PI/2),e.quadraticCurveTo(u[0],u[1],f[0],f[1]),e.quadraticCurveTo(d[0],d[1],h[0],h[1]),e.quadraticCurveTo(p[0],p[1],s,-a),e.closePath()}function SF(e,t,n,o,r,s){if(r<=0||r>=1||te())return;const i=6*r*(1-r),a=Math.sin(Math.PI*r),c=13-5.5*xt(r);e.save(),e.strokeStyle=et,e.lineCap="round",e.lineWidth=.8;for(let u=0;u<3;u++){const f=o+u*2*Math.PI/3,d=(.25+.5*i)*(1-.18*u),h=c+u*1.3,p=5;for(let m=0;m<p;m++){e.globalAlpha=.34*a*(1-m/p),e.beginPath();const g=f-s*d*(m+1)/p,y=f-s*d*m/p;e.arc(t,n,h,Math.min(g,y),Math.max(g,y)),e.stroke()}}e.restore()}const j=dr,To=26,Vt=To,ns=j.detache+j.elan,_c=j.hisse+j.coups*j.coup,Di=_c+j.pose,pC=Di+j.formation,Ko=pC+j.tient,mC=Ko+j.retrait,ol=mC,sa=ol+j.fane,oi={mue:Di,mueFin:pC,lache:Ko,retraitFin:mC,vol:Ko+j.reprise,feuille:sa,fin:sa+j.feuille},PF=(()=>{const e=Array.from({length:j.coups},(o,r)=>r===0?.55:r===j.coups-1?.8:1),t=e.reduce((o,r)=>o+r,0),n=[0];return e.forEach((o,r)=>n.push(n[r]+o/t)),n})(),ye=(e,t)=>e[t];function TF(e,t,n,o,r){const s=1-r,i=s*s*s,a=3*s*s*r,c=3*s*r*r,u=r*r*r;return[i*e[0]+a*t[0]+c*n[0]+u*o[0],i*e[1]+a*t[1]+c*n[1]+u*o[1]]}function gC(e,t){const n=Math.max(0,e)/t;if(n>=1)return null;const o=Math.sqrt(n),r=2*Math.PI*j.vaEtVient*n;return{dx:j.balance*Math.sin(r)*o,dy:j.chute*Math.pow(n,1.3),rot:j.incline*Math.cos(r)*o,a:n<.5?1:1-xt((n-.5)/.5),u:n}}const DF=e=>xt((e-Di)/j.efface);function BF(e){return e<Ko||e>=oi.vol?0:-3*Math.sin(Math.PI*(e-Ko)/j.reprise)}function s5(e,t,n,o,r,s){return{t:j.detache-1,e:s/j.cadreRef,x0:e,y0:t,large0:n,xBille:V(o,40,Math.max(40,r-40)),x:e,y:t,vx:0,vy:0,rot:0,vise:0,tire:0,sx:1,sy:1,largeur:n,a:1,terni:0,relais:-1,bx:o,by:s+60,bvx:0,bvy:0,vuX:o,vuY:s+60,tension:0,tensionAvant:0,vib:0,qx:new Float32Array(Vt),qy:new Float32Array(Vt),qxAvant:new Float32Array(Vt),qyAvant:new Float32Array(Vt),nee:!1,chute:null,glisse:0}}function yC(e,t){const n=j.queue*e,o=j.masse*j.pesanteur*e,r=o/j.raideur,s=t/2-n-j.pointe-o/j.raideurQueue-r;return{L:n,poids:o,bas0:t-j.tenue*e,haut:s}}function RF(e,t,n,o){const{poids:r,bas0:s,haut:i}=yC(e.e,o),a=r/j.raideur,c=C=>{const E=PF[C];return{x:e.xBille+(n/3-e.xBille)*E,y:s+a+(i-s)*E}};if(t<j.hisse)return{x:e.xBille,y:s,k:j.raideur,ecrase:0,effort:0};if(t>=_c){const C=t>=ol?i+j.descend*xt((t-ol)/j.fane):i;return{x:n/3,y:C,k:j.raideur,ecrase:0,effort:0}}const u=Math.min(j.coups-1,Math.floor((t-j.hisse)/j.coup)),f=(t-j.hisse-u*j.coup)/j.coup,d=c(u),h=c(u+1),p=C=>C>0&&C<j.coups?j.cede*e.e:0,m=d.y+p(u),g=j.creux*e.e,y=h.y-j.depasse*e.e;let b,M,x,A=0,w=0;if(f<.2)A=xt(f/.2),b=m+g*A,M=d.x,x=j.raideur*.85;else if(f<.74){const C=(f-.2)/.54;w=Math.sin(Math.PI*C),A=1-xt(C/.3);const E=xt(C);b=m+g+(y-m-g)*E,M=d.x+(h.x-d.x)*E,x=j.raideur*1.5}else b=y+(h.y+p(u+1)-y)*xt((f-.74)/.26),M=h.x,x=j.raideur*.8;return{x:M,y:b-r/x,k:x,ecrase:A,effort:w}}function FF(e,t,n,o){const{L:r,poids:s}=yC(e.e,n),i=t>=j.accroche&&t<Ko;e.tension=0;for(let a=0;a<4;a++){let u=o.k*(o.x-e.x)-j.freinCoeur*e.vx,f=o.k*(o.y-e.y)-j.freinCoeur*e.vy;if(i&&t<Di){const d=e.bx-(e.x-Math.sin(e.rot)*j.pointe*e.sy),h=e.by-(e.y+Math.cos(e.rot)*j.pointe*e.sy),p=Math.hypot(d,h)||1,m=d/p,g=h/p,y=(e.bvx-e.vx)*m+(e.bvy-e.vy)*g,b=p>r?Math.max(0,j.raideurQueue*(p-r)+j.freinQueue*y):0;u+=b*m,f+=b*g,e.tension=b,e.bvx=(e.bvx-b*m/j.masse*.25)*j.freinBalance,e.bvy=(e.bvy+(-(b*g)/j.masse+j.pesanteur*e.e)*.25)*.9994,e.bx+=e.bvx*.25,e.by+=e.bvy*.25}else i&&(f+=s,e.tension=s);e.vx+=u*.25,e.vy+=f*.25,e.x+=e.vx*.25,e.y+=e.vy*.25,e.y>n-14&&(e.y=n-14,e.vy=Math.min(0,e.vy)),e.y<14&&(e.y=14,e.vy=Math.max(0,e.vy))}}function $F(e,t){return e<j.arret?t*xt((e-ns)/(j.arret-ns)):e<Ko?t-7:Math.max(.01,(t-7)*(1-xt((e-Ko)/j.retrait)))}function IF(e,t,n,o,r,s){if(t<j.accroche||t>=Ko)return null;if(t<Di){const i=r-e.vuX,a=s-e.vuY,c=Math.hypot(i,a)||1;return[e.vuX+i/c*5,e.vuY+a/c*5]}return[n/3,o/2-5-3*xt((t-Di)/j.formation)]}function qF(e,t,n,o,r,s){if(t<ns)return;const{qx:i,qy:a,qxAvant:c,qyAvant:u}=e;e.nee||(i.fill(r),c.fill(r),a.fill(s),u.fill(s),e.nee=!0);const f=j.queue*e.e,d=$F(t,f)/(Vt-1),h=IF(e,t,n,o,r,s);for(let p=1;p<Vt;p++){const m=(ye(i,p)-ye(c,p))*.985,g=(ye(a,p)-ye(u,p))*.985;c[p]=ye(i,p),u[p]=ye(a,p),i[p]=ye(i,p)+m,a[p]=ye(a,p)+g+.12}if(t>=j.arret-4&&t<j.accroche){const p=e.xBille+10*Math.sin(t/7),m=Math.max(s+f*.82,o+14*e.e);for(let g=Vt-7;g<Vt;g++){const y=(g-(Vt-8))/7;i[g]=ye(i,g)+V((p-ye(i,g))*.05,-3,3)*y,a[g]=ye(a,g)+V((m-ye(a,g))*.05,-3,3)*y}}if(i[0]=r,a[0]=s,h)i[Vt-1]=h[0],a[Vt-1]=h[1];else for(let p=1;p<Vt-1;p++)i[p]=ye(i,p)+(ye(i,p-1)+ye(i,p+1)-2*ye(i,p))*.3,a[p]=ye(a,p)+(ye(a,p-1)+ye(a,p+1)-2*ye(a,p))*.3;for(let p=0;p<24;p++)for(let m=0;m<Vt-1;m++){const g=ye(i,m+1)-ye(i,m),y=ye(a,m+1)-ye(a,m),b=Math.hypot(g,y)||1e-4,M=m===0?0:1,x=m+1===Vt-1&&h?0:1,A=M+x;if(!A)continue;const w=(b-d)/b/A;i[m]=ye(i,m)+g*w*M,a[m]=ye(a,m)+y*w*M,i[m+1]=ye(i,m+1)-g*w*x,a[m+1]=ye(a,m+1)-y*w*x}if(!(t<Ko))for(let p=1;p<Vt;p++){const m=ye(i,p)-ye(i,p-1),g=ye(a,p)-ye(a,p-1),y=Math.hypot(m,g)||1e-4;y<=d||(i[p]=ye(i,p-1)+m/y*d,a[p]=ye(a,p-1)+g/y*d)}}function i5(e,t,n){const o=V((t-ns)/(j.arret-ns),0,1),r=n-j.tenue*e.e;return TF([e.x0,e.y0-6*j.gonfle],[e.x0-20,e.y0+110*e.e],[e.xBille+40,r-110*e.e],[e.xBille,r],1-(1-o**1.8)**2.2)}function bC(e,t,n){e.t++;const o=e.t;let r=0,s=0;o===j.accroche&&(e.bx=ye(e.qx,Vt-1),e.by=ye(e.qy,Vt-1),e.bvx=0,e.bvy=3*e.e);let i=null;if(o<ns){const g=xt((o-j.detache)/j.elan);e.y=e.y0-6*j.gonfle*g,e.largeur=e.large0*(1+j.gonfle*g)}else if(o<j.arret-6){const[g,y]=i5(e,o,n),[b,M]=i5(e,o-1,n);e.vx=g-b,e.vy=y-M,e.x=g,e.y=y,e.vise=V(Math.atan2(e.vx,Math.max(.01,e.vy))*-.6,-.5,.5);const x=e.large0*(1+j.gonfle);e.largeur=x+(j.largeur-x)*xt((o-ns)/(j.arret-ns))}else if(o<sa){const g=RF(e,o,t,n);r=g.ecrase,s=g.effort,FF(e,o,n,g),e.largeur=j.largeur}else e.chute??={x:e.x,y:e.y,rot:e.rot},i=gC(o-sa,j.feuille),e.x=e.chute.x+(i?.dx??0)-e.glisse,e.y=e.chute.y+(i?.dy??0),e.a=i?.a??0;const a=j.masse*j.pesanteur*e.e,c=o>=j.accroche&&o<Ko,u=c?V((e.tension/a-1)*.12,-.1,.2):0;e.tire+=(u-e.tire)*.35;const f=xt((o-ol)/j.fane);e.sy=(1+e.tire+.16*s-.14*r)*(1+.04*s),e.sx=(1-.6*e.tire-.1*s+.14*r)*(1+.08*s)*(1-.1*f),o>=ol&&o<sa&&(e.largeur=j.largeur*(1-.12*f));const d=V((o-j.hisse)/(_c-j.hisse),0,1)*j.coute;if(o<ol?e.terni=d:o<sa?e.terni=d+(.7-d)*f:e.terni=.7+.3*(i?.u??1),e.nee&&o>=j.arret-6&&o<sa){const g=-Math.atan2(ye(e.qx,4)-ye(e.qx,0),Math.max(1,ye(e.qy,4)-ye(e.qy,0)))*.7;e.vise+=(V(g,-.32,.32)-e.vise)*.2}e.rot=e.chute?e.chute.rot+(i?.rot??0):e.vise+j.penche*f;const h=o>=_c?xt((o-_c)/(Di-_c)):0;e.vuX=e.bx+(t/3-e.bx)*h,e.vuY=e.by+(n/2-e.by)*h;const p=e.largeur/j.largeur;qF(e,o,t,n,e.x-Math.sin(e.rot)*j.pointe*e.sy*p,e.y+Math.cos(e.rot)*j.pointe*e.sy*p);const m=Math.abs(e.tension-e.tensionAvant)/e.e;e.tensionAvant=e.tension,e.vib=c?Math.max(e.vib*.92,Math.min(3.5,m*.9)):e.vib*.8,e.relais<0&&o>=ns&&e.y>=j.largeur*.75&&(e.relais=o)}function _F(e,t,n){return e.t<Di?[e.vuX,e.vuY]:[t/3,n/2+BF(e.t)]}const gt=dr;function Bg(e,t,n){return Math.max(t,Math.min(n,e))}function Rg(e){const t=Bg(e,0,1);return t*t*(3-2*t)}function a5(e,t,n,o,r){const s=1-r,i=s*s*s,a=3*s*s*r,c=3*s*r*r,u=r*r*r;return[i*e[0]+a*t[0]+c*n[0]+u*o[0],i*e[1]+a*t[1]+c*n[1]+u*o[1]]}const OF=gt.dessous-gt.detache-gt.elan;function b2(e,t,n,o){const r=Bg((e-gt.elan)/OF,0,1),s=r*r,i=[0,-6*gt.gonfle],a=[-20,110],c=[t+40,n-180],u=[t,n],[f,d]=a5(i,a,c,u,s),[h,p]=a5(i,a,c,u,Math.max(0,s-.03)),m=Bg(Math.atan2(f-h,Math.max(.01,d-p))*-.6,-.5,.5),g=1+gt.gonfle+(o-1-gt.gonfle)*Rg(r);return{dx:f,dy:d,rot:m,sx:g*(1-.08*r),sy:g*(1+.12*r),a:1,terni:0}}function UF(e,t,n,o){if(e<gt.elan){const m=Rg(e/gt.elan),g=1+gt.gonfle*m;return{dx:0,dy:-6*gt.gonfle*m,rot:0,sx:g,sy:g,a:1,terni:0}}const r=gt.flanche-gt.detache;if(e<r)return b2(e,t,n,o);const s=b2(r,t,n,o),i=b2(r-1,t,n,o),a=m=>(1-.85**m)/.15,c=gt.tombeDernier-gt.detache,u=Math.min(e,c)-r,f=Rg(u/(c-r)),d=(s.sx+s.sy)/2,h={dx:s.dx+(s.dx-i.dx)*a(u),dy:s.dy+(s.dy-i.dy)*a(u),rot:s.rot+gt.penche*f,sx:d*(1-.12*f)*(1-.1*f),sy:d*(1-.12*f),a:1,terni:.6*f};if(e<c)return h;const p=gC(e-c,gt.feuilleDernier);return p?{...h,dx:h.dx+p.dx,dy:h.dy+p.dy,rot:h.rot+p.rot,a:p.a,terni:.6+.4*p.u}:null}function NF(e){const t=l.porteur;if(!t)return null;const n=t.relais<0?0:(t.t-t.relais)/gt.relais;if(n>=1)return null;const o=t.largeur/e.large;return{dx:e.ox+t.x,dy:e.oy+t.y,rot:t.rot,sx:o*t.sx,sy:o*t.sy,a:1-n,terni:0}}function QF(e,t){if(te())return;const n=D("tawLives")?.querySelectorAll(".heart"),o=D("tawCanvas"),r=n?.[n.length-l.lives-1],s=r?.getBoundingClientRect();if(!o||!r||!s||!(s.width>0)){e||(l.porteur=s5(l.width-30,-20,gt.largeur,t,l.width,l.height));return}const i=o.getBoundingClientRect(),a=s.left+s.width/2,c=s.top+s.height/2,u=r.classList.contains("rare");l.sauveur={x:s.left,y:s.top,cx:i.left+t-a,cy:i.bottom+gt.sous-c,bas:i.bottom,porte:gt.largeur/s.width,ox:i.left-a,oy:i.top-c,large:s.width,age:0,dernier:e,...u?{rare:u}:{}},e||(l.porteur=s5(a-i.left,c-i.top,s.width,t,l.width,l.height))}let Pc=null;function jF(){const e=document.createElement("div");e.className="sauveur-cadre",e.setAttribute("aria-hidden","true");const t=document.createElement("span");t.className="g-lives coeur-sauveur";const n=document.createElement("span");return n.className="heart on",t.appendChild(n),e.appendChild(t),document.body.appendChild(e),e}function xC(e){return e.dernier?UF(e.age,e.cx,e.cy,e.porte):NF(e)}function vC(){const e=l.sauveur,t=e?xC(e):null;if(!e||!t){Pc?.remove(),Pc=null;return}Pc??=jF(),Pc.style.height=`${e.bas}px`;const n=Pc.firstElementChild,o=n.firstElementChild;o.classList.toggle("rare",e.rare===!0),o.style.filter=t.terni>0?`grayscale(${(.85*t.terni).toFixed(3)})`:"",n.style.left=`${e.x}px`,n.style.top=`${e.y}px`,n.style.opacity=t.a.toFixed(3),n.style.transform=`translate(${t.dx.toFixed(2)}px, ${t.dy.toFixed(2)}px) rotate(${t.rot.toFixed(4)}rad) scale(${t.sx.toFixed(3)}, ${t.sy.toFixed(3)})`}function GF(){const e=l.sauveur;e&&(e.age++,xC(e)||(l.sauveur=null));const t=l.porteur;t&&(l.dlLock||bC(t,l.width,l.height),t.t>oi.feuille&&(t.glisse+=f1.derive*l.currentSpeed*l.slowMul*l.tnScroll),t.t>=oi.fin&&(l.porteur=null)),(Pc||l.sauveur)&&vC()}function zF(){l.sauveur=null,l.porteur=null,vC()}const of=["flottant","porte","couloir","serie","bombe","retour","fenteRecule","gigogne","muette","carree","fenteFonce","carreeGigogne","carreeMuette"],c5=[{a:0,parts:{flottant:90.95,porte:9.05}},{a:14,parts:{flottant:77.43,couloir:13.52,porte:9.05}},{a:15,parts:{flottant:73.43,couloir:15.36,porte:10.21,serie:1}},{a:25,parts:{flottant:60.76,couloir:14.87,porte:9.93,serie:1,bombe:13.44}},{a:30,parts:{flottant:42.78,retour:19.53,couloir:14.38,porte:9.75,serie:1,bombe:12.56}},{a:45,parts:{flottant:33.89,retour:19.12,couloir:14.01,fenteRecule:10.44,porte:9.63,serie:1,bombe:11.91}},{a:60,parts:{flottant:27.3,retour:18.8,couloir:13.6,fenteRecule:8.4,porte:9.55,serie:1,bombe:11.11,gigogne:10.24}},{a:72,parts:{flottant:26.79,retour:17.98,couloir:13.31,fenteRecule:7.86,porte:9.49,serie:1,bombe:10.56,gigogne:9.69,muette:3.32}},{a:85,parts:{flottant:26.28,retour:17.05,couloir:12.97,fenteRecule:7.26,porte:9.44,serie:1,bombe:9.95,gigogne:9.08,muette:3.31,carree:3.66}},{a:100,parts:{flottant:25.7,retour:16.12,couloir:12.62,fenteRecule:6.64,fenteFonce:3.77,porte:9.4,serie:1,bombe:9.32,gigogne:8.47,muette:3.31,carree:3.65}},{a:115,parts:{flottant:24.88,retour:14.76,couloir:12.11,fenteRecule:5.73,fenteFonce:3.76,porte:9.37,serie:1,bombe:8.42,gigogne:7.55,muette:3.3,carree:3.65,carreeGigogne:5.47}},{a:130,parts:{flottant:25.55,retour:13.08,couloir:11.49,fenteRecule:4.63,fenteFonce:3.61,porte:9.29,serie:.94,bombe:7.31,gigogne:6.44,muette:3.16,carree:3.5,carreeGigogne:5.32,carreeMuette:5.68}}];function VF(e){let t=c5[0]?.parts??{};for(const n of c5)e>=n.a&&(t=n.parts);return t}function JF(e,t){const n=of.reduce((r,s)=>r+(t[s]??0),0);let o=0;for(const r of of){const s=t[r]??0;if(r===e)return[o/n,(o+s)/n];o+=s}return[1,1]}function l5(e,t){const n=of.reduce((s,i)=>s+(t[i]??0),0);if(n<=0)return"flottant";let o=0,r="flottant";for(const s of of){const i=t[s]??0;if(!(i<=0)&&(o+=i/n,r=s,e<o))return s}return r}const x2=e=>e==="couloir"||e==="fenteRecule"||e==="fenteFonce",u5=e=>e==="porte"||e==="serie";function om(){return Math.max(l.currentSpeed,l.targetSpeed,.5)*l.bouVit}function MC(e){return Math.max(0,e-Tt)/2}function WF(e,t){return Math.max(0,e)*mi*mx.allure+MC(t)}function HF(e,t){return Math.max(0,e-MC(t))/(mi*mx.allure)}function YF(e){return e==="haut"?"bas":"haut"}function Fg(e){const t=1-Math.min(1,Math.max(0,e));return 1-t*t*t}function XF(e,t){const n=l.dernierFendu;if(l.dernierFendu=!1,t===null||l.couloirsPassed<tt.apres||n)return!1;l.dernierFendu=!0;const o=$e()<.5?"haut":"bas",r=t===1?Xn(tt.distMin,tt.distMax):Xn(tt.foncerMin,tt.foncerMax);return e.fente={etat:"attente",t:0,cote:o,dist:r,sens:t},!0}function KF(e,t){if(e.x-t.dist<=l.birdX+Tt+tt.gardeFonce)return!1;const n=e.x-t.dist-tt.libre;for(const o of l.obs){if(o===e||o.dead||o.t!=="couloir")continue;const r=o.w??ge;if(o.x<e.x&&o.x+r>n)return!1}return!0}function ZF(e,t){const n=e.x+(e.w??ge),o=e.cy??0;let r=1/0;for(const s of l.obs){if(s===e||s.dead||s.t!=="couloir"&&s.t!=="gate"||s.x<=e.x)continue;const i=s.x-n;r=Math.min(r,i-tt.libre);const a=(s.cy??0)-o;if(t.cote==="haut"?a>=0:a<=0)continue;const c=HF(Math.abs(a),(s.gap??0)/2);r=Math.min(r,i-2*Tt-c*om())}return r}function f5(e,t){return t.sens===-1&&!KF(e,t)&&(t.sens=1,t.dist=Xn(tt.distMin,tt.distMax)),t.sens===-1?!0:(t.dist=Math.min(t.dist,ZF(e,t)),t.dist>=tt.reculMin)}function e$(e){const t=e.fente;return t?.etat!=="recul"||t.sens===-1?e.x:e.x+(1-Fg(t.t/tt.recul))*t.dist}function d5(e){return e.x>l.birdX+Tt+tt.garde}function h5(){return!l.injecting&&l.tnPhase==="none"}function t$(e,t){const n=e.w??ge,o=(e.cy??0)+(t==="haut"?-1:1)*(e.gap??0)/2;for(let r=0;r<tt.eclats;r++){const s=Math.random()*Math.PI*2,i=.6+Math.random()*1.6;l.eclatsFente.push({x:e.x+Math.random()*n,y:o,vx:Math.cos(s)*i,vy:Math.sin(s)*i,life:tt.eclatVie})}}function n$(e,t,n){n.push({t:"couloir",x:e.x,w:e.w??ge,cy:e.cy??0,gap:e.gap??0,pan:t.cote,passe:!0,pvx:e.x,pvy:e.cy??0,fente:{...t,etat:"recul",t:0}}),e.pan=YF(t.cote),t.etat="fini",t$(e,t.cote)}function o$(){const e=[];for(const t of l.obs){const n=t.fente;if(!(!n||t.dead||t.t!=="couloir"||n.etat==="fini"))if(n.etat==="attente"){const o=t.w??ge,r=n.sens===-1?tt.declicFonce:tt.declic;if(t.x+o/2>l.width*r)continue;h5()&&d5(t)&&f5(t,n)?(n.etat="presage",n.t=0):n.etat="fini"}else if(n.etat==="presage"){if(n.t+=l.slowMul,n.t<tt.presage)continue;h5()&&d5(t)&&f5(t,n)?n$(t,n,e):n.etat="fini"}else{const o=Fg(n.t/tt.recul);n.t=Math.min(tt.recul,n.t+l.slowMul),t.x+=(Fg(n.t/tt.recul)-o)*n.dist*(n.sens??1),n.t>=tt.recul&&(n.etat="fini")}}for(const t of e)l.obs.push(t);for(const t of l.eclatsFente)t.x+=t.vx*l.slowMul-l.currentSpeed*l.slowMul,t.y+=t.vy*l.slowMul,t.vx*=.94,t.vy*=.94,t.life-=l.slowMul;l.eclatsFente=l.eclatsFente.filter(t=>t.life>0)}const $g=["dot","square","diamond","bar"];function wC(e,t){const n=$g[$e()*$g.length|0];if(n==="bar"){const o=Xn(22,50),r=Xn(8,16);return $e()<.5?{t:n,x:l.width,y:e,w:o,h:r}:{t:n,x:l.width,y:e,w:r,h:o}}return{t:n,x:l.width,y:e,s:t}}function r$(e=!1){const t=8+Math.min(8,l.progress*.015)+$e()*12,n=22,o=wC(n+$e()*(l.height-2*n),t);a$(o,n),e&&(o.ar=!0,o.phase="forward",o.vy=0,o.stuckFrames=0,o.lastX=l.width,o.pauseLeft=0),l.obs.push(o)}function s$(e,t){const{width:n,height:o}=l,r=om();let s=null,i=0;for(const g of l.obs){if(g.dead||g.t!=="couloir"&&g.t!=="gate"||g.x+(g.w??ge)<=l.birdX-Tt)continue;const y=e$(g);(!s||y>i)&&(s=g,i=y)}const a=Math.max(0,n-(l.birdX+Tt))/r,c=s?Math.max(0,i+(s.w??ge)-(l.birdX-Tt))/r:0,u=a-Math.max(mx.reaction,c),f=s?s.cy??o/2:l.birdY,d=WF(u,e),h=Math.max(t,f-d),p=Math.min(o-t,f+d);if(h<=p)return[h,p];const m=V(f,t,o-t);return[m,m]}function Ig(e,t,n,o){let r=[[t,n]];for(const[c,u]of o){const f=[];for(const[d,h]of r){if(u<=d||c>=h){f.push([d,h]);continue}c>=d&&f.push([d,c]),u<=h&&f.push([u,h])}r=f}if(!r.length)return null;const s=r.reduce((c,[u,f])=>c+(f-u),0);let i=e*s;for(const[c,u]of r){if(i<=u-c)return c+i;i-=u-c}const a=r[r.length-1];return a?a[1]:null}function AC(e){return!e.dead&&!e.bouncy&&$g.includes(e.t)}function i$(e,t,n){const o=xg.garde;return n>e.x-o&&t<e.x+(e.w??ge)+o}function a$(e,t){const[n,o,r,s]=wa(e),i=(s-o)/2,a=[];for(const m of l.obs){if(m.dead||m.t!=="couloir"&&m.t!=="gate"||!i$(m,n,r))continue;const g=m.cy??0,y=m.gap??0;a.push([g-y/2-i-Tt,g+y/2+i+Tt])}const c=tf()<Mg.jusqua?c$():[];if(!a.length&&!c.length)return;const u=l.height,f=Mg.ecart*u,d=((e.y??0)-t)/(u-2*t),h=c.map(m=>[m-f,m+f]),p=Ig(d,t,u-t,[...a,...h])??Ig(d,t,u-t,a);p!==null&&(e.y=p)}function c$(){const e=[];for(let t=l.obs.length-1;t>=0&&e.length<Mg.voisins;t--){const n=l.obs[t];!n||!AC(n)||n.x<=l.birdX||e.push(n.y??0)}return e}function qg(e,t){const[n,o]=s$(e,t),r=$e(),s=l.width,i=l.obs.filter(u=>{if(!AC(u))return!1;const[f,,d]=wa(u);return d>s-xg.garde&&f<s+ge+xg.garde}),a=i.map(u=>{const[,f,,d]=wa(u);return[f-e-Tt,d+e+Tt]}),c=Ig(r,n,o,a)??n+r*(o-n);for(const u of i){const[,f,,d]=wa(u);if(d<=c-e-Tt||f>=c+e+Tt)continue;const h=c-e-Tt-d,p=c+e+Tt-f,m=f+h>=0,g=d+p<=l.height;u.y=(u.y??0)+(m&&(!g||-h<=p)?h:p)}return c}function l$(e=null){const t=V(l.currentGap+($e()-.5)*20,60,180),o=qg(t/2,t/2+8),r={t:"couloir",x:l.width,w:ge,cy:o,gap:t},s=XF(r,e);return l.obs.push(r),s}function u$(e=!1){const{width:t,height:n}=l,o=8;if(e){const c={ok:0,total:3},u=110;let f=null;for(let d=0;d<3;d++){const h=Xn(50,100),m=h/2+20,g=f===null?qg(h/2,m+o):V(f+($e()<.5?-1:1)*Xn(30,60),m+o,n-m-o);f=g,l.obs.push({t:"gate",x:t+d*u,w:ge,cy:g,gap:h,half:m,scored:!1,flash:0,series:c,sLast:d===2})}l.porteCD=bB,l.serieCD=xB;return}let r=130-Math.min(70,l.progress*.05)-$e()*55;r=V(r,40,130);const i=r/2+20,a=qg(r/2,i+o);l.obs.push({t:"gate",x:t,w:ge,cy:a,gap:r,half:i,scored:!1,flash:0})}const CC=2;function kC(){const e=V(LC(40),50,110),t=Math.max(40,e-60);return Xn(t,e)}function LC(e){return(l.width-(l.birdX+e))/om()-CC}function p5(e,t){return Math.max(1,Math.min(Xn(45,90),EC(e,t)))}function EC(e,t){const n=om()+Math.max(0,-t);return(e-(l.birdX+40))/n-CC}function SC(e){const t=Math.max(1,EC(e.x,e.vx0??0));e.fuse=Math.min(e.fuse??0,(e.life??0)+t)}function PC(e,t){const n=e+$e()*(l.height-2*e);return t?t.hauteur(n,e):n}function Lh(e="simple",t){const{dirs:o}=v1("bomb");l.obs.push({t:"bomb",x:l.width,y:PC(22,t),life:0,fuse:t?t.meche():kC(),nested:e==="gigogne",dirs:o,muet:e==="muette"})}function Eh(e="simple",t){const{dirs:o}=v1("bombsq");l.obs.push({t:"bombsq",x:l.width,y:PC(30,t),life:0,fuse:t?t.meche():kC(),nested:e==="gigogne",dirs:o,muet:e==="muette"})}function m5(e=!1){l.obs.push({t:"heart",x:l.width,y:22+$e()*(l.height-44),s:e?F3*sn.taille:F3,...e?{rare:!0,battu:0}:{}})}function f$(){const e=ge+10,{relic:t,braise:n,width:o}=l;if(t&&t.x>o-t.s-e||n&&n.x>o-n.s-e)return!0;for(const r of l.obs)if(!(r.dead||r.t!=="couloir"&&r.t!=="gate")&&r.x>o-e)return!0;return!1}const v2=.02,d$=.03*sn.part;function h$(){return l.coups!==l.coupsVus&&(l.coupsVus=l.coups,l.coeurApres=tf()+vB),tf()<l.coeurApres}function p$(){Ni("decor");const e=$e(),t=h$();if(e<v2)return l.lives<fo&&!t?m5():l.lives===fo&&e<d$&&Y8("coeurRare")?m5(!0):b5(y5(e/v2));b5(y5(TC(e,v2,1)))}function TC(e,t,n){return n>t?Math.min(.999999,Math.max(0,(e-t)/(n-t))):0}const g5=3;function y5(e){const t=VF(tf()),n=l5(e,t),o=l.couloirCD<=0?l.mursDus.shift():void 0;if(o)return x2(n)&&l.mursDus.length<g5&&l.mursDus.push(n),o;const r=u=>u==="serie"&&l.serieCD>0;if(l.porteDue&&l.porteCD<=0){const u=l.porteDue;return l.porteDue=u5(n)&&!r(n)?n:null,u}const s=u=>x2(u)&&l.couloirCD>0||u5(u)&&l.porteCD>0||r(u);if(!s(n))return n;x2(n)?l.mursDus.length<g5&&l.mursDus.push(n):r(n)||(l.porteDue??=n);const i={};for(const u of of)!s(u)&&t[u]&&(i[u]=t[u]);const[a,c]=JF(n,t);return l5(TC(e,a,c),i)}function b5(e){switch(e){case"flottant":case"retour":return r$(e==="retour");case"porte":case"serie":return u$(e==="serie");case"couloir":case"fenteRecule":case"fenteFonce":{let t=e==="fenteRecule"?1:e==="fenteFonce"?-1:null;t===null&&(t=l.fenteDue);const n=l$(t);t!==null&&(l.fenteDue=n?null:t),l.couloirCD=70;return}case"bombe":return Lh("simple");case"gigogne":return Lh("gigogne");case"muette":return Lh("muette");case"carree":return Eh("simple");case"carreeGigogne":return Eh("gigogne");case"carreeMuette":return Eh("muette")}}function m$(e){const{tn:t}=l;if(!t)return;Ni("afflux");const n=26,o=n+$e()*(l.height-2*n),r=wC(o,e*Xn(.31,.69));r.x=l.width+e*.8,r.bouncy=!0,r.amort=.995,r.tnAff=1;const s=t.x-r.x,i=t.y-(r.y??o),a=($e()<.5?-1:1)*Xn(.42,.84),c=Math.atan2(i,s)+a,u=Xn(1.9,3.6);r.vx0=Math.cos(c)*u,r.vy0=Math.sin(c)*u,l.obs.push(r)}function _g(e){return e.trem!==void 0}function Nx(e,t=Rr){const n=_g(e),o=n?t.affoleVitesse:1,r=n?t.affoleEcart:1,s=e.s*.75,i=e.s*t.portee,a=[];for(let c=0;c<t.motes;c++){const u=(e.bob*.1*o+c/t.motes)%1,f=s+(i-s)*(1-u)*r,d=e.bob*.35*o+u*1.4+c*Math.PI*2/t.motes;a.push({x:e.x+Math.cos(d)*f,y:e.y+Math.sin(d)*f,a:Math.sin(u*Math.PI)*t.motesOpacite,d:t.motesTaille*(.55+.45*(1-u))})}return a}function DC(e,t=Rr){const n=t.ampl*(.5+.5*e/Math.max(1,t.tremble));return{dx:n*Math.sin(e*2.9),dy:n*Math.cos(e*3.7+1)}}function Sh(e,t=Ia,n=Rr){const o=Math.min(1,Math.max(0,e)/n.terniT),r=n.gris*o,s=i=>{const a=parseInt(t.slice(i,i+2),16),c=parseInt(et.slice(i,i+2),16);return Math.round(a+(c-a)*r).toString(16).toUpperCase().padStart(2,"0")};return{couleur:`#${s(1)}${s(3)}${s(5)}`,alpha:1-(1-n.terniOpacite)*o}}function BC(e,t=Rr,n=Ia){for(const o of Nx(e,t)){const r=o.x-e.x,s=o.y-e.y,i=Math.hypot(r,s)||1,a=t.rejet*(.8+Math.random()*.4);l.motesRejetees.push({x:o.x,y:o.y,vx:r/i*a,vy:s/i*a,a:Math.max(o.a,t.motesOpacite*.6),d:o.d,teinte:n,trainee:t.rejetTrainee,vie:t.rejetVie,age:0})}t.onde>0&&l.ondes.push({x:e.x,y:e.y,r0:e.s*t.ondeDepart,s:e.s,teinte:n,a:t.onde,portee:t.ondePortee,vie:t.ondeVie,age:0})}const g$=Math.max(Rr.terniT,vr.terniT);function y$(){const e=l.currentSpeed*l.slowMul*l.tnScroll;if(l.motesRejetees.length){for(const t of l.motesRejetees)t.x+=t.vx-e,t.y+=t.vy,t.vx*=t.trainee,t.vy*=t.trainee,t.age++;l.motesRejetees=l.motesRejetees.filter(t=>t.age<t.vie)}if(l.ondes.length){for(const t of l.ondes)t.x-=e,t.age++;l.ondes=l.ondes.filter(t=>t.age<t.vie)}for(const t of l.obs)t.terni!==void 0&&t.terni<g$&&t.terni++}const b$=[1,1.5,2];let rm=1;function Xie(){return rm}function Kie(e){b$.includes(e)&&(rm=e)}function RC(e){return e*rm}function x$(e){return e/Math.sqrt(rm)}let FC=Qe.echos;function v$(){return FC}function Zie(e){FC=e}const M$={onde:!1,traine:!1,tour:!0,surLeVol:!0,desLaMontee:!0};let Og={...M$};function $C(){return Og}function eae(e){Og={...Og,...e}}const IC=4,rl=512,io=96,qC=1.5,x5=[[2,1],[3,.7],[5,.45],[8,.3],[13,.2]],w$=7,A$=9.4,_C=.9,OC=1.6,v5=Math.PI*2,sm=kB;function C$(e,t){const n=Math.abs(e)+Math.abs(t);if(n===0)return 0;const o=e/n,r=t>=0?1-o:3+o;return r>=4?0:r}function k$(e){const t=e<2?1-e:e-3,n=(e<2?1:-1)*(1-Math.abs(t));return Math.atan2(n,t)}const L$=1+sm.irregulier*(_C+OC),M5=new Map;function E$(e){let t=M5.get(e);if(t)return t;t=new Float32Array(rl*io);const n=x5.map(([s,i],a)=>({m:s,a:i,p:xe(7,e,a,0)*v5,w:(xe(7,e,a,1)-.5)*A$})),o=x5.reduce((s,[,i])=>s+i,0),r=Array.from({length:w$},(s,i)=>({th:xe(7,e,10+i,0)*v5,l:.12+xe(7,e,10+i,1)*.25,u0:xe(7,e,10+i,2),ul:.25+xe(7,e,10+i,3)*.4}));for(let s=0;s<rl;s++){const i=k$(s/rl*4);for(let a=0;a<io;a++){const c=a/(io-1)*qC;let u=0;for(const d of n)u+=d.a*Math.sin(d.m*i+d.p+d.w*c);let f=0;for(const d of r){const h=Math.atan2(Math.sin(i-d.th),Math.cos(i-d.th));f=Math.max(f,Math.exp(-((h/d.l)**2))*Math.exp(-(((c-d.u0)/d.ul)**2)))}t[s*io+a]=1+sm.irregulier*(_C*u/o+OC*f)}}return M5.set(e,t),t}function S$(e,t,n,o){const r=E$(e),s=C$(t,n)/4*rl,i=Math.min(io-1.001,Math.max(0,o/qC*(io-1))),a=Math.floor(s)%rl,c=(a+1)%rl,u=Math.floor(i),f=s-Math.floor(s),d=i-u,h=r[a*io+u]+(r[c*io+u]-r[a*io+u])*f,p=r[a*io+u+1]+(r[c*io+u+1]-r[a*io+u+1])*f;return h+(p-h)*d}function P$(e,t,n,o){return Math.min(1,UC(e,t,n,o))**(1/sm.lent)}function UC(e,t,n,o){const r=Math.sqrt(e*e+t*t);return r<=0?0:r/(S$(o,e,t,r/n)*n)}function T$(e,t){return Math.min(1,Math.max(0,e)/(L$*t))**(1/sm.lent)}const D$=32,rf=4,Je=Math.round(Qe.de/_),B$=Math.round(Qe.fin/_)-Je,ri=(()=>{const e=Qe.accelere,t=Math.max(_,e.fin-Je*_),n=B$*_,o=Math.LN2/e.doublement,r=c=>Qe.elan.part*-Math.expm1(-c/Qe.elan.duree),s=Math.max(0,(n*(1-r(t))-t)/(Math.expm1(o*t)/o-t)),i=c=>(c+s*(Math.expm1(o*c)/o-c))/n+r(c),a=[0];for(let c=1;;c++){const u=i(c*_);if(a.push(Math.min(1,u)),u>=1)break}return Float64Array.from(a)})();function NC(e){const t=Math.min(1,Math.max(0,e));let n=0,o=ri.length-1;for(;o-n>1;){const i=n+o>>1;ri[i]<=t?n=i:o=i}const r=ri[n],s=ri[o];return n+(s>r?Math.min(1,(t-r)/(s-r)):0)}function R$(e){const t=e-Je;if(t<=0)return 0;const n=ri.length-1;if(t>=n)return 1;const o=Math.floor(t);return ri[o]+(ri[o+1]-ri[o])*(t-o)}function QC(e){return Je+Math.round(NC(e))}function F$(e){return Je+Math.floor(NC(e)-1e-6)}function Mr(){return QC(1)}const jC=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)};function GC(e){return Qe.pas*e/375}function zC(e,t,n,o,r){const s=e>0&&e<n?(xe(rf,e,t,0)-.5)*Qe.bouge*r:0,i=t>0&&t<o?(xe(rf,e,t,1)-.5)*Qe.bouge*r:0;return[e*r+s,t*r+i]}function $$(e,t,n){return Math.max(Math.hypot(n.x,n.y),Math.hypot(e-n.x,n.y),Math.hypot(n.x,t-n.y),Math.hypot(e-n.x,t-n.y),1)}const Su=new Map;function Qx(e,t,n){const o=`${e}|${t}|${n.x}|${n.y}`,r=Su.get(o);if(r!==void 0)return r;let s=$$(e,t,n);for(let i=0;i<3;i++){let a=0;const c=(u,f)=>{a=Math.max(a,UC(u-n.x,f-n.y,s,IC))};for(let u=0;u<=120;u++){const f=u/120;c(f*e,0),c(f*e,t),c(0,f*t),c(e,f*t)}for(let u=1;u<40;u++)for(let f=1;f<24;f++)c(u/40*e,f/24*t);a>0&&(s*=a)}return Su.size>=4&&Su.delete(Su.keys().next().value),Su.set(o,s),s}function w5(e,t,n){const o=Math.min(1,e/Qe.elan.part),r=Qe.proche*e+(1-Qe.proche)*o*xe(rf,t,n,2);return QC(r)}function jx(e){return Ct.point.coeur*e/ne.ecranRef}function A5(e,t,n,o,r,s,i,a){const c=e.ny,u=Math.min(t,n+r),f=Math.min(c,o+r),d=n*(c+1)+o,h=u*(c+1)+o,p=(e.sx[d]+e.sx[h]+e.sx[h+f-o]+e.sx[d+f-o])/4,m=(e.sy[d]+e.sy[h]+e.sy[h+f-o]+e.sy[d+f-o])/4,g=p-s.x,y=m-s.y,b=Math.hypot(g,y),M=b>a?(b-a)/b:0;return P$(g*M,y*M,i,IC)}function*VC(e,t,n,o,r,s,i=1/0){const a=e.ny,c=Qe.bloc;for(let u=0;u<t;u+=c){u&&u/c%i===0&&(yield);for(let f=0;f<a;f+=c){const d=A5(e,t,u,f,c,n,o,r);if(d>=Qe.morceaux){const h=w5(d,u,f);for(let p=u;p<Math.min(t,u+c);p++)for(let m=f;m<Math.min(a,f+c);m++)s(p,m,h,p===u&&m===f?c:0);continue}for(let h=u;h<Math.min(t,u+c);h++)for(let p=f;p<Math.min(a,f+c);p++)s(h,p,w5(A5(e,t,h,p,1,n,o,r),h,p),1)}}}function I$(e){for(;;){const t=e.next();if(t.done)return t.value}}const Pu=new Map,q$=4;function _$(e,t,n){const o=`${e}|${t}|${n.x}|${n.y}`,r=Pu.get(o);if(r)return r;const s=GC(t),i=Math.max(1,Math.ceil(e/s)),a=Math.max(1,Math.ceil(t/s)),c=Qx(e,t,n),u=new Float64Array((i+1)*(a+1)),f=new Float64Array((i+1)*(a+1));for(let p=0;p<=i;p++)for(let m=0;m<=a;m++){const[g,y]=zC(p,m,i,a,s);u[p*(a+1)+m]=g,f[p*(a+1)+m]=y}const d=new Int32Array(i*a);I$(VC({ny:a,sx:u,sy:f},i,n,c,jx(t),(p,m,g)=>{d[m*i+p]=g}));const h={pas:s,nx:i,ny:a,tb:d};return Pu.size>=q$&&Pu.delete(Pu.keys().next().value),Pu.set(o,h),h}function O$(e,t,n){const o=Math.max(0,Math.min(e.nx-1,Math.floor(t/e.pas)));return Math.max(0,Math.min(e.ny-1,Math.floor(n/e.pas)))*e.nx+o}function U$(e,t,n,o,r,s=!1){const i=_$(n,o,r),a=O$(i,e,t);if(!s)return i.tb[a];const c=a%i.nx,u=(a-c)/i.nx;let f=1/0;for(let d=Math.max(0,c-1);d<=Math.min(i.nx-1,c+1);d++)for(let h=Math.max(0,u-1);h<=Math.min(i.ny-1,u+1);h++)f=Math.min(f,i.tb[h*i.nx+d]);return f}function*N$(e,t,n,o,r,s=2e3){const i=GC(t),a=Math.max(1,Math.ceil(e/i)),c=Math.max(1,Math.ceil(t/i)),u=a*c,f=new Float32Array((a+1)*(c+1)),d=new Float32Array((a+1)*(c+1)),h=Math.max(1,Math.floor(s/(c+1)));for(let L=0;L<=a;L++){L&&L%h===0&&(yield);for(let T=0;T<=c;T++){const[P,S]=zC(L,T,a,c,i);f[L*(c+1)+T]=P,d[L*(c+1)+T]=S}}const p=Je,m=Mr()-p,g=Qx(e,t,n),y=new Int32Array(u),b=new Uint8Array(u);yield*VC({ny:c,sx:f,sy:d},a,n,g,jx(t),(L,T,P,S)=>{y[L*c+T]=P,b[L*c+T]=S},Math.max(1,Math.floor(s/(Qe.bloc*c))));const M=new Uint8Array(u),x=Math.min(1,r);let A=p;for(let L=0;L<u;L++){L&&L%s===0&&(yield);const T=Math.floor(L/c),P=L-T*c,S=T*(c+1)+P,$=(T+1)*(c+1)+P,F=(f[S]+f[$]+f[$+1]+f[S+1])/4;(d[S]+d[$]+d[$+1]+d[S+1])/4;const R=y[L];if(b[L]){const I=b[L]===1?x*Qe.envolFin:x;M[L]=xe(rf,T,P,3)<I?1:0}P===c-1&&Math.abs(F-e/2)<D$+i&&(A=Math.max(A,R))}const w=new Int32Array(m+2);for(let L=0;L<u;L++)w[y[L]-p+1]++;for(let L=1;L<w.length;L++)w[L]+=w[L-1];const C=w.slice(0,m+1),E=new Uint32Array(u);for(let L=0;L<u;L++)E[C[y[L]-p]++]=L;return{W:e,H:t,pas:i,nx:a,ny:c,sx:f,sy:d,tb:y,envol:M,bloc:b,ordre:E,debut:w,basFini:A}}function JC(e,t,n){const o=Math.floor(t/e.ny),r=t-o*e.ny,s=o*(e.ny+1)+r,i=(o+1)*(e.ny+1)+r;n[0]=e.sx[s],n[1]=e.sy[s],n[2]=e.sx[i],n[3]=e.sy[i],n[4]=e.sx[i+1],n[5]=e.sy[i+1],n[6]=e.sx[s+1],n[7]=e.sy[s+1]}function Q$(e,t,n){const o=e.bloc[t]||1,r=Math.floor(t/e.ny),s=t-r*e.ny,i=Math.min(e.nx,r+o),a=Math.min(e.ny,s+o),c=r*(e.ny+1)+s,u=i*(e.ny+1)+s,f=a-s;n[0]=e.sx[c],n[1]=e.sy[c],n[2]=e.sx[u],n[3]=e.sy[u],n[4]=e.sx[u+f],n[5]=e.sy[u+f],n[6]=e.sx[c+f],n[7]=e.sy[c+f]}function j$(e,t,n){const o=e.debut.length-2,r=s=>Math.max(0,Math.min(o+1,Math.floor(s)-Je+1));return{i0:e.debut[r(t)],i1:e.debut[r(n)]}}function G$(e,t){const n=Math.floor(t/e.ny);return Math.floor(xe(rf,n,t-n*e.ny,4)*4294967296)}function z$(e){if(e<Je)return 0;const t=Math.max(Qe.lisere.min/_,Qe.lisere.part*(Mr()-Je));return jC((e-Je)/t)}function WC(e){return e<Je?0:jC((e-Je)/(Qe.zephyr/_))}function V$(e,t){return t>=e.basFini}function J$(e,t){if(t.rs<=0&&t.rl<=0)return;const n=new Float32Array(8);for(let o=0;o<e.tb.length;o++){if(e.envol[o]||!e.bloc[o])continue;JC(e,o,n);const r=(n[0]+n[2]+n[4]+n[6])/4,s=(n[1]+n[3]+n[5]+n[7])/4,i=t.rs>0&&Math.hypot(r-t.sx,s-t.sy)<t.rs,a=t.rl>0&&Math.hypot(r-t.mx,s-t.my)<t.rl;(i||a)&&(e.envol[o]=1)}}const sl=(e,t,n)=>Math.max(t,Math.min(n,e)),Tu=(e,t,n)=>e+(t-e)*n,C1=e=>{const t=sl(e,0,1);return t*t*(3-2*t)},ks=Math.round(ne.montee/_),HC=Math.round((ne.montee+ne.effondrement)/_);function W$(e){const t=1-ne.douceur,n=r=>r<t?r:r-(r-t)**2/(2*(1-t)),o=n(e)/n(1);return(Math.exp(ne.accel*o)-1)/(Math.exp(ne.accel)-1)}const C5=(()=>{const t=1-(1-(1-ne.douceur))/2;return ne.accel/(Math.expm1(ne.accel)*t)})(),H$=Math.round(Qe.de/_)*_/ne.montee,YC=1.3;function XC(e,t){const o=YC*(1-t)/((1-H$)*ne.montee)*_a/Math.max(1e-6,e);return sl((o-C5)/(1-C5),0,1)}function KC(e,t){return t*e+(1-t)*W$(e)}function Y$(e,t){let n=0,o=1;for(let r=0;r<50;r++){const s=(n+o)/2;KC(s,t)<e?n=s:o=s}return(n+o)/2}const _a=ne.effondrement+ne.entree;function X$(){const e=ne.seuil,t=ne.ecranRef,n=sd({x:0,y:0,w:t*667/375,h:t}),o=Math.log(n/ne.rMontee),r=Math.log(e.r*n/ne.rMontee)/o,s=ne.montee+_a,i=XC(o,Ct.point.coeur/ne.rMontee),a=Math.min(ne.montee+Y$(r,i)*_a,s-e.duree/2-e.marge),c=Math.round((e.duree/Math.sqrt(e.ralenti)-e.duree)/_);return{a:a-e.duree/2,milieu:a,duree:e.duree,horloge:e.duree+c*_,ajout:c}}const St=X$(),Fr=Math.round((ne.montee+_a)/_)+St.ajout;function wt(e){const t=e*_;if(t<=St.a)return e;const n=t-St.a;if(n>=St.horloge)return e-St.ajout;const o=St.duree/St.horloge,r=Math.PI*n/St.horloge,s=Math.PI/2,i=r===s?s:r<s?Math.atan(Math.tan(r)/o):Math.PI+Math.atan(Math.tan(r)/o);return(St.a+St.duree*i/Math.PI)/_}const pc={milieu:St.milieu,b:St.a+St.duree};function K$(e){const t=wt(e)*_-St.a;return t>0&&t<St.duree?Math.sin(Math.PI*t/St.duree)**2:0}const nc=Math.round((St.a+St.horloge/2)/_);function ZC(e){const t=wt(e)*_;return 1-C1((t-(St.milieu-ne.seuil.eteint))/ne.seuil.eteint)}const Ug=Math.round(Qe.de/_);function ek(e){return C1((wt(e)*_-ne.montee)/_a)}function Z$(e){const t=wt(e)*_;if(t<ne.montee)return{phase:"montee",part:Math.max(0,t/ne.montee)};const n=t-ne.montee;if(n<ne.effondrement)return{phase:"effondrement",part:n/ne.effondrement};const o=n-ne.effondrement;return o<ne.entree?{phase:"entree",part:o/ne.entree}:{phase:"tube",part:0}}function Zo(e){const t=wt(e)*_;return{montee:sl(t/ne.montee,0,1),effondrement:sl((t-ne.montee)/ne.effondrement,0,1),entree:sl((t-ne.montee-ne.effondrement)/ne.entree,0,1)}}function sd(e,t={x:e.x+e.w/2,y:e.y+e.h/2}){const n=Math.max(Math.hypot(e.x-t.x,e.y-t.y),Math.hypot(e.x+e.w-t.x,e.y-t.y),Math.hypot(e.x-t.x,e.y+e.h-t.y),Math.hypot(e.x+e.w-t.x,e.y+e.h-t.y));return Math.max(Math.hypot(e.w,e.h)/2*1.1,n*1.02)}function eI(e,t,n){const o=Zo(e).montee,r=t.h/ne.ecranRef,s=ne.rMontee*r,i=sd(t,n),a=Zo(Ug).montee;let c=e>=Ug?Tu(Ct.point.coeur*r,s,((o-a)/(1-a))**YC):0;const u=sl((wt(e)*_-ne.montee)/_a,0,1);if(u>0){const g=Math.log(i/s);c=s*Math.exp(g*KC(u,XC(g,Ct.point.coeur/ne.rMontee)))}const f=C1(R$(e))**2,d=Tu(t.x+t.w*ne.x,t.x+t.w/2,f),h=Tu(t.y+t.h*ne.y,t.y+t.h/2,f),p=Mr()*_,m=C1((wt(e)*_-p)/Math.max(_,ne.montee+_a-p));return{x:Tu(d,n.x,m),y:Tu(h,n.y,m),r:c}}const Ng=Oe.cadre,tI=(e,t,n)=>Math.max(t,Math.min(n,e)),Wd=(e,t,n)=>e+(t-e)*n,il=Je,tk=Fr-Math.round(Ng.avance/_),nk=Fr-1,nI=1.5;function oI(e,t,n){const{x:o,y:r,w:s,h:i}=e,a=tI(t,0,Math.min(s,i)/2),c=[],u=(d,h,p,m)=>{const g=Math.max(1,Math.round(Math.hypot(p-d,m-h)/n));for(let y=0;y<g;y++)c.push({x0:Wd(d,p,y/g),y0:Wd(h,m,y/g),x1:Wd(d,p,(y+1)/g),y1:Wd(h,m,(y+1)/g),arc:null})},f=(d,h,p)=>{if(a<=0)return;const m=Math.max(1,Math.round(Math.PI*a/2/n));for(let g=0;g<m;g++){const y=p+g/m*Math.PI/2,b=p+(g+1)/m*Math.PI/2;c.push({x0:d+a*Math.cos(y),y0:h+a*Math.sin(y),x1:d+a*Math.cos(b),y1:h+a*Math.sin(b),arc:{cx:d,cy:h,r:a,a0:y,a1:b}})}};return u(o+a,r,o+s-a,r),f(o+s-a,r+a,-Math.PI/2),u(o+s,r+a,o+s,r+i-a),f(o+s-a,r+i-a,0),u(o+s-a,r+i,o+a,r+i),f(o+a,r+i-a,Math.PI/2),u(o,r+i-a,o,r+a),f(o+a,r+a,Math.PI),c}function rI(e){return{x:(e.x0+e.x1)/2,y:(e.y0+e.y1)/2}}function sI(e,t,n,o){return e.map((r,s)=>{const i=rI(r);return{...r,tb:Math.min(nk,o,Math.max(n,Math.round(t(i.x,i.y)))),vole:xe(5,s,0,1)<Math.min(1,Ng.envol*RC(Ng.densite))}})}function iI(e,t,n){if(!e.length)return t.slice();const o=i=>{const a=i.map(d=>Math.hypot(d.x1-d.x0,d.y1-d.y0)),c=a.reduce((d,h)=>d+h,0)||1,u=[];let f=0;for(const d of a)u.push((f+=d)/c);return u},r=o(e),s=o(t);return t.map((i,a)=>{const u=((a?s[a-1]:0)+s[a])/2;let f=0,d=r.length-1;for(;f<d;){const p=f+d>>1;r[p]<u?f=p+1:d=p}const h=e[f];return h.tb<n?{...i,tb:h.tb}:{...i,tb:Math.min(nk,Math.max(i.tb,n))}})}function aI(e,t){const n=Math.hypot(e.x1-e.x0,e.y1-e.y0)/2,o=Math.atan2(e.y1-e.y0,e.x1-e.x0),r=Math.cos(o),s=Math.sin(o),i=t/2;return[-r*n-s*i,-s*n+r*i,r*n-s*i,s*n+r*i,r*n+s*i,s*n-r*i,-r*n+s*i,-s*n-r*i]}const zi=(e,t,n)=>Math.max(t,Math.min(n,e)),cI=(e,t,n)=>e+(t-e)*n,Yt=e=>{const t=zi(e,0,1);return t*t*(3-2*t)};function lI(e,t,n,o){const r=(s,i,a)=>3*s*a*(1-a)*(1-a)+3*i*a*a*(1-a)+a*a*a;return s=>{if(s<=0)return 0;if(s>=1)return 1;let i=0,a=1;for(let c=0;c<28;c++){const u=(i+a)/2;r(e,n,u)<s?i=u:a=u}return r(t,o,(i+a)/2)}}const uI=lI(.2,.7,.3,1),xi=be.monts,Nn=be.zephyr,Qg=xi.traversee+xi.descente,Gx=[0,1,2,3].map(e=>xi.debut+e*xi.ecart),jg=Nn.naissanceDebut,Gg=jg+Nn.naissanceDuree,zg=Gg+Nn.voyage,ok=zg+Nn.deroule,hu=ok+Nn.plane,fI=be.ciel.debut+be.ciel.duree,pr=Math.max(Gx[3]+Qg+xi.sechage,be.bandeau.debut+be.bandeau.echelon+be.bandeau.fondu,be.cadre.debut+be.cadre.fondu,hu+.3,fI+be.page.lavage+be.page.retardVrai),dI=zi(be.reserve.extinction,hu,pr-.3),rk={main:hu},hI=Math.round(pr*60);function k1(e,t){const n=be.ciel,o=t/375,r=-Math.max(24*o,n.ondulation*o+2),s=t+Math.max(24*o,(n.ondulation+n.perle+n.traine)*o+2),i=zi((e-n.debut)/n.duree,0,1),a=.7*i+.3*Yt(i);return{y:r+(s-r)*a,e:a}}function pI(e,t){const n=be.ciel;let o=n.debut,r=n.debut+n.duree;if(k1(r,t).y<=e)return r;for(let s=0;s<40;s++){const i=(o+r)/2;k1(i,t).y<e?o=i:r=i}return r}function zx(e,t,n,o){let r=Math.imul(e^739982445,695872825);return r=Math.imul(r^t+1663821227,2246822507),r=Math.imul(r^n+668265263,3266489909),r=Math.imul(r^o+374761393,2654435761),r^=r>>>16,r=Math.imul(r,2146121005),r^=r>>>15,r=Math.imul(r,2221713035),r^=r>>>16,(r>>>0)/4294967296}const L1=Math.PI*2,mI=L1*zx(5,1,2,3),gI=L1*zx(5,4,5,6);function yI(e,t){return be.ciel.ondulation*t*(1/3*Math.sin(L1*e/(60*t)+mI)+2/3*Math.sin(L1*e/(220*t)+gI))}function sk(e){return Yt((e-be.ciel.debut)/be.ciel.duree)}function ik(e){return 1-sk(e)}function bI(e,t,n,o,r){const s=Gx[e];if(t<s)return null;const i=(t-s-Qg)/xi.sechage;if(i>=1-1e-9)return{sec:!0};const a=o-r+10*(o/375),c=zi((t-s)/Qg,0,1),u=a*xi.traversee/xi.descente,f={D:(a+u)*(1-Math.pow(1-c,1.6)),K:u/n};return i<0?{sec:!1,front:f,mouille:1,brume:0,seche:!1}:{sec:!1,front:f,mouille:(1-i)*(1-i),brume:Yt(i),seche:!0}}function xI(e,t){return zi((t-Gx[e])/.5,0,1)}function k5(e,t,n,o){const r=pI(t,n)+(o?be.page.retardVrai:0);return zi((e-r)/be.page.lavage,0,1)}function Vg(e){return 1-Yt((e-.15)/.4)}const vI=10.5;function MI(e){if(e>=pr)return null;const t=dI,n=1-Yt((e-t)/(.6*(pr-t))),o=1-Yt((e-(t+.3*(pr-t)))/(.7*(pr-t))),r=be.reserve;return{lisere:r.lisere*o,liseA:o,fil:r.filAlpha*n}}function wI(e,t,n,o,r=1){if(e<jg)return null;const s=Nn.naissanceRayon/vI,i=MI(e),a=n,c=Math.hypot(a.x-t.x,a.y-t.y),u={x:(t.x+a.x)/2,y:(t.y+a.y)/2-(Nn.arc*c+20*r)},f=(p,m)=>{const g=a.x-p+.3*(a.x-u.x),y=a.y-m+.3*(a.y-u.y),b=Math.hypot(g,y)||1;return[g/b,y/b]},d={vol:!1,g:0,roule:1,alpha:1,reserve:i};if(e<Gg){const p=Yt((e-jg)/Nn.naissanceDuree),m=s*p;if(m<=.001)return null;const g=Yt(p);return{...d,x:t.x,y:t.y,echelle:m,peur:Nn.peur,regard:f(t.x,t.y),reserve:i&&{lisere:i.lisere,liseA:i.liseA*g,fil:i.fil*g}}}if(e<zg){const p=Yt((e-Gg)/Nn.voyage),m=1-p,g=m*m*t.x+2*m*p*u.x+p*p*a.x,y=m*m*t.y+2*m*p*u.y+p*p*a.y;return{...d,x:g,y,echelle:cI(s,1,p),peur:Nn.peur*(1-p),regard:f(g,y)}}if(e<ok){const p=(e-zg)/Nn.deroule,m=Yt(p),g=f(a.x,a.y);return{...d,x:a.x,y:a.y-Nn.souffle*r*Math.sin(Math.PI*zi(p,0,1)),echelle:1,roule:1-m,g:m,peur:0,regard:[g[0]*(1-m),g[1]*(1-m)]}}const h=e<hu?a:o;return{...d,vol:!0,x:h.x,y:h.y,echelle:1,roule:0,g:1,peur:0,regard:[0,0]}}function AI(e,t,n){const o=Yt((e-.6)/.4);if(o<=0)return null;const r=1-Yt((e-(pr-.3))/.3),s=be.reserve,i=e<hu?t:n;return{x:i.x,y:i.y,vol:!0,echelle:1,roule:0,g:1,peur:0,regard:[0,0],alpha:o,reserve:e>=pr?null:{lisere:s.lisere,liseA:r,fil:s.filAlpha*r}}}function CI(e,t,n,o=!1){const r=be.bandeau;return o?n>=r.debut?1:0:uI((n-(r.debut+e*r.echelon/Math.max(1,t-1)))/r.fondu)}function ak(e,t=!1){const n=be.cadre;return t?e>=n.debut?1:0:Yt((e-n.debut)/n.fondu)}function kI(e){return zi((e-hu)/be.stick,0,1)}function LI(e){return e<be.rampe?0:Yt((e-be.rampe)/(pr-be.rampe))}function EI(e){return 1-Yt((e-(pr-be.pluie))/be.pluie)}function Ls(e=l){return e.gcPhase!=="none"}function pa(e=l){return e.gcPhase!=="none"&&e.gcPhase!=="montee"}function SI(e=l){return e.gcPhase==="montee"&&e.gcT>=Ug||e.gcPhase==="effondrement"||e.gcPhase==="entree"}function Sr(e,t=l){const n=e.gc;return!!n&&(n.palitDes>=0&&t.gcT>=n.palitDes||n.avale>=0||n.cache>=0||n.eclats.length>0)}function sr(e=l){return e.gcPhase==="retour"?Math.max(0,e.gcRetour??0)*_:0}function Jg(e=l){return e.gcPhase==="retour"&&sr(e)>=rk.main}const M2=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)};function sf(e){const t=Zo(e),n=_e.zephyr,o=Math.max(M2((t.montee-n.peurDe)/(1-n.peurDe))*n.peurMontee,M2(t.effondrement/n.peurEn));return o+(n.peurTube-o)*M2((t.entree-n.peurRetombe)/(1-n.peurRetombe))}function PI(e=l){switch(e.gcPhase){case"none":case"montee":return 1;case"retour":return LI(sr(e));case"effondrement":return 1-Zo(e.gcT).effondrement;default:return 0}}function hs(e=l){return e.gcPhase==="retour"?sk(sr(e)):e.gcPhase!=="effondrement"&&e.gcPhase!=="entree"?1:1-ek(e.gcT)}function TI(e=l,t=!1){switch(e.gcPhase){case"none":return!1;case"montee":return e.gcT>=il+Oe.relais;case"retour":return ak(sr(e),t)<1;default:return!0}}function El(e,t=l){return pa(t)||Ls(t)&&t.gcPremier.coupe[e]}function DI(e,t=l){const n=t.gcPremier.depart[e];if(!Ls(t)||n<0)return null;const o=(t.gcT-n)*_/Oe.retraitEmbout;return Math.max(0,Math.min(1,1-o))}function Sl(e,t){const n=Math.max(0,Math.min(1,t)),o=[1,3,5].map(s=>parseInt(Ze.slice(s,s+2),16)),r=e.map((s,i)=>Math.round(o[i]+(s-o[i])*n));return`rgb(${r[0]},${r[1]},${r[2]})`}function im(){return Math.min(l.width,l.height)}function Ht(){return im()*cn.coeur/gx}function BI(){return im()*.174}function Vx(){return im()*cn.portee/gx}function L5(){return im()*cn.rupture/gx}function RI(){return l.currentSpeed*(cn.vit/2.4)}function Pl(e){const{tn:t,tnScroll:n}=l;if(!t)return n;const o=V((e-t.x)/BI(),0,1);return n+(1-n)*o}function ps(e){return!!e.ar&&!e.tnFree&&e.phase==="gone"}function FI(e,t,n){J8(e,t,n)}function ck(e,t,n){const o=Math.random()*6.2832,r=.7+Math.random()*1.8;return{t:Math.random()<.5?"dot":"square",x:e,y:t,s:n,bouncy:!0,amort:.96,vx0:Math.cos(o)*r,vy0:Math.sin(o)*r,tnDeb:1,tnTouche:1}}function Wg(e,t){const n=e.w??ge,o=nd(e,l.height).map(([,i,,a])=>({y0:i,y1:a}));let r=0;for(const i of o)r+=Math.max(0,i.y1-i.y0);const s=11+(Math.random()*5|0);for(const i of o){const a=i.y1-i.y0;if(a<6)continue;const c=Math.max(1,Math.round(s*a/Math.max(1,r)));for(let u=0;u<c;u++)t.push(ck(e.x+n*(.28+Math.random()*.44),i.y0+(u+.15+Math.random()*.7)*(a/c),n*(.2+Math.random()*.2)))}}function ms(e){return e.libre=!0,e.vx0=e.vx0??0,e.vy0=e.vy0??0,e.om=e.om??0,e.sens=Math.random()<.5?-1:1,e.tnR=e.tnR??0,e}function E5(e,t,n,o,r,s){const i=e.tnR??0,a=e.tnS??1,c=e.x+(e.w??ge)/2,u=e.cy??0,f=Math.cos(i),d=Math.sin(i),h=(t-c)*a,p=(n-u)*a,m=Math.max(.05,l.slowMul);let g=(e.x-(e.pvx??e.x))/m+l.currentSpeed*Pl(e.x),y=(u-(e.pvy??u))/m;const b=7;g=Math.max(-b,Math.min(b,g)),y=Math.max(-b,Math.min(b,y));const M=1+Math.random()*.35,x={t:"batt",dir:s,w:o*a,h:r*a,x:c+h*f-p*d,y:u+h*d+p*f,tnR:i,vx0:g+s*d*M+(Math.random()-.5)*.3,vy0:y-s*f*M+(Math.random()-.5)*.3,om:(e.omCur??0)/m+(Math.random()-.5)*.035};return e.tnS!==void 0&&(x.tnS=e.tnS),ms(x)}function $I(e,t){const n=e.x+(e.w??ge)/2,o=e.cy??0,r=e.half??0,s=e.gap??0,i=o-r,a=o-s/2,c=o+s/2,u=o+r;a-i>3&&t.push(E5(e,n,(i+a)/2,e.w??ge,a-i,1)),u-c>3&&t.push(E5(e,n,(c+u)/2,e.w??ge,u-c,-1))}function am(){const{braise:e}=l;e&&(vr.tremble>0?e.trem=0:lk())}function lk(){const{braise:e}=l;if(!e)return;const t=vr,n=Math.random()*6.2832,o=Math.cos(n),r=Math.sin(n);for(let s=0;s<4;s++){const i=e.rot+s*Math.PI/2-Math.PI/2,a=t.ecart*(.8+Math.random()*.5);l.obs.push(ms({t:"betoile",x:e.x,y:e.y,s:e.s*.92*2,rot0:e.rot,branche:s,terni:0,inerte:!0,vx0:Math.cos(i)*a-o*t.ecart*.3,vy0:Math.sin(i)*a-r*t.ecart*.3,om:(Math.random()-.5)*2*t.rotation}))}for(let s=0;s<t.eclats;s++){const i=Math.random()*6.2832,a=t.ecart*(1.1+Math.random()*.9);l.obs.push(ms({t:"bcercle",grain:!0,x:e.x+Math.cos(i)*2,y:e.y+Math.sin(i)*2,s:1.4+Math.random()*.8,terni:0,inerte:!0,vx0:Math.cos(i)*a,vy0:Math.sin(i)*a}))}BC(e,t,Pi),l.braise=null}function II(e,t){const n=(e.ax??0)*(e.ec??0)*.5,o=(e.ay??0)*(e.ec??0)*.5,r=.9;t.push(ms({t:"betoile",x:e.x-n,y:(e.y??0)-o,s:(e.rB??0)*2,inerte:!0,rot0:e.rotB??0,vx0:(e.vx0??0)-(e.ax??0)*r,vy0:(e.vy0??0)-(e.ay??0)*r,om:e.omB??0}))}function oc(){const{relic:e}=l;e&&(Rr.tremble>0?e.trem=0:uk())}function uk(){const{relic:e}=l;if(!e)return;const t=Rr,n=e.s*.6-Wp/2,o=6.2832/t.arcs,r=Math.random()*6.2832;for(let s=0;s<t.arcs;s++){const i=r+(s+.5)*o,a=t.ecart*(.8+Math.random()*.5);l.obs.push(ms({t:"mote",x:e.x,y:e.y,s:n*2,arcA:i-(o-t.fente)/2+(Math.random()-.5)*.1,arcL:o-t.fente,terni:0,inerte:!0,vx0:Math.cos(i)*a,vy0:Math.sin(i)*a,om:(Math.random()-.5)*2*t.rotation}));const c=r+s*o;for(let u=0;u<t.eclats;u++){const f=c+(Math.random()-.5)*.5,d=t.ecart*(1.1+Math.random()*.9);l.obs.push(ms({t:"mote",x:e.x+Math.cos(f)*n,y:e.y+Math.sin(f)*n,s:1.5+Math.random()*.8,terni:0,inerte:!0,vx0:Math.cos(f)*d,vy0:Math.sin(f)*d}))}}BC(e),l.relic=null}function qI(){const{width:e,height:t}=l;if(l.tnPhase==="none"){!l.injecting&&!Px(l)&&(l.tnTimer--,l.tnTimer<=0&&(l.tnPhase="warn",l.tnWarn=0,oc(),am())),l.tnScroll+=(1-l.tnScroll)*.03;return}if(l.tnPhase==="warn"){l.tnWarn+=l.slowMul;const r=Math.min(1,l.tnWarn/wh),s=e+Ht()+40,i=t*.5,a=s-l.birdX,c=i-l.birdY,u=Math.hypot(a,c)||.001,f=cn.fond*r*l.slowMul;l.birdX=Math.min(e-De,l.birdX+a/u*f),l.birdY=V(l.birdY+c/u*f,an+De,t-an-De);const d=Math.min(1,l.tnWarn/wh);l.tnScroll=1-(1-R3)*(1-(1-d)*(1-d)),l.tnWarn>=wh&&(l.tn={x:e+Ht()+40,y:t*.5,ring:0,fade:1},l.tnPhase="active");return}const n=l.tn;if(!n)return;n.x-=RI()*l.slowMul;const o=(l.birdY-n.y)*.04;n.y+=V(o,-.5,cn.chase)*l.slowMul,n.y=V(n.y,Ht(),t-Ht()),n.ring+=.05*l.slowMul,n.x<-Ht()*.5&&(n.fade=Math.max(0,n.fade-l.slowMul/tB)),l.tnScroll=1-(1-R3)*n.fade,n.fade<=0&&(l.tn=null,l.tnPhase="none",ed(l,"tn"))}function _I(e){const{tn:t,width:n,height:o}=l;if(!t)return!1;const r=t.x-l.birdX,s=t.y-l.birdY,i=Math.hypot(r,s)||.001,a=Math.max(0,1-i/Vx()),c=Math.max(0,cn.force-cn.fond),u=(cn.fond+c*Math.pow(a,cn.courbe))*t.fade*l.slowMul;return l.birdX+=r/i*u,l.birdY+=s/i*u,l.birdX=V(l.birdX,De,n-De),l.birdY=V(l.birdY,an+De,o-an-De),i<Ht()?l.invulnTimer>0||A1.actif?(l.birdX=V(l.birdX-r/i*(Ht()+6),De,n-De),l.birdY=V(l.birdY-s/i*(Ht()+6),an+De,o-an-De),!1):(e(),!0):!1}function S5(e,t,n){J8(e,t,n)}function OI(){const{obs:e,height:t}=l;for(const n of e){if(n.dead||n.t==="couloir"||Sr(n)||!(n.libre||n.bouncy||n.tnPris||n.tnTouche||n.t==="batt"||n.t==="gate"))continue;const o=!!n.bouncy&&!n.tnPris,r=n.t==="gate"?n.cy??0:n.y??0,s=n.x-(n.pvx??n.x),i=r-(n.pvy??r);let a=wa(n);for(let c=0;c<2;c++)for(const u of e){if(u.dead||u.t!=="couloir"||Sr(u))continue;const f=s-(u.x-(u.pvx??u.x)),d=u.cy??0,h=i-(d-(u.pvy??d));for(const p of nd(u,t)){if(p[3]-p[1]<=0||a[2]<=p[0]||a[0]>=p[2]||a[3]<=p[1]||a[1]>=p[3])continue;const m=a[2]-p[0],g=p[2]-a[0],y=a[3]-p[1],b=p[3]-a[1];let M,x,A,w;f>.001?(M=m,x=-1):f<-.001?(M=g,x=1):m<g?(M=m,x=-1):(M=g,x=1),h>.001?(A=y,w=-1):h<-.001?(A=b,w=1):y<b?(A=y,w=-1):(A=b,w=1),M<=A?(S5(n,x*M,0),o?((n.vx0??0)*x<0&&(n.vx0=-(n.vx0??0)),(n.t==="bomb"||n.t==="bombsq")&&SC(n)):(n.vx0=0,n.plaqX=x,n.plaqY=0,n.plaqT=3)):(S5(n,0,w*A),o?(n.vy0??0)*w<0&&(n.vy0=-(n.vy0??0)):(n.vy0=0,n.plaqX=0,n.plaqY=w,n.plaqT=3)),a=wa(n)}}n.tnPris=0,n.plaqT&&n.plaqT--}}function UI(){const{tn:e}=l;if(!e)return;const t=Vx()*1.1,n=Ht(),o=[];for(const r of l.obs){if(r.dead||ps(r))continue;const s=e.x-Dx(r),i=e.y-Bx(r),a=Math.hypot(s,i)||.001;if(r.t==="couloir"&&a>=t){P5(r)&&(Wg(r,o),r.dead=!0);continue}if(a>=t)continue;if(r.ar&&!r.tnFree&&(r.tnFree=!0),r.t==="couloir"){r.fat=(r.fat??0)+(1-a/t)*cn.frag*.06*l.slowMul,(a<L5()||r.fat>=1||P5(r))&&(Wg(r,o),r.dead=!0);continue}const c=1-a/t,u=6*Math.pow(c,2.2)*e.fade;r.tnPris=1,r.tnTouche=1;let f=s/a,d=i/a;if((r.plaqT??0)>0){const h=f*(r.plaqX??0)+d*(r.plaqY??0);if(h<0){f-=h*(r.plaqX??0),d-=h*(r.plaqY??0);const p=Math.hypot(f,d);p>1e-4?(f/=p,d/=p):(f=0,d=0)}}if(r.libre){const h=Math.min(1,.13*l.slowMul);if(r.vx0=(r.vx0??0)+(f*u-(r.vx0??0))*h,r.vy0=(r.vy0??0)+(d*u-(r.vy0??0))*h,r.om=(r.om??0)+.0017*c*(r.sens??1)*l.slowMul,r.t==="dislo"){const p=r.ec0??0,m=r.ecMax??0,g=p+(m-p)*Math.pow(c,1.4);if(r.ec=(r.ec??0)+(g-(r.ec??0))*.06*l.slowMul,r.s=(r.rA??0)*2+r.ec,r.ec>=m*.94){II(r,o),r.dead=!0;continue}}}else FI(r,f*u*l.slowMul,d*u*l.slowMul);if(r.t==="gate"&&a<L5()){$I(r,o),r.dead=!0;continue}r.omCur=.1*(1-a/t)*l.slowMul,r.tnR=(r.tnR??0)+r.omCur,a<n*2.2&&(r.tnS=(r.tnS??1)*Math.pow(.82,l.slowMul),r.tnS<.06&&(r.dead=!0))}for(const r of o)l.obs.push(r)}function P5(e){const t=e.w??ge;return e.x+t>l.width||e.x<l.birdX+B3.devant?!1:(e.lez=(e.lez??0)+l.slowMul,e.lez>=B3.pas)}function NI(){const{tn:e}=l;l.tnPhase==="active"&&e&&e.fade>=1&&e.x>l.width*.42&&!l.injecting?--l.tnAffluxT<=0&&(m$(Ht()),l.tnAffluxT=eB):l.tnAffluxT=0}const Hd=()=>{},rc={onDeath:Hd,onLaunch:Hd,onRelicCaptured:Hd,onStake:Hd};function fk(e){Object.assign(rc,e)}const dk={relics:!1};function k0(e){return`Niveau ${e}`}const hk=[1,1.5,2,2.5,3];function af(e){return hk[e-1]??1}function Tl(e){return`×${e.toLocaleString("fr-FR",{maximumFractionDigits:2})}`}const QI=120,pk=QI+350,jI=600,GI=1e3,zI=pk+jI+GI,Yd=new WeakMap;function VI(e,t,n){if(typeof requestAnimationFrame!="function")return;const o=Date.now(),r=()=>{!t()||Date.now()-o>2e4||(e.getClientRects().length>0?n():requestAnimationFrame(r))};requestAnimationFrame(r)}function JI(e,t,n){let o=e.querySelector(":scope > .g-over-niveau");if(e.classList.remove("teinte"),e instanceof HTMLElement&&Yd.set(e,(Yd.get(e)??0)+1),t===null){o?.remove(),e.removeAttribute("data-verdict");return}if(!o){o=document.createElement("div"),o.className="g-over-niveau";const c=e.querySelector(":scope > .g-over-title");e.insertBefore(o,c??e.firstChild)}for(;o.firstChild;)o.removeChild(o.firstChild);o.toggleAttribute("data-reussi",n),e.setAttribute("data-verdict",n?"juste":"faux");const r=document.createElement("span");if(r.className="nv-libelle",r.setAttribute("aria-hidden","true"),r.textContent=k0(t),o.append(r),o.setAttribute("aria-label",n?`${k0(t)} réussi`:k0(t)),!(e instanceof HTMLElement))return;const s=e,i=Yd.get(s)??0,a=()=>Yd.get(s)===i&&s.isConnected;VI(s,a,()=>{setTimeout(()=>{a()&&s.classList.add("teinte")},pk)})}function WI(e){const t=Array.from(e.querySelectorAll("[data-verdict]"));e instanceof HTMLElement&&e.hasAttribute("data-verdict")&&t.push(e);for(const n of t)n.classList.add("teinte")}function Es(e,t,n,o=0){const r=D(e);if(!r)return;const s=Math.max(0,Math.min(n,Math.floor(t))),i=n-s;let a="";for(let c=0;c<n;c++)a+=`<span class="heart${c<i?" off":" on"}${c<o?" rare":""}" aria-hidden="true">♥</span>`;r.innerHTML=a,r.setAttribute("role","img"),r.setAttribute("aria-label",`${s} vie${s>1?"s":""} sur ${n}`)}function sc(e,t){const n=document.querySelector(`#${e} .g-over-title`);if(!n)return;n.textContent=H.active?t?"Défi réussi":"Défi manqué":"Partie terminée";const o=n.parentElement;o&&JI(o,H.active?H.level:null,t)}let Hg=-1,E1=-1,cf=-1,Yg=null,Oc=fo;const Se={coeurs:new Set,lettres:new Set,chiffres:new Map,cases:new Set,nom:!1};let ho=null;const Oa=()=>D("taw")?.querySelector(".g-head h2")??null;function wr(e,t){const n=D(e);if(!n)return;const o=String(t),r=Se.chiffres.get(e);if(r?.size){re(n);for(let s=0;s<o.length;s++){const i=document.createElement("span");i.textContent=o[s],r.has(o.length-1-s)&&(i.className="parti"),n.append(i)}}else n.textContent=o;n.style.setProperty("--taw-n",String(o.length))}function HI(){Hg=-1,E1=-1,cf=-1,Yg=null,Oc=fo,Wx()}function cm(){const e=Math.floor(l.score);e!==Hg&&(Hg=e,wr("tawScore",e));const t=Math.floor(l.souffle);t!==E1&&(E1=t,wr("tawSouffle",t));const n=l.avale.rougit>0;n!==Yg&&(Yg=n,D("tawSouffle")?.classList.toggle("avale",n));const o=Math.max(0,l.lives);o!==cf&&(cf=o,Bi())}function Bi(){const e=Math.max(0,l.lives);e>fo&&(Oc=Tx),Es("tawLives",e,Oc,Oc-fo),Jx(),Oc>fo&&e<=fo&&ZI()}function Jx(){const e=D("tawLives");if(!e||!Se.coeurs.size&&!e.querySelector(".parti"))return;const t=e.querySelectorAll(".heart");t.forEach((n,o)=>n.classList.toggle("parti",Se.coeurs.has(t.length-1-o)))}function mk(){const e=Oa();if(!e)return[];if(ho===null){ho=e.textContent??"",e.setAttribute("aria-label",ho),re(e);for(const t of ho){const n=document.createElement("span");n.textContent=t,e.append(n)}}return[...e.children]}function Xg(e){switch(e.sorte){case"coeur":Se.coeurs.add(e.rang),Jx();return;case"lettre":{Se.lettres.add(e.rang),mk()[e.rang]?.classList.add("parti");return}case"chiffre":{const t=Se.chiffres.get(e.id)??new Set;t.add(e.rang),Se.chiffres.set(e.id,t);const n=D(e.id);n&&wr(e.id,n.textContent??"");return}case"case":Se.cases.add(e.id),D(e.id)?.classList.add("parti");return;case"nom":Se.nom=!0,Oa()?.classList.add("parti");return}}function gk(){return[...ho??Oa()?.textContent??""].length}function YI(e){switch(e.sorte){case"coeur":return Se.coeurs.has(e.rang);case"lettre":return Se.nom||Se.lettres.has(e.rang);case"chiffre":return Se.cases.has(e.id)||!!Se.chiffres.get(e.id)?.has(e.rang);case"case":return Se.cases.has(e.id);case"nom":return Se.nom}}function XI(){return Se.coeurs}function id(e){const t=D("tawLives")?.querySelectorAll(".heart");return!t||e<0||e>=t.length?null:t[t.length-1-e]??null}function ad(e){if(e.sorte==="lettre"){const t=Oa();if(!t||e.rang<0)return null;if(ho!==null){const s=t.children[e.rang]?.firstChild;return s instanceof Text?{n:s,i:0}:null}const n=t.firstChild;if(!(n instanceof Text))return null;const o=[...n.data];if(e.rang>=o.length)return null;const r=o.slice(0,e.rang).reduce((s,i)=>s+i.length,0);return{n,i:r}}if(e.sorte==="chiffre"){const t=D(e.id),o=(t?.textContent??"").length-1-e.rang;if(!t||o<0)return null;if(Se.chiffres.get(e.id)?.size){const s=t.children[o]?.firstChild;return s instanceof Text?{n:s,i:0}:null}const r=t.firstChild;return r instanceof Text?{n:r,i:o}:null}return null}function KI(e,t=!0){if(!Se.coeurs.delete(e)||(cf=Math.max(0,l.lives),Bi(),!t))return;const n=id(e);n&&(n.classList.add("rendu"),n.addEventListener("animationend",()=>n.classList.remove("rendu"),{once:!0}))}function T5(e){e&&(e.classList.remove("parti"),e.classList.length||e.removeAttribute("class"))}function yk(){return Se.coeurs.size>0||Se.lettres.size>0||Se.chiffres.size>0||Se.cases.size>0||Se.nom}function Wx(){if(!yk())return;const e=Se.coeurs.size>0,t=[...Se.chiffres.keys()];if(Se.coeurs.clear(),Se.lettres.clear(),Se.chiffres.clear(),e&&Jx(),ho!==null){const n=Oa();n&&(n.textContent=ho,n.removeAttribute("aria-label")),ho=null}for(const n of t){const o=D(n);o&&wr(n,o.textContent??"")}for(const n of Se.cases)T5(D(n));Se.cases.clear(),Se.nom&&T5(Oa()),Se.nom=!1}const w2=["tawSlowBar","tawSouffle","tawFerveur","tawScore","tawWipeBar","tawLives","tawPauseBtn"];let A2=!1;function bk(e){if(e===null){if(!A2)return;A2=!1;for(const s of w2)D(s)?.style.removeProperty("opacity");const r=Oa();r&&ho!==null&&!yk()&&(r.textContent=ho,r.removeAttribute("aria-label"),ho=null);return}A2=!0;const t=mk(),n=t.length+w2.length,o=(r,s)=>{if(!r)return;const i=Math.max(0,Math.min(1,e(s,n)));i>=1?r.style.removeProperty("opacity"):r.style.opacity=i.toFixed(3)};t.forEach((r,s)=>o(r,s)),w2.forEach((r,s)=>o(D(r),t.length+s))}function ZI(){const e=D("tawLives")?.querySelector(".heart");e&&(e.classList.add("ferme"),e.addEventListener("animationend",()=>{Oc=fo,Bi()},{once:!0}))}function eq(){cf=Math.max(0,l.lives),Bi();const e=D("tawLives")?.querySelectorAll(".heart"),t=e?.[e.length-l.lives];if(!t)return;const n=l.lives>fo?"ouvre":"rendu";t.classList.add(n),t.addEventListener("animationend",()=>t.classList.remove(n),{once:!0})}function Yu(e){E1=e,wr("tawSouffle",e)}function tq(){const e=D("tawSouffle");e&&(Fa(e,"serie"),e.addEventListener("animationend",()=>e.classList.remove("serie"),{once:!0}))}function cd(e){const t=D("tawFerveur");t&&(t.textContent=`×${l.mult}`,t.classList.toggle("on",l.mult>1),e&&Fa(t,"bump"))}function xk(){if(l.gaugesHeld)return;const e=l.dlPhase!=="none"||pa(),t=D("tawSlowFill");t&&(t.style.width=`${l.slowGauge*100}%`);const n=l.slowGauge>=1&&!l.slowActive&&!e&&!El("bleue");D("tawSlowBar")?.classList.toggle("ready",n);const r=D("tawWipeFill");r&&(r.style.width=`${l.wipeGauge*100}%`);const s=l.wipeGauge>=1&&!l.bouOn&&!e&&!El("rouge");D("tawWipeBar")?.classList.toggle("ready",s)}const nq=60;function oq(){const e=rd(),t=NE(Ol(Q.heure,{trou:0,defi:Q.etats.defi},0,e),e);return{jour:ky(t,QE),gris:ky(t,oG),nuit:t.nuit,teinte:jE(t.nuit)}}let lf=1;function Ss(){return lf}function Hx(e,t=1){const n=e.canvas;lf>=1||t<=0||!n||(e.save(),e.setTransform(1,0,0,1,0,0),e.globalCompositeOperation="source-atop",e.globalAlpha=(1-lf)*t,e.fillStyle="#000",e.fillRect(0,0,n.width,n.height),e.restore())}let D5=-1;function rq(e=document.documentElement){const t=oq(),n=["--jour","--jour-gris","--papier-nuit","--teinte-nuit"],o=Math.round((1-t.jour)*nq),r=t.nuit>0;if(o===D5&&r===e.classList.contains("nuit"))return;if(D5=o,e.classList.toggle("nuit",r),o<=0){for(const i of n)e.style.removeProperty(i);lf=1;return}const s=Ol(Q.heure,{trou:0,defi:Q.etats.defi},0,rd()).bas;e.style.setProperty("--papier-nuit",`rgb(${s.map(i=>Math.round(i)).join(" ")})`),e.style.setProperty("--jour",`${(t.jour*100).toFixed(1)}%`),e.style.setProperty("--jour-gris",`${(t.gris*100).toFixed(1)}%`),e.style.setProperty("--teinte-nuit",`${(t.teinte*100).toFixed(1)}%`),lf=Number((t.teinte*100).toFixed(1))/100}const S1=new Map;function Yx(e,t=Ss()){const n=Math.min(1,p8.teinte/(t||1)),o=`${e}|${n.toFixed(3)}`;let r=S1.get(o);return r||(r=`#${[1,3,5].map(i=>Math.round(parseInt(e.slice(i,i+2),16)*n)).map(i=>i.toString(16).padStart(2,"0")).join("")}`,S1.set(o,r)),r}function lm(e,t=Ss()){const n=1/(t||1);return e.map(o=>Math.min(255,Math.round(o*n)))}function gn(e,t=Ss()){const n=`fixe|${e}|${t.toFixed(3)}`;let o=S1.get(n);return o||(o=`#${lm([1,3,5].map(s=>parseInt(e.slice(s,s+2),16)),t).map(s=>s.toString(16).padStart(2,"0")).join("")}`,S1.set(n,o)),o}function Xx(){return l.live&&!l.injecting&&l.slowGauge>=1&&!l.slowActive&&l.dlPhase==="none"&&!El("bleue")}function Kx(){return l.live&&!l.injecting&&l.wipeGauge>=1&&!l.bouOn&&l.tnPhase==="none"&&l.dlPhase==="none"&&!El("rouge")}function P1(e,t,n){return e&&l.live&&!l.injecting&&!l.dlLock&&t>=1&&!n}function Xd(e,t){return e+Math.random()*(t-e)}function sq(e){if(e<0||e>=ct.duree)return 0;if(e<ct.montee)return e/ct.montee;const t=(e-ct.montee)/(ct.duree-ct.montee);return 1-t*t*(3-2*t)}function iq(e){const t=Math.round(Xd(ct.vieMin,ct.vieMax)),n=Xd(ct.elanMin,ct.elanMax),o=Math.random()*6;return{x:e==="bleue"?o:l.width-o,y:Math.random()*l.height,vx:e==="bleue"?n:-n,vy:Xd(-.15,.15),vie:t,vieMax:t,r:Xd(ct.rMin,ct.rMax),cote:e}}function al(e){if(e<0)return 0;const t=Math.min(1,e/ct.course);return(1-Math.cos(Math.PI*t))/2}function B5(e,t){let{presence:n,t:o,c:r}=e;return t&&!e.pret&&(r=0,o=-1),t?r>=0?(r++,r>=ct.course&&(r=-1,o=0)):o>=0&&(o++,n=sq(o),o>=ct.duree&&(o=-1)):(o=-1,r=-1,n=Math.max(0,n-ct.tombe)),{presence:n,t:o,pret:t,c:r}}function R5(e,t){if(!(t<0||t>=ct.emission))for(let n=0;n<ct.debit;n++)l.nueeGrains.push(iq(e))}function aq(){const e=du(),t=B5({presence:l.nueeBleue,t:l.nueeBleueT,pret:l.nueeBleuePret,c:l.nueeBleueC},e&&(Xx()||P1(l.nueeBleuePret,l.slowGauge,l.slowActive))),n=B5({presence:l.nueeRouge,t:l.nueeRougeT,pret:l.nueeRougePret,c:l.nueeRougeC},e&&(Kx()||P1(l.nueeRougePret,l.wipeGauge,l.bouOn)));l.nueeBleue=t.presence,l.nueeBleueT=t.t,l.nueeBleuePret=t.pret,l.nueeRouge=n.presence,l.nueeRougeT=n.t,l.nueeRougePret=n.pret,l.nueeBleueC=t.c,l.nueeRougeC=n.c,R5("bleue",l.nueeBleueT),R5("rouge",l.nueeRougeT);const o=l.nueeGrains;for(let r=o.length-1;r>=0;r--){const s=o[r];s.x+=s.vx,s.y+=s.vy,s.vx*=ct.frein,s.vy=Math.max(-.35,Math.min(ct.erranceMax,s.vy+(Math.random()-.5)*ct.errance)),s.vie--,s.vie<=0&&o.splice(r,1)}}const F5=e=>[parseInt(e.slice(1,3),16),parseInt(e.slice(3,5),16),parseInt(e.slice(5,7),16)],cq={bleue:F5(Ti),rouge:F5(uu)};function ia(e,t=1){const[n,o,r]=lm(cq[e]);return`rgba(${n},${o},${r},${Math.min(1,Math.max(0,t)).toFixed(3)})`}const Kg=Ke.coudeTrait,Du=Kg*.9;function C2(e,t,n,o){t.length<2||(e.strokeStyle=n,e.lineWidth=o,e.beginPath(),t.forEach(([r,s],i)=>i===0?e.moveTo(r,s):e.lineTo(r,s)),e.stroke())}function $5(e,t,n,o){const r=[];if(n<=t)return r;const s=Math.max(1,Math.ceil((n-t)/2));for(let i=0;i<=s;i++)r.push(Ua(e,t+(n-t)*i/s,o));return r}function lq(e,t,n){const o=Zx(t),r=i=>t.pts[i],s=t.pts.length-1;if(t.lache<0&&(C2(e,$5(t,Math.max(0,t.sHaut),Math.min(t.sBas,t.long),o),ia(t.cote),Kg),t.cote==="rouge")){let i=-1;for(let a=t.iM+1;a<=s;a++)n<r(a).chute&&(i=Math.max(i,r(a).s));C2(e,$5(t,t.sBas,i,o),ia(t.cote),Kg)}for(let i=0;i<s;i++){const a=r(i);if(a.coupe<=n||a.mort<=n)continue;const c=Uc(t,i,n),u=Uc(t,i+1,n);if(c&&u)continue;const f=r(i+1),d=c?Ua(t,t.sBas,o):[a.x,a.y],h=u?Ua(t,t.sHaut,o):[f.x,f.y];let p=ia(t.cote),m=Du;if(n>=a.chute){const g=Number.isFinite(a.mort)?(n-a.chute)/Math.max(1,a.mort-a.chute):0;p=ia(t.cote,1-.75*Math.min(1,g)),m=Du+(.5-Du)*Math.min(1,g)}else{const g=kk(t,i,n);g>0&&(p=ia(t.cote,1-.5*g),m=Du+(.6-Du)*g)}C2(e,[d,h],p,m)}}function uq(e,t,n){if(l.dlFils.length===0&&l.dlGrains.length===0)return;const o=l.dlFilT;e.save(),e.translate(t,n),e.lineCap="round",e.lineJoin="round";for(const r of l.dlFils)lq(e,r,o);for(const r of l.dlGrains){const s=r.vie/r.vieMax;r.k==="fibre"?(e.strokeStyle=ia(r.cote),e.globalAlpha=.85*s,e.lineWidth=.8,e.beginPath(),e.moveTo(r.x,r.y),e.lineTo(r.x-Math.sign(r.vx||1)*r.r,r.y+.8),e.stroke()):(e.fillStyle=ia(r.cote),e.globalAlpha=r.k==="miette"?.85*s:.6*s,e.beginPath(),e.arc(r.x,r.y,r.r*(r.k==="cendre"?.5+.5*s:1),0,6.2832),e.fill())}e.globalAlpha=1,e.restore()}function at(e,t){return e+Math.random()*(t-e)}const nt={w:Ke.ref,bord:0,r:Ke.coudeR,cote:Ke.coudeCote,rb:Ke.coinBas,bas:Ke.basLong};function fq(e){Object.assign(nt,e)}function ld(e){const t=Math.max(0,e.w/2-e.bord-e.r),n=Math.PI/2*e.r,o=Math.max(0,e.cote),r=Math.PI/2*Math.max(0,e.rb),s=Math.max(0,e.bas);return{droit:t,arc:n,cote:o,coin:r,bas:s,total:t+n+o+r+s}}function vk(e=nt){const t=ld(e);return t.total>0?t.droit/t.total:1}function dq(e=nt){const t=ld(e);return t.total>0?(t.droit+t.arc)/t.total:1}function hq(e,t=nt){const n=ld(t),o=n.droit+n.arc+n.cote*Ke.fonduDepuis;if(n.total<=o)return e>=1?1:0;const r=(Math.max(0,Math.min(1,e))*n.total-o)/(n.total-o);return Math.max(0,Math.min(1,r))}function Aa(e,t,n=nt){const o=ld(n);let r=Math.max(0,Math.min(1,t))*o.total,s,i;if(r<=o.droit)s=n.w/2-r,i=0;else if((r-=o.droit)<=o.arc){const a=n.r>0?r/n.r:0;s=n.bord+n.r-n.r*Math.sin(a),i=n.r-n.r*Math.cos(a)}else if((r-=o.arc)<=o.cote)s=n.bord,i=n.r+r;else if((r-=o.cote)<=o.coin){const a=n.rb>0?r/n.rb:0;s=n.bord+n.rb-n.rb*Math.cos(a),i=n.r+o.cote+n.rb*Math.sin(a)}else s=n.bord+n.rb+Math.min(r-o.coin,o.bas),i=n.r+o.cote+n.rb;return{x:e==="bleue"?s:n.w-s,y:i}}function pq(e,t){return Aa(e,al(t)).x/nt.w}function mq(e,t){return Aa(e,al(t)).y}function um(e){l.filetGrains.length<Ke.max&&l.filetGrains.push(e)}function gq(e,t){const n=pq(e,t),o=mq(e,t),r=e==="bleue"?1:-1;for(let s=0;s<Ke.traineeDebit;s++){const i=Math.round(at(22,46));um({cote:e,u:n,y:o+at(-1,1),vx:r*at(0,.35),vy:at(-.25,.45),vie:i,vieMax:i,r:at(.6,1.5)})}}function yq(e){const t=Aa(e,1),n=t.x/nt.w,o=e==="bleue"?1:-1;for(let r=0;r<Ke.bris;r++){const s=Math.round(at(20,40));um({cote:e,u:n,y:t.y,vx:o*at(.2,1.4),vy:at(-.8,1.4),vie:s,vieMax:s,r:at(.8,1.8)})}}function bq(e){if(vq(e),Math.random()>Ke.fumee)return;const t=Math.round(at(50,95)),n=at(.01,.49);um({cote:e,u:e==="bleue"?n:1-n,y:at(-1,1),vx:at(-.12,.12),vy:at(-.22,.22),vie:t,vieMax:t,r:at(.6,1.7)})}function xq(e,t){const n=nt.bord+t;return{u:(e==="bleue"?n:nt.w-n)/nt.w,y:nt.r+Math.random()*nt.cote}}function vq(e){if(nt.cote<=0||Math.random()>Ke.fumeeCote)return;const t=Math.random()<.5,n=xq(e,t?-at(1,3):at(1,4)),o=Math.round(at(50,95)),r=e==="bleue"?1:-1;um({cote:e,u:n.u,y:n.y,vx:r*(t?-at(.02,.1):at(.05,.3)),vy:at(-.15,.15),vie:o,vieMax:o,r:at(.6,1.7),pale:t?1:Ke.dedans})}function Mq(e,t,n,o){const r=l.coudes[e];n?(r.a=1,r.v=1,r.e=t>=0?Math.max(r.e,al(t)):r.e>0?1:0):o!==null&&r.e>0&&r.a>=1?(r.v=Math.max(0,Math.min(r.v,o)),r.v<=0&&(r.a=0,r.e=0)):(r.a=Math.max(0,r.a-Ke.coudeTombe),r.a===0&&(r.e=0))}function wq(e){if(l.injecting)return null;const t=DI(e);return t!==null?t:e==="bleue"?l.slowActive?l.slowGauge:null:l.bouOn?l.wipeGauge:null}function Aq(){const e=te();for(const n of["bleue","rouge"]){const o=n==="bleue"?l.nueeBleueC:l.nueeRougeC,r=n==="bleue"?l.nueeBleuePret:l.nueeRougePret;if(Mq(n,o,r,wq(n)),e)continue;o>0&&gq(n,o);const s=n==="bleue"?l.nueeBleueT:l.nueeRougeT;o<0&&s===0&&yq(n),r&&o<0&&bq(n)}const t=l.filetGrains;for(let n=t.length-1;n>=0;n--){const o=t[n];o.u+=o.vx/Ke.ref,o.y+=o.vy,o.vx*=.96,o.vy=o.vy*.97+(Math.random()-.5)*.05,o.vie--,o.vie<=0&&t.splice(n,1)}}const I5=e=>[1,3,5].map(t=>parseInt(e.slice(t,t+2),16)),Cq={bleue:I5(Ti),rouge:I5(uu)};function ma(e,t){const[n,o,r]=lm(Cq[e]);return`rgba(${n},${o},${r},${t.toFixed(3)})`}let q5=null,Mk=0,Wr=null,T1=!1;function kq(){if(!Wr)return null;const e=Wr.y0-Wr.oy;return{yF:e,r:nt.r,haut:e+nt.r,bas:e+nt.r+nt.cote,xG:nt.bord-Wr.ox,xD:nt.w-nt.bord-Wr.ox}}let Kd=null;function Lq(e,t,n){const o=e.closest("#taw")?.querySelector(".g-cadre"),r=D("tawSlowBar");if(!o||!r)return n/2;const s=e.getBoundingClientRect(),i=o.getBoundingClientRect(),a=r.getBoundingClientRect(),c=getComputedStyle(o),u=parseFloat(c.borderLeftWidth)||0,f=parseFloat(c.borderTopLeftRadius)||0,d=a.top+a.height/2-s.top,h=i.top-s.top+f;Mk=a.left-s.left;const p=D("tawCanvas")?.getBoundingClientRect();p&&(Wr={y0:d,ox:p.left-s.left,oy:p.top-s.top});const m=i.left-s.left+u/2;return fq({w:t,bord:m,r:Math.max(0,h-d),cote:Math.max(0,i.height-2*f),rb:f,bas:Math.max(0,Math.min(Ke.basLong,(t/2-m-f)/2))}),d}function Eq(){const e=D("tawFiletFx");if(!(e instanceof HTMLCanvasElement))return null;const t=e.clientWidth,n=e.clientHeight;if(!(t>0&&n>0))return null;const o=Lq(e,t,n);if(e!==q5&&(q5=e,Kd=e.getContext("2d"),T1=!1),!Kd)return null;const r=window.devicePixelRatio||1,s=Math.round(t*r),i=Math.round(n*r);return(e.width!==s||e.height!==i)&&(e.width=s,e.height=i,T1=!1),Kd.setTransform(r,0,0,r,0,0),{c:Kd,w:t,h:n,y0:o}}function _5(e,t,n,o){const r=Aa(t,al(n)),s=r.x,i=o+r.y,a=al(n),c=al(Math.max(0,n-Ke.traineePas)),u=10;e.lineCap="round",e.lineWidth=2.6;for(let y=0;y<u;y++){const b=Aa(t,c+(a-c)*y/u),M=Aa(t,c+(a-c)*(y+1)/u),x=(y+1)/u;e.strokeStyle=ma(t,x<.6?.45*x/.6:.45+(x-.6)/.4*.5),e.beginPath(),e.moveTo(b.x,o+b.y),e.lineTo(M.x,o+M.y),e.stroke()}const d=6.5*(1+.28*Math.sin(n*.55)+.12*Math.sin(n*1.7)),h=e.createRadialGradient(s,i,0,s,i,d),[p,m,g]=Pr();h.addColorStop(0,`rgba(${p},${m},${g},0.95)`),h.addColorStop(.16,ma(t,1)),h.addColorStop(.45,ma(t,.55)),h.addColorStop(1,ma(t,0)),e.fillStyle=h,e.beginPath(),e.arc(s,i,d,0,6.2832),e.fill()}function D1(e){const t=l.coudes[e];return t.a>0&&t.e>vk()}function Sq(){return!D1("bleue")&&!D1("rouge")&&l.filetGrains.length===0&&l.nueeBleueC<0&&l.nueeRougeC<0&&l.dlFils.length===0&&l.dlGrains.length===0}function O5(e,t,n){const o=l.coudes[t],r=vk();if(!D1(t))return;const s=o.a,i=Math.min(o.e,r+(1-r)*o.v);if(i<=r)return;const a=dq(),c=ld(nt),u=(c.droit+c.arc+c.cote*Ke.fonduDepuis)/c.total,f=(A,w,C)=>{const E=Math.max(2,Math.ceil((w-A)*c.total/C)),L=[];for(let T=0;T<=E;T++){const P=Aa(t,A+(w-A)*T/E);L.push({x:P.x,y:n+P.y})}return L},d=A=>{e.beginPath(),A.forEach((w,C)=>C===0?e.moveTo(w.x,w.y):e.lineTo(w.x,w.y))},[h,p,m]=Pr(),g=A=>`rgba(${h},${p},${m},${A.toFixed(3)})`,y=Math.min(i,u),b=f(r,Math.min(y,a),1.5),M=y>a?f(a,y,1.5):[];if(M.length&&(e.lineCap="butt",e.strokeStyle=g(o.a),e.lineWidth=Ke.coudeGomme,d(M),e.stroke()),e.lineCap="round",e.lineJoin="round",e.strokeStyle=ma(t,s),e.lineWidth=Ke.coudeTrait,d(b.concat(M.slice(1))),e.stroke(),i<=u)return;const x=f(u,i,3);e.lineCap="butt";for(let A=0;A+1<x.length;A++){const w=u+(i-u)*(A+.5)/(x.length-1),C=1-hq(w),E=[x[A],x[A+1]];e.strokeStyle=g(o.a*C),e.lineWidth=Ke.coudeGomme,d(E),e.stroke(),e.strokeStyle=ma(t,s*C),e.lineWidth=Ke.coudeTrait,d(E),e.stroke()}}function U5(e,t){if(!e)return;const n=D1(t)||l.dlRetrait[t];n&&e.style.setProperty("--coude",`${(nt.bord+nt.r-Mk).toFixed(2)}px`),e.classList.contains("coude")!==n&&e.classList.toggle("coude",n)}function N5(){const e=Eq();if(!e)return;const{c:t,w:n,h:o,y0:r}=e,s=D("tawSlowBar"),i=D("tawWipeBar");U5(s,"bleue"),U5(i,"rouge");const a=Sq()||pa();if(!(a&&!T1)&&(t.clearRect(0,0,n,o),T1=!a,!a)){O5(t,"bleue",r),O5(t,"rouge",r);for(const c of l.filetGrains){const u=c.u*n,f=r+c.y,d=c.vie/c.vieMax,h=Math.min(1,(1-d)*6)*d*Ke.grainAlpha*(c.pale??1);t.fillStyle=ma(c.cote,h),t.beginPath(),t.arc(u,f,c.r,0,6.2832),t.fill()}l.nueeBleueC>=0&&_5(t,"bleue",l.nueeBleueC,r),l.nueeRougeC>=0&&_5(t,"rouge",l.nueeRougeC,r),Wr&&uq(t,Wr.ox,Wr.oy),Hx(t)}}function Pq(e){const{cols:t,rows:n,cote:o,x0:r,y0:s}=e,i=[];for(let u=0;u<n;u++)for(let f=0;f<t;f++){const d=u*t+f,h=r+f*o,p=s+u*o;i.push({x:r+(f+.5)*o,y:s+(u+.5)*o,poly:[[h,p],[h+o,p],[h+o,p+o],[h,p+o]],nb:[u>0?d-t:-1,f<t-1?d+1:-1,u<n-1?d+t:-1,f>0?d-1:-1]})}const a=r+t*o,c=s+n*o;return{cases:i,cote:o,entree:(n-1)/2*t,xEntree:e.xEntree,fixes:[],bouche:[[r,e.milieu-e.g],[r,e.milieu+e.g]],contour:[{base:[[r,s],[a,s]],graine:.31,chute:.2,rebours:!1},{base:[[a,s],[a,c]],graine:.83,chute:.37,rebours:!1},{base:[[r,c],[a,c]],graine:.71,chute:.54,rebours:!0},{base:[[r,s],[r,c]],graine:.18,chute:.71,rebours:!0}],grille:{cols:t,rows:n,x0:r,y0:s}}}function Zg(e,t){const n=e.length-1,[o,r]=t,s=(o[0]+r[0])/2,i=(o[1]+r[1])/2;let a=0,c=1/0;for(let b=0;b<n;b++){const[M,x]=e[b],[A,w]=e[b+1],[C,E]=ud(M,x,A,w,s,i),L=Math.hypot(C-s,E-i);L<c&&(c=L,a=b)}const[u,f]=e[a],[d,h]=e[a+1],p=([b,M])=>(b-u)*(d-u)+(M-f)*(h-f),m=p(o)>=p(r);let g=0;for(let b=1;b<n;b++){const[M,x]=e[b],[A,w]=e[g];(M>A+1e-6||M>A-1e-6&&Math.abs(x-i)<Math.abs(w-i))&&(g=b)}const y=(b,M)=>{const x=[b];let A=M>0?(a+1)%n:a;for(let w=0;w<n;w++){const C=e[A],E=x[x.length-1];if((C[0]!==E[0]||C[1]!==E[1])&&x.push(C),A===g)break;A=(A+M+n)%n}return x};return{haut:y(o,m?1:-1),bas:y(r,m?-1:1)}}function fm(e){let t=0;for(let n=1;n<e.length;n++){const[o,r]=e[n-1],[s,i]=e[n];t+=Math.hypot(s-o,i-r)}return t}function ey(e,t){const n=[];return e.forEach((o,r)=>{const s=t[r]?[...o].reverse():[...o];n.push(...n.length?s.slice(1):s)}),n}function uf(e,t,n){let o=!1;for(let r=0,s=e.length-1;r<e.length;s=r++){const[i,a]=e[r],[c,u]=e[s];a>n!=u>n&&t<(c-i)*(n-a)/(u-a)+i&&(o=!o)}return o}function ud(e,t,n,o,r,s){if(e===n)return[e,Math.min(Math.max(s,Math.min(t,o)),Math.max(t,o))];if(t===o)return[Math.min(Math.max(r,Math.min(e,n)),Math.max(e,n)),t];const i=n-e,a=o-t,c=Math.min(1,Math.max(0,((r-e)*i+(s-t)*a)/(i*i+a*a)));return[e+c*i,t+c*a]}function k2(e,t,n,o){const r=t.x0-o,s=t.y0-o,i=Math.max(1,Math.ceil((t.x1+o-r)/n)),a=Math.max(1,Math.ceil((t.y1+o-s)/n)),c=Array.from({length:i*a},()=>[]),u=(f,d)=>Math.min(d-1,Math.max(0,f));return e.forEach(([f,d,h,p],m)=>{const g=u(Math.floor((f-o-r)/n),i),y=u(Math.floor((h+o-r)/n),i),b=u(Math.floor((d-o-s)/n),a),M=u(Math.floor((p+o-s)/n),a);for(let x=b;x<=M;x++)for(let A=g;A<=y;A++)c[x*i+A].push(m)}),{x0:r,y0:s,pas:n,cols:i,rows:a,listes:c}}const Tq=[];function wk(e,t,n){const o=Math.floor((t-e.x0)/e.pas),r=Math.floor((n-e.y0)/e.pas);return o>=0&&r>=0&&o<e.cols&&r<e.rows?e.listes[r*e.cols+o]:Tq}function L0(e){let t=1/0,n=1/0,o=-1/0,r=-1/0;for(const[s,i]of e)t=Math.min(t,s),n=Math.min(n,i),o=Math.max(o,s),r=Math.max(r,i);return[t,n,o,r]}function Dq(e,t,n){const o=e/2,r=t/2;let s=t*Wt.hauteur/2,i=s*Wt.rapport;i>e*Wt.largeur/2&&(i=e*Wt.largeur/2,s=i/Wt.rapport);const a=[];for(let p=2;p<=Wt.lobes+1;p++)a.push({k:p,p:n()*Math.PI*2,w:n()*.6+.4/(p-1)});const c=a.reduce((p,m)=>p+m.w,0)||1,u=p=>1+Wt.bosses*a.reduce((m,g)=>m+g.w*Math.sin(g.k*p+g.p),0)/c;let f=1;for(let p=0;p<360;p++)f=Math.max(f,u(p/360*Math.PI*2));const d=i/f,h=s/f;return{dedans:(p,m)=>{const g=(p-o)/d,y=(m-r)/h;return Math.hypot(g,y)<u(Math.atan2(y,g))},x0:o-i*1.05,x1:o+i*1.05,y0:r-s*1.05,y1:r+s*1.05}}function Bq(e,t,n,o){const r=Math.floor((e.x1-e.x0)/o),s=Math.floor((e.y1-e.y0)/o),i=Math.round(t/2-r*o/2),a=Math.round(n/2-s*o/2),c=[];for(let u=0;u<s;u++)for(let f=0;f<r;f++){const d=i+f*o,h=a+u*o,p=u*r+f;c.push({x:d+o/2,y:h+o/2,poly:[[d,h],[d+o,h],[d+o,h+o],[d,h+o]],nb:[u>0?p-r:-1,f<r-1?p+1:-1,u<s-1?p+r:-1,f>0?p-1:-1]})}return c}function Rq(e,t,n,o,r){const s=(n[0]+o[0])/2,i=(n[1]+o[1])/2,a=o[0]-n[0],c=o[1]-n[1],u=[],f=[],d=e.length;let h=e[0],p=(h[0]-s)*a+(h[1]-i)*c;const m=p;for(let g=0;g<d;g++){const y=e[g+1<d?g+1:0],b=g+1<d?(y[0]-s)*a+(y[1]-i)*c:m,M=t[g];if(p<=0&&b<=0)u.push(h),f.push(M);else if(p<=0){const x=p/(p-b);u.push(h,[h[0]+(y[0]-h[0])*x,h[1]+(y[1]-h[1])*x]),f.push(M,r)}else if(b<=0){const x=p/(p-b);u.push([h[0]+(y[0]-h[0])*x,h[1]+(y[1]-h[1])*x]),f.push(M)}h=y,p=b}return[u,f]}function Q5(e,t){let n=0;for(const o of e){const r=o[0]-t[0],s=o[1]-t[1];n=Math.max(n,r*r+s*s)}return n}const j5=(e,t)=>(e+1048576)*2097152+(t+1048576);function Fq(e){let t=0,n=0,o=0;for(let r=0;r<e.length;r++){const[s,i]=e[r],[a,c]=e[(r+1)%e.length],u=s*c-a*i;t+=u,n+=(s+a)*u,o+=(i+c)*u}return t?[n/(3*t),o/(3*t)]:e[0]}function $q(e,t,n){const o=2*t,r=e.x0-o,s=e.x1+o,i=e.y0-o,a=e.y1+o,c=Math.ceil((s-r)/t),u=Math.ceil((a-i)/t);let f=[];for(let y=0;y<u;y++)for(let b=0;b<c;b++){const M=y%2?.5:0;f.push([r+(b+.5+M+(n()-.5)*Wt.desordre)*t,i+(y+.5+(n()-.5)*Wt.desordre)*t])}const d=Wt.portee*t,h=()=>{let y=1/0,b=1/0,M=-1/0,x=-1/0;for(const[L,T]of f)y=Math.min(y,Math.floor(L/d)),b=Math.min(b,Math.floor(T/d)),M=Math.max(M,Math.floor(L/d)),x=Math.max(x,Math.floor(T/d));const A=M-y+1,w=x-b+1,C=Array.from({length:A*w},()=>[]);f.forEach(([L,T],P)=>{C[(Math.floor(T/d)-b)*A+Math.floor(L/d)-y].push(P)});const E=[];return f.map((L,T)=>{let P=[[r,i],[s,i],[s,a],[r,a]],S=[-1,-1,-1,-1];const $=Math.floor(L[0]/d),F=Math.floor(L[1]/d);E.length=0;for(let I=-1;I<=1;I++)for(let B=-1;B<=1;B++){const O=$+I-y,U=F+B-b;if(O<0||U<0||O>=A||U>=w)continue;const J=C[U*A+O];for(const G of J){const Y=f[G];G!==T&&Math.abs(Y[0]-L[0])<=d&&Math.abs(Y[1]-L[1])<=d&&E.push(G)}}E.sort((I,B)=>I-B);let R=Q5(P,L);for(const I of E){const B=f[I];if(P.length<3||Math.hypot(B[0]-L[0],B[1]-L[1])<1e-6)continue;const O=B[0]-L[0],U=B[1]-L[1];O*O+U*U>4*R*(1+1e-9)+1e-6||([P,S]=Rq(P,S,L,B,I),R=Q5(P,L))}return{x:L[0],y:L[1],poly:P,nb:S}})};let p=h();for(let y=0;y<Wt.detente;y++)f=p.map((b,M)=>b.poly.length>=3?Fq(b.poly):f[M]),p=h();const m=new Map,g=([y,b])=>{const M=Math.round(y*100),x=Math.round(b*100);for(let w=-1;w<=1;w++)for(let C=-1;C<=1;C++){const E=m.get(j5(M+w,x+C));if(E&&Math.hypot(E[0]-y,E[1]-b)<.01)return E}const A=[y,b];return m.set(j5(M,x),A),A};for(const y of p){const b=[],M=[];for(y.poly.forEach((x,A)=>{const w=g(x);if(b.length&&b[b.length-1]===w){M[M.length-1]=y.nb[A];return}b.push(w),M.push(y.nb[A])});b.length>1&&b[0]===b[b.length-1];)b.pop(),M.pop();y.poly=b,y.nb=M}return p}function Iq(e,t){const[n,o]=e.poly[t],[r,s]=e.poly[(t+1)%e.poly.length];return Math.hypot(r-n,s-o)}function Ak(e,t){return Math.max(Wt.passage*e,2*t+1+2*Wt.ploieMin)}const Ck=e=>e/2-1,Zd=3;function G5(e,t,n,o,r){let s=0,i=1;const a=t[0]-e[0],c=t[1]-e[1],u=(f,d)=>{if(Math.abs(f)<1e-12)return d>=0;const h=d/f;return f<0?s=Math.max(s,h):i=Math.min(i,h),s<=i};return u(a,n-e[0])&&u(-c,e[1]-o)&&u(c,r-e[1])}function qq(e,t,n,o,r,s,i,a=Wt.voronoi){const c=Dq(e,t,r),u=o==="voronoi"?$q(c,n*a,r):Bq(c,e,t,n),f=u.map(z=>z.poly.length>=3&&c.dedans(z.x,z.y)),d=Ak(o==="voronoi"?n*a:n,s),h=(z,N)=>{const K=u[z],Z=K.nb[N];return Z>=0&&!!f[Z]&&Iq(K,N)>=d},p=(z,N)=>{const K=u[z].nb[N];return K<0||!f[K]},m=new Int32Array(u.length).fill(-1),g=[];u.forEach((z,N)=>{if(!f[N]||m[N]>=0)return;const K=g.length;let Z=0;m[N]=K;for(const se=[N];se.length;Z++){const de=se.pop();u[de].nb.forEach((Me,Ue)=>{h(de,Ue)&&m[Me]<0&&(m[Me]=K,se.push(Me))})}g.push(Z)});const y=g.indexOf(Math.max(...g));let b=-1,M=-1,x=-1,A=1/0,w=[[0,0],[0,0]],C=0;if(u.forEach((z,N)=>{if(!f[N]||m[N]!==y)return;const K=z.poly.length,Z=se=>{const[de,Me]=z.poly[se],[Ue,kt]=z.poly[(se+1)%K];return p(N,se)&&Me-kt>=Math.abs(Ue-de)&&Me>kt};for(let se=0;se<K;se++){if(!Z(se)||Z((se-1+K)%K))continue;let de=se;for(;Z((de+1)%K)&&(de+1)%K!==se;)de=(de+1)%K;const Me=z.poly[se],Ue=z.poly[(de+1)%K],kt=Me[1]-Ue[1],ke=Ck(n);if(ke<i+2||kt<2*ke+2||Math.abs(Ue[0]-Me[0])>.6*kt)continue;const he=Math.min(Math.max(z.y,Ue[1]+ke+1),Me[1]-ke-1),Le=(Me[0]+Ue[0])/2+Math.abs(he-t/2)*3;if(Le>=A)continue;const je=ir=>[Me[0]+(Ue[0]-Me[0])*(Me[1]-ir)/kt,ir],Mn=je(he-ke),Kt=je(he+ke),Ir=Math.max(Mn[0],Kt[0])+ke+1;S(z.poly,Ir,Mn[1],Kt[1])&&P(N,se,de,Math.min(Mn[0],Kt[0])-.5,he-ke-Zd,he+ke+Zd)&&(A=Le,b=N,M=se,x=de,w=[Mn,Kt],C=Ir)}}),b<0)return null;{const z=u[b],N=z.poly.length;if(x!==M){const K=[];for(let de=0;de<N;de++)(M<=x?de>M&&de<=x:de>M||de<=x)||K.push(de);const Z=K.map(de=>z.poly[de]),se=K.map(de=>de===M?-1:z.nb[de]);M=K.indexOf(M),z.poly=Z,z.nb=se}}const E=new Uint8Array(u.length);E[b]=1;for(const z=[b];z.length;){const N=z.pop();u[N].nb.forEach((Z,se)=>{h(N,se)&&!E[Z]&&(E[Z]=1,z.push(Z))})}u.forEach((z,N)=>{E[N]||(f[N]=!1)});const L=new Int32Array(u.length).fill(-1),T=[];u.forEach((z,N)=>{f[N]&&(L[N]=T.length,T.push({x:z.x,y:z.y,poly:z.poly,nb:[]}))});function P(z,N,K,Z,se,de){for(let Me=0;Me<u.length;Me++){if(!f[Me]||m[Me]!==y)continue;const Ue=u[Me],kt=Ue.poly.length;for(let ke=0;ke<kt;ke++)if(!h(Me,ke)&&!(Me===z&&(N<=K?ke>=N&&ke<=K:ke>=N||ke<=K))&&G5(Ue.poly[ke],Ue.poly[(ke+1)%kt],Z,se,de))return!1}return!0}function S(z,N,K,Z){return[K+s,(K+Z)/2,Z-s].every(se=>uf(z,N,se)&&Oq(z,N,se)>=s)}const $=[];u.forEach((z,N)=>{if(!f[N])return;const K=L[N];T[K].nb=z.nb.map((Z,se)=>h(N,se)?L[Z]:(Z>=0&&f[Z]&&Z>N&&$.push({base:[z.poly[se],z.poly[(se+1)%z.poly.length]],cases:[K,L[Z]]}),-1))});const F=[],R=u[b],I=R.poly[M],B=R.poly[(M+1)%R.poly.length];u.forEach((z,N)=>{f[N]&&z.poly.forEach((K,Z)=>{!p(N,Z)||N===b&&Z===M||F.push({a:K,b:z.poly[(Z+1)%z.poly.length],i:L[N],pris:!1})})});const O=(z,N)=>Math.abs(z[0]-N[0])<.01&&Math.abs(z[1]-N[1])<.01,U=[I,B];let J=B,G=[B[0]-I[0],B[1]-I[1]];for(let z=0;z<=F.length&&!O(J,I);z++){let N=null,K=1/0;for(const Z of F){if(Z.pris||!O(Z.a,J))continue;const se=[Z.b[0]-Z.a[0],Z.b[1]-Z.a[1]],de=Math.atan2(G[0]*se[1]-G[1]*se[0],G[0]*se[0]+G[1]*se[1]);de<K&&(K=de,N=Z)}if(!N)return null;N.pris=!0,U.push(N.b),J=N.b,G=[N.b[0]-N.a[0],N.b[1]-N.a[1]]}if(!O(J,I))return null;U[U.length-1]=I;for(const z of F)z.pris||$.push({base:[z.a,z.b],cases:[z.i,z.i]});const{haut:Y,bas:X}=Zg(U,w),ve=[Y,X].map(z=>{const[N,K,Z]=z,se=Math.hypot(K[0]-N[0],K[1]-N[1])<Wt.recolle,[de,Me]=se?[K,Z]:[N,K];return Me&&Me[0]-de[0]<-.5*Math.abs(Me[1]-de[1])?null:de});if(!ve[0]||!ve[1]||(w=[ve[0],ve[1]],!S(R.poly,C,w[0][1],w[1][1])))return null;{const z=Math.min(w[0][0],w[1][0])-.5,N=w[0][1]-Zd,K=w[1][1]+Zd;for(let Z=1;Z<U.length;Z++)if(G5(U[Z-1],U[Z],z,N,K))return null}return{cases:T,cote:n,entree:L[b],contour:Uq(U,r),bouche:w,xEntree:C,fixes:$,grille:null,creusage:{suite:Wt.suite,porte:Wt.porte}}}function _q(e,t,n,o,r,s){const i=n,a=Ck(n);if(a<r+2)return null;const c=Ak(n,o),u=Math.min(t*Hi.hauteur/2,e*Hi.largeur/2),f=Math.max(2,Math.floor(u/i-Hi.coeur)),d=B=>(Hi.coeur+B-1)*i,h=[1,Hi.premier];for(let B=2;B<=f;B++){const O=h[B-1],U=2*Math.PI*(d(B)+i/2)/O,J=2*d(B)*Math.sin(Math.PI/(2*O));h.push(U>Hi.dedouble*i&&J>=c?O*2:O)}const p=[0];for(let B=1;B<=f;B++)p.push(p[B-1]+h[B-1]);const m=h[f],g=(B,O)=>{const U=h[B];return p[B]+(O%U+U)%U},y=B=>m/h[B],b=e/2,M=t/2,x=2*Math.PI/m,A=Math.PI-x/2,w=B=>A+(B%m+m)%m*x,C=(B,O)=>{const U=w(O);return[b+B*Math.cos(U),M+B*Math.sin(U)]},E=(B,O)=>[b+B*Math.cos(O),M+B*Math.sin(O)],L=(B,O,U)=>{const J=Math.max(2,Math.ceil((U-O)*x*B/4)),G=w(O),Y=[C(B,O)];for(let X=1;X<J;X++)Y.push(E(B,G+(U-O)*x*X/J));return Y.push(C(B,U)),Y},T=d(f+1),P=Math.asin(a/T),S=E(T,Math.PI-P),$=E(T,Math.PI+P),F=()=>{const B=Math.max(1,Math.ceil((x/2-P)*T/4)),O=w(0),U=w(1),J=[C(T,0)];for(let G=1;G<B;G++)J.push(E(T,O+(Math.PI-P-O)*G/B));J.push(S,$);for(let G=1;G<B;G++)J.push(E(T,Math.PI+P+(U-Math.PI-P)*G/B));return J.push(C(T,1)),J},R=[];{const B=d(1),O=y(1),U=Array.from({length:Hi.premier},(J,G)=>L(B,G*O,(G+1)*O));R.push({x:b,y:M,poly:U.map(J=>J[0]),nb:U.map((J,G)=>g(1,G)),arcs:U,fin:U.flatMap(J=>J.slice(0,-1))})}for(let B=1;B<=f;B++){const O=h[B],U=y(B),J=d(B),G=d(B+1);for(let Y=0;Y<O;Y++){const X=Y*U,ve=X+U,z=[],N=[],K=[];if(B===f){const Ue=B===f&&Y===0?F():L(G,X,ve);z.push(Ue[0]),N.push(-1),K.push(Ue)}else{const Ue=h[B+1]/O,kt=y(B+1);for(let ke=0;ke<Ue;ke++){const he=L(G,X+ke*kt,X+(ke+1)*kt);z.push(he[0]),N.push(g(B+1,Y*Ue+ke)),K.push(he)}}z.push(C(G,ve)),N.push(g(B,Y+1)),K.push(null),z.push(C(J,ve)),N.push(B===1?0:g(B-1,Math.floor(Y*h[B-1]/O))),K.push(L(J,X,ve).reverse()),z.push(C(J,X)),N.push(g(B,Y-1)),K.push(null);const Z=[];z.forEach((Ue,kt)=>{const ke=K[kt];ke?Z.push(...ke.slice(0,-1)):Z.push(Ue)});const se=w(X)+U*x/2,[de,Me]=E((J+G)/2,se);R.push({x:de,y:Me,poly:z,nb:N,arcs:K,fin:Z})}}const I=[];for(let B=0;B<m;B++){const O=R[g(f,B)].arcs?.[0];I.push({base:O,graine:s(),chute:s(),rebours:!1})}return{cases:R,cote:n,entree:g(f,0),contour:I,bouche:[$,S],xEntree:Math.max($[0],S[0])+a+1,fixes:[],grille:null}}function Oq(e,t,n){let o=1/0;for(let r=0;r<e.length;r++){const[s,i]=e[r],[a,c]=e[(r+1)%e.length],[u,f]=ud(s,i,a,c,t,n);o=Math.min(o,Math.hypot(u-t,f-n))}return o}function Uq(e,t){const n=e.length-1,o=a=>{const c=e[(a-1+n)%n],u=e[a],f=e[(a+1)%n],d=(u[0]-c[0])*(f[1]-u[1])-(u[1]-c[1])*(f[0]-u[0]),h=(u[0]-c[0])*(f[0]-u[0])+(u[1]-c[1])*(f[1]-u[1]);return Math.abs(d)<1e-6*Math.hypot(u[0]-c[0],u[1]-c[1])*Math.hypot(f[0]-u[0],f[1]-u[1])&&h>0};let r=0;for(;r<n&&o(r);)r++;const s=[];let i=[e[r%n]];for(let a=1;a<=n;a++){const c=(r+a)%n;i.push(e[c]),(a===n||!o(c))&&(s.push({base:[i[0],i[i.length-1]],graine:t(),chute:t(),rebours:!1}),i=[e[c]])}return s}function Nq(){const e=kq();if(e)return e;const t=l.width,n=l.height,o=Ke.coudeR;return{yF:6-o,r:o,haut:6,bas:n-6,xG:-Ve,xD:t+Ve}}let B1=0;const ty=(e,t,n)=>e+(t-e)*n,Qq=(e,t,n)=>{const o=V((n-e)/(t-e),0,1);return o*o*(3-2*o)},vt=(e,t)=>e+Math.random()*(t-e),me=(e,t)=>e.pts[t],Dl=e=>e.cote==="bleue"?-1:1;function jq(e){const t=V(e,0,1);return V(t+.012*Math.sin(2*Math.PI*10*t),0,1)}function Gq(e){let t=Bl(e);const n=nv(t,l.currentSpeed);let o=0;for(;t>0&&o<4e3;)t=ov(t,n),o++;return Math.max(1,o)}function Zx(e){if(e.cote==="bleue")return e.bord0+l.dlXG+Ve;const t=l.dlLab,n=l.width+Ve;return t?e.bord0-Math.max(0,n-Math.min(n,t.boite.x1+l.dlS)):e.bord0}function Ua(e,t,n){if(t<e.arc){const o=-Math.PI/2+Dl(e)*Math.PI*t/(2*e.arc);return[e.ax+e.r*Math.cos(o)+(n-e.bord0),e.yF+e.r+e.r*Math.sin(o)]}return[n,e.haut+t-e.arc]}function Uc(e,t,n){const o=me(e,t);return e.cote==="rouge"&&t>e.iM?n<o.chute:e.lache<0&&o.s>e.sHaut&&o.s<e.sBas}function zq(e,t){return Qq(e.necrose,e.cede,t)}function kk(e,t,n){return t>=Ee.jonction||n>=e.cede?0:zq(e,n)*(1-t/Ee.jonction*.6)}function Vq(e,t,n){const o=e==="bleue"?-1:1,r=o<0?t.xG:t.xD,s=Math.PI/2*t.r,i=s+Math.max(0,t.bas-t.haut),a=Ee.points,c=l.dlFilD,u=Math.round((o<0?Ee.cedeBleue:Ee.cedeRouge)*c),f={cote:e,pts:[],long:i,arc:s,ax:r-o*t.r,ay:t.yF,bord0:r,haut:t.haut,r:t.r,yF:t.yF,sHaut:0,sBas:1/0,iM:a,fin:a,lache:-1,necrose:u-Ee.necrose,cede:u,bouts:[]};for(let d=0;d<=a;d++){const h=d*i/a,[p,m]=Ua(f,h,r);f.pts.push({x:p,y:m,px:p,py:m,s:h,chute:1/0,mort:1/0,coupe:1/0,ph:[d*.4+Math.random(),d*.27+2*Math.random(),6*Math.random()]})}if(e==="rouge"){const d=s+(n.milieu-t.haut);f.iM=V(Math.round(d/i*a),2,a-2),f.fin=f.iM;const h=i/a;let p=a;for(;p>f.iM+1;){const m=Math.max(1,Math.round(vt(Ee.boutMin,Ee.boutMax)/h)),g=p-m<=f.iM+2?f.iM+1:p-m;f.bouts.push([g,p]),g-1>f.iM&&(me(f,g-1).coupe=0),p=g-1}}return f}function Jq(e){if(l.dlFils=[],l.dlGrains=[],l.dlFilT=0,l.dlFilD=Gq(e),l.dlRetrait={bleue:!1,rouge:!1},B1=l.dlS,te())return;const t=Nq();for(const n of["bleue","rouge"]){const o=l.coudes[n];o.a<1||o.e<1||(l.dlFils.push(Vq(n,t,e)),l.dlRetrait[n]=!0,l.coudes[n]={a:0,e:0,v:1})}}function Wq(){l.dlFils=[],l.dlGrains=[],l.dlRetrait={bleue:!1,rouge:!1}}function dm(e){l.dlGrains.length<Ee.grains&&l.dlGrains.push(e)}function z5(e,t,n){dm({k:"fibre",cote:e.cote,x:t-Dl(e),y:n,vx:-Dl(e)*vt(15,65)/60,vy:vt(-50,22)/60,g:.07,vie:27,vieMax:27,r:2.2})}function Lk(e,t,n,o,r){const s=Math.round(vt(30,42));dm({k:"miette",cote:e.cote,x:t,y:n,vx:o,vy:r,g:.21,vie:s,vieMax:s,r:vt(.6,1.3)})}function ny(e,t,n,o){dm({k:"cendre",cote:e.cote,x:t,y:n,vx:vt(o?-30:-18,o?30:18)/60,vy:(vt(o?-30:-22,o?0:7)+130)/60,g:.024,vie:48,vieMax:48,r:vt(.45,1)})}function Hq(e,t,n,o){const r=Math.round(vt(Ee.poussiereTientMin,Ee.poussiereTientMax)),s=r+36;dm({k:"cendre",cote:e.cote,x:t,y:n,vx:vt(-6,6)/60,vy:(vt(-10,5)+110)/60,g:.024,vie:s,vieMax:s,r:vt(.5,1.1),tient:r,suit:o})}function oy(e,t){if(e.lache>=0)return;e.lache=t;for(const[r,s]of e.bouts)Ek(e,r,s,t);e.cote==="rouge"&&(me(e,e.iM).coupe=Math.min(me(e,e.iM).coupe,t));const n=1/(60*Ee.sous),o=me(e,e.iM).s;for(let r=1;r<=e.iM;r++){const s=me(e,r),i=(s.s/o)**2,a=e.cote==="bleue"?Dl(e):-Dl(e);s.px=s.x-a*Ee.fouet*i*n}}function Ek(e,t,n,o){if(me(e,t).chute===1/0){for(let r=t;r<=n;r++)me(e,r).chute=o;for(let r=t;r<n;r++)me(e,r).mort=o+vt(Ee.boutVieMin,Ee.boutVieMax);t-1===e.iM&&(me(e,e.iM).coupe=Math.min(me(e,e.iM).coupe,o))}}function Yq(e,t,n){const o=l.height,r=l.dlS,s=Zx(e),i=t.xPente-hd(t)+r;if(i>s){e.sHaut=Math.max(e.sHaut,e.arc*V(1-(i-s)/(2*e.r),0,1));return}const a=s-r,c=V((a-t.xGoulot)/Math.max(1,t.xBouche-t.xGoulot),0,1),u=a>=t.xBouche?t.milieu:ty(fd(t,o,a)??t.milieu,t.milieu,c),f=a>=t.xBouche?t.milieu:ty(dd(t,o,a)??t.milieu,t.milieu,c),d=1.8*Math.sin(n*1.05);e.sHaut=Math.max(e.sHaut,V(e.arc+u-e.haut+d,0,e.long)),e.sBas=Math.min(e.sBas,V(e.arc+f-e.haut,0,e.long));for(const[h,p]of e.bouts)e.sBas<=me(e,h).s&&Ek(e,h,p,n);e.sHaut>=e.sBas-.5&&(e.sHaut=e.sBas=me(e,e.iM).s,oy(e,n))}function Xq(e,t){for(let s=0;s<=e.fin;s++)me(e,s).chute=Math.min(me(e,s).chute,t);const n=[],o=2+Math.floor(Math.random()*2);for(let s=0;s<o&&e.fin>8;s++){const i=Math.floor(vt(3,e.fin-3));me(e,i).coupe=Math.min(me(e,i).coupe,t+Math.round(vt(6,24))),n.push(i)}const r=[0,e.fin,...n,...n.map(s=>s+1)];for(let s=0;s<e.fin;s++){const i=Math.min(...r.map(a=>Math.abs(s+.5-a)))/7;me(e,s).mort=t+ty(Ee.defaitMin,Ee.defaitMax,V(i,0,1))*vt(.85,1)}}function Kq(e,t){const n=l.dlS,o=l.dlXG,r=l.width+Ve,s=[],i=[];if(t){const{haut:u,bas:f}=t.enroule;for(const p of[u,f])for(let m=1;m<p.length;m++)i.push([p[m-1],p[m]]);const d=u[u.length-1],h=f[f.length-1];(d[0]!==h[0]||d[1]!==h[1])&&i.push([d,h])}const a=l.height,c=e.xPente-hd(e)-4;for(let u=c;u<e.xBouche;u+=4){const f=Math.min(u+4,e.xBouche);for(const d of[fd,dd]){const h=d(e,a,u),p=d(e,a,f);h!==null&&p!==null&&i.push([[u,h],[f,p]])}}for(const[u,f]of i){let[d,h]=[u[0]+n,u[1]],[p,m]=[f[0]+n,f[1]];if(!(Math.max(d,p)<o||Math.min(d,p)>r)){if(d!==p){const g=(Math.max(o,Math.min(d,p))-d)/(p-d),y=(Math.min(r,Math.max(d,p))-d)/(p-d);[d,h,p,m]=[d+(p-d)*g,h+(m-h)*g,d+(p-d)*y,h+(m-h)*y]}s.push([[d,h],[p,m],!0])}}return s}function Zq(e,t,n,o){const r=t[0]-e[0],s=t[1]-e[1],i=o[0]-n[0],a=o[1]-n[1],c=r*a-s*i;if(Math.abs(c)<1e-9)return-1;const u=((n[0]-e[0])*a-(n[1]-e[1])*i)/c,f=((n[0]-e[0])*s-(n[1]-e[1])*r)/c;return u>=0&&u<=1&&f>=0&&f<=1?u:-1}function e_(e,t,n,o){if(e.lache<0||o<=e.lache||o>=e.cede||e.fin<=3)return;const r=B1-l.dlS;let s=-1,i=[0,0],a=!0;const c=l.dlLab,u=l.width+Ve;for(let f=3;c&&f<=e.fin;f++){const d=me(e,f);if(d.x<u&&uf(c.tour,d.x-l.dlS,d.y)){s=f,i=[d.x,d.y];break}}for(const[f,d,h]of Kq(t,c))for(let p=3;p<=e.fin;p++){const m=me(e,p),g=n[p];if(Zq([g[0]-(h?r:0),g[1]],[m.x,m.y],f,d)>=0){(s<0||p<s)&&(s=p,i=[m.x,m.y],a=h);break}}if(!(s<0)){me(e,s-1).coupe=o;for(let f=s;f<=e.fin;f++)me(e,f).chute=o;for(let f=s-1;f<e.fin;f++){const d=me(e,f),h=me(e,f+1);f>=s&&(d.mort=o);const p=f-s<Ee.poussiereColle-1;for(let m=0;m<(p?3:2);m++){const g=Math.random(),y=d.x+(h.x-d.x)*g,b=d.y+(h.y-d.y)*g;p?Hq(e,y+vt(-1.2,1.2),b+vt(-1.2,1.2),a):ny(e,y,b,!0)}}for(let f=Math.max(1,s-8);f<s;f++){const d=me(e,f);d.px=d.x+(d.x-d.px)*.5,d.py=d.y+(d.y-d.py)*.5}for(let f=0;f<14;f++){const d=Math.random()*2*Math.PI,h=vt(10,50)/60;Lk(e,i[0],i[1],Math.cos(d)*h,Math.sin(d)*h-.3)}e.fin=s-1}}function t_(e,t,n){const o=e.pts.length-1,r=Dl(e),s=1/(60*Ee.sous),i=s*s,a=t<e.cede,c=e.long/o,u=t/60;for(let f=0;f<Ee.sous;f++){for(let d=0;d<=o;d++){if(Uc(e,d,t))continue;const h=me(e,d),p=t>=h.chute,m=e.cote==="bleue"?r*Ee.bombe:-r*Ee.pend;let g=e.lache<0&&!p&&d<=e.iM?m:0,y=0;if(p){const[A,w,C]=h.ph;g+=Ee.tord*(Math.sin(7.3*u+A)+.7*Math.sin(12.9*u+w)),y+=Ee.tordY*Math.sin(9.1*u+C)}const b=p?Ee.amortiChute:Ee.amorti,M=(h.x-h.px)*b,x=(h.y-h.py)*b;h.px=h.x,h.py=h.y,h.x+=M+g*i,h.y+=x+(Ee.g+y)*i}for(let d=0;d<Ee.iterations;d++){if(a){const h=me(e,0);h.x=e.ax,h.y=e.ay}for(let h=0;h<o;h++){const p=me(e,h);if(p.coupe<=t)continue;const m=me(e,h+1),g=c*(1+.9*kk(e,h,t)),y=m.x-p.x,b=m.y-p.y,M=Math.hypot(y,b)||1e-6,x=(M-g)/M*Ee.raideur;h===0&&a?(m.x-=y*x,m.y-=b*x):(p.x+=y*x/2,p.y+=b*x/2,m.x-=y*x/2,m.y-=b*x/2)}for(let h=1;h<=o;h++){const p=me(e,h);Uc(e,h,t)?[p.x,p.y]=Ua(e,p.s,n):r<0&&t<p.chute&&p.x>n-1.5&&p.y>e.haut&&p.y<e.haut+e.long&&(p.x=n-1.5)}}}for(let f=1;f<o;f++){if(Uc(e,f,t)||me(e,f-1).coupe<=t||me(e,f).coupe<=t)continue;const d=me(e,f-1),h=me(e,f),p=me(e,f+1),m=((d.x+p.x)/2-h.x)*Ee.lisse,g=((d.y+p.y)/2-h.y)*Ee.lisse;h.x+=m,h.y+=g,h.px+=m,h.py+=g}for(let f=0;f<=o;f++){const d=me(e,f);Uc(e,f,t)&&(d.px=d.x,d.py=d.y)}if(a){const f=me(e,0);f.x=f.px=e.ax,f.y=f.py=e.ay}}function n_(e,t,n){const o=Zx(e);if(e.lache<0&&(e.cote==="bleue"?(e.sHaut=e.long*jq(t/Math.max(1,Ee.decolle*l.dlFilD)),e.sHaut>=e.long&&oy(e,t)):n?Yq(e,n,t):oy(e,t),e.lache<0)){const[s,i]=Ua(e,e.sHaut,o);if(e.sHaut>0&&z5(e,s,i),e.sBas<e.long){const[a,c]=Ua(e,e.sBas,o);z5(e,a,c)}}t>=e.cede&&me(e,0).chute===1/0&&Xq(e,t);const r=e.pts.map(s=>[s.x,s.y]);if(t_(e,t,o),e.cote==="rouge"&&n&&e_(e,n,r,t),t>=e.necrose&&t<e.cede+7&&t%3===0){const s=me(e,Math.floor(Math.random()*Ee.jonction));Lk(e,s.x,s.y,vt(-18,18)/60,vt(-7,22)/60)}for(let s=0;s<e.pts.length-1;s++){const i=me(e,s);if(t<i.chute||i.coupe<=t)continue;const a=me(e,s+1),c=(i.x+a.x)/2,u=(i.y+a.y)/2;if(t<i.mort&&Math.random()<.19&&ny(e,c,u,!1),t===Math.ceil(i.mort))for(let f=0;f<3;f++)ny(e,c,u,!0)}}function o_(e,t){for(let n=0;n<e.pts.length-1;n++){const o=me(e,n);if(t<o.chute||o.coupe>t&&o.mort>t)return!1}return!0}function r_(){if(l.dlFils.length===0&&l.dlGrains.length===0)return;l.dlFilT++;const e=l.dlFilT,t=l.dlPlan;for(const r of l.dlFils)n_(r,e,t);l.dlFils=l.dlFils.filter(r=>!o_(r,e));const n=l.dlS-B1;B1=l.dlS;const o=l.dlGrains;for(let r=o.length-1;r>=0;r--){const s=o[r];if(s.tient!==void 0&&s.tient>0){s.tient--,s.suit&&(s.x+=n),s.vie--;continue}s.x+=s.vx,s.y+=s.vy,s.vy+=s.g,s.vx*=.985,s.vie--,s.vie<=0&&o.splice(r,1)}}const hm=6,Sk=Math.PI/6,V5=(e,t)=>Math.hypot(e[0]-t[0],e[1]-t[1])<=1e-6;function Ph(e){const t=[0];for(let n=1;n<e.length;n++){const[o,r]=e[n-1],[s,i]=e[n];t.push(t[n-1]+Math.hypot(s-o,i-r))}return t}function J5(e,t,n){let o=1;for(;o<t.length-1&&t[o]<n;)o++;const r=t[o-1],s=(n-r)/(t[o]-r||1),[i,a]=e[o-1],[c,u]=e[o];return[i+(c-i)*s,a+(u-a)*s]}function W5(e,t,n){let o=1;for(;o<t.length-1&&t[o]<n;)o++;const[r,s]=e[o-1],[i,a]=e[o],c=Math.hypot(i-r,a-s)||1;return[(i-r)/c,(a-s)/c]}function Pk(e,t,n,o,r){const s=J5(e,t,n),i=J5(e,t,o),a=W5(e,t,n),c=W5(e,t,o),u=a[0]*c[1]-a[1]*c[0],f=i[0]-s[0],d=i[1]-s[1],h=(f*c[1]-d*c[0])/u,p=(f*a[1]-d*a[0])/u,m=3*(o-n),g=Math.abs(u)>1e-6&&h>0&&p>0&&h<m&&p<m?[s[0]+a[0]*h,s[1]+a[1]*h]:r,y=Math.abs(Math.atan2(u,a[0]*c[0]+a[1]*c[1])),b=2*Math.max(4,Math.ceil(y/(Math.PI/36)/2)),M=[];for(let x=0;x<=b;x++){const A=x/b,w=1-A;M.push([w*w*s[0]+2*w*A*g[0]+A*A*i[0],w*w*s[1]+2*w*A*g[1]+A*A*i[1]])}return M}function ev(e,t,n){const o=t[0]-e[0],r=t[1]-e[1],s=n[0]-t[0],i=n[1]-t[1];return Math.abs(Math.atan2(o*i-r*s,o*s+r*i))}const s_=Math.PI/9;function R1(e,t,n,o){let r=0,s=0;for(let i=t;;i+=n){const a=i+n;if(a<0||a>=e.length)break;const[c,u]=e[i],[f,d]=e[a];if(r+=Math.hypot(f-c,d-u),a===0||a===e.length-1||o.has(a)||(s+=ev(e[a-n],e[a],e[a+n]),s>s_))break}return r}function H5(e,t,n,o,r){const s=[],i=[];for(let h=1;h<e.length-1;h++){const p=ev(e[h-1],e[h],e[h+1])>n&&!o(e[h]);p&&s.push(h),(p||r(e[h]))&&i.push(h)}if(!s.length)return[...e];const a=Ph(e),c=a[a.length-1],u=[];let f=0;const d=new Set(i);for(s.forEach(h=>{const p=i.indexOf(h),m=a[h],g=Math.min(R1(e,h,-1,d),p>0?(m-a[i[p-1]])/2:m),y=Math.min(R1(e,h,1,d),p<i.length-1?(a[i[p+1]]-m)/2:c-m),b=Math.min(t,g,y);for(;f<e.length&&a[f]<m-b;)u.push(e[f++]);for(u.push(...Pk(e,a,m-b,m+b,e[h]));f<e.length&&a[f]<=m+b;)f++});f<e.length;)u.push(e[f++]);return u}function Y5(e,t,n=hm){const o=Ph(e),r=Ph(t),s=o[o.length-1],i=r[r.length-1],a=[...e,...t.slice(1)],c=e.length-1,u=new Set([c]),f=Math.min(n,s/2,i/2,R1(a,c,-1,u),R1(a,c,1,u));if(!(f>0))return[[...e],[...t]];const d=Ph(a),h=Pk(a,d,s-f,s+f,e[e.length-1]),p=(h.length-1)/2,m=e.filter((y,b)=>o[b]<s-f),g=t.filter((y,b)=>r[b]>f);return[[...m,...h.slice(0,p+1)],[...h.slice(p),...g]]}const X5=()=>!1;function i_(e,t=hm,n=!1,o=Sk,r=X5,s=X5){const i=[];for(const a of e){const c=i[i.length-1];(!c||!V5(c,a))&&i.push(a)}if(n){for(;i.length>2&&V5(i[0],i[i.length-1]);)i.pop();if(i.length<3)return[...e];let a=0,c=-1;for(let p=0;p<i.length;p++){const[m,g]=i[p],[y,b]=i[(p+1)%i.length],M=Math.hypot(y-m,b-g);M>c&&(c=M,a=p)}const u=i[a],f=i[(a+1)%i.length],d=[(u[0]+f[0])/2,(u[1]+f[1])/2],h=[...i.slice(a+1),...i.slice(0,a+1)];return H5([d,...h,d],t,o,r,s)}return i.length<3?i:H5(i,t,o,r,s)}const a_=.12,K5=.14;function Z5(e,t){const n=e.reduce((i,a)=>i+a[0],0)/e.length,o=e.reduce((i,a)=>i+a[1],0)/e.length,r=e.map(([i,a])=>[i-n,a-o]),s=r.reduce((i,[a,c])=>i+a*a+c*c,0)/r.length||1;return{forme:r,x:n,y:o,a:0,vx:(t-.5)*1.4,vy:0,va:(t-.5)*.05,pesanteur:.3*(.75+.5*t),inertie:s,g:t}}function Tk(e){const t=Math.cos(e.a),n=Math.sin(e.a);return e.forme.map(([o,r])=>[e.x+o*t-r*n,e.y+o*n+r*t])}function c_(e,t,n){let o=e[0],r=1/0;for(let s=0;s+1<e.length;s++){const[i,a]=e[s],[c,u]=e[s+1],f=c-i,d=u-a,h=f*f+d*d||1,p=Math.max(0,Math.min(1,((t-i)*f+(n-a)*d)/h)),m=i+f*p,g=a+d*p,y=Math.hypot(m-t,g-n);y<r&&(r=y,o=[m,g])}return[o,r]}function l_(e,t){if(e.vy+=e.pesanteur,e.x+=e.vx,e.y+=e.vy,e.a+=e.va,!(!t||t.r<=0))for(let n=0;n<3;n++){const[[o,r],s]=c_(Tk(e),t.x,t.y);if(s>=t.r)return;let i=0,a=-1;s>1e-6&&(i=(o-t.x)/s,a=(r-t.y)/s);const c=t.r-s;e.x+=i*c,e.y+=a*c;const u=o+i*c-e.x,f=r+a*c-e.y,d=e.vx-e.va*f,h=e.vy+e.va*u,p=d*i+h*a;if(p<0){const m=u*a-f*i,g=-1.2*p/(1+m*m/e.inertie);e.vx+=g*i,e.vy+=g*a,e.va=Math.max(-K5,Math.min(K5,e.va+g*m/e.inertie))}if(a<-.8){const m=Math.sign(e.x-t.x)||(e.g<.5?-1:1);e.vx+=m*a_}}}const Ve=.75,er=e=>{const t=V(e,0,1);return t*t*(3-2*t)};function Na(){return oe.boule+.75}function u_(e){return Math.max(0,(e-2*Na()-1)/2)}function f_(e,t,n){let o=Math.max(5,Math.floor(t*oe.hauteur/n));o%2===0&&o--;const r=o*n,s=Math.max(5,Math.floor(Math.min(e*oe.largeur,r*oe.rapport)/n)),i=s*n,a=Math.round((e-i)/2),c=Math.round((t-r)/2),u=a-oe.goulot;return{cote:n,cols:s,rows:o,x0:a,y0:c,x1:a+i,y1:c+r,milieu:c+r/2,demi:t/2+Ve,xPente:Math.min(u-n,Math.max(n,e*oe.pente)),xGoulot:u,g:n/2-1,xBouche:a,xEntree:a+n*.5}}function e4(e,t,n){const[o,r]=n.bouche,[s,i,a,c]=L0(n.contour.flatMap(d=>d.base)),u=Math.min(o[0],r[0]),f=Math.min(u,s)-oe.goulot;return{cote:n.cote,cols:0,rows:0,x0:s,y0:i,x1:a,y1:c,milieu:(o[1]+r[1])/2,demi:t/2+Ve,xPente:Math.min(f-n.cote,Math.max(n.cote,e*oe.pente)),xGoulot:f,g:(r[1]-o[1])/2,xBouche:u,xEntree:n.xEntree}}const d_=["rectangle","grille","voronoi","rond"];function h_(e,t=$e){const n=d_.filter(o=>o!==e);return n[Math.min(n.length-1,Math.floor(t()*n.length))]}function*p_(e,t,n,o,r){if(o==="rond"){const i=_q(e,t,n,Na(),De,r);if(i)return{plan:e4(e,t,i),forme:i}}else if(o!=="rectangle")for(let i=0;i<20;i++){const a=qq(e,t,n,o,r,Na(),De);if(a)return{plan:e4(e,t,a),forme:a};yield}const s=f_(e,t,n);return{plan:s,forme:Pq(s)}}let Dk=null;function tae(e){Dk=e}function fd(e,t,n){return n>=e.xBouche?null:Bk(e,n,t/2-e.demi,e.milieu-e.g)}function dd(e,t,n){return n>=e.xBouche?null:Bk(e,n,t/2+e.demi,e.milieu+e.g)}function hd(e){return Math.min(14,(e.xGoulot-e.xPente)/3)}function Bk(e,t,n,o){const r=hd(e),s=(o-n)/(e.xGoulot-e.xPente),i=(a,c,u,f)=>c+u*(t-a)+(f-u)*(t-a+r)**2/(4*r);return t<=e.xPente-r?n:t<e.xPente+r?i(e.xPente,n,0,s):t<=e.xGoulot-r?n+s*(t-e.xPente):t<e.xGoulot+r?i(e.xGoulot,o,s,0):o}const cl=e=>1<<e;function tv(e,t){const n=[];return e.cases[t].nb.forEach((o,r)=>{o>=0&&n.push([o,r])}),n}function t4(e,t){const n=new Int16Array(e.cases.length).fill(-1);n[t]=0;const o=[t];for(let r=0;r<o.length;r++){const s=o[r];for(const[i,a]of tv(e,s))e.ouvert[s]&cl(a)&&n[i]===-1&&(n[i]=n[s]+1,o.push(i))}return n}function Qa(e,t){const n=e.cases[t];return[n.x,n.y]}function m_(e,t){return tv(e,t).filter(([,n])=>e.ouvert[t]&cl(n)).length}function g_(e,t=Math.random,n={}){const o=n.suite??e.creusage?.suite??.5,r=n.porte??e.creusage?.porte??1/6,{cases:s,entree:i}=e,a=s.length,c=new Uint32Array(a),u=new Uint8Array(a),f=[i];for(u[i]=1;f.length;){const L=t()<o?f.length-1:Math.floor(t()*f.length),T=f[L],P=tv(e,T).filter(([F])=>!u[F]);if(!P.length){f.splice(L,1);continue}const[S,$]=P[Math.floor(t()*P.length)];c[T]=c[T]|cl($),c[S]=c[S]|cl(s[S].nb.indexOf(T)),u[S]=1,f.push(S)}const d=t4({cases:s,ouvert:c},i),h=Array.from({length:a},(L,T)=>T).filter(L=>L!==i&&m_({cases:s,ouvert:c},L)===1).sort((L,T)=>d[T]-d[L]),p=h[Math.floor(h.length*r)]??a-1,m=t4({cases:s,ouvert:c},p),g=ey(e.contour.map(L=>L.base),e.contour.map(L=>L.rebours)),[y,b,M,x]=L0(g),A={x0:y,y0:b,x1:M,y1:x},w=Zg(g,e.bouche);let C=e.cote;s.forEach((L,T)=>{L.poly.forEach((P,S)=>{if(!(c[T]&cl(S)))return;const $=L.poly[(S+1)%L.poly.length];C=Math.min(C,Math.hypot($[0]-P[0],$[1]-P[1]))})});const E={cases:s,cote:e.cote,ploie:u_(C),ouvert:c,dist:d,distSortie:m,entree:i,sortie:p,murs:[],contour:e.contour,tour:g,boite:A,enroule:w,seauxCases:k2(s.map(L=>L0(L.fin??L.poly)),A,e.cote,0),seauxMurs:k2([],A,e.cote,0),grille:e.grille,joints:[]};return E.murs=v_(E,e.fixes,t),E.joints=y_(E.murs,g),e.grille||(E.contour=x_(e.contour,E.joints),E.enroule=Zg(ey(E.contour.map(L=>L.base),E.contour.map(L=>L.rebours)),e.bouche)),E.seauxMurs=k2(E.murs.map(L=>L0(L.base)),A,e.cote,2*Na()+E.ploie),E}function y_(e,t){const n=[];for(const o of e)for(const r of[o.base[0],o.base[o.base.length-1]])if(!n.some(([s,i])=>s===r[0]&&i===r[1]))for(let s=1;s<t.length;s++){const[i,a]=t[s-1],[c,u]=t[s],[f,d]=ud(i,a,c,u,r[0],r[1]);if(Math.hypot(f-r[0],d-r[1])<1e-6){n.push(r);break}}return n}function b_(e,t,n){for(const o of e.contour)for(const[r,s]of[o.base[0],o.base[o.base.length-1]])if(Math.abs(r-t)<1e-6&&Math.abs(s-n)<1e-6)return!0;return!1}function Rk(e,t,n){for(const[o,r]of e.joints)if(Math.abs(o-t)<1e-6&&Math.abs(r-n)<1e-6)return!0;return!1}function x_(e,t){const n=[];for(const o of e){if(o.base.length!==2){n.push(o);continue}const[r,s]=o.base,i=s[0]-r[0],a=s[1]-r[1],c=i*i+a*a||1,u=[];for(const h of t){const p=((h[0]-r[0])*i+(h[1]-r[1])*a)/c;Math.hypot(r[0]+i*p-h[0],r[1]+a*p-h[1])<1e-6&&p>1e-9&&p<1-1e-9&&u.push([p,h])}if(!u.length){n.push(o);continue}u.sort((h,p)=>h[0]-p[0]);const f=[r,...u.map(([,h])=>h),s],d=[];for(let h=1;h<f.length;h++){const p=h-1;d.push({base:[f[h-1],f[h]],graine:p?(o.graine+.618034*p)%1:o.graine,chute:p?(o.chute+.381966*p)%1:o.chute,rebours:o.rebours})}n.push(...o.rebours?d.reverse():d)}return n}function v_(e,t,n){const{cases:o,ouvert:r,dist:s,distSortie:i}=e;let a=1,c=1;for(let g=0;g<s.length;g++)a=Math.max(a,s[g]),c=Math.max(c,i[g]);const[u,f]=Qa(e,e.entree),[d,h]=Qa(e,e.sortie),p=[],m=(g,y,b)=>{const[M,x]=b[0],[A,w]=b[b.length-1],E=Math.hypot(M-u,x-f)<=Math.hypot(A-u,w-f)?b:[...b].reverse(),[L,T]=E[0],[P,S]=E[E.length-1];p.push({base:E,rang:Math.min(s[g],s[y])/a,rangSortie:Math.min(i[g],i[y])/c,versSortie:Math.hypot(L-d,T-h)<=Math.hypot(P-d,S-h)?1:2,graine:n()})};o.forEach((g,y)=>{g.nb.forEach((b,M)=>{if(b<=y||r[y]&cl(M))return;const x=g.poly[M],A=g.poly[(M+1)%g.poly.length],w=g.arcs?.[M]??[x,A];m(y,b,x[0]<A[0]||x[0]===A[0]&&x[1]<=A[1]?[...w]:[...w].reverse())})});for(const{base:g,cases:[y,b]}of t)m(y,b,[...g]);return p}function ja(e,t,n,o,r,s=8){const[i,a]=e[0],[c,u]=e[e.length-1],f=c-i,d=u-a,h=Math.hypot(f,d)||1,p=-d/h,m=f/h,g=Math.abs(d)<1e-6,y=(i+c)/2,b=(a+u)/2,M=Math.sin(.018*y+.011*b+o*.006),x=g?(Math.sign(m)||1)*(.65+.35*M):(Math.sign(p)||1)*M,A=T=>{const P=Math.pow(Math.sin(Math.PI*T),1.3),S=Math.sin(Math.PI*T+o*.03+t*6);return r*n*P*(.8*x+.2*S)},w=[];if(e.length===2){for(let T=0;T<=s;T++){const P=T/s,S=A(P);w.push([i+f*P+p*S,a+d*P+m*S])}return w}const C=[0];for(let T=1;T<e.length;T++){const[P,S]=e[T-1],[$,F]=e[T];C.push(C[T-1]+Math.hypot($-P,F-S))}const E=C[C.length-1];let L=1;for(let T=0;T<=s;T++){const P=T/s,S=P*E;for(;L<e.length-1&&C[L]<S;)L++;const[$,F]=e[L-1],[R,I]=e[L],B=Math.hypot(R-$,I-F)||1,O=T===s?1:(S-C[L-1])/B,U=A(P);w.push([$+(R-$)*O-(I-F)/B*U,F+(I-F)*O+(R-$)/B*U])}return w}function pd(){if(l.dlChronoMax<=0)return 0;const e=1-l.dlChrono/l.dlChronoMax;return Math.pow(V((e-oe.mouDebut)/(1-oe.mouDebut),0,1),1.2)}function Fk(e,t,n,o,r,s){const i=r-n,a=s-o,c=i*i+a*a||1,u=V(((e.x-n)*i+(e.y-o)*a)/c,0,1),f=n+u*i,d=o+u*a,h=e.x-f,p=e.y-d,m=Math.hypot(h,p);if(m>=t)return null;let g,y;if(m>1e-6)g=h/m,y=p/m;else{const b=Math.hypot(i,a)||1;g=-a/b,y=i/b}return e.x=f+g*t,e.y=d+y*t,[g,y]}function n4(e,t,n,o){for(let r=0;r+1<n.length;r++){const[s,i]=n[r],[a,c]=n[r+1],u=Fk(e,t,s,i,a,c);u&&o(u)}}function $k(e){return Math.ceil(fm(e)/4)}function M_(e,t,n,o,r){const s=Na(),i=e.ploie,a=wk(e.seauxMurs,t.x,t.y);for(const c of e.contour)n4(t,s,ja(c.base,c.graine,n,o,i,$k(c.base)),r);for(const c of a){const u=e.murs[c];n4(t,s,ja(u.base,u.graine,n,o,i),r)}w_(e,t,s)}function w_(e,t,n){const o=e.tour;for(let r=0;r<2;r++){let s=o[0],i=1/0,a=[0,0];for(let d=0;d+1<o.length;d++){const[h,p]=o[d],[m,g]=o[d+1],y=ud(h,p,m,g,t.x,t.y),b=Math.hypot(t.x-y[0],t.y-y[1]);if(b<i){i=b,s=y;const M=Math.hypot(m-h,g-p)||1;a=[-(g-p)/M,(m-h)/M]}}const c=uf(o,t.x,t.y);if(c&&i>=n)return;const[u,f]=c&&i>1e-9?[(t.x-s[0])/i,(t.y-s[1])/i]:a;t.x=s[0]+u*n,t.y=s[1]+f*n}}function A_(e,t,n,o,r=0,s=0){const i={...t};i.vx=(i.vx+n*oe.elan)*(1-oe.frottement),i.vy=(i.vy+o*oe.elan)*(1-oe.frottement);const a=Math.hypot(i.vx,i.vy);a>oe.vMax&&(i.vx*=oe.vMax/a,i.vy*=oe.vMax/a);for(let c=0;c<2;c++)i.x+=i.vx/2,i.y+=i.vy/2,M_(e,i,r,s,([u,f])=>{const d=i.vx*u+i.vy*f;d>=0||(i.vx-=(1+oe.rebond)*d*u,i.vy-=(1+oe.rebond)*d*f)});return i}function Ca(e){return e.cote*.42}function C_(e,t,n){const[o,r]=Qa(e,e.sortie);return Math.hypot(t-o,n-r)<Ca(e)}function F1(e,t,n){const o=e.ploie,r=e.contour,s=r.map(u=>ja(u.base,u.graine,t,n,o,$k(u.base))),i=s.length,a=(u,f)=>f?[...u].reverse():u,c=u=>u.rebours?[...u.base].reverse():u.base;for(let u=0;i>1&&u<i;u++){const f=(u+1)%i,d=r[u],h=r[f],p=c(d),m=c(h),g=p[p.length-1];if(Rk(e,g[0],g[1])||ev(p[p.length-2],g,m[1])<=Sk)continue;if(d.rebours&&h.rebours){[s[f],s[u]]=Y5(s[f],s[u]);continue}const[y,b]=Y5(a(s[u],d.rebours),a([...s[f]],h.rebours));s[u]=a(y,d.rebours),s[f]=a(b,h.rebours)}return s}function Ik(e,t,n){return ey(F1(e,t,n),e.contour.map(o=>o.rebours))}function qk(e,t,n){const o=oe.sortie,r=Ca(e);if(n<o.effaceFin){const[a,c]=Qa(e,e.sortie),u=V((n-o.efface)/(o.effaceFin-o.efface),0,1);return{x:a,y:c,r:r*(1-u*u*u),tourne:n*.06+u*u*u*9,ici:!0}}if(n<o.revient)return null;let s;if(n<o.revientFin){const a=V((n-o.revient)/(o.revientFin-o.revient),0,1)-1;s=r*(1+2.4*a*a*a+1.4*a*a)}else if(n<o.crache)s=r*(1-.14*er((n-o.revientFin)/(o.crache-o.revientFin)));else if(n<o.crache+6){const a=V((n-o.crache)/6,0,1);s=r*(.86+.32*(1-(1-a)**3))}else{const a=V((n-o.crache-6)/20,0,1);s=r*1.18*(1-a*a*a)}if(s<=.01)return null;const i=V((n-o.crache)/12,0,1);return{x:r+6,y:t/2,r:Math.max(0,s),tourne:n*.09+(1-(1-i)**3)*4,ici:!1}}function pm(e,t,n,o){const r=Math.hypot(t,n);if(r<1e-9)return e;const s=r/o,i=-n/r,a=t/r,c=Math.cos(s),u=Math.sin(s),f=1-c,d=[f*i*i+c,f*i*a,u*a,f*i*a,f*a*a+c,-u*i,-u*a,u*i,c],h=new Array(9);for(let p=0;p<3;p++)for(let m=0;m<3;m++){let g=0;for(let y=0;y<3;y++)g+=d[p*3+y]*e[y*3+m];h[p*3+m]=g}return k_(h)}function k_(e){const t=u=>e[u],n=Math.hypot(t(0),t(3),t(6))||1,o=[t(0)/n,t(3)/n,t(6)/n],r=o[0]*t(1)+o[1]*t(4)+o[2]*t(7),s=[t(1)-r*o[0],t(4)-r*o[1],t(7)-r*o[2]],i=Math.hypot(s[0],s[1],s[2])||1,a=[s[0]/i,s[1]/i,s[2]/i],c=[o[1]*a[2]-o[2]*a[1],o[2]*a[0]-o[0]*a[2],o[0]*a[1]-o[1]*a[0]];return[o[0],a[0],c[0],o[1],a[1],c[1],o[2],a[2],c[2]]}function L_(e,t,n){return t+n>=e.xGoulot}function E_(){if(l.dlPhase==="calme"||l.dlPhase==="arrivee"){const e=l.dlCalmT+(l.dlPhase==="arrivee"?l.dlT:0);return er(Math.min(1,e/oe.paniqueMonte))}return 0}function S_(e){return e.xEntree-Na()+.5}function _k(e,t,n,o,r,s,i){const c=(Math.abs(s-e.milieu)<=e.g-i+.01?e.xEntree:e.xBouche-i)+n,u=Math.max(Math.min(r,c),o+i),f=u-n;let d=-1/0,h=1/0;for(const m of[-i,0,i]){const g=fd(e,t,f+m),y=dd(e,t,f+m);f+m>=e.xBouche?(d=Math.max(d,e.milieu-e.g),h=Math.min(h,e.milieu+e.g)):g!==null&&y!==null&&(d=Math.max(d,g),h=Math.min(h,y))}const p=V(s,d+i,Math.max(d+i,h-i));return[u,p]}function nv(e,t){const n=e/(oe.arriveeMax-oe.freinage/2);return Math.max(.5,t,n)}function ov(e,t){const n=Math.max(.5,t),o=n*oe.freinage/2,r=e>o?n:n*Math.sqrt(e/o);return Math.max(0,e-Math.max(r,.05))}function md(e){const t=1-l.dlS/Bl(e);return V((t-.45)/.5,0,1)}function Ok(e,t){return er((e-.1-.6*t)/.3)}function P_(){l.dlPhase="calme",l.dlT=0,l.dlCalmT=0,hn=null,oc(),am()}let hn=null;function T_(){const e=l.width,t=l.height;if(hn&&(hn.W!==e||hn.H!==t)&&(hn=null),!hn){const n=a1("formeDedale"),o=Dk??h_(l.dlForme,n),r=a1("dedale");hn={W:e,H:t,forme:o,rng:r,essais:p_(e,t,Uk(oe.cases),o,r),trace:null}}if(!hn.trace){const n=hn.essais.next();return n.done&&(hn.trace=n.value),!1}return!0}function Uk(e){return e[Math.min(l.dlCompte,e.length-1)]}function D_(){const e=T_(),t=l.width;let n=!!l.relic||!!l.braise||l.slowActive||l.bouOn||l.bouPop>=0||l.rebuildT>0;for(const s of l.obs)s.ar&&(s.x<-30||s.x>t+30)?s.dead=!0:n=!0;if(n){l.dlCalmT=0;return}if(l.dlCalmT++,l.dlCalmT<oe.blanc||!e||!hn?.trace)return;const{plan:o,forme:r}=hn.trace;l.dlForme=hn.forme,l.dlPlan=o,l.dlLab=g_(r,hn.rng),hn=null,l.dlPhase="arrivee",l.dlT=0,l.dlLock=!0,l.dlS=Bl(o),l.dlXG=-Ve,l.dlBoule=0,l.dlEchelle=1,l.dlVx=0,l.dlVy=0,l.dlJeuT=0,l.dlChronoMax=Math.round(Uk(oe.chrono)*60),l.dlChrono=l.dlChronoMax,Jq(o)}function Bl(e){return l.width+Ve-e.xPente+hd(e)+10}function gd(e){const t=l.dlLab;l.dlPhase="none",l.dlLock=!1,l.dlLab=null,Wq(),l.dlPlan=null,l.dlBoule=0,l.dlEchelle=1,l.dlDebris=[],l.dlVx=0,l.dlVy=0,l.dlChrono=0,l.dlChronoMax=0,l.dlCompte++,ed(l,"dl"),l.spawnTimer=Math.max(l.spawnTimer,60),l.lookX=1,l.lookY=0,(!e||!t)&&(l.birdX=l.width/3,l.birdY=l.height/2,l.rebuildT=u8,l.invulnTimer=90)}function B_(e){(l.dlBoule>0||R_(l.dlS,nv(Bl(e),l.currentSpeed))<=oe.mue+oe.roulade||L_(e,l.birdX-l.dlS,De))&&Nk()}function R_(e,t){let n=0;for(;e>0&&n<1e4;)e=ov(e,t),n++;return n}function Nk(){const e=l.dlBoule+1/oe.mue;l.dlBoule=e>1-1e-9?1:e}function F_(){return De+(Na()-De)*l.dlBoule}function $_(e,t,n,o,r,s){const i=[],a=Math.max(o-n,r-n-3*s),c=Math.min(e.xEntree+e.cote*.5,r-n+3*s),u=d=>d>=e.xBouche?e.milieu-e.g:fd(e,t,d),f=d=>d>=e.xBouche?e.milieu+e.g:dd(e,t,d);for(let d=a;d<c;d+=2){const h=Math.min(d+2,c);i.push([d+n,u(d),h+n,u(h)]),i.push([d+n,f(d),h+n,f(h)])}return i.push([o,-t,o,2*t]),i}function I_(e,t,n,o,r,s,i,a){const c={...r};c.vx=(c.vx+s*oe.elan)*(1-oe.frottement),c.vy=(c.vy+i*oe.elan)*(1-oe.frottement);const u=Math.hypot(c.vx,c.vy);u>oe.vMax&&(c.vx*=oe.vMax/u,c.vy*=oe.vMax/u);const f=([d,h])=>{const p=c.vx*d+c.vy*h;p>=0||(c.vx-=(1+oe.rebond)*p*d,c.vy-=(1+oe.rebond)*p*h)};for(let d=0;d<2;d++){c.x+=c.vx/2,c.y+=c.vy/2;for(const[b,M,x,A]of $_(e,t,n,o,c.x,a)){const w=Fk(c,a,b,M,x,A);w&&f(w)}const[h,p]=_k(e,t,n,o,c.x,c.y,a),m=h-c.x,g=p-c.y,y=Math.hypot(m,g);y>1e-9&&f([m/y,g/y]),c.x=h,c.y=p}return c}function q_(e,t,n,o){const r=l.birdX,s=l.birdY;B_(e);const i=F_();if(l.dlBoule>0){const a=o>1?1/o:1,c=I_(e,l.height,l.dlS,l.dlXG,{x:r,y:s,vx:l.dlVx,vy:l.dlVy},t*a,n*a,i);l.birdX=c.x,l.birdY=c.y,l.dlVx=c.vx,l.dlVy=c.vy,l.dlRot=pm(l.dlRot,c.x-r,c.y-s,oe.boule);return}if(o>.001){const a=mi*Math.min(1,o);l.birdX+=t/o*a,l.birdY+=n/o*a}[l.birdX,l.birdY]=_k(e,l.height,l.dlS,l.dlXG,l.birdX,l.birdY,i),l.dlVx=l.birdX-r,l.dlVy=l.birdY-s}function __(e,t,n){if(l.dlPhase==="none"){!l.injecting&&!Px(l)&&(l.dlTimer--,l.dlTimer<=0&&P_());return}if(l.dlPeurT++,l.dlPhase==="calme"){D_();return}const o=l.dlPlan,r=l.dlLab;if(!o||!r){gd(!1);return}l.dlT++;const s=l.dlT;if(l.dlPhase==="arrivee"){l.dlS=ov(l.dlS,nv(Bl(o),l.currentSpeed));const i=1-l.dlS/Bl(o);l.dlXG=-Ve+(S_(o)+Ve)*i,q_(o,e,t,n),l.dlS<=0&&(l.birdX=Math.max(l.birdX,o.xEntree),l.dlPhase="jeu",l.dlT=0,l.dlJeuT=0,l.dlBoule=Math.max(l.dlBoule,1/oe.mue));return}if(l.dlJeuT++,l.dlPhase==="jeu"){Nk(),l.dlChrono=Math.max(0,l.dlChrono-1);const i=n>1?1/n:1,a=l.birdX,c=l.birdY,u=A_(r,{x:a,y:c,vx:l.dlVx,vy:l.dlVy},e*i,t*i,pd(),l.dlJeuT);if(l.birdX=u.x,l.birdY=u.y,l.dlVx=u.vx,l.dlVy=u.vy,l.dlRot=pm(l.dlRot,u.x-a,u.y-c,oe.boule),C_(r,l.birdX,l.birdY)){const d=Math.ceil(l.dlChrono/60)*oe.prime;l.souffle+=d,d>0&&l.floats.push({x:l.birdX,y:l.birdY-16,t:`◇ +${d}`,life:60,col:""}),l.dlPhase="porte",l.dlT=0,l.dlVx=0,l.dlVy=0}else l.dlChrono<=0&&(l.dlPhase="effondre",l.dlT=0,l.dlVx=0,l.dlVy=0);return}if(l.dlPhase==="porte"){const[i,a]=Qa(r,r.sortie);l.birdX+=(i-l.birdX)*.25,l.birdY+=(a-l.birdY)*.25,l.dlEchelle=1-er((s/oe.porte-.05)/.4),s>=oe.porte&&(l.dlPhase="teleporte",l.dlT=0,l.dlBoule=1,l.dlEchelle=0,l.birdX=i,l.birdY=a,Q_(r));return}if(l.dlPhase==="teleporte"){j_(r,s);return}O_(s)}function O_(e){const t=dr;if(e===t.detache&&(hC()||(l.lives--,l.lives>0&&l.coups++),QF(l.lives<=0,l.birdX)),!(e<t.detache||l.lives>0)){rv(e),e>=t.finPartie&&(l.lives=0,Bi(),gd(!1),rc.onDeath());return}e>=t.detache&&!te()&&l.porteur?U_(e):N_(e)}function U_(e){const t=dr,n=l.porteur;if(!n)return;const{width:o,height:r}=l;for(;n.t<e;)bC(n,o,r);if(e<t.accroche){rv(e);return}const[s,i]=_F(n,o,r);e>t.accroche&&(l.dlRot=pm(l.dlRot,s-l.birdX,i-l.birdY,oe.boule)),l.birdX=s,l.birdY=i,l.dlVy=0,l.dlEchelle=i>r+oe.boule*3?0:1,e>=oi.mue&&(l.dlBoule=Math.max(0,1-(e-oi.mue)/t.formation)),e>=oi.mueFin&&(l.lookX=0,l.lookY=-1),e>=oi.vol&&gd(!0)}function N_(e){const t=dr.repli;if(e<t.remonte){rv(e);return}l.dlEchelle=1,Zp(),e>=t.mue&&(l.dlBoule=Math.max(0,1-(e-t.mue)/(t.fin-t.mue))),e>=t.fin&&gd(!0)}function rv(e){e<=oe.effondre||l.dlEchelle===0||(l.dlVy+=.28,l.birdY+=l.dlVy,l.birdY>l.height+oe.boule*3&&(l.dlEchelle=0,l.dlVy=0))}function Q_(e){const t=pd(),n=l.dlJeuT,o=e.ploie;l.dlDebris=[...F1(e,t,n).map((r,s)=>Z5(r,e.contour[s].chute)),...e.murs.map(r=>Z5(ja(r.base,r.graine,t,n,o,10),r.graine))]}function j_(e,t){const n=oe.sortie,o=qk(e,l.height,t),r=o?.ici?{x:o.x,y:o.y,r:o.r+Ve+.5}:null;for(const a of l.dlDebris)l_(a,r);l.dlDebris=l.dlDebris.filter(a=>a.y<l.height+400);const s=Ca(e)+6,i=l.height/2;if(t<n.crache)l.dlEchelle=0,t>=n.revient&&(l.birdX=s,l.birdY=i);else if(t<n.mue){const a=V((t-n.crache)/(n.atterrit-n.crache),0,1),c=s+n.portee*(1-(1-a)**3);let u=i-n.hauteur*Math.sin(Math.PI*a);t>=n.atterrit&&(u-=4*Math.sin(Math.PI*(t-n.atterrit)/(n.mue-n.atterrit))),l.dlRot=pm(l.dlRot,c-l.birdX,0,oe.boule),l.birdX=c,l.birdY=u,l.dlEchelle=.35+.65*(1-(1-V(a/.35,0,1))**3)}else l.birdX=s+n.portee,l.birdY=i,l.dlEchelle=1,l.dlBoule=Math.max(0,1-(t-n.mue)/(n.fin-n.mue));t>=n.fin&&gd(!0)}const mm=-1,Qk=-2,o4=new WeakMap;function Ri(e,t){return e.arcs?.[t]??[e.poly[t],e.poly[(t+1)%e.poly.length]]}function G_(e){if(e.length>2)return e[Math.floor(e.length/2)];const[t,n]=e;return[(t[0]+n[0])/2,(t[1]+n[1])/2]}const eh=(e,t)=>Math.abs(e[0]-t[0])<.01&&Math.abs(e[1]-t[1])<.01;function z_(e,[t,n]){let o=1/0;for(let r=1;r<e.length;r++){const[s,i]=e[r-1],[a,c]=e[r],[u,f]=ud(s,i,a,c,t,n);o=Math.min(o,Math.hypot(u-t,f-n))}return o}function V_(e,t){const n=t[0],o=t[t.length-1],r=G_(t);for(const a of wk(e.seauxMurs,r[0],r[1])){const c=e.murs[a].base,u=c[0],f=c[c.length-1];if(eh(u,n)&&eh(f,o)||eh(u,o)&&eh(f,n))return a}let s=Qk,i=.05;return e.contour.forEach((a,c)=>{const u=z_(a.base,r);u<i&&(i=u,s=e.murs.length+c)}),s}function J_(e,t){const n=fm(e),o=Math.min(t,n/4),r=a=>{let c=a;for(let u=1;u<e.length;u++){const[f,d]=e[u-1],[h,p]=e[u],m=Math.hypot(h-f,p-d);if(c<=m||u===e.length-1){const g=m>0?c/m:0;return[f+(h-f)*g,d+(p-d)*g]}c-=m}return e[0]},s=[r(o)];let i=0;for(let a=1;a<e.length-1;a++){const[c,u]=e[a-1],[f,d]=e[a];i+=Math.hypot(f-c,d-u),i>o&&i<n-o&&s.push(e[a])}return s.push(r(n-o)),s}function jk(e,t){const n=[];for(let o=0;o<e.poly.length;o++){const r=Ri(e,o);for(let s=1;s<r.length;s++){const[i,a]=r[s-1],[c,u]=r[s];i<=t!=c<=t&&n.push({k:o,y:a+(u-a)*(t-i)/(c-i)})}}return n.sort((o,r)=>o.y-r.y)}function Gk(e,t,n,o){const r=jk(e,t);let s=null;for(let i=0;i+1<r.length&&(s=[r[i],r[i+1]],!(n<=s[1].y+o));i+=2);return s}function zk(e,t){for(let r=1;r<e.length;r++){const[s,i]=e[r-1],[a,c]=e[r];if(s<=t!=a<=t)return i+(c-i)*(t-s)/(a-s)}const n=e[0],o=e[e.length-1];return Math.abs(n[0]-t)<=Math.abs(o[0]-t)?n[1]:o[1]}function Vk(e){let t=1/0,n=-1/0;for(const[o]of e)t=Math.min(t,o),n=Math.max(n,o);return[t,n]}function r4(e,t,n){const o=Ri(e,t);return n*(o[o.length-1][0]-o[0][0])<-1e-9}const W_=.7;function s4(e,t,n){const o=Ri(e,t),[r,s]=o[0],[i,a]=o[o.length-1];return((n<0?r<i:r>i)?a-s:s-a)>W_*Math.abs(i-r)}function yd(e){const t=o4.get(e);if(t)return t;const{cases:n,ouvert:o}=e,r=n.length,s=e.murs.map(u=>({base:u.base,graine:u.graine,rang:u.rang,bord:!1,n:10}));for(const u of e.contour)s.push({base:u.base,graine:u.graine,rang:0,bord:!0,n:Math.ceil(fm(u.base)/4)});const i=e.boite,a={traits:s,bords:[],sens:new Int8Array(r),gauche:new Float64Array(r),droite:new Float64Array(r),couches:[],debout:[],impasses:[],droit:e.tour.every(([u,f])=>(u===i.x0||u===i.x1)&&(f===i.y0||f===i.y1))};n.forEach((u,f)=>{const d=u.poly.length,h=new Int32Array(d);for(let b=0;b<d;b++)h[b]=o[f]&1<<b?mm:V_(e,Ri(u,b));a.bords.push(h);const p=u.fin??u.poly;let m=0;p.forEach(([b,M],x)=>{const[A,w]=p[(x+1)%p.length];m+=b*w-A*M}),a.sens[f]=m>=0?1:-1;const[g,,y]=L0(p);a.gauche[f]=g,a.droite[f]=y});const c=u=>{const[f,d]=u[0],[h,p]=u[u.length-1];return Math.abs(p-d)<=Math.abs(h-f)};return e.murs.forEach((u,f)=>(c(u.base)?a.couches:a.debout).push(s[f])),e.contour.forEach((u,f)=>{const d=s[e.murs.length+f],[h,p]=u.base[0],[m,g]=u.base[u.base.length-1],y=u.rebours?h-m:m-h,b=u.rebours?p-g:g-p;Math.abs(b)<=Math.abs(y)?y>0&&a.couches.push(d):b>0&&a.debout.push(d)}),n.forEach((u,f)=>{const d=o[f];if(!d||d&d-1||f===e.entree||f===e.sortie)return;const h=Gk(u,u.x,u.y,0);if(!h)return;const p=a.bords[f]?.[h[1].k];p<0||a.impasses.push({i:f,t:s[p],sol:J_(Ri(u,h[1].k),1.5),yc:h[1].y})}),o4.set(e,a),a}function bd(){return l.dlPhase==="teleporte"?l.dlT:l.dlPhase==="effondre"?Math.max(0,l.dlT-oe.effondre):0}function i4(){const e=l.dlPlan;if(!e||!l.dlLab)return!1;switch(l.dlPhase){case"arrivee":return md(e)>0;case"jeu":case"porte":return!0;case"effondre":return bd()===0;default:return!1}}function gm(){const e=l.dlPlan;if(!e||!l.dlLab)return 0;switch(l.dlPhase){case"arrivee":return er(md(e));case"jeu":case"porte":return 1;case"teleporte":case"effondre":return 1-er(bd()/(bn.retombee*60));default:return 0}}function H_(){const e=l.dlLab,t=gm();if(!e||t<=0)return null;const n=l.dlPhase==="arrivee"?l.dlS:0,o=e.boite,r=o.x0+n,s=o.x1+n,{y0:i,y1:a}=o,{droit:c}=yd(e),u=e.tour;return{x0:r,y0:i,x1:s,y1:a,k:t,dedans:(f,d,h)=>f>r&&f<s&&d>i&&d<a+h&&(c||uf(u,f-n,d)||uf(u,f-n,d-h))}}const th=0,ry=1,Xu=2,ll=3,cr=bn.gouttes*2,Y_=169,a4=1.2,X_=.035;function Jk(e){let t=e|0;return()=>{t=t+1831565813|0;let n=Math.imul(t^t>>>15,1|t);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}}const Wk=(()=>{const e=Jk(53);return Array.from({length:cr},()=>({l:4+e()*5,v:e()}))})();function K_(){return{lab:null,alea:Jk(4321),x:new Float32Array(cr),y:new Float32Array(cr),al:new Float32Array(cr),mode:new Uint8Array(cr).fill(ll),dir:new Int8Array(cr),cible:new Float32Array(cr),ici:new Int16Array(cr),bord:new Int16Array(cr)}}function Hk(e){return Math.min(cr,Math.round(bn.gouttes*e.cases.length/Y_))}function Yk(e,t,n,o){return ja(e.base,e.graine,t,n,o,e.n)}function Xk(e,t,n,o,r,s,i){const[a,c]=e.base[0],[u,f]=e.base[e.base.length-1],d=e.base.length===2&&c===f;if(o<=0)return d?c:n;let h=i.get(e);if(h||(h=Yk(e,o,r,s),i.set(e,h)),d){const g=h.length-1,y=Math.max(0,Math.min(1,(t-a)/(u-a)))*g,b=Math.min(g-1,Math.floor(y)),M=h[b][1],x=h[b+1][1];return M+(x-M)*(y-b)}let p=NaN,m=1/0;for(let g=1;g<h.length;g++){const[y,b]=h[g-1],[M,x]=h[g];if(y<=t==M<=t)continue;const A=b+(x-b)*(t-y)/(M-y);Math.abs(A-n)<m&&(m=Math.abs(A-n),p=A)}return m<1/0?p:zk(h,t)}function Kk(e,t,n,o,r){const s=e.cases[n],i=t.sens[n],a=s.poly.length,c=(o+(r<0?i:-i)+a)%a;if(r4(s,c,i))return{i:n,k:c,passe:!1};if(t.bords[n]?.[c]!==mm)return null;const u=s.nb[c],f=e.cases[u],d=t.sens[u],h=f.poly.length,p=(f.nb.indexOf(n)+(r<0?d:-d)+h)%h;return r4(f,p,d)?{i:u,k:p,passe:!0}:null}function Z_(e,t,n,o,r){const s=e.cases.length*4+8,i=g=>{if(s4(e.cases[n],o,g))return null;let y={i:n,k:o},b=0;for(let M=0;M<s;M++){const x=Kk(e,t,y.i,y.k,g);if(!x)return null;const A=e.cases[x.i];if(s4(A,x.k,g))return null;x.passe&&b++;const w=t.bords[x.i]?.[x.k];if(w===mm)return{d:b,ligne:Ri(A,x.k)};if(w===Qk)return null;y=x}return null},a=i(-1),c=i(1);if(!a&&!c)return null;const u=!!a&&(!c||a.d<c.d||a.d===c.d&&r()<.5),f=u?a:c,[d,h]=eO(f.ligne,u?-1:1),p=h-d,m=Math.min(4,p/4);return{dir:u?-1:1,x:d+m+r()*(p-2*m)}}const c4=1.5;function eO(e,t){const[n,o]=Vk(e),r=e[0][0]<e[e.length-1][0]==t>0?e:[...e].reverse(),[s,i]=r[0];let a=s;for(let c=1;c<r.length;c++){const[u,f]=r[c-1],[d,h]=r[c];if(h>=i-c4){a=d;continue}a=f===h?u:u+(d-u)*(i-c4-f)/(h-f);break}return t>0?[s,Math.min(o,Math.max(s,a))]:[Math.max(n,Math.min(s,a)),s]}function l4(e){e.lab=null,e.mode.fill(ll),e.al.fill(0)}function tO(e){const t=l.dlLab;if(!t){e.lab&&l4(e);return}e.lab!==t&&(l4(e),e.lab=t);const n=gm(),o=bd()>0,r=yd(t),{cases:s}=t,i=Hk(t),a=pd(),c=l.dlJeuT,u=t.ploie,f=u+2,d=new Map,h=(p,m,g)=>Xk(r.traits[p],m,g,a,c,u,d);for(let p=0;p<i;p++){const m=e.mode[p],y=(1+Wk[p].v*.8)*bn.chute;if(m===ll){if(n<=0||o||e.alea()>X_)continue;const M=Math.floor(e.alea()*s.length),x=r.gauche[M],A=r.droite[M]-x,w=Math.min(3,A/4),C=x+w+e.alea()*(A-2*w),E=jk(s[M],C)[0];if(!E)continue;const L=r.bords[M]?.[E.k];e.ici[p]=M,e.x[p]=C,e.y[p]=(L>=0?h(L,C,E.y):E.y)+2,e.mode[p]=th,e.al[p]=0;continue}const b=e.ici[p];if(o){const M=e.al[p]-.03;e.y[p]=e.y[p]+y,e.al[p]=Math.max(0,M),e.mode[p]=M<=0?ll:th;continue}if(m===th){const M=e.x[p];let x=e.y[p]+y;const A=Gk(s[b],M,e.y[p],f)?.[1];if(!A)e.mode[p]=Xu;else{const w=r.bords[b]?.[A.k];if(w>=0){const C=h(w,M,A.y)-a4;if(x>=C){x=C;const E=Z_(t,r,b,A.k,e.alea);E?(e.mode[p]=ry,e.dir[p]=E.dir,e.cible[p]=E.x,e.bord[p]=A.k):e.mode[p]=Xu}}else x>=A.y&&(w===mm?e.ici[p]=s[b].nb[A.k]:e.mode[p]=Xu)}e.y[p]=x,e.al[p]=Math.min(1,e.al[p]+.08)}else if(m===ry){const M=e.dir[p],x=e.x[p]+M*bn.glisse;let A=b,w=e.bord[p],C=!1;for(let E=0;E<32;E++){const[L,T]=Vk(Ri(s[A],w));if(M<0?x>=L:x<T)break;const P=Kk(t,r,A,w,M);if(!P){C=!0;break}A=P.i,w=P.k}if(e.ici[p]=A,e.bord[p]=w,e.x[p]=x,C)e.mode[p]=Xu;else{const E=r.bords[A]?.[w];E>=0&&(e.y[p]=h(E,x,zk(Ri(s[A],w),x))-a4);const L=e.cible[p];(M>0?x>=L:x<=L)&&(e.mode[p]=th)}e.al[p]=Math.min(1,e.al[p]+.08)}else{const M=e.al[p]-.05;e.al[p]=Math.max(0,M),M<=0&&(e.mode[p]=ll)}}}function nO(e){const t=l.dlPhase==="arrivee";return{arrive:t,f:t?md(e):1,s:t?l.dlS:0,tau:bd(),mol:pd(),q:l.dlJeuT,reduit:te()}}const u4=14;function oO(e,t){const[n,o]=e[0];if(e.length===2){const[i,a]=e[1];return[[n,o],[n+(i-n)*t,o+(a-o)*t]]}if(t>=1)return[...e];let r=t*fm(e);const s=[[n,o]];for(let i=1;i<e.length;i++){const[a,c]=e[i-1],[u,f]=e[i],d=Math.hypot(u-a,f-c);if(r<=d){const h=d>0?r/d:0;return s.push([a+(u-a)*h,c+(f-c)*h]),s}s.push([u,f]),r-=d}return s}function rO(e,t){const n=yd(e),o=e.ploie,r=s=>{const i=[];for(const a of s){if(t.arrive){const d=a.bord||t.reduit?1:Ok(t.f,a.rang);d>.001&&i.push(oO(a.base,d));continue}const c=Yk(a,t.mol,t.q,o);if(t.tau<=0){i.push(c);continue}const u=.5*.3*(.75+.5*a.graine)*t.tau*t.tau,f=u4*(1-Math.exp(-u/u4));i.push(c.map(([d,h])=>[d,h+f]))}return i};return{couches:r(n.couches),debout:r(n.debout)}}const Zk=5;function sO(e,t,n,o){const r=yd(e),s=new Map;return r.impasses.map(({i,t:a,sol:c,yc:u})=>{const f=e.cases[i],d=t.tau>0?u:Xk(a,f.x,u,t.mol,t.q,e.ploie,s),h=t.reduit?1:1+bn.respire*.35*Math.sin(n*.021+i*1.7),p=bn.brumeHaut*e.cote*h*(1-o/Zk),m=d-u;return[...c.map(([g,y])=>[g,y+m]),...[...c].reverse().map(([g,y])=>[g,y+m-p])]})}function iO(e,t){if(t.tau>0){const n=e.boite,o=(n.x0+n.x1)/2,r=(n.y0+n.y1)/2,s=n.x1-n.x0,i=n.y1-n.y0;return[-7,-2.5,2.5,7].map(a=>{const c=(s-2*a)/s,u=(i-2*a)/i;return e.tour.map(([f,d])=>[o+(f-o)*c,r+(d-r)*u])})}return t.arrive?[e.tour.map(([n,o])=>[n+t.s,o])]:[Ik(e,t.mol,t.q)]}const wn=16,L2=8,E2=4;let Nr=null;function aO(e,t){if(!Nr){const n=document.createElement("canvas"),o=n.getContext("2d");if(!o)return null;Nr={c:n,x:o}}return(Nr.c.width!==e||Nr.c.height!==t)&&(Nr.c.width=e,Nr.c.height=t),Nr.x}function Bu(e,t,n=0,o=0){e.beginPath();for(const r of t){const[s,i]=r[0];e.moveTo(s+n,i+o);for(let a=1;a<r.length;a++){const[c,u]=r[a];e.lineTo(c+n,u+o)}}}function cO(e,t){const n=l.dlLab,o=l.dlPlan,r=gm();if(!n||!o||r<=.001)return;const s=yd(n),i=nO(o),{arrive:a,tau:c,reduit:u}=i,{x0:f,y0:d}=n.boite,h=n.boite.x1-f,p=n.boite.y1-d,{ox:m,oy:g}=t,y=!a&&c<=0?Ik(n,i.mol,i.q):null;e.fillStyle=t.ciel,e.globalAlpha=c>0?1-Math.pow(1-r,.25):r;for(const F of y?[y]:iO(n,i))Bu(e,[F],m,g),e.fill();e.globalAlpha=1;const b=c>0?er(c/(bn.retombee*60)):0,M=u?1:1+(bn.resserre-1)*(1-r),x=bn.portee*n.cote*(a?M:1)*(1+1.2*b),A=a?.35+.65*r:1-b,w=2/bn.flou,C=Math.ceil((h+2*wn)*w),E=Math.ceil((p+2*wn)*w),L=aO(C,E);if(!L||!Nr)return;L.setTransform(1,0,0,1,0,0),L.globalCompositeOperation="source-over",L.globalAlpha=1,L.clearRect(0,0,C,E),L.setTransform(w,0,0,w,(wn-f)*w,(wn-d)*w);const T=s.droit||c>0?null:y??n.tour;T&&(L.save(),Bu(L,[T]),L.clip()),L.strokeStyle="#000",L.fillStyle="#000",L.lineCap="butt",L.lineJoin="round";const{couches:P,debout:S}=rO(n,i);for(let F=0;F<L2;F++){const R=(F+1)*x/L2;L.globalAlpha=.04+.42*(1-F/L2),L.lineWidth=R,Bu(L,P,0,R/2),L.stroke()}for(let F=0;F<E2;F++){const R=(F+1)*x*.5/E2;L.globalAlpha=(.06+.5*(1-F/E2))*bn.debout,L.lineWidth=R,Bu(L,S,-R/2,0),L.stroke()}for(let F=0;F<Zk;F++)L.globalAlpha=bn.brume*.24*(a?r:1),Bu(L,sO(n,i,t.image,F)),L.fill();T&&L.restore();const $=L.createLinearGradient(0,d,0,d+p);t.teintes.forEach((F,R)=>$.addColorStop(R/Math.max(1,t.teintes.length-1),F)),L.globalCompositeOperation="source-in",L.globalAlpha=1,L.fillStyle=$,L.fillRect(f-wn,d-wn,h+2*wn,p+2*wn),e.globalAlpha=A,e.drawImage(Nr.c,0,0,(h+2*wn)*w,(p+2*wn)*w,m+f-wn+i.s,g+d-wn,h+2*wn,p+2*wn),e.globalAlpha=1}function lO(e,t,n,o,r){const s=t.lab;if(!s)return;const a=bd()>0?1:gm();if(a<=0)return;const c=Hk(s),u=n+(l.dlPhase==="arrivee"?l.dlS:0);e.lineCap="round",e.lineWidth=.7;const f=10;for(let d=1;d<=f;d++){let h=!0;e.beginPath();for(let p=0;p<c;p++){const m=t.al[p];if(t.mode[p]===ll||m<=.01||Math.ceil(m*f)!==d)continue;const g=t.x[p]+u,y=t.y[p]+o,b=Wk[p].l;e.moveTo(g,y),t.mode[p]===ry?e.lineTo(g-t.dir[p]*b*.8,y):t.mode[p]===Xu?e.lineTo(g+.5,y):e.lineTo(g,y-b),h=!1}h||(e.strokeStyle=r(bn.encreGouttes*a*d/f),e.stroke())}}const S2=2026,uO=7e3,fO=2200,nh=1500,f4=10,ul=.4,dO=2,hO=8e6;function pO(e,t,n){return n*ul+n*.45+Math.sin(e/t*Math.PI*2)*n*.35}function mO(e,t,n){const o=e*2*t*(1+2*ul),r=Math.min(dO,Math.max(1,n));return o>0?Math.min(r,Math.sqrt(hO/o)):r}function*gO(e,t,n,o){const r=Math.max(1,t*2),s=n*(1+2*ul),i=mO(t,n,o),a=document.createElement("canvas");a.width=Math.max(1,Math.round(r*i)),a.height=Math.max(1,Math.round(s*i));const c=a.getContext("2d");if(!c)return null;c.scale(i,i);const u=zo(S2),f=()=>(u()+u()+u()+u()-2)/2;c.fillStyle=qe.fond,c.fillRect(0,0,r,s);const d=(b,M,x,A,w)=>{for(const C of[0,-s,s])if(!(C&&(M+C+x<=0||M+C-x>=s)))for(const E of[-r,0,r]){const L=c.createRadialGradient(b+E,M+C,0,b+E,M+C,x);L.addColorStop(0,`rgba(${A},${w})`),L.addColorStop(1,`rgba(${A},0)`),c.fillStyle=L,c.fillRect(b+E-x,M+C-x,2*x,2*x)}},h=b=>pO(b,r,n);for(let b=0;b<6;b++)d(u()*r,u()*s,(.2+u()*.3)*n,u()<.5?qe.nebuleuses[0]:qe.nebuleuses[1],.12);yield;for(let b=0;b<90;b++){const M=u()*r;d(M,h(M)+f()*n*.12,(.1+u()*.2)*n,u()<.7?qe.lueurs[0]:qe.lueurs[1],.07),b%f4===f4-1&&(yield)}for(let b=0;b<uO;b++){const M=u()*r,x=h(M)+f()*n*.16;c.fillStyle=`rgba(${u()<.8?qe.etoiles[0]:qe.etoiles[1]},${.25+u()*.6})`,c.fillRect(M,x,u()<.94?.8:1.5,u()<.94?.8:1.5),b%nh===nh-1&&(yield)}for(let b=0;b<40;b++){const M=u()*r;d(M,h(M)+f()*n*.04,(.04+u()*.08)*n,qe.poussiere,.5)}yield;for(let b=0;b<fO;b++){c.fillStyle=`rgba(${qe.etoiles[0]},${.2+u()*.55})`;const M=u()<.92?.8:1.6;c.fillRect(u()*r,u()*s,M,M),b%nh===nh-1&&(yield)}const p=r*.3,m=n*ul+n*.22,g=n*.07;yO(c,r,s,{x:p,y:m,r:g},zo(S2+1)),yield,bO(c,p,m,g,i,zo(S2+2));const y=e.createPattern(a,"repeat");return y?{motif:y,periode:r,marge:n*ul,densite:i}:null}function yO(e,t,n,o,r){const s=qe.brillantes;for(let i=0;i<s.n;i++){let a=r()*t,c=n*(.1+r()*.8);Math.hypot(a-o.x,c-o.y)<o.r*4&&(a=(a+t*.5)%t,c=n-c);const u=.55+r()*.45,f=r()<.7?qe.etoiles[0]:qe.etoiles[1],d=s.lueur*(.6+u*.6),h=u>.8?s.rais*u:0;for(const p of[-t,0,t]){const m=a+p;if(m+d+h<0||m-d-h>t)continue;const g=e.createRadialGradient(m,c,0,m,c,d);if(g.addColorStop(0,`rgba(${f},${.55*u})`),g.addColorStop(.25,`rgba(${f},${.18*u})`),g.addColorStop(1,`rgba(${f},0)`),e.fillStyle=g,e.fillRect(m-d,c-d,2*d,2*d),h>0)for(const[y,b]of[[1,0],[0,1]]){const M=e.createLinearGradient(m-y*h,c-b*h,m+y*h,c+b*h);M.addColorStop(0,`rgba(${f},0)`),M.addColorStop(.5,`rgba(${f},${.5*u})`),M.addColorStop(1,`rgba(${f},0)`),e.strokeStyle=M,e.lineWidth=.7,e.beginPath(),e.moveTo(m-y*h,c-b*h),e.lineTo(m+y*h,c+b*h),e.stroke()}e.beginPath(),e.arc(m,c,.9+u*.7,0,Math.PI*2),e.fillStyle=`rgba(${f},1)`,e.fill()}}}function bO(e,t,n,o,r,s){const i=qe.lune,a=Math.PI*2,c=o*i.halo.r,u=e.createRadialGradient(t+o*.35,n,o*.7,t+o*.2,n,c);u.addColorStop(0,`rgba(${i.lueur},${i.halo.a})`),u.addColorStop(1,`rgba(${i.lueur},0)`),e.fillStyle=u,e.fillRect(t-c,n-c,2*c,2*c),e.beginPath(),e.arc(t,n,o,0,a),e.fillStyle=qe.fond,e.fill();const f=Math.max(2,Math.ceil(2*o*r)+2),d=document.createElement("canvas");d.width=f,d.height=f;const h=d.getContext("2d");if(!h)return;h.scale(r,r),h.translate(f/r/2,f/r/2),h.beginPath(),h.arc(0,0,o,0,a),h.fillStyle=qe.planete,h.fill(),h.globalCompositeOperation="source-atop";for(const[A,w,C]of i.mers){const E=h.createRadialGradient(A*o,w*o,0,A*o,w*o,C*o);E.addColorStop(0,`rgba(${i.mer},0.55)`),E.addColorStop(.6,`rgba(${i.mer},0.4)`),E.addColorStop(1,`rgba(${i.mer},0)`),h.fillStyle=E,h.fillRect((A-C)*o,(w-C)*o,2*C*o,2*C*o)}for(let A=0;A<i.crateres;A++){const w=s()*a,C=Math.sqrt(s())*.9,E=Math.cos(w)*C*o,L=Math.sin(w)*C*o,T=o*(.035+s()*s()*.11);h.beginPath(),h.arc(E,L,T,0,a),h.fillStyle="rgba(70,70,78,0.22)",h.fill(),h.lineWidth=Math.max(.4,T*.35),h.beginPath(),h.arc(E,L,T*.8,-Math.PI/2.4,Math.PI/2.4),h.strokeStyle="rgba(40,40,48,0.35)",h.stroke(),h.beginPath(),h.arc(E,L,T*.8,Math.PI-Math.PI/2.4,Math.PI+Math.PI/2.4),h.strokeStyle=`rgba(${i.lueur},0.4)`,h.stroke()}const p=h.createRadialGradient(0,0,o*.55,0,0,o);p.addColorStop(0,"rgba(20,20,26,0)"),p.addColorStop(1,"rgba(20,20,26,0.35)"),h.fillStyle=p,h.fillRect(-o,-o,2*o,2*o);const m=t-f/r/2,g=n-f/r/2,y=A=>{const w=e.globalAlpha;e.globalAlpha=w*A,e.drawImage(d,m,g,f/r,f/r),e.globalAlpha=w};y(i.cendree),h.setTransform(1,0,0,1,0,0),h.globalCompositeOperation="destination-in";const b=document.createElement("canvas");b.width=f,b.height=f;const M=b.getContext("2d");if(!M)return;M.scale(r,r),M.translate(f/r/2,f/r/2);const x=10;M.fillStyle="#000",M.globalAlpha=1/x;for(let A=0;A<x;A++){const w=i.terminateur+i.flou*(A/(x-1)-.5);M.beginPath(),M.arc(0,0,o,-Math.PI/2,Math.PI/2),w>=0?M.ellipse(0,0,Math.max(.001,w*o),o,0,Math.PI/2,-Math.PI/2,!0):M.ellipse(0,0,Math.max(.001,-w*o),o,0,Math.PI/2,3*Math.PI/2,!1),M.fill()}h.drawImage(b,0,0),y(1)}const Qr=qe.filantes;function xO(e,t,n){if(!(e>=0)||t<=0||n<=0)return null;const o=Math.floor(e/Qr.periode),r=Math.max(0,Qr.periode-Qr.duree),s=o*Qr.periode+xe(8,o,0,0)*r,i=(e-s)/Qr.duree;if(i<0||i>1)return null;const a=xe(8,o,1,0)<.5?-1:1,c=.25+xe(8,o,2,0)*.45,u=a/Math.hypot(1,c),f=c/Math.hypot(1,c),d=Qr.course*t,h=a>0?t*(.08+xe(8,o,3,0)*.55):t*(.37+xe(8,o,3,0)*.55),p=n*(.06+xe(8,o,4,0)*.4),m=1-(1-i)*(1-i),g=h+u*d*m,y=p+f*d*m,b=Qr.trainee*d*Math.min(1,i*3);return{x:g,y,qx:g-u*b,qy:y-f*b,eclat:Math.sin(Math.PI*i)}}function vO(e,t,n,o,r,s){const i=xO(t,r,s);if(!i||i.eclat<=.01)return;const a=qe.etoiles[0],c=n+i.x,u=o+i.y,f=e.createLinearGradient(n+i.qx,o+i.qy,c,u);f.addColorStop(0,`rgba(${a},0)`),f.addColorStop(1,`rgba(${a},${.9*i.eclat})`),e.save(),e.lineCap="round",e.lineWidth=Qr.largeur,e.strokeStyle=f,e.beginPath(),e.moveTo(n+i.qx,o+i.qy),e.lineTo(c,u),e.stroke();const d=Qr.largeur*3,h=e.createRadialGradient(c,u,0,c,u,d);h.addColorStop(0,`rgba(${a},${i.eclat})`),h.addColorStop(1,`rgba(${a},0)`),e.fillStyle=h,e.fillRect(c-d,u-d,2*d,2*d),e.restore()}const sy=375,MO=(e,t,n)=>e+(t-e)*n,wO=(e,t)=>(e%t+t)%t,$1=4;function eL(){return{debut:Je,fin:Mr()}}const AO=Array.from({length:$1},eL);function sv(e){return AO[e]??eL()}function CO(e,t){const{debut:n,fin:o}=sv(e);return Math.max(0,Math.min(1,(t-n)/(o-n)))}function kO(e,t){return t>=sv(e).fin}function tL(e,t){if(!e.length)return 0;const n=Math.max(0,Math.min(e.length-1,Math.floor(t)));return e[n]}function LO(e,t,n,o,r){return r.vit[e]*(n.d0+tL(o,t))/n.s0}function EO(e,t,n){const o=e.cretes[t],r=wO(n,e.periode[t])/2,s=Math.min(o.length-2,Math.floor(r));return MO(o[s],o[s+1],r-s)}function SO(e,t){let n=1/0;for(const o of e.cretes[t])n=Math.min(n,o);return n}function $r(e){const t=e.y+e.h*q.horizon,n=e.y+e.h*q.bas,o=q.profondeur;return{cx:e.x+e.w/2,cy:t,f:(n-t)*o/(1-q.boule),zb:o}}function fl(e,t){const n=(t-e.za)/q.longueur;return[e.xa+(e.xb-e.xa)*n,e.ya+(e.yb-e.ya)*n]}function nL(e,t){const n=q.longueur,o=Math.floor((e+q.proche)/n-1)+1,r=Math.ceil((e+q.loin)/n),s=new Float64Array(r-o+2),i=new Float64Array(r-o+2);if(t){const{table:c}=t,u=e+q.profondeur,f=U8({avance:e}),d=Cg(c,f),h=h1(c,f),p=Math.max(o,Math.min(r,Math.floor(u/n))),m=M=>M*n+n/2-q.entree,g=M=>xo.courbe*(Cg(c,m(M))-d),y=M=>xo.courbe*(h1(c,m(M))-h),b=M=>M-o;s[b(p)]=-g(p)*(u-p*n),i[b(p)]=-y(p)*(u-p*n);for(let M=p+1;M<=r+1;M++)s[b(M)]=s[b(M-1)]+g(M-1)*n,i[b(M)]=i[b(M-1)]+y(M-1)*n;for(let M=p-1;M>=o;M--)s[b(M)]=s[b(M+1)]-g(M)*n,i[b(M)]=i[b(M+1)]-y(M)*n}const a=[];for(let c=r;c>=o;c--){const u=c*n-e,f=Math.max(q.proche,u),d=Math.min(q.loin,u+n);if(d<=f)continue;const h=Math.pow(Math.max(0,1-(f+d)/2/q.loin),1.2),p=c-o;a.push({k:c,z0:f,z1:d,fondu:h,za:u,xa:s[p],xb:s[p+1],ya:i[p],yb:i[p+1]})}return a}function iv(e,t){const n=U8(e),o=-(Cg(e.table,n)/(Math.PI/2)*t.w*xo.glisse),r=h1(e.table,n)/(Math.PI/4)*t.h*xo.leve*xo.glisse,s=ul*t.h;return{x:o,y:Math.max(-s,Math.min(s,r))}}function av(e,t){const n=-Math.PI/2+e.roulis,o=e.chute>=0?e.chute*_:0,r=hR(e)+2.4*o*o,s=t.zb;return{x:t.cx+t.f*r*Math.cos(n)/s,y:t.cy-t.f*r*Math.sin(n)/s,r:t.f*q.boule/s}}function PO(e,t=!1){return e.chute>=0?Math.max(0,1-1.8*e.chute*_):e.grace>0&&!e.immortel?t?.5:Math.floor(e.grace/6)%2?.3:1:1}const ht=(e,t)=>`rgba(${e.join(",")},${t})`,d4=4,h4=.03,Ru=3,TO=.012,Ku=(e,t)=>(e%t+t)%t,gs=10.5,cv=.4,oL=e=>[parseInt(e.slice(1,3),16),parseInt(e.slice(3,5),16),parseInt(e.slice(5,7),16)],lv=oL(W),aa=oL(Ze),DO=lv.map((e,t)=>Math.round(e+(aa[t]-e)*.42)),BO=lv.map((e,t)=>Math.round(e+(aa[t]-e)*.21));function uv(e,t,n,o,r){const s=te(),{dx:i,dy:a}=r.contact;e.save(),e.translate(t,n);{const y=Math.atan2(a,i);e.translate(i*o,a*o),e.rotate(y),e.scale(1-tn.ecrase,1+tn.ecrase*.5),e.rotate(-y),e.translate(-i*o,-a*o)}const c=y=>{e.fillStyle=y,e.beginPath(),e.arc(0,0,o,0,Math.PI*2),e.fill()};c(W);let u=e.createRadialGradient(-.38*o,-.42*o,0,-.2*o,-.2*o,o*1.25);u.addColorStop(0,ht(DO,.85*tn.volume)),u.addColorStop(.45,ht(BO,.5*tn.volume)),u.addColorStop(1,ht(lv,0)),c(u);const f=s?1:3;e.lineCap="round";for(let y=0;y<f;y++){const b=y?TB(r.balle,r.w,_*tn.flou*y):r.balle,M=tn.couture.force*(y?.4:1)/(f>1?1.25:1);BB(b,o).forEach((x,A)=>{if(x.length){e.lineWidth=tn.couture.large*o*[.55,.8,1][A],e.strokeStyle=ht(aa,M*[.35,.7,1][A]),e.beginPath();for(let w=0;w+3<x.length;w+=4)e.moveTo(x[w],x[w+1]),e.lineTo(x[w+2],x[w+3]);e.stroke()}})}u=e.createRadialGradient(-.12*o,-.14*o,o*.45,0,0,o*1.02),u.addColorStop(0,ht(q.sombre,0)),u.addColorStop(1,ht(q.sombre,.85*tn.bord)),c(u);const d=i*o*1.55,h=a*o*1.55;u=e.createRadialGradient(d,h,o*.62,d,h,o*1.05),u.addColorStop(0,ht(q.lumiere,.55*tn.verre)),u.addColorStop(1,ht(q.lumiere,0)),c(u);const p=-.4*o,m=-.45*o;u=e.createRadialGradient(p,m,0,p,m,.42*o),u.addColorStop(0,ht(aa,.35*tn.reflet)),u.addColorStop(1,ht(aa,0)),c(u),u=e.createRadialGradient(p,m,0,p,m,.12*o),u.addColorStop(0,ht(aa,.9*tn.reflet)),u.addColorStop(1,ht(aa,0)),c(u);const g=r.liseA??1;if(g>.004){const y=e.globalAlpha;e.globalAlpha=y*g,e.beginPath(),e.arc(0,0,o,0,Math.PI*2),e.lineWidth=cv,e.strokeStyle=r.lisere,e.stroke(),e.globalAlpha=y}e.restore()}function RO(e,t,n=!1){if(n)return{x:0,y:0};const{dx:o,dy:r}=vx(e.roulis),s=O8(e)%1*q.longueur/e.vitesse,i=Math.max(0,1-9*s),a=tn.cahots*t*Math.sin(Math.PI*i),c=tn.tremble*t*e.peur;return{x:-o*a+c*Math.sin(e.age*1.9),y:-r*a+c*Math.cos(e.age*2.3)}}function FO(e,t,n){return new DOMMatrix().translateSelf(t.x+Ku(n.x,e.periode),t.y-e.marge+n.y).scaleSelf(1/e.densite,1/e.densite)}function $O(){return q.voile*q.paroi.voile}function iy(e,t,n,o){const r=te(),s=wx(t.sortie,r).verre,i=L8(t),a=Array.from({length:q.paroi.lignes.n},(R,I)=>FB(t.sortie,I,i,r)),c=Math.max(s,...a);if(c<=0)return;const u=s/c,f=a.map(R=>R/c),d=f.every(R=>R===f[0]),h=t,p=$r(n),{cx:m,cy:g,f:y}=p,b=q.cases,M=q.longueur,x=Math.PI*2/b,A=o?.rogne??n,w=q.paroi,C=w.lignes;e.save(),e.globalAlpha*=c,e.beginPath(),e.rect(A.x,A.y,A.w,A.h),e.clip();const E=(R,I,B,O=1)=>m+y*(O*Math.cos(R)+B)/I,L=(R,I,B,O=1)=>g-y*(O*Math.sin(R)+B)/I,T=[],P=nL(h.avance,h);for(const R of P){const{k:I,z0:B,z1:O,fondu:U}=R;if(o&&y/O>o.rayonMax)continue;const[J,G]=fl(R,B),[Y,X]=fl(R,O),ve=yi(h,I),z=yi(h,I-1),N=he=>!!ve&&ve.trous[Ku(he,b)]===1,K=he=>!!z&&z.trous[Ku(he,b)]===1,Z=he=>{const Le=he*x+h.tour,je=Le+x;e.moveTo(E(Le,B,J),L(Le,B,G)),e.lineTo(E(je,B,J),L(je,B,G)),e.lineTo(E(je,O,Y),L(je,O,X)),e.lineTo(E(Le,O,Y),L(Le,O,X)),e.closePath()};e.beginPath();for(let he=0;he<b;he++)N(he)||Z(he);e.fillStyle=ht(q.verre,$O()*U*u),e.fill();const se=Math.pow(Math.max(0,1-B/q.loin),C.fuite)*U;for(const he of d?[-1]:f.map((Le,je)=>je)){const Le=f[Math.max(0,he)];if(se*Le<=.01)continue;const je=Kt=>{e.beginPath();for(let Ir=0;Ir<C.n;Ir++){if(he>=0&&Ir!==he)continue;const ir=h.tour+(Ir+.5)*Math.PI*2/C.n+Kt;N(Math.floor(Ku(ir-h.tour,Math.PI*2)/x))||(e.moveTo(E(ir,B,J),L(ir,B,G)),e.lineTo(E(ir,O,Y),L(ir,O,X)))}},Mn=Math.max(C.fine,Math.min(C.epaisse,C.largeur/B));je(0),e.lineWidth=Mn,e.strokeStyle=ht(q.clair,C.force*se*Le),e.stroke(),je(C.filet.ecart),e.lineWidth=Math.max(C.fine*.7,Mn*C.filet.largeur),e.strokeStyle=ht(q.clair,C.filet.force*se*Le),e.stroke()}const de=I*M-h.avance,Me=(B+O)/2;if(ve?.givre&&de>q.proche&&Me<q.givre){const he=Math.min(1,(q.givre-Me)/2)*U*u,Le=1/de,je=1/(de+M),Mn=(R.xb-R.xa)/M,Kt=(R.yb-R.ya)/M,Ir=R.xa-Mn*R.za,ir=R.ya-Kt*R.za,Mu=(Pe,Au)=>m+y*Mn+y*(Math.cos(Pe*x+h.tour)+Ir)*(Le+(je-Le)*Au),wu=(Pe,Au)=>g-y*Kt-y*(Math.sin(Pe*x+h.tour)+ir)*(Le+(je-Le)*Au),{pointes:qn,cristaux:qr}=ve.givre;e.beginPath();for(let Pe=0;Pe+5<qn.length;Pe+=6)e.moveTo(Mu(qn[Pe],qn[Pe+1]),wu(qn[Pe],qn[Pe+1])),e.lineTo(Mu(qn[Pe+2],qn[Pe+3]),wu(qn[Pe+2],qn[Pe+3])),e.lineTo(Mu(qn[Pe+4],qn[Pe+5]),wu(qn[Pe+4],qn[Pe+5])),e.closePath();e.fillStyle=ht(q.pointe,.18*he),e.fill(),e.lineWidth=.8,e.strokeStyle=ht(q.pointeTrait,.6*he),e.stroke(),e.beginPath();for(let Pe=0;Pe+3<qr.length;Pe+=4)e.moveTo(Mu(qr[Pe],qr[Pe+1]),wu(qr[Pe],qr[Pe+1])),e.lineTo(Mu(qr[Pe+2],qr[Pe+3]),wu(qr[Pe+2],qr[Pe+3]));if(e.strokeStyle=ht(q.cristal,.85*he),e.stroke(),Me>.5){const[Pe,Au]=fl(R,Me);for(let Qd=0;Qd<b;Qd++)N(Qd)&&T.push([I,Qd,Me,Pe,Au])}}const Ue=Ku(I,w.joint)===0,kt=he=>{e.beginPath();for(let Le=0;Le<b;Le++){const je=Le*x+h.tour;!he&&N(Le)!==N(Le-1)&&(e.moveTo(E(je,B,J),L(je,B,G)),e.lineTo(E(je,O,Y),L(je,O,X))),(he?!(N(Le)&&K(Le)):N(Le)!==K(Le))&&(e.moveTo(E(je,B,J),L(je,B,G)),e.lineTo(E(je+x,B,J),L(je+x,B,G)))}},ke=Math.max(.3,Math.min(2.4,1.4/B));for(const he of Ue?[!1,!0]:[!1]){const Le=he?w.jointForce:1;kt(he),e.lineWidth=(he?ke*.6:ke)+1.4,e.strokeStyle=ht(q.clair,q.lisere*Le*U*u),e.stroke(),e.lineWidth=he?ke*.6:ke,e.strokeStyle=ht(q.sombre,.95*Le*U*u),e.stroke()}}if(T.length&&!te()){const R=h.age*_,I=Array.from({length:d4*Ru},()=>[]);let B=0,O=0;const U=(G,Y,X,ve)=>{const z=Math.max(q.proche,Y);ve.push(E(G,z,B,X),L(G,z,O,X))};for(const[G,Y,X,ve,z]of T){B=ve,O=z;const N=(Y+.5)*x+h.tour,K=Math.pow(Math.max(0,1-X/q.loin),1.2)*.45*q.brume;for(let Z=0;Z<q.filets;Z++){const se=zr(G,Y,20,Z),de=zr(G,Y,21,Z),Me=zr(G,Y,22,Z),Ue=(R*.42+Z/q.filets+Me)%1,kt=.42*Math.sin(Math.PI*Ue)*K*Math.min(1,X/3);if(kt<TO)continue;const ke=Math.max(.8,Math.min(3.5,5/X))*(.6+de),he=[];for(const Mn of[Math.max(0,Ue-.05),Ue])if(Mn<.72){const Kt=xt(Mn/.72);U(N+(se-.5)*x*5*(1-Kt),X+(de*1.6-.3)*M*5*(1-Kt),.97,he)}else{const Kt=(Mn-.72)/.28;U(N+(Me-.5)*x*.8*Kt,X+(Me-.5)*M*Kt,1+Kt*.9,he)}if(Math.hypot(he[2]-he[0],he[3]-he[1])<1)continue;const Le=Math.min(d4-1,Math.floor(kt/h4)),je=Math.min(Ru-1,Math.floor(ke/1.4));I[Le*Ru+je].push(...he)}}e.lineCap="round",e.strokeStyle=ht(q.brumeTeinte,1);const J=e.globalAlpha;I.forEach((G,Y)=>{if(G.length){e.globalAlpha=J*u*(Math.floor(Y/Ru)+.5)*h4,e.lineWidth=(Y%Ru+.5)*1.4,e.beginPath();for(let X=0;X+3<G.length;X+=4)e.moveTo(G[X],G[X+1]),e.lineTo(G[X+2],G[X+3]);e.stroke()}}),e.globalAlpha=J,e.lineCap="butt"}const S=av(h,p),$=PO(h,te()),F=e.globalAlpha;if(e.globalAlpha=F*$*u,$>0&&(o?.zephyr??!0)){const R=te(),I=RO(h,S.r,R||h.chute>=0),B=S.x+I.x,O=S.y+I.y,U=S.r,J=()=>uv(e,B,O,U,{balle:h.balle,w:Q8(h),contact:vx(h.roulis),lisere:h.eclair>0?yx:Ze});o?.balle?o.balle(e,B,O,U,J):J()}e.globalAlpha=F,e.restore()}const ff=Math.PI*2,rL=(e,t,n)=>Math.max(t,Math.min(n,e)),ay=e=>{const t=rL(e,0,1);return t*t*(3-2*t)};function IO(e,t){return Math.max(Math.hypot(t.x-e.x,t.y-e.y),Math.hypot(t.x+t.w-e.x,t.y-e.y),Math.hypot(t.x-e.x,t.y+t.h-e.y),Math.hypot(t.x+t.w-e.x,t.y+t.h-e.y))<=e.r-1}function sL(e,t,n,o=!1){const r=$r(n);return eI(o?Math.min(e,HC):e,t,{x:r.cx,y:r.cy})}function qO(e,t,n,o,r=0){if(e.gcPhase==="none")return null;const s=$r(n),i={x:s.cx,y:s.cy},a={sphere:null,fond:i,echelle:1,couvre:!1,fondu:0,anneau:0,largeur:0,fil:0,decal:{x:0,y:0},ciel:-1};switch(e.gcPhase){case"tube":case"choix":{const c=o?-1:Math.max(0,e.gcT-Fr)*_;return{...a,couvre:!0,decal:p4(e,n,o),ciel:c}}case"retour":return{...a,decal:p4(e,n,o)};default:{const c=Zo(e.gcT),u=sL(e.gcT,t,n,o),f=o?c.entree:0,d=Math.hypot(t.w,t.h)/2,h=u.r>0?(1-ay((u.r-.85*d)/(.25*d)))*ZC(e.gcT)*(1-c.entree):0;return{...a,sphere:u.r>0?u:null,echelle:u.r/sd(t,i),couvre:f>=1||u.r>0&&IO(u,t),fondu:f,anneau:Math.min(1,Cl.anneau*h*(1+r)),largeur:Ct.point.contour*t.h/ne.ecranRef,fil:Cl.fil*(1-ay(c.entree/.6))}}}}function p4(e,t,n){const o=e.gcTube,r=o?iv(o,t):{x:0,y:0};return{x:(n?0:-Math.max(0,e.gcT-Fr)*_*q.derive)+r.x,y:r.y}}function iL(e=l){switch(e.gcPhase){case"none":return 0;case"montee":{const[t,n]=Cl.pluie;return ay((e.gcT*_-t)/(n-t))}case"retour":return EI(Math.max(0,e.gcRetour)*_);default:return 1}}function fv(e=l){return e.gcPhase!=="none"}const Fu=3;function _O(e=l,t=null){const n=o=>Math.round(rL(o,0,1)*8)*Fu;switch(e.gcPhase){case"montee":case"effondrement":case"entree":return t?[4*Fu]:kO($1-1,e.gcT)?[3*Fu]:[];case"tube":case"choix":return[Fu];case"retour":return[2*Fu,n(ik(Math.max(0,e.gcRetour)*_))];default:return[]}}const aL=[1024,512,256,128,64];let Ar=null,Zu=null,I1="",Rl=[],Th="",Tc=null;function dv(e,t,n,o,r){e.motif.setTransform(new DOMMatrix().translateSelf(t.x,t.y).scaleSelf(n,n).translateSelf(-o.x,-o.y).multiplySelf(FO(e,{x:0,y:0},r)))}function*OO(e,t,n){const o=[];let r=null;for(const s of aL){const i=document.createElement("canvas");i.width=s,i.height=s;const a=i.getContext("2d");if(!a)return;if(r)a.imageSmoothingEnabled=!0,a.imageSmoothingQuality="high",a.drawImage(r,0,0,s,s);else{const c=s/(2*n);dv(e,{x:s/2,y:s/2},c,t,{x:0,y:0}),a.fillStyle=e.motif,a.fillRect(0,0,s,s)}a.globalCompositeOperation="destination-in",a.beginPath(),a.arc(s/2,s/2,s/2,0,ff),a.fill(),r=i,o.unshift(i),yield}cL(Rl),Rl=o}function cL(e){for(const t of e)t.width=0}function UO(e,t,n){const o=window.devicePixelRatio||1,r=`${t.w}x${t.h}x${o}`;if(r!==I1&&(I1=r,Th="",Tc=null,Zu=gO(e,t.w,t.h,o)),Zu){const a=Zu.next();a.done&&(Ar=a.value,Zu=null);return}if(!Ar||!n.sphere)return;const s=sd(t,n.fond),i=`${Math.round(n.fond.x)},${Math.round(n.fond.y)},${Math.round(s)}`;i!==Th&&(Th=i,Tc=OO(Ar,n.fond,s)),Tc&&Tc.next().done&&(Tc=null)}function NO(){Ar=null,Zu=null,I1="",cL(Rl),Rl=[],Th="",Tc=null}function QO(e,t,n,o,r=0){if(l.gcPhase==="none")return I1&&NO(),null;const s={x:0,y:0,w:t,h:n},i={x:o.x,y:o.y,w:l.width,h:l.height},a=qO(l,s,i,te(),r);return a&&UO(e,s,a),a}function hv(e,t,n,o,r,s,i,a){Ar?(dv(Ar,n,o,t.fond,t.decal),e.fillStyle=Ar.motif):e.fillStyle=qe.fond,e.fillRect(r,s,i,a)}function jO(e,t,n){e.fillStyle=qe.fond,e.fillRect(0,0,t,n)}function GO(e,t,n,o){const r=t.sphere;hv(e,t,r??t.fond,r?t.echelle:1,0,0,n,o),t.ciel>=0&&vO(e,t.ciel,0,0,n,o)}function zO(e,t,n,o){hv(e,t,t.fond,1,0,0,n,o)}function VO(e,t,n,o,r){const s=t.sphere;if(s){const i=2*s.r*(window.devicePixelRatio||1),a=Rl.find(c=>c.width>=i);if(a)e.drawImage(a,s.x-s.r,s.y-s.r,2*s.r,2*s.r);else{const c=i<=aL[0]&&!Rl.length;e.beginPath(),e.arc(s.x,s.y,s.r,0,ff),Ar&&!c?(dv(Ar,s,t.echelle,t.fond,t.decal),e.fillStyle=Ar.motif):e.fillStyle=qe.fond,e.fill()}if(t.anneau>.004&&JO(e,s,t.anneau,t.largeur),t.fil>.004){const c=t.anneau>.004?t.largeur+Cl.filLargeur/2:0;e.beginPath(),e.arc(s.x,s.y,Math.max(.5,s.r+c),0,ff),e.lineWidth=Cl.filLargeur,e.strokeStyle=r;const u=e.globalAlpha;e.globalAlpha=u*t.fil,e.stroke(),e.globalAlpha=u}}if(t.fondu>0){const i=e.globalAlpha;e.globalAlpha=i*t.fondu,hv(e,t,t.fond,1,0,0,n,o),e.globalAlpha=i}}function JO(e,t,n,o){const[r,s,i]=Cl.lumiere;e.beginPath(),e.arc(t.x,t.y,t.r+o,0,ff),e.arc(t.x,t.y,t.r,0,ff,!0),e.fillStyle=`rgba(${r},${s},${i},${Math.min(1,n).toFixed(4)})`,e.fill()}const m4=Math.PI*2,Dh=(e,t,n)=>Math.max(t,Math.min(n,e)),g4=(e,t,n)=>[e[0]+(t[0]-e[0])*n,e[1]+(t[1]-e[1])*n,e[2]+(t[2]-e[2])*n],Bh=(e,t=1)=>`rgba(${Math.round(Dh(e[0],0,255))},${Math.round(Dh(e[1],0,255))},${Math.round(Dh(e[2],0,255))},${t})`,on=4,P2=3;function WO(e,t,n,o){let r=0;return[[150,.5],[70,.33],[33,.17]].forEach(([i,a],c)=>{const u=m4*Math.max(1,Math.round(n/(i*o)))/n;r+=a*Math.sin(u*t+m4*zx(e,c,31,7))}),r*be.monts.ondulation*o}function HO(e,t,n,o,r){const s=n/375,{D:i,K:a}=r.front,c=[];for(let f=-on;f<=t+on;f+=on){const d=f+o.dec;c.push(o.crete(d)+WO(o.i,d,o.per,s)+i-a*f)}const u=(f,d)=>{e.beginPath(),d&&e.moveTo(-on,n+20),c.forEach((h,p)=>e.lineTo(-on+p*on,h+f)),d&&(e.lineTo(t+on,n+20),e.closePath())};if(e.setTransform(1,0,0,1,0,0),!r.seche){const f=be.monts.douceur*s;e.globalCompositeOperation="destination-out",e.fillStyle="#000";let d=1;for(let h=0;h<P2;h++){const p=1-(h+1)/P2;e.globalAlpha=d>0?1-p/d:1,d=p,u(f*(h/(P2-1)-.5),!0),e.fill()}e.globalAlpha=1}if(r.mouille>.004){const f=be.monts.perleLarg*s,d=be.monts.traine*s;e.globalCompositeOperation="source-atop",e.strokeStyle=Bh(o.perle),e.lineJoin="round";for(const[h,p,m]of[[-f/2,f,1],[-f-d/4,d/2,.5],[-f-d/2,d,.25]])e.globalAlpha=r.mouille*m,e.lineWidth=p,u(h,!1),e.stroke();o.grain&&be.monts.granulation>0&&(e.globalAlpha=be.monts.granulation*r.mouille,e.fillStyle=o.grain,e.fillRect(0,0,t,n)),e.globalAlpha=1}e.globalCompositeOperation="source-over"}function YO(e,t,n,o,r,s,i,a,c){const u=e.globalAlpha;if(a){const C=ik(o);if(C<=0)return;e.globalAlpha=u*C,c(e),e.globalAlpha=u;return}const f=n/375,d=k1(o,n),h=be.ciel,p=h.perle*f,m=h.traine*f;if(d.y-(p+m+h.ondulation*f)>=n)return;const g=C=>{const E=[];for(let L=-on;L<=t+on;L+=on)E.push(d.y+yI(L,f)+C);return E},y=(C,E)=>{if(e.beginPath(),C.forEach((L,T)=>e.lineTo(-on+T*on,L)),E)for(let L=E.length-1;L>=0;L--)e.lineTo(-on+L*on,E[L]);else e.lineTo(t+on,n+2),e.lineTo(-on,n+2);e.closePath()},b=g4(r,s,Dh(d.y/n,0,1)),M=g4(b,i,-.6),x=g(-p),A=e.createLinearGradient(0,d.y-p-m,0,d.y-p);A.addColorStop(0,Bh(M,0)),A.addColorStop(1,Bh(M,1)),e.fillStyle=A,y(g(-p-m),x),e.fill();const w=g(0);e.fillStyle=Bh(M),y(x,w),e.fill(),e.save(),y(w,null),e.clip(),c(e),e.restore()}const y4=Math.PI*2,XO=(e,t,n)=>Math.max(t,Math.min(n,e)),mc=e=>{const t=XO(e,0,1);return t*t*(3-2*t)},oh=ne.montee+ne.effondrement+ne.entree;function KO(e,t=!1){const n=wt(e)*_,o=ne.montee,r=Zo(e).montee,s=K$(e),i=n>=0&&n<oh,a=1-mc((n-pc.b)/Math.max(.05,oh-pc.b)),c=mc((n-o)/Math.max(.1,pc.milieu-o)),u=(.25*mc((r-.3)/.7)+.75*c)*a,f=i?pt.noircit*(1-ZC(e)):0,d=i?pt.sombre*c:0;if(t||!i)return{t:n,sombre:d,noir:f,ondule:0,tire:0,tourne:0,allonge:0,angle:0,vit:0};const h=Math.min(1,pt.ondule/3),p=oh-pt.tourDuree,m=(n-p)/pt.tourDuree,g=m>0&&m<1&&pt.tours>0,y=ne.seuil.eteint;return{t:n,sombre:d,noir:f,ondule:pt.ondule*(.12*r**2+.88*u+.8*s)*a,tire:.02*(u+s)*a*h,tourne:.012*Math.sin(n*2.3)*(u+s)*a*h,allonge:pt.allonge*mc((n-(pc.milieu-y))/y)*(1-mc((n-pc.milieu)/Math.max(.1,oh-pc.milieu))),angle:g?pt.tours*y4*mc(m):0,vit:g?pt.tours*y4*6*m*(1-m)/pt.tourDuree:0}}function ZO(e,t,n,o,r=pt.bandes){const s=e/r,i=new Float64Array(r);for(let a=0;a<r;a++){const c=a*s,u=1-Math.min(1,Math.abs(c+s/2-t)/(e*.8));i[a]=n*(.35+.65*u)*Math.sin(c*.05+o*9)+n*.4*Math.sin(c*.13-o*5)}return i}function eU(e,t,n,o,r){const s=Math.cos(-e),i=Math.sin(-e),a=f=>[[0,0],[o,0],[0,r],[o,r]].every(([d,h])=>{const p=d-t,m=h-n,g=t+(p*s-m*i)/f,y=n+(p*i+m*s)/f;return g>=-1e-6&&g<=o+1e-6&&y>=-1e-6&&y<=r+1e-6});if(a(1))return 1;let c=1,u=4;for(let f=0;f<24;f++){const d=(c+u)/2;a(d)?u=d:c=d}return u}function tU(){return{x:0,y:0,w:Q.largeur,h:Q.hauteur}}function nU(){return{x:Q.origine.x,y:Q.origine.y,w:l.width,h:l.height}}function pu(e=l.gcT,t=te()){const n=Q.origine,o=`${e}|${+t}|${Q.largeur}|${Q.hauteur}|${n.x}|${n.y}|${l.width}|${l.height}`,r=$u.get(o);if(r)return r;const s=sL(e,tU(),nU(),t);return $u.size>=oU&&$u.delete($u.keys().next().value),$u.set(o,s),s}const oU=8,$u=new Map;function Fl(e=l.gcT,t=te()){const n=pu(e,t);return{x:n.x-Q.origine.x,y:n.y-Q.origine.y,r:n.r}}const rU=2;function si(){return{x:-Q.origine.x,y:-Q.origine.y,w:Q.largeur,h:Q.hauteur}}function lL(){const e=$r({x:0,y:0,w:l.width,h:l.height});return sd(si(),{x:e.cx,y:e.cy})}function pv(e=te()){return{sphere:t=>Fl(t,e),rFin:lL(),cadre:{x:0,y:0,w:l.width,h:l.height}}}function sU(){const e=Q.origine;return`${Q.largeur}|${Q.hauteur}|${e.x}|${e.y}|${l.width}|${l.height}`}const iU=Math.PI*2,gc=qe.fondRgb.join(","),aU=e=>e.gcPhase==="montee"||e.gcPhase==="effondrement"||e.gcPhase==="entree";function mv(e=l,t=te()){if(!aU(e))return null;const n=KO(e.gcT,t),o=$C(),r=Math.max(0,Math.min(1,(n.t-ne.montee)/.5)),s=o.desLaMontee?1:r*r*(3-2*r);return{...n,ondule:o.onde?n.ondule*s:0,tire:o.onde?n.tire*s:0,tourne:o.onde?n.tourne*s:0,allonge:o.traine?n.allonge:0,angle:o.tour?n.angle:0,vit:o.tour?n.vit:0}}const q1={copie:0,pose:0,appels:0};function ym(e,t,n){q1.pose+=Math.min(e.width*e.height,Math.max(0,t)*Math.max(0,n)),q1.appels++}const b4=new WeakMap;function uL(e){const t=e.canvas;if(!t||!t.width||!t.height)return null;let n=b4.get(t);n||(n=document.createElement("canvas"),b4.set(t,n)),(n.width!==t.width||n.height!==t.height)&&(n.width=t.width,n.height=t.height);const o=n.getContext("2d");return o?(o.setTransform(1,0,0,1,0,0),o.globalCompositeOperation="source-over",o.clearRect(0,0,n.width,n.height),o.drawImage(t,0,0),q1.copie+=n.width*n.height,n):null}function fL(e,t,n,o,r){e.translate(t,n),e.rotate(o),e.scale(r,r),e.translate(-t,-n)}const dL=()=>(Q.hauteur||375)/ne.ecranRef;function hL(e,t,n,o,r,s,i){const a=dL();if(s.ondule*a<.1&&s.tire<5e-4)return;const c=uL(e);if(!c)return;const u=c.height/n,f=Q.hauteur||n,d=s.ondule*a,h=ZO(f,o.y+r,d,s.t,d<pt.onduleFine?pt.bandes/2:pt.bandes),p=f/h.length;e.save(),i&&e.clearRect(0,0,t,n),fL(e,o.x,o.y,s.tourne,1+s.tire);for(let m=0;m<h.length;m++){const g=Math.max(0,m*p-r),y=Math.min(n,(m+1)*p-r);if(y<=g)continue;const b=g*u,M=Math.min(c.height-b,(y-g)*u+1);M<=0||(e.drawImage(c,0,b,c.width,M,h[m],g,t,M/u),ym(e.canvas,c.width,M))}e.restore()}const x4=new WeakMap;function pL(e,t,n,o,r){const s=e.canvas;if(!s||!s.width||!s.height)return;let i=x4.get(s);if(r.allonge<.002){i&&(i.vive=!1);return}i||(i={a:document.createElement("canvas"),b:document.createElement("canvas"),vive:!1},x4.set(s,i));const a=Math.max(1,Math.round(s.width*pt.traineReduite)),c=Math.max(1,Math.round(s.height*pt.traineReduite));for(const f of[i.a,i.b])(f.width!==a||f.height!==c)&&(f.width=a,f.height=c,i.vive=!1);const u=i.a.getContext("2d");u&&(u.setTransform(1,0,0,1,0,0),u.globalCompositeOperation="source-over",u.globalAlpha=1,u.clearRect(0,0,a,c),u.setTransform(a/t,0,0,c/n,0,0),fL(u,o.x,o.y,-r.vit*.025,1+r.allonge/pt.echos),u.globalAlpha=.24*(1-1/(pt.echos+1)),u.drawImage(s,0,0,s.width,s.height,0,0,t,n),i.vive&&(u.globalAlpha=pt.traineGarde,u.drawImage(i.b,0,0,a,c,0,0,t,n)),q1.copie+=2*a*c,e.save(),e.globalAlpha=1,e.drawImage(i.a,0,0,a,c,0,0,t,n),ym(s,s.width,s.height),e.restore(),[i.a,i.b]=[i.b,i.a],i.vive=!0)}function v4(e,t,n,o,r){const s=Math.max(0,o.x-r),i=Math.max(0,o.y-r),a=Math.min(t,o.x+r),c=Math.min(n,o.y+r);a>s&&c>i&&e.fillRect(s,i,a-s,c-i)}function cU(e,t,n,o,r){if(!o||!r||o.r<=0)return;const s=dL();if(r.sombre>.01&&o.r>=1){const i=o.r+Math.hypot(t,n)*.9*r.sombre+30*s,a=e.createRadialGradient(o.x,o.y,o.r,o.x,o.y,i);a.addColorStop(0,`rgba(${gc},${.6*r.sombre})`),a.addColorStop(.45,`rgba(${gc},${.25*r.sombre*r.sombre})`),a.addColorStop(1,`rgba(${gc},0)`),e.fillStyle=a,v4(e,t,n,o,i)}if(r.noir>.01){const i=r.noir,a=o.r*(1.15+.9*i)+30*i*s,c=e.createRadialGradient(o.x,o.y,o.r,o.x,o.y,a);c.addColorStop(0,`rgba(${gc},${i})`),c.addColorStop(.6,`rgba(${gc},${.6*i})`),c.addColorStop(1,`rgba(${gc},0)`),e.fillStyle=c,v4(e,t,n,o,a)}}function lU(e,t,n,o,r){!o||!r||o.r<=0||(hL(e,t,n,o,0,r,!1),pL(e,t,n,o,r))}function uU(e,t,n){const o=mv();if(!o||!$C().surLeVol)return;const r=pu();if(r.r<=0)return;const s=Q.origine,i={x:r.x-s.x,y:r.y-s.y,r:r.r};e.save(),e.globalAlpha=1,hL(e,t,n,i,s.y,o,!0),pL(e,t,n,i,o),e.restore()}let e0=!1;function fU(){return e0}function dU(e=document.body){const t=mv(),n=t?.angle??0;if(!e)return;if(!t||Math.abs(n)<1e-4||Math.abs(n-iU*pt.tours)<1e-4){e0&&(e.style.removeProperty("transform"),e.style.removeProperty("transform-origin"),e.style.removeProperty("will-change"),e0=!1);return}const o=pu(),r=Q.largeur,s=Q.hauteur,i=eU(n,o.x,o.y,r,s);e0||(e.style.willChange="transform"),e.style.transformOrigin="0 0",e.style.transform=`translate(${o.x}px, ${o.y}px) rotate(${n}rad) scale(${i}) translate(${-o.x}px, ${-o.y}px)`,e0=!0}let cy=null,Rh=null;function M4(){cy=null,Rh=null}const hU=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)};function pU(e,t,n,o){const r=l.gcPhase;if(r!=="montee"&&r!=="effondrement"&&r!=="entree")return Rh&&M4(),null;const s=l.gcDefile;Rh!==s&&(M4(),Rh=s);const i=l.gcT,a=n();cy??={d0:t-tL(s,i),s0:e/sy};const c=cy,u=e/sy,f=Array.from({length:$1},(h,p)=>LO(p,i,c,s,a)*u),d=i>=sv($1-1).fin;return{dec:f,parti:f.map(()=>d),opacite:f.map((h,p)=>o?1-hU(CO(p,i)):1)}}const mU="nom-juste",ys=1200,$l=1e3,mL=Math.round(Qe.de*to),gL=Math.round(Ct.duree*to)-mL,Xs=[0,1,2].map(e=>Ct.calme+e*(Ct.onde.fin+Ct.entre)-(e===2?Ct.point.monte:0));function yL(e){for(let t=0;t<Xs.length-1;t++)if(e<Xs[t]+Ct.onde.fin)return Xs[t];return Xs[Xs.length-1]}function gU(e){if(e.gcOuverture<0)return-1;const t=e.gcOuverture*_;return t-yL(t)}const w4=Math.atan(Math.PI)/Math.PI,yU=1/(Math.sin(Math.PI*w4)*Math.exp(-w4));function bU(e,t,n){const o=Ct.onde;if(!(e>=0)||e>=o.fin||t<=0)return null;const r=o.longueur*n,s=e/o.fin,i=(t+o.queue*r)*s,a=Math.min(1,e/.08),c=o.creux*n*a*(1-(1-o.garde)*s);return{R:i,creux:c,longueur:r}}function Fh(e,t){const n=(e.R-t)/e.longueur;if(n<=0||n>=Ct.onde.queue||t<=0)return 0;const o=e.creux*yU*Math.sin(Math.PI*n)*Math.exp(-n);return Math.max(-.45*t,Math.min(.45*t,o))}function xU(e,t,n=Ct.onde.couture){const o=[],r=Math.max(0,e.R-Ct.onde.queue*e.longueur),s=Math.min(e.R,t);if(s<=r)return o;const i=.5;let a=r,c=Fh(e,r),u=c,f=r;const d=g=>{g>a&&o.push({a,b:g,d:(c+u)/2})};for(let g=r+i;;g+=i){const y=Math.min(g,s),b=Fh(e,y);if(Math.max(u,b)-Math.min(c,b)>n&&f>a){d(f),a=f;const M=Fh(e,f);c=Math.min(M,b),u=Math.max(M,b)}else c=Math.min(c,b),u=Math.max(u,b);if(f=y,y>=s)break}d(s);const h=g=>Math.abs(g.d)>=.1,p=o.findIndex(h);if(p<0)return[];let m=o.length-1;for(;!h(o[m]);)m--;return o.slice(p,m+1)}const E0=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)};Xs[1]+Ct.onde.fin;function vU(e,t=Ct.point.coeurAcoup){const n=Ct.point,o=-e;return o>n.tenue+n.serreEn?1:o>n.tenue?1+(n.serre-1)*E0((n.tenue+n.serreEn-o)/n.serreEn):e<0?n.serre:e<n.monte?n.serre+(t-n.serre)*E0(e/n.monte):t+(1-t)*E0((e-n.monte)/n.retombe)}function MU(e,t,n=!1){const o=Ct.point,r=e.gcOuverture>=0?e.gcOuverture:e.gcPhase==="montee"&&(e.gcT??1/0)<mL?gL+(e.gcT??0):-1;if(r<0)return null;const s=r*_,i=E0(s/o.parait);if(i<=.002)return null;if(n)return{force:i,coeur:o.coeur*t};const a=o.naissance+(1-o.naissance)*E0(s/o.grandit),c=yL(s),u=c===Xs[Xs.length-1]?1:o.coeurAcoup;return{force:i,coeur:o.coeur*t*a*vU(s-c,u)}}function bL(e,t){const n=e.textContent??"",o=e.getBoundingClientRect();if(!n||o.width<=0||o.height<=0)return null;const r=t.getBoundingClientRect(),s=getComputedStyle(e),i=parseFloat(s.fontSize)||16;return{texte:n,police:`${s.fontStyle||"normal"} ${s.fontWeight||"400"} ${i}px ${s.fontFamily||"sans-serif"}`,corps:i,x:o.left+o.width/2-r.left-t.clientLeft,y:o.top+o.height/2-r.top-t.clientTop}}const wU=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)};function AU(e,t,n=!1,o=!1){if(t<0||n)return{part:0,eclat:1,alpha:0};const r=As,s=r.disperse*(1-r.ecart),i=wU((t-e.depart*r.disperse*r.ecart)/s);return{part:i,eclat:1-i,alpha:o?1-i:1}}const CU="Esquive et retiens le chemin.";function xL(e){return e.map(([t,n],o)=>({tx:t,ty:n,u:xe(11,o,1,0),v:xe(11,o,2,0),allume:xe(11,o,3,0),depart:xe(11,o,4,0),phase:xe(11,o,5,0)*Math.PI*2,taille:xe(11,o,6,0)}))}function gv(){const e=As,t=e.de+e.vient,n=t+e.tenue;return{paru:t,lu:n,fin:n+e.disperse}}function kU(e,t=!1){const n=As,o=e*_,r=gv();return o<n.de?0:t?o<r.lu?1:Math.max(0,1-(o-r.lu)/n.disperse):o>=r.lu?0:Math.min(1,(o-n.de)/n.vient)}function T2(e,t,n,o,r,s,i=As.fuite){const a=r<n?1:-1,c=Math.max(0,Math.min(1,((n-e)*a+o)/(2*o||1))),u=1/(1+i*c);return{x:r+(e-r)*u,y:s+(t-s)*u,s:u}}function LU(e){const t=document.createElement("div");t.className="tube-tete";const n=document.createElement("p");n.className="tube-annonce",n.setAttribute("role","status");const o=document.createElement("p");o.className="tube-essai",o.setAttribute("role","status"),t.append(n,o),e.append(t);const r=new WeakMap,s=(i,a,c,u=!0)=>{const f=Math.round(Math.max(0,Math.min(1,c))*100)/100,d=f>0?a:u&&i.textContent||"",h=`${d}|${f}`;r.get(i)!==h&&(r.set(i,h),i.textContent!==d&&(i.textContent=d),i.style.opacity=String(f),i.style.visibility=f>0?"":"hidden")};return{annonce(i){s(n,CU,i??0,i!==null)},etiquette(i,a){s(o,i,a)},mesurerAnnonce(i){return bL(n,i)},retirer(){t.remove()}}}function vL(e){return{graine:e,chutes:0,refaits:0,depuis:-1,apresUnFaux:!1}}function A4(e,t){return t(zo(e.graine))}function ML(e){return 1+e.chutes+e.refaits}function EU(e,t){const n=ML(t);if(n<=1)return e;const o=Kf(e.traces.map((r,s)=>s),zo((t.graine^Math.imul(n,2654435761))>>>0));return{traces:o.map(r=>e.traces[r]),iVrai:o.indexOf(e.iVrai)}}function wL(e,t){return e.depuis<0?1/0:Math.max(0,t-e.depuis)*_}function SU(e,t,n=!1){return!e||n?1:Math.min(1,wL(e,t)/b8.fondu)}function AL(e){return!e||e.depuis<0}function PU(e,t,n=!1){if(!e||e.depuis<0)return{texte:"",alpha:0};const o=wL(e,t),{vient:r,part:s}=b8.etiquette,i=gv().lu,a=`Essai ${ML(e)}`;if(o>=i+s)return{texte:a,alpha:0};if(n)return{texte:a,alpha:1};const c=o<r?o/r:o<=i?1:1-(o-i)/s;return{texte:a,alpha:Math.max(0,Math.min(1,c))}}const C4=e=>`${e} fois`;function TU(e){return e.chutes===0&&e.refaits===0?"Trouvé du premier coup.":`Tombé ${C4(e.chutes)} · Tube refait ${C4(e.refaits)}`}const DU=[{texte:"Tu veux",reponse:null},{texte:"Esquiver seulement",reponse:"esquiver"},{texte:"Retenir seulement",reponse:"retenir"},{texte:"Les deux",reponse:"deux"}],BU=[{texte:"Quel choix :",reponse:null},{texte:"le même",reponse:"meme"},{texte:"Non",reponse:"non"}];function yv(e){return e.etape==="meme"?BU:DU}function k4(e,t){const n=fs.couleurs;return e==="meme"&&t?n[t]:n[e]}function RU(e,t,n){if(e.mode)return e;if(t==="non")return{...e,etape:"trois",debut:n};const o=t==="meme"?e.precedent:t;return o?{...e,mode:o,repondu:n}:e}function CL(e){return e!=="retenir"}function bv(e){return e!=="esquiver"}const FU=1/60,$U=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)};function IU(e,t,n,o=!1){const r=fs,s=((n-e.debut)*FU-t*r.entre)/r.allume;return o?s>=0?1:0:$U(s)}const bm=(e,t,n)=>Math.max(t,Math.min(n,e)),ca=(e,t,n)=>e+(t-e)*n,df=e=>{const t=bm(e,0,1);return t*t*(3-2*t)},D2=Math.PI*2,qU=(e,t)=>(e%t+t)%t,Ga=ks+Math.round(_e.zephyr.spirale*ne.effondrement/_);function kL(e){return 1-(1-bm((wt(e)-Ga)/(wt(Fr)-Ga),0,1))**2}function _U(e){const t=Zo(e).effondrement,n=_e.zephyr;return df((t-n.rouleDe)/n.rouleEn)}function B2(e,t,n,o){if(n<=t)return e;if(o<=0)return Math.max(t,Math.min(n,e));const r=Math.min(o,(n-t)/2);return e<t+r?t+r+r*Math.tanh((e-t-r)/r):e>n-r?n-r+r*Math.tanh((e-n+r)/r):e}function LL(e){const t=$r(e);return{...av({roulis:0,chute:-1},t),fond:{x:t.cx,y:t.cy}}}function OU(e,t){const n=t.sphere(e),o=LL(t.cadre),r=n.r/t.rFin;return{x:n.x+(o.x-o.fond.x)*r,y:n.y+(o.y-o.fond.y)*r,echelle:o.r*r/gs,s:n}}function UU(e,t,n){const o=_e.zephyr,r=LL(n.cadre).r/gs,s=df((wt(e)-Ga)*_/o.retrecit),i=n.sphere(ks).r,a=i>0&&n.rFin>i&&t.r>0?bm(Math.log(t.r/i)/Math.log(n.rFin/i),0,1):0;return ca(ca(1,o.fond,s),r,df((a-.25)/.75))}function EL(e,t){const n=_e.zephyr,o=t.sphere(Ga),r=e.x-o.x,s=(e.y-o.y)/n.plat,i=Math.atan2(s,r),a=Math.hypot(r,s),c=qU(Math.PI/2-i,D2)+D2*n.tours,u=NU,f=Math.min(n.prise,u),[d,h]=SL(f,u,u);let p=2*D2*Er.elan/Er.elanEn,m=(c-p*h)/d;return m<0&&(m=0,p=c/h),{a0:i,d0:a,angle:c,duree:u,w0:m,we:p}}const NU=Math.max(.1,(wt(Fr)-wt(Ga))*_);function SL(e,t,n){const o=Math.min(n,e),r=o*o/2/e,s=o*o*o/3/e/t;let i=r-s,a=s;if(n>e){const c=n-e,u=(n*n-e*e)/2/t;i+=c-u,a+=u}return[i,a]}function QU(e,t){const n=bm((wt(t)-wt(Ga))*_,0,e.duree),[o,r]=SL(Math.min(_e.zephyr.prise,e.duree),e.duree,n);return e.w0*o+e.we*r}function L4(e,t,n,o,r,s,i){if(!(e.x>o&&e.x<r&&e.y>s&&e.y<i))return 1/0;const a=t>0?t/(r-e.x):t/(e.x-o),c=n>0?n/(i-e.y):n/(e.y-s),u=Math.hypot(a,c);return u>0?1/u:1/0}function xv(e,t,n,o=!1){const r=Zo(e);if(e<ks||r.entree>=1)return null;const s=_e.zephyr,i=_U(e);if(o){const R=n.sphere(e);return{x:t.x,y:t.y,echelle:1,roule:i,lisere:WC(e),regard:1,alpha:1-r.entree,croise:!0,sx:R.x,sy:R.y}}const a=kL(e),c=n.sphere(e),u=df((a-s.lisereDe)/s.lisereEn);if(a<=0)return{x:t.x,y:t.y,echelle:1,roule:i,lisere:u,regard:1,alpha:1,croise:!1,sx:c.x,sy:c.y};const f=EL(t,n),d=OU(e,n),h=ca(s.plat,1,a),p=ca(f.d0,Math.hypot(d.x-c.x,d.y-c.y),a),m=f.a0+QU(f,e),g=Math.cos(m),y=Math.sin(m)*h,b=UU(e,c,n),M=df(a/s.borneEn),x=s.marge*b+1,A=n.cadre,w=R=>ca(Math.min(Math.max(0,R),x),x,M),C=A.x+w(t.x-A.x),E=A.x+A.w-w(A.x+A.w-t.x),L=A.y+w(t.y-A.y),T=A.y+A.h-w(A.y+A.h-t.y);let P=p;if(c.x>C&&c.x<E&&c.y>L&&c.y<T){const R=L4(c,g,y,C,E,L,T),I=n.sphere(Ga),B=Math.min(Math.max(0,t.x-A.x),x),O=Math.min(Math.max(0,A.x+A.w-t.x),x),U=Math.min(Math.max(0,t.y-A.y),x),J=Math.min(Math.max(0,A.y+A.h-t.y),x),G=L4(I,Math.cos(f.a0),Math.sin(f.a0),A.x+B,A.x+A.w-O,A.y+U,A.y+A.h-J),Y=ca(Math.max(1,f.d0/G),1,M);P=Math.max(0,B2(p,-1e9,R*Y,s.borneDouce*M))}const S=B2(c.x+g*P,C,E,s.borneDouce*M),$=B2(c.y+y*P,L,T,s.borneDouce*M),F=ca(1,s.regardTube,r.entree);return{x:S,y:$,echelle:b,roule:i,lisere:u,regard:F,alpha:1,croise:!1,sx:c.x,sy:c.y}}const jU={beta:0,el:ie.regard};function PL(e){return{beta:ie.tour.cote*e,el:ie.regard*(1-e)}}const xm=(e,t,n)=>Math.max(t,Math.min(n,e)),Nc=e=>{const t=xm(e,0,1);return t*t*(3-2*t)};function GU(e,t=!1){const n=e.traces.map(o=>kx(o,.5,!0));return{pts:n,sols:n.map(o=>Math.min(...o.map(r=>r.z))),iVrai:e.iVrai,cache:t,tours:n.map(()=>0),ici:0,de:0,bascule:-1,glisse:0,zoom:1,pan:{x:0,y:0},coche:-1,choisi:-1,verdict:-1}}const vv=e=>e.sortie<0?-1/0:e.sortie*_,Mv=ie.parait+ie.couche+ie.coucheEn;function zU(e,t=!1){const n=vv(e);return t?n>=Mv?1:0:Nc((n-ie.parait-ie.couche)/ie.coucheEn)}const VU=.12;function JU(e,t,n=!1){const o=vv(e);if(n)return o>=Mv?{part:1,alpha:1,marques:1}:{part:0,alpha:0,marques:0};if(t===0){const i=o-ie.parait;return i<0?{part:0,alpha:0,marques:0}:{part:Nc((i-.1)/ie.ecrit),alpha:1,marques:Nc(i/ie.vient)}}const r=o-ie.parait-VU-(t-1)*ie.decale,s=Nc(r/ie.vient);return{part:Nc((r-ie.vient*.6)/ie.ecrit),alpha:s,marques:s}}function WU(e){return vv(e)>=Mv}function E4(e,t,n,o=jU){return TL(o)(e,t,n)}function TL(e){const t=e.beta*Math.PI/180,n=e.el*Math.PI/180,[o,r,s,i]=[Math.cos(t),Math.sin(t),Math.cos(n),Math.sin(n)];return(a,c,u)=>{const f=-a.y,d=a.x*o+f*r,h=-a.x*r+f*o;return[d,-(h*i+(c-u)*s)]}}function Qc(e){const t=ie.carte,n=e.y+ie.haut+t.dessus,o=Math.max(t.hMin,e.h-ie.haut-t.dessus-t.pied),r=Math.max(t.hMin,Math.min(e.w-t.marge,o*t.ratio));return{x:e.x+(e.w-r)/2,y:n,w:r,h:o,ecart:r+t.espace}}const S4=new WeakMap,HU=24;function YU(e,t,n,o=0){let r=S4.get(e);r||S4.set(e,r=new Map);const s=`${t}|${n}|${o}`,i=r.get(s);if(i)return i;const a=PL(o);let c=1/0;const u=e.pts.map((d,h)=>{const p=e.sols[h],m=E4(d[0],d[0].z,p,a);let[g,y,b,M]=[1/0,-1/0,1/0,-1/0];for(const x of d)for(const A of[x.z,p]){const w=E4(x,A,p,a);g=Math.min(g,w[0]-m[0]),y=Math.max(y,w[0]-m[0]),b=Math.min(b,w[1]-m[1]),M=Math.max(M,w[1]-m[1])}return c=Math.min(c,t*ie.carte.remplit/Math.max(y-g,1),n*ie.carte.remplit/Math.max(M-b,1)),[(g+y)/2,(b+M)/2]}),f={e:c,milieux:u};return r.size>=HU&&r.clear(),r.set(s,f),f}function DL(e){return(e.bascule<0?e.ici:e.de+(e.ici-e.de)*Nc(e.bascule*_/ie.carte.bascule))-e.glisse}function xd(e,t,n){const o=ie.carte,r=Qc(n),s=t-DL(e);let i=r.x+r.w/2,a=r.y+r.h/2,c=1,u=1,f=0,d=1;if(s<0){const w=Math.min(1,-s);i-=w*(n.w/2+r.w/2+o.sortie),f=-8*w*Math.PI/180}else{const w=Math.min(s,o.pile.max+1);c=1-o.pile.s*w,a+=w*(o.pile.dy+r.h*o.pile.s/2),u=s>o.pile.max?Math.max(0,1-(s-o.pile.max))*(1-o.pile.pale*o.pile.max):1-o.pile.pale*w,d=Math.max(0,1-s)}const{e:h,milieux:p}=YU(e,r.w,r.h,e.tours[t]),m=t===e.ici&&e.bascule<0,g=m?e.zoom:1,y=m?e.pan.x:0,b=m?e.pan.y:0,M=h*c*g,[x,A]=p[t];return{cx:i,cy:a,caseY:a-r.h*c/2,boite:{x:i-r.w*c/2,y:a-r.h*c/2,w:r.w*c,h:r.h*c},alpha:u,angle:f,trace:d,s:c,ax:i+y-x*M,ay:a+b-A*M,e:M}}function BL(e){const t=ie.carte.case,n=t.cote*e.s;return{x:e.boite.x+e.boite.w-(t.marge*e.s+n),y:e.boite.y+t.marge*e.s,w:n,h:n}}function RL(e,t,n){const o=e.pts[t],r=e.sols[t],s=TL(PL(e.tours[t])),i=s(o[0],o[0].z,r);return(a,c)=>{const u=s(a,c,r);return[n.ax+(u[0]-i[0])*n.e,n.ay+(u[1]-i[1])*n.e]}}function XU(e,t,n,o){const r=xd(e,e.ici,t).boite;return n>=r.x&&n<=r.x+r.w&&o>=r.y&&o<=r.y+r.h}const wv=e=>e.pts.length;function Av(e,t){const n=xm(Math.round(t),0,wv(e)-1);e.de=DL(e),e.glisse=0,e.ici=n,e.bascule=0,e.zoom=1,e.pan={x:0,y:0}}function P4(e,t){if(e.zoom>1.01)return;const n=e.ici===0&&t>0||e.ici===wv(e)-1&&t<0;e.glisse=n?t*ie.carte.resiste:t}function KU(e,t=0){const n=e.glisse;if(n===0)return;const o=Math.abs(n)>ie.carte.seuil||Math.abs(t)>ie.carte.vite?n<0?1:-1:0;Av(e,e.ici+o)}function _1(e,t,n=e.pan){e.zoom=xm(t,ie.zoomMin,ie.zoomMax),e.pan=e.zoom<=1.001?{x:0,y:0}:{...n}}function ZU(e,t){const n=xm(e.zoom*t,ie.zoomMin,ie.zoomMax),o=n/e.zoom;_1(e,n,{x:e.pan.x*o,y:e.pan.y*o})}function eN(e,t){const n=e.ici;e.tours[n]=Math.max(0,Math.min(1,e.tours[n]+t))}function tN(e){_1(e,1)}function FL(e,t=e.ici){e.verdict>=0||t<0||t>=wv(e)||(e.coche=e.coche===t?-1:t)}function $L(e){return e.verdict<0&&e.coche>=0}function IL(e){return $L(e)?(e.choisi=e.coche,e.verdict=0,e.ici!==e.choisi&&Av(e,e.choisi),!0):!1}const nN="Quel tunnel as-tu parcouru ?",oN="Juste, c’était celui-là.",rN="Non : c’était celui en vert.";function sN(e){return e.verdict<0?"":Ps(e)?oN:e.cache?"":rN}function Ps(e){return e.choisi>=0&&e.choisi===e.iVrai}function iN(e,t){Av(e,e.ici+t)}function aN(e){e.verdict>=0||(e.coche>=0?IL(e):FL(e))}function cN(e){e.verdict>=0&&e.verdict++,e.bascule>=0&&++e.bascule*_>=ie.carte.bascule&&(e.bascule=-1)}function lN(e,t=!1){return e.verdict<0?0:t?1:Math.min(1,e.verdict*_/ie.encre)}function qL(e){return e.verdict>=0&&(!e.cache||Ps(e))}function uN(e,t){return e.verdict>=0?{alpha:t===e.choisi||t===e.iVrai&&qL(e)?1:.45,faux:t===e.choisi&&!Ps(e),tenu:t===e.choisi}:{alpha:1,faux:!1,tenu:e.coche===t}}const Io={seuil:.02,memoire:260,trainee:26,halo:6,max:48,debit:1.6,vieMin:9,vieMax:22};function fN(e,t,n){const o=e-t<Io.memoire,r=e-n<Io.memoire;return o&&(!r||t>=n)?"monte":r?"meche":null}const dN=[{id:"tawSlowFill",bout:"droite",largeur:null,haut:-1e9,bas:-1e9,point:0,meche:0},{id:"tawWipeFill",bout:"gauche",largeur:null,haut:-1e9,bas:-1e9,point:0,meche:0}],Hr=[];let ar=null,T4=!1;function hN(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function pN(){ar||(ar=document.createElement("canvas"),ar.className="etincelles",ar.setAttribute("aria-hidden","true"),document.body.appendChild(ar));const e=window.devicePixelRatio||1,t=window.innerWidth,n=window.innerHeight;(ar.width!==Math.round(t*e)||ar.height!==Math.round(n*e))&&(ar.width=Math.round(t*e),ar.height=Math.round(n*e));const o=ar.getContext("2d");return o?.setTransform(e,0,0,e,0,0),o?.clearRect(0,0,t,n),o}function mN(e,t){if(!(t.height>0))return!1;for(let n=e;n;n=n.parentElement){const o=getComputedStyle(n);if(o.display==="none"||o.visibility==="hidden"||parseFloat(o.opacity)<.05)return!1;if(n===document.body)break}return!0}function nn(e,t){return e+Math.random()*(t-e)}function yn(e,t){const[n,o,r]=_L(e)??[22,22,15];return`rgba(${n}, ${o}, ${r}, ${t.toFixed(3)})`}function _L(e){const t=/^color\(srgb\s+([\d.]+)\s+([\d.]+)\s+([\d.]+)/.exec(e),n=t?t.slice(1,4).map(o=>Math.round(Number(o)*255)):/^rgba?\(\s*(\d+)\D+(\d+)\D+(\d+)/.exec(e)?.slice(1,4).map(Number);return n?[n[0],n[1],n[2]]:null}function gN(e,t,n,o,r,s,i){const a=.82+.18*Math.sin(s/260),c=Io.trainee*a,u=e.createLinearGradient(t,n,t+i*c,n);u.addColorStop(0,yn(o,.85*r)),u.addColorStop(.35,yn(o,.35*r)),u.addColorStop(1,yn(o,0)),e.fillStyle=u;const f=2.4;e.fillRect(Math.min(t,t+i*c),n-f/2,c,f);const d=Io.halo*a,h=e.createRadialGradient(t,n,0,t,n,d);h.addColorStop(0,yn(o,.45*r)),h.addColorStop(1,yn(o,0)),e.fillStyle=h,e.beginPath(),e.arc(t,n,d,0,6.2832),e.fill();const p=e.createRadialGradient(t,n,0,t,n,2.2);p.addColorStop(0,`rgba(255, 255, 255, ${(.95*r).toFixed(3)})`),p.addColorStop(.55,yn(o,.9*r)),p.addColorStop(1,yn(o,0)),e.fillStyle=p,e.beginPath(),e.arc(t,n,2.2,0,6.2832),e.fill()}function yN(e,t,n,o){const r=.7+.3*Math.random(),s=8.5*r,i=e.createRadialGradient(t,n,0,t,n,s);i.addColorStop(0,`rgba(242, 190, 140, ${(.75*o).toFixed(3)})`),i.addColorStop(.45,`rgba(226, 140, 98, ${(.32*o).toFixed(3)})`),i.addColorStop(1,"rgba(210, 120, 80, 0)"),e.fillStyle=i,e.beginPath(),e.arc(t,n,s,0,6.2832),e.fill(),e.globalAlpha=o,e.fillStyle="#fcf2e4",e.beginPath(),e.arc(t+nn(-.4,.4),n+nn(-.4,.4),1.5+.7*r,0,6.2832),e.fill(),e.globalAlpha=1}function D4(e){return e>.75?"#fbead6":e>.5?"#f2c29c":e>.25?"#de9a72":"#b8664a"}function bN(e,t,n,o){const r=n?1:-1,s=Math.floor(Io.debit*o+Math.random());for(let i=0;i<s&&Hr.length<Io.max;i++){const a=Math.random(),c=a<.12?"braise":a<.3?"gerbe":"trait",u=Math.round(c==="braise"?nn(30,48):c==="gerbe"?nn(16,26):nn(Io.vieMin,Io.vieMax)),f=c==="gerbe"?1.5:c==="braise"?.55:1,d=Math.random()<.2,h=Math.random()<.5?-1:1;Hr.push({x:e,y:t,vx:d?nn(-.4,.9)*r:nn(1.2,3.4)*r*f,vy:d?h*nn(1.1,2.3)*f:nn(-1.1,1.1)*f,vie:u,vieMax:u,genre:c})}if(Math.random()<.35*o&&Hr.length<Io.max+8){const i=Math.round(nn(34,56));Hr.push({x:e,y:t-1,vx:nn(.15,.35)*r,vy:nn(-.12,-.04),vie:i,vieMax:i,genre:"fumee"})}}function xN(e){e.lineCap="round";const t=[];for(let n=Hr.length-1;n>=0;n--){const o=Hr[n],r=o.x,s=o.y;if(o.x+=o.vx,o.y+=o.vy,o.genre==="fumee"?o.vx+=nn(-.03,.03):(o.vy+=o.genre==="braise"?.03:.05,o.vx*=.97),o.vie--,o.vie<=0){Hr.splice(n,1);continue}const i=o.vie/o.vieMax;if(o.genre==="fumee"){const a=1.5+(1-i)*4;e.globalAlpha=.07*Math.sin(Math.PI*i),e.fillStyle="#717166",e.beginPath(),e.arc(o.x,o.y,a,0,6.2832),e.fill();continue}if(o.genre==="braise"){e.globalAlpha=.9*i*(.75+.25*Math.random()),e.fillStyle=D4(i*.8),e.beginPath(),e.arc(o.x,o.y,.9,0,6.2832),e.fill();continue}if(o.genre==="gerbe"&&o.vie===Math.round(o.vieMax/2)){const a=2+Math.floor(Math.random()*2);for(let c=0;c<a;c++){const u=Math.round(nn(6,12));t.push({x:o.x,y:o.y,vx:o.vx*.7+nn(-.5,.5),vy:o.vy*.5+nn(-.5,.5),vie:u,vieMax:u,genre:"trait"})}}e.globalAlpha=Math.min(1,1.1*i),e.strokeStyle=D4(i),e.lineWidth=o.genre==="gerbe"?1.1:.85,e.beginPath(),e.moveTo(r-o.vx*.6,s-o.vy*.6),e.lineTo(o.x,o.y),e.stroke()}for(const n of t)Hr.length<Io.max+12&&Hr.push(n);e.globalAlpha=1}function OL(e){requestAnimationFrame(OL);const t=pN();if(!t)return;const n=document.body.classList.contains("zbascule");for(const o of dN){const r=D(o.id),s=r?.getBoundingClientRect(),i=!!r&&!!s&&mN(r,s);if(!r||!s||!i||n){o.largeur=null,o.point=Math.max(0,o.point-.2),o.meche=Math.max(0,o.meche-.2);continue}if(o.largeur!==null){const d=s.width-o.largeur;d>Io.seuil?o.haut=e:d<-.02&&(o.bas=e)}o.largeur=s.width;const a=fN(e,o.haut,o.bas),c=s.width<.5;o.point+=((a==="monte"&&!c?1:0)-o.point)*.18,o.meche+=((a==="meche"&&!c?1:0)-o.meche)*.25;const u=o.bout==="droite"?s.right:s.left,f=s.top+s.height/2;if(o.point>.02){const d=o.bout==="droite"?-1:1;gN(t,u,f,getComputedStyle(r).backgroundColor,o.point,e,d)}o.meche>.02&&(yN(t,u,f,o.meche),bN(u,f,o.bout==="droite",o.meche))}xN(t)}function vN(){T4||hN()||typeof requestAnimationFrame!="function"||(T4=!0,requestAnimationFrame(OL))}function MN(e){const t=[];for(const n of[...e].sort((o,r)=>o.haut-r.haut)){const o=t[t.length-1];o&&n.haut<o.bas?o.bas=Math.max(o.bas,n.bas):t.push({haut:n.haut,bas:n.bas})}return t}function UL(e,t){const n=t.textTransform;return n==="uppercase"?e.toUpperCase():n==="lowercase"?e.toLowerCase():e}function Cv(e){return`${e.fontStyle} ${e.fontWeight} ${e.fontSize} ${e.fontFamily}`}function wN(e){return e.letterSpacing==="normal"?"0px":e.letterSpacing}function NL(e,t,n,o){const r=e.fontBoundingBoxAscent||t*.8,s=e.fontBoundingBoxDescent||t*.2;return n+(o-r-s)/2+r}function AN(e){const t=[],n=document.createTreeWalker(e,NodeFilter.SHOW_TEXT);for(let o=n.nextNode();o;o=n.nextNode()){const r=o.textContent??"",s=o.parentElement;if(!r.trim()||!s)continue;const i=getComputedStyle(s);if(i.visibility==="hidden"||i.display==="none"||Number(i.opacity)===0)continue;const a=document.createRange();if(a.selectNodeContents(o),typeof a.getBoundingClientRect!="function")continue;const c=a.getBoundingClientRect();c.width>0&&t.push({mot:UL(r,i).trim(),boite:c,st:i})}return t}function vm(e,t){const n=e.data.slice(t,t+1),o=e.parentElement;if(!n||!o)return null;const r=document.createRange();if(r.setStart(e,t),r.setEnd(e,t+1),typeof r.getBoundingClientRect!="function")return null;const s=r.getBoundingClientRect();if(!(s.width>0)||!(s.height>0))return null;const i=getComputedStyle(o);return{ch:UL(n,i),boite:s,st:i}}function QL(e,t){if(typeof requestAnimationFrame!="function")return null;const n=AN(e);if(!n.length)return null;const o=Math.min(...n.map(S=>S.boite.left)),r=Math.max(...n.map(S=>S.boite.right)),s=Math.min(...n.map(S=>S.boite.top)),i=Math.max(...n.map(S=>S.boite.bottom)),a=Math.min(3,window.devicePixelRatio||1),c=Math.floor((o-t.cote)*a),u=Math.floor((s-t.haut)*a),f=Math.ceil((r+t.cote)*a)-c,d=Math.ceil((i+t.bas)*a)-u,h=c/a,p=u/a,m=f/a,g=d/a,y=document.createElement("canvas"),b=y.getContext("2d"),M=document.createElement("canvas").getContext("2d");if(!b||!M||typeof M.getImageData!="function")return null;for(const S of[y,M.canvas])S.width=f,S.height=d;M.setTransform(a,0,0,a,-h*a,-p*a),M.textBaseline="alphabetic";for(const{mot:S,boite:$,st:F}of n){M.font=Cv(F),"letterSpacing"in M&&(M.letterSpacing=wN(F)),M.fillStyle=F.color;const R=M.measureText(S),I=parseFloat(F.fontSize)||16;M.fillText(S,$.left,NL(R,I,$.top,$.height))}const x=M.getImageData(0,0,f,d).data,A=[],w=[];let C=1/0,E=-1/0,L=1/0,T=-1/0;for(let S=0;S<d;S++)for(let $=0;$<f;$++)(x[(S*f+$)*4+3]??0)<=8||(A.push($),w.push(S),S<C&&(C=S),S>E&&(E=S),$<L&&(L=$),$>T&&(T=$));if(!A.length)return null;const P=MN(n.map(({boite:S})=>({haut:(S.top-p)*a,bas:(S.bottom-p)*a})));return{cv:y,c:b,textes:M.canvas,dpr:a,cw:f,ch:d,ox:h,oy:p,L:m,H:g,lu:x,xs:A,ys:w,haut:C,bas:E,gauche:L,droite:T,lignes:P}}function jL(e,t){e.cv.className=t,e.cv.setAttribute("aria-hidden","true"),Object.assign(e.cv.style,{position:"fixed",left:`${e.ox}px`,top:`${e.oy}px`,width:`${e.L}px`,height:`${e.H}px`,zIndex:"9996",pointerEvents:"none"}),document.body.appendChild(e.cv)}const Il=Oe.fil;function CN(e,t,n,o,r,s,i,a,c,u){const f=Il.points,d=[];for(let g=0;g<f;g++)d.push(t+(n-t)*g/(f-1),o);const h=Math.hypot(t-i.x,o-i.y),p=Math.hypot(n-i.x,o-i.y),m=Array.from({length:f},(g,y)=>p<h?f-1-y:y);return{cote:e,tb:s,couleur:c,larg:r,s:a,L0:Math.abs(n-t)/(f-1),repos:d,pts:[...d],prev:[...d],rang:m,heures:u?Array.from({length:f},(g,y)=>Math.max(s,u(d[2*y],o))):[],manges:new Array(f).fill(!1)}}function kN(e){const t=Il.effrite;return t.de+e/Math.max(1,Il.points-1)*t.duree}function LN(e,t){const n=(t-1-e.tb)*_;if(n<0)return[];const o=[];for(let r=0;r<Il.points;r++)e.manges[r]||(e.heures.length?t-1<e.heures[r]:n<kN(e.rang[r]))||(e.manges[r]=!0,o.push(r));return o}function B4(e){return e.manges.every(Boolean)}function GL(e,t){const n=Math.min(1,Math.max(0,(t-e.tb)*_/Il.minceEn));return e.larg*(1+(Il.mince-1)*n)}const zL=Math.PI*2;function kv(e){let t=0;const n=e.length/2;for(let o=0;o<n;o++){const r=(o+1)%n;t+=e[2*o]*e[2*r+1]-e[2*r]*e[2*o+1]}return t/2}function Vi(e){return Math.abs(kv(e))}function ic(e){if(kv(e)>=0)return e;const t=[];for(let n=e.length-2;n>=0;n-=2)t.push(e[n],e[n+1]);return t}function Lv(e){return Math.max(_e.pointsRond,Math.ceil(Math.PI/Math.acos(1-.1/Math.max(.2,e))))}function Ev(e){let t=0,n=0,o=0;const r=e.length/2;for(let s=0;s<r;s++){const i=(s+1)%r,a=e[2*s],c=e[2*s+1],u=e[2*i],f=e[2*i+1],d=a*f-u*c;t+=d,n+=(a+u)*d,o+=(c+f)*d}if(Math.abs(t)<1e-9){let s=0,i=0;for(let a=0;a<r;a++)s+=e[2*a],i+=e[2*a+1];return[s/r,i/r]}return[n/(3*t),o/(3*t)]}function EN(e,t,n,o,r){let s=e;const i=[[a=>a-t],[a=>o-a],[(a,c)=>c-n],[(a,c)=>r-c]];for(const[a]of i){const c=s.length/2;if(!c)break;const u=[];for(let f=0;f<c;f++){const d=s[2*f],h=s[2*f+1],p=(f+1)%c,m=s[2*p],g=s[2*p+1],y=a(d,h),b=a(m,g);if(y>=0&&u.push(d,h),y>=0!=b>=0){const M=y/(y-b);u.push(d+(m-d)*M,h+(g-h)*M)}}s=u}return s.length>=6?s:[]}function VL(e){let t=1/0,n=1/0,o=-1/0,r=-1/0;for(let s=0;s<e.length;s+=2)t=Math.min(t,e[s]),o=Math.max(o,e[s]),n=Math.min(n,e[s+1]),r=Math.max(r,e[s+1]);return[t,n,o,r]}function Sv(e,t,n,o,r=0){const s=[];for(let i=0;i<o;i++){const a=r+i/o*zL;s.push(e+Math.cos(a)*n,t+Math.sin(a)*n)}return s}function O1(e,t,n,o,r,s){const i=Math.max(0,Math.min(r,n/2,o/2)),a=[[e+n-i,t+i,-Math.PI/2],[e+n-i,t+o-i,0],[e+i,t+o-i,Math.PI/2],[e+i,t+i,Math.PI]],c=[];for(const[u,f,d]of a)for(let h=0;h<=s;h++){const p=d+h/s*(Math.PI/2);c.push(u+Math.cos(p)*i,f+Math.sin(p)*i)}return c}function SN(e){return x$(_e.pas)*e}function JL(e,t){return{parts:Math.max(_e.partsMin.rond,Math.round(zL*e/t)),anneaux:Math.max(_e.anneauxMin,Math.round(e/t))}}function PN(e,t,n,o){const{parts:r}=JL(n,o);return Sv(e,t,n,Math.max(Lv(n),3*r))}function WL(e,t,n,o,r,s,i){const a=(n-e)/r,c=(o-t)/s,u=[];for(let d=0;d<=r;d++){u[d]=[];for(let h=0;h<=s;h++){const p=d%r?(i()-.5)*_e.bougeX*a:0,m=h%s?(i()-.5)*_e.bougeY*c:0;u[d][h]=[e+d*a+p,t+h*c+m]}}const f=[];for(let d=0;d<r;d++)for(let h=0;h<s;h++){const p=u[d][h],m=u[d+1][h],g=u[d+1][h+1],y=u[d][h+1];f.push([p[0],p[1],m[0],m[1],g[0],g[1],y[0],y[1]])}return f}function HL(e,t,n,o,r,s){const i=n.length/2,a=Math.max(1,Math.min(o,i)),c=Math.floor(s()*i),u=(d,h,p)=>{const m=(d+c)%i;p.push(e+(n[2*m]-e)*h,t+(n[2*m+1]-t)*h)},f=[];for(let d=0;d<a;d++){const h=Math.round(d*i/a),p=Math.round((d+1)*i/a);for(let m=0;m<r;m++){const g=[];for(let y=h;y<=p;y++)u(y,(m+1)/r,g);if(m===0)g.push(e,t);else for(let y=p;y>=h;y--)u(y,m/r,g);f.push(g)}}return f}function TN(e){const t=e.length/2;let n=0;for(let o=0;o<t;o++){const r=(o+1)%t,s=(o+2)%t,i=(e[2*r]-e[2*o])*(e[2*s+1]-e[2*r+1])-(e[2*r+1]-e[2*o+1])*(e[2*s]-e[2*r]);if(!(Math.abs(i)<1e-9)){if(n===0)n=Math.sign(i);else if(Math.sign(i)!==n)return!1}}return!0}const DN=1e-6;function BN(e,t){const n=t.length/2,o=kv(t)>=0?1:-1;let r=e;for(let s=0;s<n&&r.length;s++){const i=t[2*s],a=t[2*s+1],c=t[2*((s+1)%n)]-i,u=t[2*((s+1)%n)+1]-a;if(Math.hypot(c,u)<DN)continue;const f=(p,m)=>o*(c*(m-a)-u*(p-i)),d=r.length/2,h=[];for(let p=0;p<d;p++){const m=r[2*p],g=r[2*p+1],y=(p+1)%d,b=r[2*y],M=r[2*y+1],x=f(m,g),A=f(b,M);if(x>=0&&h.push(m,g),x>=0!=A>=0){const w=x/(x-A);h.push(m+(b-m)*w,g+(M-g)*w)}}r=h}return r.length>=6?r:[]}const RN=1e-6,FN=64;function ly(e,t,n,o){const[r,s,i,a]=VL(e);let c=Math.max(2,Math.round((i-r)/t)),u=Math.max(2,Math.round((a-s)/t));for(;;){const f=[];for(const d of WL(r,s,i,a,c,u,o)){const h=BN(d,e);h.length&&Vi(h)>RN&&f.push(h)}if(f.length>=n||c*u>=FN)return f;c++,u++}}function $N(e){const t=e.length/2;let n=0;for(let o=0;o<t;o++){const r=(o+1)%t;n+=Math.hypot(e[2*r]-e[2*o],e[2*r+1]-e[2*o+1])}return n}function R4(e,t,n,o){if(TN(e))return ly(e,t,n,o);const[r,s]=Ev(e),i=Math.max(n,Math.round($N(e)/t)),a=Math.max(_e.anneauxMin,Math.round(Math.sqrt(Vi(e)/Math.PI)/t));return HL(r,s,e,i,a,o)}function F4(e,t,n,o,r){const{parts:s,anneaux:i}=JL(n,o);return HL(e,t,PN(e,t,n,o),s,i,r)}function Mm(e){return e.t==="dot"||e.t==="square"||e.t==="diamond"||e.t==="bar"}function IN(e){return e.t==="couloir"||e.t==="gate"||e.t==="bomb"||e.t==="bombsq"||Mm(e)&&!e.ar}function qN(e){return Mm(e)&&!!e.ar||e.t==="heart"}const Pv=2;function U1(e){const t=e.life??0;return Math.floor(t/(e.t==="bombsq"?4:6))%2===1}function vd(e){const t=e.life??0;return e.nested?7+2*Math.sin(t*.26):7}function Md(e){const t=e.life??0;return e.nested?8+2*Math.sin(t*.26):8}function _N(e,t,n,o){return ON(e,t,SN(n),o).map(ic)}function ON(e,t,n,o){const r=e.y??0,s=_e.partsMin;if(e.t==="dot"&&!e.ar)return F4(e.x,r,(e.s??0)*.5,n,o);if(Mm(e)&&!e.ar)return R4(YL(e),n,s.forme,o);switch(e.t){case"couloir":{const i=[];for(const{rect:a}of Cs(e,t)){const[c,u,f,d]=a;if(!(d-u>.5)||!(f-c>.5))continue;const h=Math.max(2,Math.round((f-c)/n)),p=Math.max(2,Math.round((d-u)/n));i.push(...WL(c,u,f,d,h,p,o))}return i}case"gate":{const i=e.cy??0,a=e.half??0,c=e.gap??0,u=e.w??ge,f=[e.x,i-a,e.x+u,i-a,e.x+u/2,i-c/2],d=[e.x,i+a,e.x+u,i+a,e.x+u/2,i+c/2];return[...ly(f,n,s.forme,o),...ly(d,n,s.forme,o)]}case"bomb":return F4(e.x,r,vd(e),n,o);case"bombsq":{const i=Md(e),a=O1(e.x-i,r-i,2*i,2*i,3,_e.pointsCoin);return R4(a,n,s.carre,o)}default:return[]}}function YL(e){return ic(XL(e))}function XL(e){const t=e.y??0,n=e.s??0;switch(e.t){case"dot":return Sv(e.x,t,n*.5,Lv(n*.5));case"square":return O1(e.x-n/2,t-n/2,n,n,4,_e.pointsCoin);case"diamond":{const o=n*.62;return[e.x,t-o,e.x+o,t,e.x,t+o,e.x-o,t]}case"bar":{const o=e.w??0,r=e.h??0;return O1(e.x-o/2,t-r/2,o,r,Math.min(o,r)/2,_e.pointsCoin)}default:return[]}}function UN(e,t){const n=e.y??0;if(Mm(e))return[XL(e)];switch(e.t){case"couloir":{const o=[];for(const{cote:r,rect:s}of Cs(e,t)){const[i,a,c,u]=s;if(!(u-a>.5)||!(c-i>.5))continue;const f=KL(e,r);o.push([i+f,a,c+f,a,c+f,u,i+f,u])}return o}case"gate":{const o=e.cy??0,r=e.half??0,s=e.gap??0,i=e.w??ge;return[[e.x,o-r,e.x+i,o-r,e.x+i/2,o-s/2],[e.x,o+r,e.x+i,o+r,e.x+i/2,o+s/2]]}case"bomb":{const o=vd(e);return[Sv(e.x,n,o,Lv(o))]}case"bombsq":{const o=Md(e);return[O1(e.x-o,n-o,2*o,2*o,3,_e.pointsCoin)]}default:return[]}}function KL(e,t){const n=e.fente,o=n?.etat==="presage"?Math.sin(n.t*1.9)*1.4:0,r=e.bouFis?Math.sin(e.bouFis.t*2.7)*1.1:0;return(n&&t===n.cote?o:0)+r}const $4=24,NN=22,uy=[12,21],ZL=[[[7.5,16.5],[1.5,12.6],[1.5,7.4]],[[1.5,4.3],[3.9,2],[6.8,2]],[[9.6,2],[11.6,5.2],[12,8.6]],[[12.4,5.2],[14.4,2],[17.2,2]],[[20.1,2],[22.5,4.3],[22.5,7.4]],[[22.5,12.6],[16.5,16.5],[12,21]]];`${uy.join(" ")}${ZL.map(e=>`C${e.map(t=>t.join(" ")).join(" ")}`).join("")}`;function eE(e,t,n,o){const r=o/$4,s=a=>t+(a[0]-$4/2)*r,i=a=>n+(a[1]-NN/2)*r;e.moveTo(s(uy),i(uy));for(const[a,c,u]of ZL)e.bezierCurveTo(s(a),i(a),s(c),i(c),s(u),i(u));e.closePath()}const Tv=1.2;function hf(e,t){const n=parseInt(e.slice(1,3),16),o=parseInt(e.slice(3,5),16),r=parseInt(e.slice(5,7),16);return`rgba(${n},${o},${r},${t})`}function wd(e,t){const n=o=>{const r=parseInt(e.slice(o,o+2),16),s=parseInt(W.slice(o,o+2),16);return Math.round(r+(s-r)*t)};return`rgb(${n(1)},${n(3)},${n(5)})`}function tE(e,t,n,o,r,s,i=Hp.lavis,a=gi.large){const c=o/24,u=e.globalAlpha,f=e.createRadialGradient(t,n-2*c,0,t,n-1.5*c,13*c);f.addColorStop(0,hf(r,i.centre)),f.addColorStop(.75,hf(r,i.milieu)),f.addColorStop(1,r),e.globalAlpha=u*s,e.fillStyle=f,e.beginPath(),eE(e,t,n,o),e.fill(),e.globalAlpha=u*s*gi.opacite,e.strokeStyle=wd(r,gi.encre),e.lineWidth=a,e.stroke(),e.globalAlpha=u}const QN=(e,t,n)=>e+(t-e)*n,jN=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)};function Co(e,t,n,o,r,s,i){const a=So.duree/_*(.7+.6*r())*(o.sorte==="obstacle"?So.obstacle:1),c=(r()-.5)*2*So.ecart,u=So.loin*s*(.4+.6*r()),f=(r()-.5)*2*So.tourne,d=n*_/So.grandit,h=i===void 0?1:So.grain*QN(So.petit,1,jN(d)),p={x:e,y:t,tb:n,T:a,rot:f,eclat:{dev:c,loin:u,e0:h},aire:i??1/0,poids:0};return o.sorte==="montagne"?{...p,couche:o.couche}:p}function nE(e){return!1}function oE(e,t,n,o,r){const s=(t-e.tb)/e.T;if(!(s>=0&&s<1))return null;const i=e.eclat,a=Math.atan2(e.y-o,e.x-n)+i.dev,c=i.loin*(1-(1-s)**2),u=r??{x:0,y:0,e:0,rot:0,u:0,vers:0};return u.x=e.x+Math.cos(a)*c,u.y=e.y+Math.sin(a)*c,u.e=i.e0*(1-s)**So.fonte,u.rot=e.rot*s,u.u=0,u.vers=0,u}function GN(e,t){return 0}function I4(e,t){return 0}function no(e){return e/ne.ecranRef}const ii=_e.obstacles;function vi(e){return e.t==="couloir"||e.t==="gate"?e.cy??0:e.y??0}function mu(e,t){if(e.t==="couloir")return Cs(e,t).map(r=>r.rect);if(e.t==="gate"){const r=e.cy??0,s=e.half??0,i=e.gap??0,a=e.w??ge;return[[e.x,r-s,e.x+a,r-i/2],[e.x,r+i/2,e.x+a,r+s]]}const n=e.y??0,o=Math.max(e.s??0,e.w??0,e.h??0,18)/2+2;return[[e.x-o,n-o,e.x+o,n+o]]}function rE(e,t,n){return mu(e,n).some(([o,r,s,i])=>s>0&&o<t&&i>0&&r<n)}function zN(e,t){let n=1/0;for(const[o,r,s,i]of mu(e,t)){const a=Math.max(o-l.birdX,0,l.birdX-s),c=Math.max(r-l.birdY,0,l.birdY-i);n=Math.min(n,Math.hypot(a,c))}return n}function q4(e,t,n){let o=n?1/0:-1/0;for(const r of mu(e,t))o=n?Math.min(o,r[0]):Math.max(o,r[2]);return o}function VN(e,t,n){return mu(e,n).every(o=>o[2]<=t)}function Ts(){const e=Fl(Je,!1),t=Q.origine,n=Q.largeur||l.width,o=Q.hauteur||l.height;return{ox:t.x,oy:t.y,W:n,H:o,x:e.x,y:e.y,dmax:Qx(n,o,{x:e.x+t.x,y:e.y+t.y})}}function Ad(e,t,n){return za(e,t+e.ox,n+e.oy)}function za(e,t,n){return U$(t,n,e.W,e.H,{x:e.x+e.ox,y:e.y+e.oy})}const fy=3;let rh=null;function JN(e,t=l.width,n=l.height){const o=`${e.ox}|${e.oy}|${e.W}|${e.H}|${e.x}|${e.y}|${t}|${n}`;if(rh&&rh.cle===o)return rh.t;const r=Math.max(1,Math.ceil(n/fy)),s=[];for(let a=0;a<=r;a++)s.push(Ad(e,t-1,Math.min(n-1,n*a/r)));s.sort((a,c)=>a-c);const i=s[Math.min(s.length-1,Math.ceil(_e.bordNoir*s.length)-1)];return rh={cle:o,t:i},i}function _4(){return l.gcPhase!=="montee"||l.gcT<Je?!1:l.gcT>=JN(Ts())}function WN(e,t,n){const o=[];for(const[r,s,i,a]of mu(e,n)){const c=Math.max(0,r),u=Math.max(0,s),f=Math.min(t,i),d=Math.min(n,a);if(f<c||d<u)continue;const h=Math.max(1,Math.ceil((f-c)/fy)),p=Math.max(1,Math.ceil((d-u)/fy));for(let m=0;m<=h;m++){const g=c+(f-c)*m/h;o.push(g,u,g,d)}for(let m=1;m<p;m++){const g=u+(d-u)*m/p;o.push(c,g,f,g)}}return o}function HN(e,t){let n=1/0;for(const[r,s,i,a]of mu(e,l.height)){const c=Math.max(r-t.x,0,t.x-i),u=Math.max(s-t.y,0,t.y-a);n=Math.min(n,Math.hypot(c,u))}const o=Qe.proche*T$(n-jx(t.H),t.dmax);return F$(o)}function YN(e,t,n=l.gcT,o=!1,r=0){const s=HN(e,t);if(s>n+r)return s;const i=WN(e,l.width,l.height);let a=1/0;for(let c=0;c<i.length;c+=2){const u=Ad(t,i[c],i[c+1]);if(u<a&&(a=u,o&&a<=n))return a}return a}function jc(e,t,n,o=-1,r=!1){return{sorte:t,tb:n,tb0:n,des:l.gcT,x0:e.x,y0:vi(e),px:r?e.pvx??e.x:e.x,py:r?e.pvy??vi(e):vi(e),eclats:[],cache:-1,palitDes:o,avale:-1}}function sE(e,t,n){e.fente&&(e.fente.etat==="attente"||e.fente.etat==="presage")&&(e.fente.etat="fini"),delete e.bouFis;let o=1/0;return(e.t==="bomb"||e.t==="bombsq")&&(o=Math.max(t+1,t+(e.fuse??0)-(e.life??0)-1)),te()?jc(e,"palit",o,o,n):IN(e)?jc(e,"fendu",o,-1,n):qN(e)&&!(e.t==="heart"&&e.rare)?jc(e,"entier",o,-1,n):jc(e,"palit",o,o,n)}function iE(e){if((e.t==="bomb"||e.t==="bombsq")&&U1(e)){const t=e.t==="bombsq"?4:6;e.life=(e.life??0)+t-(e.life??0)%t}}function XN(){const e=l.width,t=l.height,n=l.gcT;for(const o of l.obs)if(!o.dead&&(o.gc?.eclats.length||iE(o),!o.gc)){if(!rE(o,e,t)){o.dead=!0;continue}o.gc=sE(o,n,!1)}}function KN(e,t,n){iE(e),t.x0=e.x,t.y0=vi(e);for(const o of _N(e,l.height,no(l.height),n))t.eclats.push({poly:o,tb:1/0,h:0,cache:-1,avale:-1})}function aE(){return 1-(1-Ss())*hs()}function dy(e,t){return[1,3,5].map(n=>parseInt(e.slice(n,n+2),16)*t)}function ZN(e){return e.t==="gate"?(e.flash??0)>0?$a:et:W}function hy(e,t){const n=Fl(l.gcT,!1);return n.r>ii.margeSphere&&Math.hypot(e-n.x,t-n.y)<n.r-ii.margeSphere}function cE(e,t,n,o,r,s,i=0){const a=l.height,c=lE(t,-o,-r),u=i?c:EN(c,0,0,l.width,a);if(!u.length)return!1;const[f,d]=Ev(u),h=aE();return l.gcPremier.pieces.push({sorte:"eclat",p:Co(f+Q.origine.x,d+Q.origine.y,n,{sorte:"obstacle"},s,no(a),Vi(u)),poly:u.map((p,m)=>p-(m%2?d:f)),v:Oe.elan*o,encre:dy(ZN(e),h),terne:dy(et,h),trait:i}),!0}function eQ(e,t,n,o,r){const s=aE(),i=dy(fu,s).map(a=>Math.max(0,Math.min(255,Math.round(a))));l.gcPremier.pieces.push({sorte:"coeur",p:Co(n+Q.origine.x,o+Q.origine.y,t,{sorte:"obstacle"},r,no(l.height)),rang:-1,larg:(e.s??0)*Tv,couleur:`#${i.map(a=>a.toString(16).padStart(2,"0")).join("")}`,bord:gi.large})}function tQ(e){const[t,n,o,r]=VL(e);return t>=0&&n>=0&&o<=l.width&&r<=l.height}function lE(e,t,n){return e.map((o,r)=>o+(r%2?n:t))}function nQ(e=Math.random){const t=l.gcT,n=l.width,o=l.height,r=l.gcPhase==="montee",s=l.gcPhase==="effondrement",i=r||s,a=Ts();for(const c of l.obs){if(c.dead)continue;if(!c.gc)if(!r)c.gc=jc(c,"palit",t,t);else if(rE(c,n,o)&&VN(c,n,o))c.gc=sE(c,t,!0);else continue;const u=c.gc,f=u.px-c.x,d=u.py-vi(c);if(u.px=c.x,u.py=vi(c),r&&(c.t==="bomb"||c.t==="bombsq")&&u.des<t&&!Sr(c)&&t<u.tb){const m=Math.max(t,t+(c.fuse??0)-(c.life??0)-1);m<u.tb&&(u.palitDes===u.tb&&(u.palitDes=m),u.tb=m,u.tb0=Math.min(u.tb0,m))}if(c.ar&&c.phase==="gone"){c.dead=!0;continue}if(i&&t<u.tb){const m=c.t==="bomb"||c.t==="bombsq",g=YN(c,a,t,!m,m?_e.fleches/_:0);m?g-t<=_e.fleches/_&&(u.tb0=Math.min(u.tb0,Math.max(g,t+Math.round(_e.fleches/_)))):u.tb0=Math.min(u.tb0,g),(m?t>=u.tb0:t>=g)&&(u.tb=t)}const h=q4(c,o,u.sorte==="entier"),p=s&&(zN(c,o)<ii.pres||f>0&&h<ii.bord);if(p&&t<u.tb&&(u.tb=t),u.palitDes>t&&t>=u.tb&&(u.palitDes=t),u.palitDes>=0){(t-u.palitDes)*_>=Oe.palit&&(c.dead=!0);continue}if(u.avale>=0){(t-u.avale)*_>=ii.avale&&(c.dead=!0);continue}if(u.sorte==="fendu"){i&&!u.eclats.length&&t>=u.tb&&KN(c,u,e);const m=c.x-u.x0,g=vi(c)-u.y0;let y=0;const b=!r||p||c.t==="bomb"||c.t==="bombsq";for(const M of u.eclats){if(i&&M.cache<0&&M.avale<0){const A=lE(M.poly,m,g),[w,C]=Ev(A);if(M.tb===1/0&&t>=u.tb&&(b||Ad(a,w,C)<=t)&&(M.tb=t),t<M.tb){(M.cache<0||M.cache>t)&&y++;continue}if(hy(w,C))M.avale=t;else{const E=cE(c,A,t,f,d,e);M.cache=E?t+Oe.relais:t}}!(M.avale>=0&&(t-M.avale)*_>=ii.avale)&&(M.cache<0||M.cache>t)&&y++}u.eclats.length&&!y&&(c.dead=!0)}else u.sorte==="entier"&&(i&&u.cache<0&&t>=u.tb&&!oQ(c,u,t,f,d,e)&&f>0&&q4(c,o,!0)<0&&(u.palitDes=t),u.cache>=0&&t>=u.cache&&(c.dead=!0))}for(const c of l.obs)!c.dead&&(c.flash??0)>0&&(!r||Sr(c))&&(c.flash=(c.flash??0)-1)}function oQ(e,t,n,o,r,s){const i=e.y??0;if(e.t==="heart"){const c=(e.s??0)*Tv/2+2;return e.x-c<0||e.x+c>l.width||i-c<0||i+c>l.height?!1:(hy(e.x,i)?t.avale=n:(eQ(e,n,e.x-o,i-r,s),t.cache=n+Oe.relais),!0)}const a=YL(e);return tQ(a)?(hy(e.x,i)?t.avale=n:(cE(e,a,n,o,r,s,e.ar?Pv:0),t.cache=n+Oe.relais),!0):!1}function rQ(){const e=l.gcT;for(const t of l.obs){if(t.dead)continue;const n=t.gc??(t.gc=jc(t,"palit",e));n.sorte==="entier"&&n.cache>=0||(n.palitDes<0||n.palitDes>e)&&n.avale<0&&(n.palitDes=e)}}function sQ(){for(const e of l.obs)e.gc&&(Sr(e)?e.dead=!0:delete e.gc)}function iQ(){l.obs=[],l.eclatsFente=[],l.floats=[],l.braise=null}function Dv(e,t=l.gcT){const n=e.gc;return n?n.avale>=0?Math.max(0,Math.min(1,1-(t-n.avale)*_/ii.avale)):n.palitDes<0?1:Math.max(0,Math.min(1,1-(t-n.palitDes)*_/Oe.palit)):1}function aQ(e,t=l.gcT){return e.avale<0?1:Math.max(0,Math.min(1,1-(t-e.avale)*_/ii.avale))}function uE(e,t=l.gcT){const n=e.gc;if(!n)return 1;if(t>=n.tb)return 0;const o=Math.max(1,Math.min(_e.fleches/_,n.tb0-n.des));return Math.max(0,Math.min(1,(n.tb0-t)/o))}const pf=(e,t,n)=>Math.max(t,Math.min(n,e)),Gc=(e,t,n)=>e+(t-e)*n,Bv=e=>{const t=pf(e,0,1);return t*t*(3-2*t)},cQ=Math.PI*2,$h=6,ka=.001,mf=.999,lQ=Je,dl=wt(nc),fE=wt(Fr)+it.reforme/_,uQ=Math.ceil(Fr+it.reforme/_);function py(e,t=!1){return 0}function fQ(e){const t=wt(e);return t<dl?t>=Mr()?1:0:(1-pf((t-dl)/(fE-dl),0,1))**2}function O4(e,t=!1){return t?0:e>=nc?1:0}function dE(e,t,n){let o=e,r=t;if(n(o))return o;for(;r-o>1;){const s=o+r>>1;n(s)?r=s:o=s}return r}const hE=(()=>{const{x0:e,x1:t,y0:n,y1:o}=it.boite,r=it.pas,{queue:s,bec:i}=it.corps,a=[];let c=0;for(let u=0;e+u*r<t;u++)for(let f=0;n+f*r<o;f++){const d=e+(u+.5)*r,h=n+(f+.5)*r,p=pf((d-s)/(i-s),0,1),m=pf(it.hasard*xe($h,u,f,0)+(1-it.hasard)*p,.001,.999),g=dE(lQ,nc,b=>fQ(b)>=m),y=dl+(1-Math.sqrt(m))*(fE-dl);a.push({i:c++,x:d,y:h,s:r,h:m,tb:g,boule:Math.hypot(d,h)<=gs,tr:y,an:cQ*xe($h,u,f,1),loin:it.loin+it.plusLoin*xe($h,u,f,2)})}return a})();(()=>{const e=new Map;for(const t of hE){const n=e.get(t.tb);n?n.push(t):e.set(t.tb,[t])}return e})();function dQ(e){return[]}const pE=[0,1].map(e=>{const t=it.oeil,n=[];for(let o=0;o<t;o++)for(let r=0;r<t;r++)n.push({u:-1+(o+.5)*2/t,v:-1+(r+.5)*2/t,h:it.oeilDe+it.oeilEn*xe($h,100+e,o,r)});return n});function Rv(e){const t=1.6*e,n=2+.8*t;return[[n,-(5+t)],[n,5+t]]}const ai=2/it.oeil;function hQ(e,t=0){const n=(m,g)=>m+(g-m)*e,o=gs,r=n(-3,0),s=n(14,o),i=n(10,o),a=[];for(let m=0;m<=32;m++){const g=-Math.PI/2+m/32*Math.PI;a.push([r+Math.cos(g)*s,Math.sin(g)*i])}const c=[n(-2,-.5*o),n(3,o)],u=[n(-9,-.92*o),n(2+t*.5,.38*o)],f=[n(-13,-1.02*o),n(t,0)],d=[n(-9,-.92*o),n(-2+t*.5,-.38*o)],h=[n(-2,-.5*o),n(-3,-o)],p=(m,g,y)=>{for(let b=1;b<=8;b++){const M=b/8,x=1-M;a.push([x*x*m[0]+2*x*M*g[0]+M*M*y[0],x*x*m[1]+2*x*M*g[1]+M*M*y[1]])}};return p([r,i],c,u),p(u,f,d),p(d,h,[r,-i]),a}function pQ(e,t,n){let o=!1;for(let r=0,s=n.length-1;r<n.length;s=r++){const[i,a]=n[r],[c,u]=n[s];a>t!=u>t&&e<(c-i)*(t-a)/(u-a)+i&&(o=!o)}return o}function mQ(e,t=!1){return[]}function Fv(e){const t=Zo(e).effondrement;return Bv((t-_e.zephyr.rouleDe-it.detacheApres)/it.detacheEn)}function gQ(e){const t=it.rentre/_;return Bv((wt(e)-(dl-t))/t)}const my=dE(ks,nc,e=>Fv(e)>0);function yQ(e,t){const n=nc-my+1,o=new Float64Array(n),r=new Float64Array(n),s=new Float64Array(n);for(let i=0;i<n;i++){const a=xv(my+i,e,t);o[i]=a?a.x:i?o[i-1]:e.x,r[i]=a?a.y:i?r[i-1]:e.y,s[i]=i?s[i-1]+Math.hypot(o[i]-o[i-1],r[i]-r[i-1]):0}return{xs:o,ys:r,long:s}}function bQ(e,t){const n=pf(t-my,0,e.long.length-1);return e.long[Math.floor(n)]}function xQ(e,t){const n=e.long,o=n.length-1;if(t<=0||o<=0)return{x:e.xs[0],y:e.ys[0]};if(t>=n[o])return{x:e.xs[o],y:e.ys[o]};let r=0,s=o;for(;s-r>1;){const a=r+s>>1;n[a]<t?r=a:s=a}const i=(t-n[r])/Math.max(1e-6,n[s]-n[r]);return{x:Gc(e.xs[r],e.xs[s],i),y:Gc(e.ys[r],e.ys[s],i)}}const wm=e=>3.5*(1+.75*e);function vQ(e,t,n,o){const r=Fv(e),s=gQ(e);if(r<=.01||s>=mf)return null;const i=bQ(o,e),a=gs*t.echelle,c=wm(t.peur)*t.echelle,u=it.chevauche,f=1-Bv(r*1.5),d=h=>{const p=(a+c)*(1-u)+h*2*c*(1-.5*u),m=i-p*r*(1-s),g=xQ(o,m),[y,b]=n[h];return{x:Gc(Gc(g.x,y,f),t.x,s),y:Gc(Gc(g.y,b,f),t.y,s),echelle:t.echelle*(1-s),tour:m/Math.max(1e-6,c)+h}};return[d(0),d(1)]}function U4(e){const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}const mE=2*Te.aller+Te.tenue,MQ=Math.max(mE,Te.retard+1);function wQ(e){return e<0||e>=mE?0:e<Te.aller?U4(e/Te.aller):e<Te.aller+Te.tenue?1:1-U4((e-Te.aller-Te.tenue)/Te.aller)}function AQ(e){const t=Math.hypot(1,Te.haut);return[e*Te.portee/t,-.35*Te.portee/t]}function N1(e,t){const n=l.pretBleuAge,o=l.pretRougeAge;let r,s;if(o>=0&&(n<0||o<=n))r=1,s=o;else if(n>=0)r=-1,s=n;else return[e,t];const i=wQ(s),[a,c]=AQ(r);return[e+(a-e)*i,t+(c-t)*i]}function gE(e){return e<0?Ti:uu}const CQ=9;function kQ(e){l.smoke.push({x:l.birdX+e*CQ,y:l.birdY-2,vx:e*Te.elan,vy:-1.6*Te.monte,life:Te.vie,maxLife:Te.vie,r0:Te.taille,a:Te.encre,derive:Te.emporte,gonfle:Te.taille*Te.gonfle,pouvoir:e})}function N4(e,t){return e<0?-1:(e===Te.retard&&kQ(t),e+1>=MQ?-1:e+1)}function LQ(){if(l.apercu)return;const e=Xx()||P1(l.pretBleu,l.slowGauge,l.slowActive),t=Kx()||P1(l.pretRouge,l.wipeGauge,l.bouOn);l.pretBleuAge=e&&!l.pretBleu?0:N4(l.pretBleuAge,-1),l.pretRougeAge=t&&!l.pretRouge?0:N4(l.pretRougeAge,1),l.pretBleu=e,l.pretRouge=t}function $v(){return l.gcPhase==="montee"&&l.gcT>=Je}const gf=e=>[1,3,5].map(t=>parseInt(e.slice(t,t+2),16)),gy=(e,t)=>[(e[0]??0)*t,(e[1]??0)*t,(e[2]??0)*t];function yE(){return 1-(1-Ss())*hs()}function bE(e,t,n,o,r,s,i,a){const c=o/2,u=ic([-c,-c,c,-c,c,c,-c,c]);e.pieces.push({sorte:"eclat",p:Co(t+Q.origine.x,n+Q.origine.y,r,{sorte:"vol"},a,no(l.height),Vi(u)),poly:u,v:0,encre:s,terne:i})}function Q4(e,t,n,o=0){for(let r=0;r<8;r++){const s=r<4,i=s?r*Math.PI/2-Math.PI/2:(r-4)*Math.PI/2-Math.PI/4,a=Math.cos(i),c=Math.sin(i),u=(s?1.1:.5)*n,f=e*a+t*c;if(f<-o||f>u+o)continue;const d=Math.max(0,Math.min(1,f/u)),h=-e*c+t*a-(s?Math.sin(d*3)*1.2:0),p=s?(n*.38*Math.pow(1-d,.8)+.4)/2:(n*.14*(1-d)+.3)/2;if(Math.abs(h)<=p+o)return!0}return!1}const j4=new Map;function xE(e){const t=j4.get(e);if(t)return t;const n=Ah.braise*e,o=Math.ceil(1.15*e/n),r=[];for(let i=-o;i<o;i++)for(let a=-o;a<o;a++){const c=(i+.5)*n,u=(a+.5)*n;Q4(c,u,e,n*.75)&&r.push({x:c,y:u,encre:Q4(c,u,e)})}const s={pas:n,c:r};return j4.set(e,s),s}function EQ(e,t,n=l.gcT,o=Ts(),r=Math.random){const{pas:s,c:i}=xE(e.s),a=Math.cos(e.rot),c=Math.sin(e.rot),u=te(),f=gf(Pi),d=gy(gf(et),yE());for(let h=0;h<i.length;h++){if(e.noir&&e.noir[h]>=0)continue;const p=i[h],m=e.x+p.x*a-p.y*c,g=e.y+p.x*c+p.y*a;Ad(o,m,g)>n||(e.noir||(e.noir=new Int32Array(i.length).fill(-1)),e.noir[h]=n,p.encre&&!u&&bE(l.gcPremier,m-t,g,s,n,f,d,r))}return!!e.noir}function vE(e,t,n=l.gcT){const o=e.noir?.[t]??-1;return o>=0&&n-o>=Oe.relais}function SQ(e,t=l.gcT){if(!e.noir)return!1;for(let n=0;n<e.noir.length;n++)if(!vE(e,n,t))return!1;return!0}function PQ(e){return e.porte?gf($a):e.pouvoir!==void 0?gf(gE(e.pouvoir)):Rx(e.glycine??0)}function TQ(e,t,n,o,r){if(t.maxLife-t.life<=1||t.fil!==void 0&&(t.ne??0)%Ah.fil!==0)return;const s=t.fil!==void 0?Hv(t):2*((t.r0??3)+(1-t.life/t.maxLife)*(t.gonfle??2)),i=PQ(t),a=t.pouvoir!==void 0||!!t.porte;bE(e,t.x,t.y,Math.max(Ah.grainMin,Math.min(Ah.grainMax,s)),n,a?i:gy(i,o),gy(gf(et),o),r)}let Iu=new Uint8Array(64);function DQ(e,t=l.gcT,n=Ts(),o=Math.random){const r=l.smoke;if(!r.length)return;Iu.length<r.length&&(Iu=new Uint8Array(r.length*2));let s=0;for(let f=0;f<r.length;f++){const d=r[f],h=Ad(n,d.x,d.y)<=t?1:0;Iu[f]=h,s+=h}if(!s)return;const i=te(),a=yE(),c=l.sillage,u=new Map;for(let f=r.length-1;f>=0;f--){const d=r[f],h=Iu[f]===1;if(h&&!i&&TQ(e,d,t,a,o),d.fil===void 0)continue;let p=u.get(d.fil);if(p||u.set(d.fil,p={vu:!1,trou:!1,neuf:d.fil}),h){p.vu&&(p.trou=!0);continue}p.trou&&(p.neuf=++c.fils,p.trou=!1),p.vu=!0,d.fil=p.neuf}l.smoke=r.filter((f,d)=>Iu[d]!==1)}const BQ=M0.bouchee/_;function RQ(e=Math.random){l.gcPremier=Ex(),l.gcPremier.heuresEclats=xR(e),l.gcPremier.bandeau=vR(gk(),String(Math.floor(l.score)).length,String(Math.floor(l.souffle)).length,Tx,e),FQ(l.gcPremier)}function FQ(e){const t=Ts(),n=Ds(),o=s=>{if(!s||!(s.width>0)||!(s.height>0))return null;const i=za(t,s.left-n.x+s.width/2,s.top-n.y+s.height/2);return i>g1?1/0:i};for(const s of e.bandeau){const i=s.c;let a=null;if(i.sorte==="lettre"||i.sorte==="chiffre"){const c=ad(i.sorte==="lettre"?{sorte:"lettre",rang:i.rang}:{sorte:"chiffre",id:i.id,rang:i.rang});a=c?o(vm(c.n,c.i)?.boite):null}else i.sorte==="ferveur"?a=o(D("tawFerveur")?.getBoundingClientRect()):i.sorte==="pause"&&(a=o(D("tawPauseBtn")?.getBoundingClientRect()));a!==null&&(s.t=a)}const r=D("tawLives")?.querySelectorAll(".heart").length??0;for(let s=0;s<r;s++){const i=o(id(s)?.getBoundingClientRect());i!==null&&e.heuresCoeurs.set(s,i)}if(e.heuresCoeurs.size)for(const s of e.bandeau)s.c.sorte==="coeur"&&(s.fait=!0);for(const s of["bleue","rouge"]){const i=D(s==="bleue"?"tawSlowBar":"tawWipeBar")?.getBoundingClientRect();if(!i||!(i.width>0))continue;const a=i.top-n.y+i.height/2,c=Math.max(1,Math.ceil(i.width/3));let u=1/0;for(let f=0;f<=c;f++)u=Math.min(u,za(t,i.left-n.x+i.width*f/c,a));e.heuresFils[s]=u>g1?1/0:u}}function ME(){l.gcPremier=Ex()}function $Q(e=Math.random){const t=l.gcPremier,n=l.gcT;if(l.gcPhase==="montee"?IQ(t,n,e):l.gcPhase==="effondrement"&&YQ(t,n,e),l.gcPhase==="montee"&&ZQ(t),GQ(t,n),$v()&&DQ(t,n),KQ(t,n),zQ(t,n,e),t.fils.length){for(const s of t.fils){const i=[...s.pts];for(const a of LN(s,n))QQ(t,s,a,i,n,e)}t.fils.some(B4)&&(t.fils=t.fils.filter(s=>!B4(s)))}const o=t.pieces;let r=0;for(let s=0;s<o.length;s++){const i=o[s];i.p.tb+i.p.T+BQ>=n&&(o[r++]=i)}o.length=r}function IQ(e,t,n){for(const o of e.bandeau){if(o.fait)continue;const r=o.c;if(r.sorte==="coeur"){t>=o.t&&(o.fait=UQ(e,t,n));continue}if(o.t===t)if(o.fait=!0,r.sorte==="lettre"){const s={sorte:"lettre",rang:r.rang};ql(e,s)||yy(e,t,n,s)}else if(r.sorte==="chiffre"){const s={sorte:"chiffre",id:r.id,rang:r.rang};!ql(e,s)&&ad(s)&&yy(e,t,n,s)}else if(r.sorte==="ferveur"){const s=D("tawFerveur");s&&s.classList.contains("on")&&!s.classList.contains("cedee")&&G4(e,t,n,"tawFerveur")}else G4(e,t,n,"tawPauseBtn")}qQ(e,t,n),_Q(e,t,n);for(const o of["bleue","rouge"])e.heuresFils[o]===t&&AE(e,t,o);for(const o of e.heuresEclats)o===t&&jQ(e,t,n)}function qQ(e,t,n){for(const o of["tawScore","tawSouffle"]){const r=(D(o)?.textContent??"").length;for(let s=0;s<r;s++){if(e.bandeau.some(u=>u.c.sorte==="chiffre"&&u.c.id===o&&u.c.rang===s))continue;const i={sorte:"chiffre",id:o,rang:s},a=`${o}:${s}`;let c=e.chiffresNeufs.get(a);if(c===void 0){const u=ad(i),f=u?vm(u.n,u.i)?.boite:null,d=Ds();c=f&&f.width>0?za(Ts(),f.left-d.x+f.width/2,f.top-d.y+f.height/2):1/0,e.chiffresNeufs.set(a,c)}c<=t&&!ql(e,i)&&yy(e,t,n,i)}}}function _Q(e,t,n){if(e.heuresCoeurs.size)for(const o of G8(Math.max(0,l.lives),Iv(e))){let r=e.heuresCoeurs.get(o);if(r===void 0){const s=id(o)?.getBoundingClientRect(),i=Ds();r=s&&s.width>0?za(Ts(),s.left-i.x+s.width/2,s.top-i.y+s.height/2):1/0,e.heuresCoeurs.set(o,r)}r<=t&&wE(e,t,n,o)}}function G4(e,t,n,o){const r={sorte:"case",id:o};if(!ql(e,r)){e.aCacher.push({piece:r,des:t});for(const s of kE(r,Ds())){const{x:i,y:a,...c}=s;e.pieces.push({...c,p:Co(i,a,t,{sorte:"bandeau"},n,no(l.height))})}}}function Ds(){const e=D("lavisFond")?.getBoundingClientRect();return{x:e?.left??0,y:e?.top??0}}function OQ(){return pu(l.gcT,!1)}function Iv(e){const t=new Set(XI());for(const n of e.aCacher)n.piece.sorte==="coeur"&&t.add(n.piece.rang);return t}function UQ(e,t,n){const o=G8(Math.max(0,l.lives),Iv(e));return o.length?(wE(e,t,n,o[0]),!0):!1}function wE(e,t,n,o){e.aCacher.push({piece:{sorte:"coeur",rang:o},des:t});const r=id(o),s=r?.getBoundingClientRect();if(!r||!s||!(s.width>0))return;const i=Ds();e.pieces.push({sorte:"coeur",p:Co(s.left-i.x+s.width/2,s.top-i.y+s.height/2,t,{sorte:"bandeau"},n,no(l.height)),rang:o,larg:s.width,couleur:LE(getComputedStyle(r).color)??fu})}function yy(e,t,n,o){const r=ad(o);e.aCacher.push({piece:o,des:t});const s=r?vm(r.n,r.i):null;if(!s)return;const i=Ds(),a=parseFloat(s.st.letterSpacing)||0;e.pieces.push({sorte:"texte",p:Co(s.boite.left-i.x+(s.boite.width-a)/2,s.boite.top-i.y+s.boite.height/2,t,{sorte:"bandeau"},n,no(l.height)),ch:s.ch,police:Cv(s.st),couleur:yf(Fi(s.st.color)??Kn(W)),corps:parseFloat(s.st.fontSize)||16,h:s.boite.height,efface:o.sorte==="chiffre"})}function AE(e,t,n){const o=n==="bleue"?"tawSlowBar":"tawWipeBar";e.coupe[n]=!0,e.depart[n]=t,n==="bleue"?(l.nueeBleuePret=!1,l.pretBleu=!1,l.nueeBleueC=-1):(l.nueeRougePret=!1,l.pretRouge=!1,l.nueeRougeC=-1),l.filetGrains.some(p=>p.cote===n)&&(l.filetGrains=l.filetGrains.filter(p=>p.cote!==n)),e.aCacher.push({piece:{sorte:"case",id:o},des:t});const r=D(o),s=r?.getBoundingClientRect();if(!r||!s||!(s.width>0))return;const i=Math.max(0,Math.min(1,n==="bleue"?l.slowGauge:l.wipeGauge)),a=D(n==="bleue"?"tawSlowFill":"tawWipeFill")?.getBoundingClientRect(),c=r.classList.contains("coude")&&parseFloat(r.style.getPropertyValue("--coude"))||0,u=Math.min(s.width,a&&a.height>0?a.width:s.width*i);if(u-c<Oe.fil.vide)return;const f=Ds(),[d,h]=n==="bleue"?[s.left+c,s.left+u]:[s.right-u,s.right-c];e.fils.push(CN(n,d-f.x,h-f.x,s.top-f.y+s.height/2,Math.min(3,Math.max(1,s.height)),t,OQ(),no(Q.hauteur),n==="bleue"?Ti:uu,Q.largeur>0?NQ(Ts()):void 0))}const NQ=e=>(t,n)=>Math.min(g1,za(e,t,n));function QQ(e,t,n,o,r,s){const i=o.length/2,a=o[2*n],c=o[2*n+1],u=n+1<i?n+1:n-1,f=o[2*u]-a,d=o[2*u+1]-c,h=Math.hypot(f,d)||1,p=f/h,m=d/h,g=t.L0/2,y=GL(t,r)*Oe.fil.effrite.grain/2,b=[-p*g-m*y,-m*g+p*y,p*g-m*y,m*g+p*y,p*g+m*y,m*g-p*y,-p*g+m*y,-m*g-p*y];e.pieces.push({sorte:"eclat",p:Co(a,c,r,{sorte:"cadre"},s,t.s,Vi(b)),poly:ic(b),v:0,encre:Fi(t.couleur)??Kn(t.couleur),terne:Kn(et)})}function z4(e,t){return Sr(e)||!!e.gc&&t>=e.gc.tb}function jQ(e,t,n){const o=Oe.eclats,r=ge/o.mur,s=o.bout*r,i=no(l.height),a=[],c=x=>x>o.marge&&x<l.width-o.marge;for(const x of l.obs)if(!(x.t!=="couloir"||x.dead||ps(x)||z4(x,t)))for(const A of Cs(x,l.height)){const[w,C,E,L]=A.rect;(c(w)||c(E))&&L-C>=2*s&&a.push({sorte:"pan",o:x,r:A.rect})}for(const x of l.obs)x.t!=="bomb"&&x.t!=="bombsq"||x.dead||ps(x)||x.bouncy||x.libre||z4(x,t)||!c(x.x)||a.push({sorte:"bombe",o:x});if(!a.length)return;const u=a[Math.floor(n()*a.length)],f=u.o;let d,h,p,m;if(u.sorte==="pan"){const[x,A,w,C]=u.r;m=(l.currentSpeed*l.tnScroll-(f.vx0??0))*l.slowMul;const E=n()<.5;d=(c(x)&&(E||!c(w))?x:w)-m,h=A+s+n()*Math.max(1,C-A-2*s),p=(o.taille+o.tailleEnPlus*n())*r*i}else{m=(l.currentSpeed*Pl(f.x)-(f.vx0??0))*l.slowMul;const x=f.y??0;if(f.t==="bomb"){const A=n()*2*Math.PI,w=vd(f);d=f.x+Math.cos(A)*w-m,h=x+Math.sin(A)*w}else{const A=Md(f),w=Math.floor(n()*4),C=(2*n()-1)*A;d=f.x-m+(w===0?-A:w===1?A:C),h=x+(w===2?-A:w===3?A:C)}p=(o.taille+o.tailleEnPlus*n())*i}const g=ic([d,h,d+(n()-.5)*p*2,h+p,d+(n()-.5)*p*2,h-p]),y=(g[0]+g[2]+g[4])/3,b=(g[1]+g[3]+g[5])/3,M=Ss();e.pieces.push({sorte:"eclat",p:Co(y+Q.origine.x,b+Q.origine.y,t,{sorte:"bordDeMur"},n,i,Vi(g)),poly:g.map((x,A)=>x-(A%2?b:y)),v:Oe.elan*m,encre:hl(Kn(W),M),terne:hl(Kn(et),M)})}function GQ(e,t){const n=dQ();if($v()&&it.actif,!n.length||te())return;const o=l.gcPhase;if(o!=="montee"&&o!=="effondrement"&&o!=="entree")return;let r=l.birdX,s=l.birdY,i=1,a=0;if(o!=="montee"){const L=xv(t,{x:l.birdX,y:l.birdY},pv(!1));if(!L)return;r=L.x,s=L.y,i=L.echelle,a=L.roule}const c=gu(),u=1-a,f=Math.cos(c.rot*u),d=Math.sin(c.rot*u),h=(1+(c.sx-1)*u)*i,p=(1+(c.sy-1)*u)*i,m=hQ(a,c.queue),g=hs(),y=1-(1-Ss())*g,b=hl(Kn(W),y),M=hl(Kn(et),y),x=Fi(Sl(Pr(),g))??Kn(W),A=yf(hl(x,y)),w=no(l.height),C=(L,T)=>{const P=L*h,S=T*p;return[r+P*f-S*d,s+P*d+S*f]},E=L=>{if(!pQ(L.x,L.y,m))return;const[T,P]=C(L.x,L.y),S=T+Q.origine.x,$=P+Q.origine.y,F=L.s*i/2,R=ic([-F,-F,F,-F,F,F,-F,F]);let I=0;const B=()=>xe(6,L.i,50,I++);e.pieces.push({sorte:"miette",p:Co(S,$,t,{sorte:"zephyr"},B,w,Vi(R)),poly:R,encre:b,terne:M,lisere:A})};for(const L of n)e.noirZephyr.has(L.i)||E(L)}function zQ(e,t,n){const o=CE(t);if(!(!o||te()))for(const r of o.segs)r.vole&&r.tb===t&&JQ(e,t,n,r,o)}function CE(e=l.gcT){const t=l.gcPhase;if(t!=="montee"&&t!=="effondrement"&&t!=="entree"||e<il-1)return null;const n=l.gcCadre,o=Q.origine;return n&&n.taille.W===l.width&&n.taille.H===l.height&&n.taille.coinX===o.x&&n.taille.coinY===o.y?n:l.gcCadre=VQ(n,e)}function VQ(e,t){const n=Q.origine,o={W:l.width,H:l.height,coinX:n.x,coinY:n.y},r=D("taw")?.querySelector(".g-cadre")??null,s=r?getComputedStyle(r):null,i=parseFloat(s?.borderTopWidth??""),a=e?.largeur??(i>0?i:nI),c=e?.encre??(s&&Fi(s.borderTopColor))??Kn(W),u=hl(Kn(et),Ss()),f=r?.getBoundingClientRect();let d=[];if(f&&f.width>a&&f.height>a){const h=Ds(),p=parseFloat(s?.borderTopLeftRadius??"")||0,m={x:f.left-h.x+a/2,y:f.top-h.y+a/2,w:f.width-a,h:f.height-a},g=oI(m,Math.max(0,p-a/2),Oe.cadre.pas),y=Ts();d=sI(g,(b,M)=>za(y,b,M),il,tk),e&&(d=iI(e.segs,d,t))}return{segs:d,largeur:a,encre:c,terne:u,taille:o}}function JQ(e,t,n,o,r){const s=ic(aI(o,r.largeur));e.pieces.push({sorte:"eclat",p:Co((o.x0+o.x1)/2,(o.y0+o.y1)/2,t,{sorte:"cadre"},n,no(l.height),Vi(s)),poly:s,v:0,encre:r.encre,terne:r.terne})}function WQ(e,t){switch(e.sorte){case"coeur":case"lettre":return t.sorte===e.sorte&&t.rang===e.rang;case"chiffre":return t.sorte==="chiffre"&&t.id===e.id&&t.rang===e.rang;case"case":return t.sorte==="case"&&t.id===e.id;case"nom":return t.sorte==="nom"}}function ql(e,t){return YI(t)||e.aCacher.some(n=>WQ(n.piece,t))}function V4(e,t){return{x:e.left-t.x+e.width/2,y:e.top-t.y+e.height/2}}function J4(e,t,n){const o=vm(e,t);if(!o||!o.ch.trim())return null;const r=parseFloat(o.st.letterSpacing)||0;return{sorte:"texte",x:o.boite.left-n.x+(o.boite.width-r)/2,y:o.boite.top-n.y+o.boite.height/2,ch:o.ch,police:Cv(o.st),couleur:yf(Fi(o.st.color)??Kn(W)),corps:parseFloat(o.st.fontSize)||16,h:o.boite.height}}function kE(e,t){switch(e.sorte){case"lettre":case"chiffre":{const n=ad(e),o=n?J4(n.n,n.i,t):null;return o?[o]:[]}case"coeur":{const n=id(e.rang),o=n?.getBoundingClientRect();return!n||!o||!(o.width>0)?[]:[{sorte:"coeur",...V4(o,t),rang:e.rang,larg:o.width,couleur:LE(getComputedStyle(n).color)??fu}]}case"case":{const n=D(e.id);if(!n)return[];if(e.id==="tawFerveur"){const s=n.firstChild;if(!(s instanceof Text))return[];const i=[];for(let a=0;a<s.data.length;a++){const c=J4(s,a,t);c&&i.push(c)}return i}const o=n.getBoundingClientRect();if(!(o.width>0))return[];const r=getComputedStyle(n);return[{sorte:"pause",...V4(o,t),l:o.width,h:o.height,rayon:parseFloat(r.borderTopLeftRadius)||0,bord:yf(Fi(r.borderTopColor)??Kn(W)),barres:yf(Fi(r.color)??Kn(W))}]}default:return[]}}function HQ(e=Math.random){cm();const t=l.gcPremier,n=Ds(),o=[],r=d=>{if(ql(t,d))return;const h=kE(d,n),p=h.length?h.reduce((m,g)=>m+g.x,0)/h.length:1/0;o.push({r:{sorte:"piece",cacher:d,copies:h},x:p})},s=gk();for(let d=0;d<s;d++)r({sorte:"lettre",rang:d});const i=Math.max(0,l.lives),a=D("tawLives")?.querySelectorAll(".heart").length??0;for(let d=0;d<Math.min(a,i);d++)r({sorte:"coeur",rang:d});for(const d of["tawScore","tawSouffle"]){const h=(D(d)?.textContent??"").length;for(let p=0;p<h;p++)r({sorte:"chiffre",id:d,rang:p})}const c=D("tawFerveur");c&&c.classList.contains("on")&&!c.classList.contains("cedee")&&r({sorte:"case",id:"tawFerveur"}),r({sorte:"case",id:"tawPauseBtn"});for(const d of["bleue","rouge"]){if(t.coupe[d])continue;const h=D(d==="bleue"?"tawSlowBar":"tawWipeBar")?.getBoundingClientRect();o.push({r:{sorte:"jauge",cote:d},x:h?h.left-n.x+h.width/2:1/0})}o.sort((d,h)=>d.x-h.x);const u=_e.bandeau,f=o.length;t.restes=o.map(({r:d},h)=>({r:d,tb:ks+Math.round((u.de+(f>1?u.fenetre*h/(f-1):0)+u.hasard*e())*ne.effondrement/_),fait:!1}))}function YQ(e,t,n){for(const o of e.restes){if(o.fait||t<o.tb)continue;o.fait=!0;const r=o.r;if(r.sorte==="jauge"){e.coupe[r.cote]||AE(e,t,r.cote);continue}if(!ql(e,r.cacher)){e.aCacher.push({piece:r.cacher,des:t});for(const s of r.copies){const{x:i,y:a,...c}=s;e.pieces.push({...c,p:Co(i,a,t,{sorte:"bandeau"},n,no(l.height))})}}}}function XQ(){for(const e of l.gcPremier.restes)e.fait=!0}function KQ(e,t){if(!e.aCacher.length)return;const n=e.aCacher.filter(o=>t<o.des+Oe.relais?!0:(Xg(o.piece),!1));n.length!==e.aCacher.length&&(e.aCacher=n)}function ZQ(e){const t=Math.max(0,l.lives);for(const n of Iv(e))n>=t&&ej(e,n,!1)}function ej(e,t,n){const o=e.aCacher.findIndex(r=>r.piece.sorte==="coeur"&&r.piece.rang===t);o>=0?e.aCacher.splice(o,1):KI(t,n),e.pieces=e.pieces.filter(r=>!(r.sorte==="coeur"&&r.rang===t))}function Fi(e){return _L(e)}function LE(e){const t=Fi(e);return t?`#${t.map(n=>Math.max(0,Math.min(255,n)).toString(16).padStart(2,"0")).join("")}`:null}function Kn(e){return[1,3,5].map(t=>parseInt(e.slice(t,t+2),16))}function hl(e,t){return[e[0]*t,e[1]*t,e[2]*t]}function yf(e){return`rgb(${Math.round(e[0])},${Math.round(e[1])},${Math.round(e[2])})`}const EE=["montee","effondrement","entree","tube","choix","retour"],Uo=e=>EE.indexOf(e),tj=["tawSouffle","tawFerveur","tawScore","tawLives","tawPauseBtn","tawSlowBar","tawWipeBar"];function nj(){if(!Ls()){if(l.gcOuverture>=0){++l.gcOuverture>=gL&&rj();return}!l.gcGarde&&y1(l)&&(l.gcGarde=!0,l.relic&&l.relic.trem===void 0&&oc()),l.flightFrames>=l.gcA&&!Sx(l)&&oj()}}function oj(){Ls()||l.gcOuverture>=0||(l.gcA=1/0,l.gcGarde=!0,l.gcOuverture=0,l.relic&&l.relic.trem===void 0&&oc())}function rj(){Ls()||(l.gcA=1/0,l.gcGarde=!0,l.gcOuverture=-1,l.gcPhase="montee",l.gcT=0,l.gcEssais=vL(Math.floor(a1("tube")()*2**32)),l.gcTube=Am(),l.gcTube.avance=TE(ks),l.gcChoix=null,l.gcRetour=-1,l.gcDefile=[0],l.gcCadre=null,RQ(),oc())}function Am(){const e=l.gcEssais??(l.gcEssais=vL(Math.floor(a1("tube")()*4294967296)));let n=A4(e,o=>j3(o,A1.actif,Er.duree));if(bf()==="retenir"){const o=n.chemin;n=A4({graine:(e.graine^1540483477)>>>0},r=>j3(r,A1.actif,Er.duree,o))}return CL(bf())||Lx(n),n}function bf(){return l.gcQuestion?.mode??null}function qv(e,t=!0){const n=l.gcTube,o=l.gcQuestion;if(l.gcPhase!=="tube"||!n||!o||o.mode)return;const r=RU(o,e,l.gcT);if(l.gcQuestion=r,!!r.mode)if(t&&$D(r.mode),n.attend=!1,r.mode==="retenir"){const s=Am();sR(n,s),s.attend=!1,l.gcTube=s}else CL(r.mode)||Lx(n)}const sj={effondrement:ks,entree:HC,tube:Fr};function ij(e){l.gcPhase=e;const t=sj[e];switch(t!==void 0&&(l.gcT=Math.max(l.gcT,t)),e){case"effondrement":{XN(),HQ(),l.braise&&l.braise.trem===void 0&&!l.braise.noir&&am(),l.relic&&l.relic.trem===void 0&&oc(),l.slowActive&&(l.slowActive=!1,l.slowTimer=0),l.bouOn&&(l.bouOn=!1,l.bouT=0,qx(.4));break}case"entree":rQ(),XQ();for(const n of tj)Xg({sorte:"case",id:n});Xg({sorte:"nom"});break;case"tube":{ME(),iQ();const n=l.gcTube??(l.gcTube=Am());if(Kp(n,0),n.peur=_e.zephyr.peurTube,l.gcQuestion=null,!te()){const o={x:l.birdX,y:l.birdY};lR(n,EL(o,pv(!1)).we)}break}case"choix":l.gcTube&&l.gcEssais&&bv(bf())&&(l.gcChoix=GU(EU(l.gcTube,l.gcEssais),!0)),D("tawStick")?.classList.remove("on");break;case"retour":l.gcRetour=0,Zp(),Wx(),D("tawStick")?.classList.add("on");break}}function SE(e){D("taw")?.classList.toggle("cadre-casse",e)}function PE(){return D("taw")?.querySelector(".g-cadre")??null}let zc=-1;function aj(e){const t=PE();if(e>=1){zc>=0&&t?.style.removeProperty("border-color"),zc=-1;return}const n=Math.round(Math.max(0,e)*100);n!==zc&&(zc=n,t?.style.setProperty("border-color",`color-mix(in srgb, var(--ink) ${n}%, transparent)`))}function by(){const e=te();l.gcPhase==="retour"&&aj(ak(sr(),e)),SE(TI(l,e))}function cj(){SE(!1),zc>=0&&PE()?.style.removeProperty("border-color"),zc=-1}function Vc(e){for(;Uo(l.gcPhase)<Uo(e);)ij(EE[Uo(l.gcPhase)+1])}function lj(){const e=l.gcChoix;if(!e||e.verdict<0)return!1;const t=e.verdict*_;return Ps(e)?t>=ie.encre+ys/1e3:t>=As.disperse}function W4(e){const t=l.gcEssais;t&&(e?t.refaits++:t.chutes++,t.depuis=l.gcT,t.apresUnFaux=e,l.gcChoix=null,l.gcPhase="tube",l.gcTube=Am(),D("tawStick")?.classList.add("on"))}function uj(){Cm();const e=f8*60;l.tnTimer=Math.max(l.tnTimer,e),l.dlTimer=Math.max(l.dlTimer,e),l.svTimer=Math.max(l.svTimer,e),l.spawnTimer=Math.max(l.spawnTimer,60),l.invulnTimer=Math.max(l.invulnTimer,60)}const fj=ks;function TE(e){return(wt(e)+1-wt(Fr))*q.vitesse*_}function dj(){const e=l.gcDefile;l.gcT!==e.length||l.gcT>fj||e.push(e[e.length-1]+l.currentSpeed*l.slowMul*l.tnScroll)}function hj(){const e=l.gcChoix;if(bv(bf())&&(!e||!Ps(e)))return;const t=ie.prime;l.souffle+=t,l.floats.push({x:l.birdX,y:l.birdY-16,t:`◇ +${t}`,life:60,col:""})}function pj(e){if(!Ls())return;l.gcT++,dj(),Uo(l.gcPhase)<Uo("tube")&&(Vc(Z$(l.gcT).phase),$Q(),l.gcTube&&(l.gcPhase==="effondrement"||l.gcPhase==="entree")&&(Kp(l.gcTube,TE(l.gcT)),l.gcTube.peur=sf(l.gcT)));const t=l.gcTube;if(t&&(l.gcPhase==="tube"||l.gcPhase==="choix")&&(t.chute>=0&&t.chute+1>=q.chute?W4(!1):(bR(t,e),t.sortie>=0&&Vc("choix"),!bv(bf())&&t.sortie*_>=S8&&Vc("retour"),l.gcChoix&&cN(l.gcChoix),lj()&&(Ps(l.gcChoix)?Vc("retour"):W4(!0)))),l.gcPhase==="retour"){const n=Jg();if(++l.gcRetour,!n&&Jg()&&hj(),l.gcRetour>=hI){uj();return}}by()}function mj(e){if(!(!Ls()||Uo(l.gcPhase)>=Uo(e))){if(e==="choix"){Vc("tube"),by(),qv("deux",!1),gR(l.gcTube);return}Vc(e),CE(),by()}}const gj=3;function nae(){!Ls()||Uo(l.gcPhase)>Uo("tube")||(Uo(l.gcPhase)<Uo("tube")&&mj("tube"),qv("deux",!1),mR(l.gcTube,gj))}function Cm(){sQ(),l.braise?.noir&&(l.braise=null),l.gcPhase="none",l.gcOuverture=-1,l.gcT=0,l.gcTube=null,l.gcChoix=null,l.gcRetour=-1,l.gcEssais=null,l.gcQuestion=null,l.gcDefile=[],l.gcCadre=null,ME(),Wx(),bk(null),D("tawStick")?.style.removeProperty("opacity"),cj();for(const e of xy)e()}const xy=[];function Cd(e){xy.includes(e)||xy.push(e)}const vy=Math.PI*2,Ih=()=>(Q.hauteur||ne.ecranRef)/ne.ecranRef;function DE(e){const t=pu(0,e);return{x:t.x,y:t.y}}function yj(e,t){const n=Q.largeur,o=Q.hauteur;return Math.max(Math.hypot(e,t),Math.hypot(n-e,t),Math.hypot(e,o-t),Math.hypot(n-e,o-t))}function _v(e){if(e)return null;const t=gU(l);if(t<0||!Q.largeur||!Q.hauteur)return null;const n=DE(e),o=yj(n.x,n.y),r=bU(t,o,Ih());return r?{o:r,x:n.x,y:n.y,anneaux:xU(r,o)}:null}function R2(e,t,n,o,r,s){const i=Math.max(0,n*Math.SQRT1_2-1),a=i<2?[[e-o,t-o,e+o,t+o]]:[[e-o,t-o,e+o,t-i],[e-o,t+i,e+o,t+o],[e-o,t-i,e-i,t+i],[e+i,t-i,e+o,t+i]],c=[];for(const[u,f,d,h]of a){const p=[Math.max(0,u),Math.max(0,f),Math.min(r,d),Math.min(s,h)];p[2]-p[0]>=.5&&p[3]-p[1]>=.5&&c.push(p)}return c}const H4=new WeakMap;function bj(e){let t=H4.get(e);return t||(t=document.createElement("canvas"),H4.set(e,t)),(t.width!==e.width||t.height!==e.height)&&(t.width=e.width,t.height=e.height),t.getContext("2d")}function BE(e,t,n,o,r){e.beginPath(),e.arc(t,n,r,0,vy),o>0&&e.arc(t,n,o,0,vy,!0)}function Y4(e,t,n,o,r,s,i,a,c){const{b:u,d:f}=i,d=(i.a+u)/2;if(d-f<=0||!c.length)return;const h=d/(d-f),p=t.width/n,m=t.height/o,g=r-r*h,y=s-s*h,b=r+(n-r)*h,M=s+(o-s)*h;e.save(),BE(e,r,s,a,u),e.clip();for(const[x,A,w,C]of c){const E=Math.max(x,g),L=Math.max(A,y),T=Math.min(w,b),P=Math.min(C,M);if(T-E<.5||P-L<.5)continue;const S=r+(E-r)/h,$=s+(L-s)/h;e.drawImage(t,S*p,$*m,(T-E)/h*p,(P-L)/h*m,E,L,T-E,P-L),ym(e.canvas,(T-E)*p,(P-L)*m)}e.restore()}function RE(e,t,n,o,r,s,i){if(!s.length)return;const a=uL(e);if(!a)return;if(e.save(),e.globalAlpha=1,e.globalCompositeOperation="source-over",!i){for(let m=s.length-1;m>=0;m--){const g=s[m];Y4(e,a,t,n,o,r,g,0,R2(o,r,g.a,g.b,t,n))}e.restore();return}const c=bj(e.canvas);if(!c){e.restore();return}const u=s[0].a,f=s[s.length-1].b,d=R2(o,r,u,f,t,n);c.setTransform(e.getTransform()),c.globalAlpha=1,c.globalCompositeOperation="source-over";for(const[m,g,y,b]of d)c.clearRect(m,g,y-m,b-g);c.globalCompositeOperation="lighter";for(const m of s)Y4(c,a,t,n,o,r,m,m.a,R2(o,r,m.a,m.b,t,n));e.globalCompositeOperation="destination-out",BE(e,o,r,u,f),e.fill(),e.globalCompositeOperation="lighter";const h=a.width/t,p=a.height/n;for(const[m,g,y,b]of d)e.drawImage(c.canvas,m*h,g*p,(y-m)*h,(b-g)*p,m,g,y-m,b-g),ym(e.canvas,(y-m)*h,(b-g)*p);e.restore()}function xj(e,t,n,o){const r=Ct.point,s=MU(l,Ih(),o);if(!s)return;e.save(),e.globalCompositeOperation="source-over",e.globalAlpha=s.force,e.beginPath(),e.arc(t,n,s.coeur,0,vy);const i=Math.min(1,s.coeur/(r.coeur*Ih()));e.lineWidth=2*r.contour*Ih()*i,e.strokeStyle=`rgba(20,22,28,${r.encre})`,e.stroke(),e.fillStyle="#fff",e.fill(),e.restore()}function vj(e,t,n,o=te()){if(l.gcOuverture<0)return;const r=_v(o);r&&RE(e,t,n,r.x,r.y,r.anneaux,!1)}function Mj(e,t,n){if(l.gcOuverture<0)return;const o=_v(te());if(!o)return;const r=Q.origine;RE(e,t,n,o.x-r.x,o.y-r.y,o.anneaux,!0)}const wj="#taw .g-head h2, #tawSouffle, #tawFerveur, #tawScore, #tawLives .heart, #tawPauseBtn",S0=new Map;function X4(){for(const e of S0.keys())e.style.removeProperty("translate");S0.clear()}function Aj(){const e=l.gcOuverture>=0?_v(te()):null,t=e?D("lavisFond"):null;if(!e||!t){S0.size&&X4();return}const n=t.getBoundingClientRect();for(const o of eo(wj)){let r=S0.get(o);if(!r){const f=o.getBoundingClientRect();if(!f.width&&!f.height)continue;r={x:f.left+f.width/2-n.left,y:f.top+f.height/2-n.top,ecrit:""},S0.set(o,r),Cd(X4)}const s=r.x-e.x,i=r.y-e.y,a=Math.hypot(s,i),c=a>0?Fh(e.o,a):0,u=Math.abs(c)<.05?"":`${(s/a*c).toFixed(2)}px ${(i/a*c).toFixed(2)}px`;u!==r.ecrit&&(r.ecrit=u,u?o.style.setProperty("translate",u):o.style.removeProperty("translate"))}}function Cj(e){if(l.gcOuverture<0&&l.gcPhase!=="montee")return;const t=te(),n=DE(t);xj(e,n.x-Q.origine.x,n.y-Q.origine.y,t)}const kj=60,Lj=5e3;let Ov="",My=null,Dc=null,mr=null,ot=null,Uv=null,xf=null,Nv="",_l=-1/0,wy=-1/0,La=null,vf=!1,K4=0,Z4=0,ew=!1;const po=[],Jc=[];function Ay(){ot&&(ot.width=0),ot=null,Uv=null,xf=null,Nv="",mr=null,Dc=null,Ov="",My=null,_l=-1/0,wy=-1/0,La=null,po.length=0,Jc.length=0}const Ej=()=>l.gcPhase==="montee"||l.gcPhase==="effondrement"||l.gcPhase==="entree";function Sj(){return Ej()&&l.gcT>=Je-kj?!0:(Ov&&Ay(),!1)}const Pj=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)};function FE(e){const t=n=>Math.min(255,Math.round(n/4)*4);return`rgb(${t(e[0])},${t(e[1])},${t(e[2])})`}function tw(e,t,n){ot||(ot=document.createElement("canvas"));const o=Math.min(window.devicePixelRatio||1,2);ot.width=Math.max(1,Math.ceil(e*o)),ot.height=Math.max(1,Math.ceil(t*o));const r=ot.getContext("2d");if(!r){ot=null;return}r.setTransform(o,0,0,o,0,0),Uv=n.peindre(r),xf=n.teinte,Nv=FE(xf(e/2,t/2)),mr&&J$(mr,n.astres),_l=Je-1,po.length=0,Jc.length=0}const Zt=new Float32Array(8),Tj={};function Dj(e,t){const n=mr,{i0:o,i1:r}=j$(n,_l,e);if(_l=e,r<=o||!ot)return;const s=ot.getContext("2d");if(!s)return;s.save(),s.globalAlpha=1,s.fillStyle="#000",s.strokeStyle="#000",s.globalCompositeOperation="destination-out",s.beginPath();const i=no(t);for(let a=o;a<r;a++){const c=n.ordre[a];JC(n,c,Zt),s.moveTo(Zt[0],Zt[1]);for(let y=2;y<8;y+=2)s.lineTo(Zt[y],Zt[y+1]);if(s.closePath(),!n.envol[c])continue;Q$(n,c,Zt);const u=(Zt[0]+Zt[2]+Zt[4]+Zt[6])/4,f=(Zt[1]+Zt[3]+Zt[5]+Zt[7])/4,d=n.tb[c],h=new Float32Array(8);let p=0;for(let y=0;y<8;y+=2)h[y]=Zt[y]-u,h[y+1]=Zt[y+1]-f;for(let y=0;y<8;y+=2){const b=(y+2)%8;p+=h[y]*h[b+1]-h[b]*h[y+1]}const m=Co(u,f,d,{sorte:"ciel"},zo(G$(n,c)),i,Math.abs(p)/2),g=d+m.T;g<=e||po.push({p:m,poly:h,couleur:FE(xf?xf(u,f):[0,0,0]),fin:g})}s.fill(),s.lineWidth=1,s.stroke(),s.restore()}function Bj(e){let t=0;for(const r of po)r.fin>e?po[t++]=r:Jc.push(r.p);po.length=t;const n=M0.bouchee/_;let o=0;for(const r of Jc)r.tb+r.T>e-n&&(Jc[o++]=r);Jc.length=o}function Rj(e,t,n,o){ew||(Cd(Ay),ew=!0);const r=l.gcT;if((My!==l.gcDefile||e!==K4||t!==Z4)&&(Ay(),My=l.gcDefile,K4=e,Z4=t,Ov=`${e}x${t}`),!mr){if(Dc||(Dc=N$(e,t,pu(Je),Tj,RC(Qe.envol*Qe.densite),Lj)),r>=Je){for(let i=Dc.next();;i=Dc.next())if(i.done){mr=i.value;break}}else if(r!==wy){wy=r;const i=Dc.next();i.done&&(mr=i.value)}}return La=r,vf=o,r<Je||!mr?{pouls:0,peint:!1}:r>Mr()&&!po.length?(ot&&(ot.width=0),ot=null,{pouls:I4(),peint:!0}):((!ot&&r<=Mr()||ot&&r<_l)&&tw(e,t,n()),!o&&ot&&r>_l&&Dj(Math.min(r,Mr()),t),Bj(r),{pouls:I4(),peint:!0})}const Fj=[...us.echos,[0,So.opacite]],$j={x:0,y:0,e:0,rot:0,u:0,vers:0},yc=new Map;function Ij(e,t,n,o,r){const s=o.e*(1+us.etire*o.u*o.u)*n,i=o.e*(1-us.mince*o.u)*n,a=Math.cos(o.vers),c=Math.sin(o.vers),u=Math.cos(o.rot-o.vers),f=Math.sin(o.rot-o.vers),d=o.x+r;for(let h=0;h<t.length;h+=2){const p=t[h],m=t[h+1],g=(p*u-m*f)*s,y=(p*f+m*u)*i,b=d+g*a-y*c,M=o.y+g*c+y*a;h?e.lineTo(b,M):e.moveTo(b,M)}e.closePath()}function nw(e,t,n,o){const r=La;let s=0;for(const i of t){if(o&&(r-i.p.tb<us.echoDes*i.p.T||!nE(i.p)))continue;const a=oE(i.p,r-o*i.p.T,n.x,n.y,$j);a&&(s||e.beginPath(),Ij(e,i.poly,1,a,0),s++)}return s>0}function ow(){return!vf&&ot?ot:null}function qj(e,t,n,o){const r=La??l.gcT;if(jO(e,t,n),ot){const s=e.globalAlpha;vf&&(e.globalAlpha=s*(1-Pj((r-Je)/(Mr()-Je)))),e.drawImage(ot,0,0,ot.width,ot.height,0,0,t,n),e.globalAlpha=s}return o&&!vf&&po.length&&_j(e,o),Uv}function _j(e,t){for(const s of yc.values())s.length=0;for(const s of po){let i=yc.get(s.couleur);i||(i=[],yc.set(s.couleur,i)),i.push(s)}for(const[s,i]of yc)i.length||yc.delete(s);const n=Nv||po[po.length>>1].couleur,o=e.globalAlpha,r=v$();for(const[s,i]of Fj)if(!(s&&!r)){if(e.globalAlpha=o*i,s){nw(e,po,t,s)&&(e.fillStyle=n,e.fill());continue}for(const[a,c]of yc)nw(e,c,t,0)&&(e.fillStyle=a,e.fill())}e.globalAlpha=o}function Oj(){return!mr||La===null?null:vf?La>=Mr():V$(mr,La)}const Uj={x:0,y:0,e:0,rot:0,u:0,vers:0},Mf=[...us.echos,[0,So.opacite]],rw=new WeakMap;function Nj(e,t){const n=l.gcPremier.pieces;if(t||l.gcPhase==="none"||!n.length)return Math.min(M0.poulsMax,e);l.gcT;let o=0;for(let r=0;r<n.length;r++){const s=n[r];s.sorte==="texte"&&s.efface||(o+=GN(s.p))}return Math.min(M0.poulsMax,e+o*M0.pouls)}function Qj(e,t,n){const o=l.gcPremier;if(!o.fils.length&&!o.pieces.length)return;const r=l.gcT;e.save();for(const s of o.fils)Yj(e,s,r,n);if(n)for(const s of o.pieces){if(s.sorte==="eclat"||s.sorte==="miette")continue;const i=1-(r-s.p.tb)*_/Oe.palit;i<=0||(e.globalAlpha=i,F2(e,s,{x:s.p.x,y:s.p.y,e:1,rot:0,u:0,vers:0},0))}else if(t){Gj();for(const s of o.pieces){if(s.sorte==="texte"&&s.efface){const i=1-Yt((r-s.p.tb)*_/Oe.efface);if(i<=0)continue;e.globalAlpha=i,F2(e,s,{x:s.p.x,y:s.p.y,e:1,rot:0,u:0,vers:0},0);continue}nE(s.p);for(let i=0;i<Mf.length;i++){const[a,c]=Mf[i];if(a)continue;const u=oE(s.p,r-a*s.p.T,t.x,t.y,Uj);if(!u)continue;let f=0;if(s.sorte==="eclat"&&s.v&&(f=-s.v*(r-a*s.p.T-s.p.tb)),s.sorte==="eclat"||s.sorte==="miette"){zj(i,a>0,s,u,f);continue}e.globalAlpha=c,F2(e,s,u,f)}}Vj(e)}e.restore()}function jj(e,t){const n=l.gcCadre,o=l.gcT,r=l.gcPhase;if(!n||!n.segs.length||o<il||r!=="montee"&&r!=="effondrement"&&r!=="entree")return;const s=t?1-Yt((o-il)/(tk-il)):1;if(s<=0)return;let i=0,a=!1;for(const c of n.segs){if(!t&&c.tb<=o){a=!1;continue}i||e.beginPath(),a||e.moveTo(c.x0,c.y0),c.arc?e.arc(c.arc.cx,c.arc.cy,c.arc.r,c.arc.a0,c.arc.a1):e.lineTo(c.x1,c.y1),a=!0,i++}i&&(e.save(),e.globalAlpha=s,e.lineCap="butt",e.lineJoin="round",e.lineWidth=n.largeur,e.strokeStyle=`rgb(${n.encre.map(Math.round).join(",")})`,e.stroke(),e.restore())}const Qv=Mf.map(()=>[new Map,new Map,new Map]),$E=new WeakMap;function Gj(){for(const e of Qv)for(const t of e)for(const[n,o]of t)o.pts.length?(o.pts.length=0,o.teintes.length=0):t.delete(n)}function zj(e,t,n,o,r){const s=Wj(n),i=Hj(n,s,Math.min(1,Math.max(0,(l.gcT-n.p.tb)/n.p.T))),a=t?s.encre:i,c=Qv[e][n.sorte==="miette"?2:n.trait?1:0];let u=c.get(a);u||(u={teinte:t?"":i,pts:[],teintes:[]},c.set(a,u)),n.sorte==="miette"&&!u.pts.length&&$E.set(u,n.lisere),t&&u.teintes.push(i);const f=o.e*(1+us.etire*o.u*o.u),d=o.e*(1-us.mince*o.u),h=Math.cos(o.rot-o.vers),p=Math.sin(o.rot-o.vers),m=Math.cos(o.vers),g=Math.sin(o.vers),y=n.poly;u.pts.push(y.length/2);for(let b=0;b<y.length;b+=2){const M=(y[b]*h-y[b+1]*p)*f,x=(y[b]*p+y[b+1]*h)*d;u.pts.push(M*m-x*g+o.x+r,M*g+x*m+o.y)}}function Vj(e){for(let t=0;t<Mf.length;t++){const n=Mf[t][1],o=Qv[t];for(let r=0;r<o.length;r++)for(const s of o[r].values()){const i=s.pts;if(!i.length)continue;const a=s.teinte||s.teintes[s.teintes.length>>1];e.globalAlpha=n,e.beginPath();let c=0;for(;c<i.length;){const u=i[c];e.moveTo(i[c+1],i[c+2]);for(let f=1;f<u;f++)e.lineTo(i[c+1+2*f],i[c+2+2*f]);e.closePath(),c+=1+2*u}if(r===1)e.lineWidth=Pv,e.strokeStyle=a,e.stroke();else{e.fillStyle=a,e.fill();const u=r===2?$E.get(s):void 0;u&&(e.globalAlpha=n*it.lisereA,e.lineWidth=it.lisere,e.strokeStyle=u,e.stroke())}}}}function F2(e,t,n,o){const r=n.e*(1+us.etire*n.u*n.u),s=n.e*(1-us.mince*n.u);switch(e.save(),t.sorte==="pause"||t.sorte,e.translate(n.x+o,n.y),e.rotate(n.vers),e.scale(r,s),e.rotate(n.rot-n.vers),t.sorte){case"texte":{e.font=t.police,"letterSpacing"in e&&(e.letterSpacing="0px"),e.textAlign="center",e.textBaseline="alphabetic",e.fillStyle=t.couleur;let i=rw.get(t);i===void 0&&(i=NL(e.measureText(t.ch),t.corps,-t.h/2,t.h),rw.set(t,i)),e.fillText(t.ch,0,i);break}case"coeur":tE(e,0,0,t.larg,t.couleur,1,Hp.cueilli,t.bord??Oe.bordCoeur);break;case"pause":{const i=-t.l/2+.5,a=-t.h/2+.5,c=t.l-1,u=t.h-1,f=Math.max(0,Math.min(t.rayon-.5,c/2,u/2));e.beginPath(),e.moveTo(i+f,a),e.arcTo(i+c,a,i+c,a+u,f),e.arcTo(i+c,a+u,i,a+u,f),e.arcTo(i,a+u,i,a,f),e.arcTo(i,a,i+c,a,f),e.closePath(),e.lineWidth=1,e.strokeStyle=t.bord,e.stroke(),e.fillStyle=t.barres,e.fillRect(-3,-4,2,8),e.fillRect(1,-4,2,8);break}}e.restore()}const $2=8,sw=new WeakMap,sh=new Map,Jj=512;function Wj(e){let t=sw.get(e);return t||(t={encre:`${e.encre.join(",")}|${e.terne.join(",")}`,crans:[]},sw.set(e,t)),t}function Hj(e,t,n){const o=Math.max(0,Math.min($2-1,Math.floor(n*$2)));let r=t.crans[o];if(r===void 0){const s=`${t.encre}|${o}`;if(r=sh.get(s),r===void 0){const i=o/($2-1),a=e.encre.map((c,u)=>Math.round(c+(e.terne[u]-c)*i));r=`rgb(${a[0]},${a[1]},${a[2]})`,sh.size>=Jj&&sh.clear(),sh.set(s,r)}t.crans[o]=r}return r}function Yj(e,t,n,o){const r=o?t.repos:t.pts;if(o){const a=1-(n-t.tb)*_/Oe.palit;if(a<=0)return;e.globalAlpha=a}else e.globalAlpha=1;e.lineCap="butt",e.lineJoin="round",e.strokeStyle=t.couleur,e.lineWidth=GL(t,n),e.beginPath();const s=t.manges.length;let i=0;for(;i<s;){if(!o&&t.manges[i]){i++;continue}let a=i;for(;a+1<s&&(o||!t.manges[a+1]);)a++;e.moveTo(r[2*i],r[2*i+1]);for(let c=i+1;c<a;c++){const u=(r[2*c]+r[2*c+2])/2,f=(r[2*c+1]+r[2*c+3])/2;e.quadraticCurveTo(r[2*c],r[2*c+1],u,f)}a>i&&e.lineTo(r[2*a],r[2*a+1]),i=a+1}e.stroke()}const At=e=>[parseInt(e.slice(1,3),16),parseInt(e.slice(3,5),16),parseInt(e.slice(5,7),16)],pe=(e,t,n)=>[e[0]+(t[0]-e[0])*n,e[1]+(t[1]-e[1])*n,e[2]+(t[2]-e[2])*n],Pt=(e,t=1)=>`rgba(${Math.round(e[0])},${Math.round(e[1])},${Math.round(e[2])},${t})`;function Vo(e){const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}function $i(e){let t=e|0;return()=>{t=t+1831565813|0;let n=Math.imul(t^t>>>15,1|t);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}}const pl=1-jt.part,iw=Math.min(jt.passage,jt.part/2),Q1={midi:pl/2,crepuscule:pl,minuit:pl+jt.part/2},ih=[{h:0,haut:"#EFE6E6",bas:"#F8EFE6",encre:"#3A2F42",soleil:"#E7B3A0"},{h:Q1.midi,haut:"#F6F6F2",bas:"#FBFBF9",encre:"#16160F",soleil:"#E9E5D8"},{h:Q1.crepuscule,haut:"#F1E2CF",bas:"#FAF0E2",encre:"#3A2717",soleil:"#E39A62"},{h:1,haut:"#EFE6E6",bas:"#F8EFE6",encre:"#3A2F42",soleil:"#E7B3A0"}].map(e=>({h:e.h,haut:At(e.haut),bas:At(e.bas),encre:At(e.encre),soleil:At(e.soleil)}));function IE(e){let t=0;for(;t<ih.length-2&&e>ih[t+1].h;)t++;const n=ih[t],o=ih[t+1],r=Vo((e-n.h)/(o.h-n.h));return{haut:pe(n.haut,o.haut,r),bas:pe(n.bas,o.bas,r),encre:pe(n.encre,o.encre,r),soleil:pe(n.soleil,o.soleil,r)}}function kd(e){return e<=pl?0:Math.min(Vo((e-pl)/iw),Vo((1-e)/iw))}const qE=At("#EEF1F5"),_E=At("#1E2947"),Xj=pe(qE,_E,jt.haut),Kj=pe(qE,_E,jt.horizon),OE=At("#141A33");function Ol(e,t,n,o=0){const r=tG(e,t,n);return o<=0||r.nuit<=0?r:{...r,haut:Cy(r.haut,Zj,Rt.fonceHaut*o,Rt.encreCiel),bas:Cy(r.bas,eG,Rt.fonceBas*o,Rt.encreCiel),contraste:r.contraste*(1+.15*o)}}const Zj=At("#0F1426"),eG=At("#232B45"),aw=At(W);function Cy(e,t,n,o){if(cw(aw,pe(e,t,n))>=o)return pe(e,t,n);let r=0,s=n;for(let i=0;i<16;i++){const a=(r+s)/2;cw(aw,pe(e,t,a))>=o?r=a:s=a}return pe(e,t,r)}function UE(e){return Cy(e,OE,Rt.nuee,Rt.encreMin)}function NE(e,t){return t<=0||e.nuit<=0?e:{...e,haut:pe(e.haut,UE(e.haut),yF(t))}}function tG(e,t,n){const o=IE(e),{trou:r}=t;let s=pe(o.haut,At("#F2D6CC"),n*rs.force),i=pe(o.bas,At("#F7E4DC"),n*rs.force*.8),a=pe(o.encre,At("#5C1A10"),n*rs.encre);s=pe(s,At("#D9D7CF"),r*.9),i=pe(i,At("#E6E4DD"),r*.7),a=pe(a,At("#0B0B07"),r);const c=kd(e),u=Bt.contraste*(1+.6*r)*(1-jv(t))*(1+(jt.monts-1)*c);if(c<=0)return{nuit:0,haut:s,bas:i,encre:a,soleil:o.soleil,contraste:u,hautJour:s};const f=(d,h,p)=>{const m=pe(d,p,c),g=y=>Math.min(255,m[y]*h[y]/Math.max(1,d[y]));return[g(0),g(1),g(2)]};return{nuit:c,haut:f(o.haut,s,Xj),bas:f(o.bas,i,Kj),encre:f(o.encre,a,OE),soleil:o.soleil,contraste:u,hautJour:s}}function j1(e){const t=n=>{const o=Math.max(0,Math.min(255,n))/255;return o<=.03928?o/12.92:Math.pow((o+.055)/1.055,2.4)};return .2126*t(e[0])+.7152*t(e[1])+.0722*t(e[2])}function cw(e,t){const n=j1(e),o=j1(t);return(Math.max(n,o)+.05)/(Math.min(n,o)+.05)}const nG=IE(Q1.midi).haut;function ky(e,t){const n=(j1(e.haut)+.05)/(j1(nG)+.05);if(n>=1)return 1;const o=Math.max(0,n*(t+.05)-.05);return 1-jt.suit*(1-lw(o)/lw(t))}function lw(e){return e<=.0031308?12.92*e:1.055*Math.pow(e,1/2.4)-.055}const QE=.28,oG=.163;function jE(e){return 1-jt.teinte*Math.min(1,Math.max(0,e))}function Pr(){const e=rd(),t=NE(Ol(Q.heure,{trou:0,defi:Q.etats.defi},0,e),e),n=ky(t,QE)/jE(t.nuit);return At(Ze).map(o=>Math.min(255,Math.round(o*n)))}function rG(e,t){const n=((e+t)/jt.lunaison%1+1)%1;return{part:.1+.9*(.5-.5*Math.cos(2*Math.PI*n)),decroit:n>.5}}const vo=[{pied:.62,amp:.36,vit:.05,prof:.38,periode:1500,aigu:1.7,flouMul:1.6},{pied:.72,amp:.3,vit:.15,prof:.58,periode:1700,aigu:1.5,flouMul:1},{pied:.84,amp:.24,vit:.3,prof:.8,periode:1900,aigu:1.35,flouMul:.5},{pied:1.02,amp:.15,vit:.55,prof:1,periode:2100,aigu:1.2,flouMul:2.2}];function sG(e,t,n){const r=[],s=[];for(let u=1;u<=44;u++)r.push((.4+t())*Math.pow(u,-1.15)),s.push(t()*Math.PI*2);const i=[];let a=1/0,c=-1/0;for(let u=0;u<=e.periode;u+=2){let f=0;for(let d=0;d<44;d++)f+=r[d]*Math.sin(2*Math.PI*(d+1)*u/e.periode+s[d]);i.push(f),a=Math.min(a,f),c=Math.max(c,f)}return i.map((u,f)=>({x:f*2,y:n*(e.pied-e.amp*Math.pow((u-a)/(c-a),e.aigu))}))}function jv(e){const{paliDefi:t,paliDedale:n}=Bt;return e.defi*(t+(n-t)*(e.dedale??0))}const Gv=667,Ld=375,GE=16,ga=Math.ceil(Math.max(GE,fe.trait.long)*fe.rouge.couchee*1.3)+4,zE=4,iG=Math.max(GE,fe.trait.long*1.5)+4;function aG(e){return 1+fe.profondeur*(e-.5)}const cG=Math.ceil(fe.gouttes*2*(1+fe.rideaux.part)),Ly=10,G1=31,ao=(()=>{const e=$i(G1),t=$i(G1+2);return Array.from({length:cG},()=>{const n=fe.trait.court+e()*(fe.trait.long-fe.trait.court),o=e(),r=e(),s=Math.pow(t(),1.5);return{l:n,v:o,tour:r,z:s,plan:Math.min(fe.plans-1,Math.floor(s*fe.plans)),kz:aG(s),dp:t()*2-1,phi:t()*Math.PI*2,om:.7+t()*.6}})})();function lG(){const e=ao.length,t=$i(G1+1),n=$i(G1+3),o={x:new Float32Array(e),y:new Float32Array(e),bleu:new Float32Array(e),rouge:new Float32Array(e),couche:new Float32Array(e).fill(-.68),vis:new Float32Array(e),coups:[],prochainCoup:VE(n),rideau:0,alea:n};for(let r=0;r<e;r++)o.x[r]=t(),o.y[r]=t();return o}function VE(e){return fe.coups.tous*60*(.5+e())}const Q={defile:0,image:0,heure:Bt.heure0,jours:0,etats:{trou:0,defi:0,dedale:0},vols:[],alea:$i(Bt.graine+1),allure:Bt.allureCalme,largeur:Gv,hauteur:Ld,pouvoirs:{bleu:0,rouge:0},pluie:lG(),couloirs:K_(),origine:{x:0,y:0},coupsVus:0,coupAge:-1,defisVus:0,feteAttente:0,fete:null};function Ey(e=Date.now()){const t=e/1e3/Bt.duree;Sy=Py!==void 0?Py:uG()?Q1.minuit:null,Q.heure=Sy??t%1,Q.jours=Math.floor(t)%jt.lunaison}let Sy=null,Py;function oae(e,t=Date.now()){Py=e,Ey(t)}function uG(){try{return new URLSearchParams(location.search).has("nuit")}catch{return!1}}function JE(e){const{monte:t,tient:n,retombe:o}=rs;return e<0?0:e<t?Vo(e/t):e<t+n?1:1-Vo((e-t-n)/o)}function fG(){return{trou:l.phase==="play"&&l.tnPhase!=="none"?1:0,defi:H.active||H.injecting||l.injecting||i4()?1:0,dedale:i4()?1:0}}function dG(){const e=Q.alea,t=[1,1,2,3,3,5,7,9,13,20],n=t[Math.floor(e()*t.length)],o=n<4?"ligne":["v","v","nuee","ligne"][Math.floor(e()*4)],r=e(),s=r<.45?0:r<.85?1:2,i=[.7,1,1.4][s],a=.11+e()*.24,c=Array.from({length:n},(u,f)=>{const d=Math.ceil(f/2),h=f%2?1:-1;if(o==="v")return{dx:d*12*i,dy:h*d*7*i,ph:e()*6};if(o==="ligne")return{dx:f*(16+e()*10)*i,dy:(e()-.5)*8,ph:e()*6};const p=Math.sqrt(n)*14*i;return{dx:e()*p*1.6,dy:(e()-.5)*p,ph:e()*6}});Q.vols.push({x:Q.largeur+30,y:a,plan:s,k:i,oiseaux:c})}function hG(e,t){const n=Q.hauteur,o=vo[e],r=Vv(n)[e].pts,s=eS(t+Q.defile*o.vit,Jv(e,n))/(n/Ld);return r[Math.min(r.length-1,Math.round(s/2))].y}function pG(){const e=Q,t=$i(Bt.graine+2+l.defisGagnes),n=pn.plan,o=[.7,1,1.4][n],r=e.largeur*pn.depuis,s=Math.ceil((pn.oiseaux-1)/2)*12*o,i=Array.from({length:pn.oiseaux},(f,d)=>{const h=Math.ceil(d/2),p=d%2?1:-1,m=h*12*o;return{dx:m,dy:p*h*7*o,ph:t()*6,rang:m/s,y0:hG(n+1,r-m*pn.serre)+4}}),a=e.largeur+40+s,c=(a-r)/(Gv*(1-pn.depuis)+40+s),u=Math.round(pn.traversee*Math.max(1,Math.min(2,c)));e.fete={age:0,plan:n,k:o,x0:r,xFin:a,yFin:e.hauteur*pn.cime,duree:u,oiseaux:i}}function mG(e,t,n){const o=n-t.rang*pn.etale;if(o<0||o>e.duree)return null;const r=o/e.duree,s=e.x0+(e.xFin-e.x0)*(.5*r+.5*r*r),i=t.y0+(e.yFin-t.y0)*(1-(1-r)*(1-r)),a=Vo(r*3),c=pn.serre+(1-pn.serre)*a,u=40;return{x:s-t.dx*c,y:i+t.dy*a+Math.sin(o/40+t.ph)*2*a,aile:t.ph+o/6+(pn.battement-1)*u*(1-Math.exp(-o/u))/6,encre:Vo(o/14)*Vo((e.duree-o)/10)}}function gG(){const e=Q;l.defisGagnes!==e.defisVus&&(l.defisGagnes>e.defisVus&&!te()&&(e.feteAttente=pn.retard),e.defisVus=l.defisGagnes),e.feteAttente>0&&--e.feteAttente===0&&!fv()?pG():e.fete&&++e.fete.age>pn.etale+e.fete.duree&&(e.fete=null)}function yG(){return l.phase==="play"?l.currentSpeed*l.slowMul*l.tnScroll:l.phase==="paused"?0:Bt.allureCalme}function bG(){const e=l.phase==="play"||l.phase==="paused";return{bleu:e&&l.slowActive?1:0,rouge:e&&l.bouOn?1:0}}function WE(e,t){return{lx:e+2*ga,ly:t+zE+iG}}function HE(){const e=Math.min(2,Q.largeur*Q.hauteur/(Gv*Ld));return Math.min(ao.length,Math.round(fe.gouttes*e*(1+hF())))}function xG(e){const t=e/fe.lenteur,n=.55*Math.sin(t*.0041)+.3*Math.sin(t*.0113+2)+.15*Math.sin(t*.027+.7);return fe.penche+fe.sautes*n}function Ty(e,t){return Vo((e-t*fe.tour)/(1-fe.tour))}function vG(){const e=Q.pluie,t=fe.coups.largeur*(.7+.6*e.alea());e.coups.push({x:Q.largeur+ga+t*.5,w:t,a:fe.coups.force*(.6+.4*e.alea()),v:fe.coups.vitesse*(.8+.4*e.alea())})}function YE(e){let t=0;for(const n of Q.pluie.coups){const o=e-n.x,r=o<0?o/(.35*n.w):o/n.w;t+=n.a*Math.exp(-r*r)}return Math.min(1.2,t)}function XE(e){const t=fe.rideaux.largeur,n=(e+Q.pluie.rideau)/t*Math.PI*2;return .6*Math.sin(n)+.4*Math.sin(n*2.13+1.7+Q.image*7e-4)}function MG(e,t){let o=0;for(let r=0;r<48;r++)o+=XE(e+(r+.5)/48*t);return o/48}function I2(e){const t=(e+.5)/fe.plans,n=fe.profondeur;return{encre:Math.min(.95,fe.encre*(1+n*(t-.55))),epaisseur:.7*(1+n*(.8*t-.4))}}function KE(){return Math.min(ao.length,Math.ceil(HE()*(1+fe.rideaux.part))+Ly)}function wG(e){const t=Q,n=t.pluie,o=1/(fe.fondu*60),r=bG();for(const b of["bleu","rouge"])t.pouvoirs[b]+=Math.max(-o,Math.min(o,r[b]-t.pouvoirs[b]));const s=xG(t.image),i=.55+.45*rC(),a=($x()-ee.penteMin)/(ee.penteMax-ee.penteMin),c=fe.rouge.couchee*(1.3-.6*a),{lx:u,ly:f}=WE(t.largeur,t.hauteur),d=te();!d&&--n.prochainCoup<=0&&(vG(),n.prochainCoup=VE(n.alea));for(const b of n.coups)b.x-=b.v;n.coups.length&&(n.coups=n.coups.filter(b=>b.x+2.5*b.w>-ga)),d&&(n.coups=[]),n.rideau+=s*1.7+fe.emport*e;const h=HE(),p=MG(-ga,u),m=d?0:fe.flotte.ampleur*.55,g=Math.PI*2/(fe.flotte.rythme*60),y=KE();for(let b=0;b<y;b++){const M=ao[b],x=Ty(t.pouvoirs.bleu,M.tour),A=Ty(t.pouvoirs.rouge,M.tour)*(1-x),w=1-x-A,C=n.x[b]*u-ga,E=n.coups.length?YE(C):0,L=1.7*(1+2*fe.ecartVitesse*(M.v-.5))*M.kz*(1+.45*E),T=s+fe.ecartPente*.3*M.dp+.9*E,P=m*(1.25-.6*M.z)*Math.sin(t.image*g*M.om+M.phi),S=1.2+M.v,$=w*L+A*i*S,F=w*(P-T*L)-A*i*c*S,R=w*(1+fe.profondeur*(1.2*M.z-.6))+A,I=F+(x*fe.bleu.remonte-R*fe.emport)*e,B=n.x[b]+I/u,O=n.y[b]+$/f;n.x[b]=B-Math.floor(B),n.y[b]=O-Math.floor(O),n.bleu[b]=x,n.rouge[b]=A,n.couche[b]=$>.01?F/$:0;const U=fe.rideaux.part*(XE(n.x[b]*u-ga)-p);n.vis[b]=Math.max(0,Math.min(1,(h*(1+U)+Ly/2-b)/Ly))}}function AG(){const e=Q;e.image++;const t=1/(Bt.passage*60),n=fG();for(const s of["trou","defi","dedale"])e.etats[s]+=Math.max(-t,Math.min(t,(n[s]??0)-e.etats[s]));l.coups!==e.coupsVus?(l.coups>e.coupsVus&&(e.coupAge=0),e.coupsVus=l.coups):e.coupAge>=0&&(e.coupAge++,e.coupAge>=rs.monte+rs.tient+rs.retombe&&(e.coupAge=-1)),e.allure+=(yG()-e.allure)*Bt.lissage;const o=e.allure*(1-Bt.freinDefi*e.etats.defi);e.defile+=o,e.heure=Sy??e.heure+1/(Bt.duree*60),e.heure>=1&&(e.heure-=1,e.jours=(e.jours+1)%jt.lunaison);const r=fv();dF(kd(e.heure),e.largeur,e.defile,r),!te()&&e.alea()<Bt.vols/3600&&!r&&dG();for(const s of e.vols)s.x-=.35+o*vo[s.plan].vit*2;e.vols=e.vols.filter(s=>s.x>-400),gG(),wG(o),tO(e.couloirs)}let Or=null;function zv(e,t){const n=document.createElement("canvas");n.width=Math.max(1,Math.ceil(e)),n.height=Math.max(1,Math.ceil(t));const o=n.getContext("2d");return o?[n,o]:null}function uw(e,t,n,o,r){e.beginPath(),e.moveTo(t[0].x+n,r+40);for(const s of t)e.lineTo(s.x+n,s.y+o);e.lineTo(t[t.length-1].x+n,r+40),e.closePath()}let ah=null;function Vv(e){if(ah&&ah.H===e)return ah.plans;const t=$i(Bt.graine),n=vo.map((o,r)=>{const s=sG(o,t,e);if(r===2)for(let a=0;a<3;a++)t();const i=Array.from({length:10},()=>({y:e*(o.pied-o.amp*.5)+t()*e*o.amp*.6,x:t()*o.periode,l:80+t()*260,a:.18+t()*.2,h:1+t()*2.5}));return{pts:s,traits:i}});return ah={H:e,plans:n},n}const CG=14,kG=e=>(30+150*(1-Bt.brume))*(e/375),LG=()=>.06+.3*(1-Bt.brume);function EG(e){return 1+Bt.flou*e.flouMul*.5}function SG(e,t,n){const o=EG(e),r=zv(e.periode/o,n/o);if(!r)return null;const[s,i]=r;i.scale(1/o,1/o);const{pts:a}=t;i.fillStyle="#000",i.strokeStyle="#000";for(const h of[-e.periode,0,e.periode])uw(i,a,h,0,n),i.fill();const c=CG,u=kG(n),f=LG(),d=1-Math.pow(f,1/c);i.globalCompositeOperation="destination-out",i.fillStyle=`rgba(0,0,0,${d})`;for(let h=1;h<=c;h++)for(const p of[-e.periode,0,e.periode])uw(i,a,p,h*u/c,n),i.fill();for(const{y:h,x:p,l:m,a:g,h:y}of t.traits){const b=i.createLinearGradient(p,0,p+m,0);b.addColorStop(0,"rgba(0,0,0,0)"),b.addColorStop(.5,`rgba(0,0,0,${g})`),b.addColorStop(1,"rgba(0,0,0,0)"),i.fillStyle=b,i.fillRect(p,h,m,y)}return i.globalCompositeOperation="source-over",s}function PG(e,t){if(Or&&Or.W===e&&Or.H===t)return Or;const n=zv(e,t);if(!n)return null;let o=Or&&Or.H===t?Or.masques:null;if(!o){const r=Vv(t);o=[];for(let s=0;s<vo.length;s++){const i=SG(vo[s],r[s],t);if(!i)return null;o.push(i)}}return Or={W:e,H:t,masques:o,brouillon:n[0],bx:n[1]},Or}let ch=null;function ZE(e){if(ch&&ch.H===e)return ch.m;const t=e/Ld,n=Vv(e),o={vit:vo.map(r=>r.vit),periode:vo.map(r=>r.periode),cretes:n.map(r=>r.pts.map(s=>s.y/t))};return ch={H:e,m:o},o}function Jv(e,t){return vo[e].periode*(t/Ld)}const eS=(e,t)=>(e%t+t)%t;function ml(e,t,n,o,r,s=0,i=1,a=null,c=null){const{W:u,H:f,bx:d}=t,h=Jv(n,f),p=t.masques[n];d.setTransform(1,0,0,1,0,0),d.globalCompositeOperation="source-over",d.clearRect(0,0,u,f),s&&d.setTransform(1,0,0,-1,0,s);for(let m=-eS(o,h);m<u;m+=h)d.drawImage(p,m,0,h,f);if(d.setTransform(1,0,0,1,0,0),d.globalCompositeOperation="source-in",d.fillStyle=Pt(r),d.fillRect(0,0,u,f),c&&(d.globalCompositeOperation="destination-in",d.drawImage(c,0,0,c.width,c.height,0,0,u,f)),a&&a(d),d.globalCompositeOperation="source-over",i<1){const m=e.globalAlpha;e.globalAlpha=m*i,e.drawImage(t.brouillon,0,0,u,f),e.globalAlpha=m}else e.drawImage(t.brouillon,0,0,u,f)}let q2=null;const _2=new WeakMap;function tS(e){if(!_2.has(e)){if(!q2){const t=zv(160,160);if(!t)return null;const n=$i(99);for(let o=0;o<2600;o++)t[1].fillStyle=`rgba(22,22,15,${.015+n()*.035})`,t[1].fillRect(n()*160,n()*160,1,1);q2=t[0]}_2.set(e,e.createPattern(q2,"repeat"))}return _2.get(e)??null}const TG=At(Ti),DG=At(uu);function nS(e,t,n,o){const r=Q.pluie,s=KE(),{lx:i,ly:a}=WE(t,n),c=w=>r.x[w]*i-ga,u=w=>r.y[w]*a-zE,f=(w,C,E=1)=>{const L=c(w),T=u(w);e.moveTo(L,T),e.lineTo(L-r.couche[w]*C*E,T-C)},d=H_(),{x:h,y:p}=Q.origine,m=w=>!!d?.dedans(c(w)-h,u(w)-p,ao[w].l*ao[w].kz),g=w=>r.bleu[w]===0&&r.rouge[w]===0,y=iL();if(y>=1)return;const b=y>0?w=>r.vis[w]*(1-Ty(y,ao[w].tour)):w=>r.vis[w];e.lineCap="round";for(let w=0;w<fe.plans;w++){const{encre:C,epaisseur:E}=I2(w);e.lineWidth=E,e.strokeStyle=Pt(o,C),e.beginPath();for(let L=0;L<s;L++){const T=ao[L];T.plan===w&&b(L)===1&&g(L)&&!m(L)&&f(L,T.l*T.kz)}if(e.stroke(),d&&d.k<1){e.strokeStyle=Pt(o,C*(1-d.k)),e.beginPath();for(let L=0;L<s;L++){const T=ao[L];T.plan===w&&b(L)===1&&g(L)&&m(L)&&f(L,T.l*T.kz,1-d.k)}e.stroke()}}for(let w=0;w<s;w++){const C=b(w);if(C<=0||C>=1||!g(w))continue;const E=ao[w],{encre:L,epaisseur:T}=I2(E.plan),P=m(w)?1-(d?.k??0):1;P<=0||(e.lineWidth=T,e.strokeStyle=Pt(o,L*C*P),e.beginPath(),f(w,E.l*E.kz,P),e.stroke())}if(Q.pouvoirs.bleu<=0&&Q.pouvoirs.rouge<=0)return;const M=pe(o,TG,fe.pigment),x=pe(o,DG,fe.pigment),A=fe.bleu.point;e.strokeStyle=Pt(x,fe.rouge.encre),e.lineWidth=.9,e.beginPath();for(let w=0;w<s;w++)r.rouge[w]===1&&b(w)===1&&f(w,ao[w].l);e.stroke(),e.fillStyle=Pt(M,fe.bleu.encre),e.beginPath();for(let w=0;w<s;w++){if(r.bleu[w]!==1||b(w)!==1)continue;const C=c(w),E=u(w);e.moveTo(C+A,E),e.arc(C,E,A,0,7)}e.fill();for(let w=0;w<s;w++){const C=r.bleu[w],E=r.rouge[w],L=b(w);if(L<=0||C===0&&E===0||(C===1||E===1)&&L===1)continue;const T=ao[w],P=I2(T.plan),S=1-C-E,$=pe(pe(o,M,C),x,C<1?E/(1-C):0),F=L*(S*P.encre+C*fe.bleu.encre+E*fe.rouge.encre),R=T.l*(S*T.kz+E);R>.3&&(e.strokeStyle=Pt($,F),e.lineWidth=S*P.epaisseur+C*.7+E*.9,e.beginPath(),f(w,R),e.stroke()),C>0&&(e.fillStyle=Pt($,F),e.beginPath(),e.arc(c(w),u(w),Math.max(.35,A*C),0,7),e.fill())}}function BG(e,t,n,o){const r=t.k;e.strokeStyle=Pt(o),e.lineWidth=1.2*r,e.lineCap="round";const s=Q.image;e.beginPath();for(const i of t.oiseaux){const a=t.x+i.dx,c=t.y*n+i.dy+Math.sin(s/40+i.ph)*2,u=(3+2*Math.sin(s/6+i.ph))*r;e.moveTo(a-4*r,c-u),e.quadraticCurveTo(a-1.5*r,c-.5,a,c),e.quadraticCurveTo(a+1.5*r,c-.5,a+4*r,c-u)}e.stroke()}function RG(e,t,n){const o=t.k;e.lineWidth=1.2*o,e.lineCap="round";for(const r of t.oiseaux){const s=mG(t,r,t.age);if(!s)continue;const i=(3+2*Math.sin(s.aile))*o;e.strokeStyle=Pt(n,s.encre),e.beginPath(),e.moveTo(s.x-4*o,s.y-i),e.quadraticCurveTo(s.x-1.5*o,s.y-.5,s.x,s.y),e.quadraticCurveTo(s.x+1.5*o,s.y-.5,s.x+4*o,s.y-i),e.stroke()}}function oS(e,t,n){const o=Math.sin(Math.PI*Math.min(1,n/pl));return{sx:e*.72,sy:t*(.42-.22*o+.3*kd(n)),mx:e*.2,my:t*.2}}function FG(e,t,n,o,r){const s=Math.cos(2.6)*o,i=Math.sin(2.6)*o,a=r.decroit?-1:1,c=(h,p)=>[t+s*a*h-i*p,n+i*a*h+s*p],u=Math.abs(1-2*r.part),f=r.part<.5?1:-1;e.beginPath();const d=24;for(let h=0;h<=d;h++){const p=-Math.PI/2+Math.PI*h/d,[m,g]=c(Math.cos(p),Math.sin(p));h===0?e.moveTo(m,g):e.lineTo(m,g)}for(let h=1;h<d;h++){const p=Math.PI/2-Math.PI*h/d,[m,g]=c(Math.cos(p)*u*f,Math.sin(p));e.lineTo(m,g)}e.closePath()}function $G(){return!!l.dlLab||fv()||l.gcOuverture>=0}function IG(){const e=te()?0:JE(Q.coupAge),t=Ol(Q.heure,Q.etats,e,rd());return[...t.bas,...t.encre,255*jv(Q.etats),..._O(l,Oj())]}function qG(e){return e<.7?Vo(e/.7):Vo((1-e)/.3)}function rS(e,t){const n=t/375,o=t*(e.pied-e.amp*.15);return{y:o-40*n,bas:o+60*n,h:100*n}}function gl(e,t,n,o,r,s=1){const{y:i,bas:a,h:c}=rS(t,o),u=e.createLinearGradient(0,i,0,a);for(let f=0;f<=10;f++){const d=f/10;u.addColorStop(d,Pt(r,.55*Bt.brume*qG(d)*s))}e.fillStyle=u,e.fillRect(0,i,n,c)}function _G(e,t,n,o){const{W:r,H:s,bx:i}=t;i.setTransform(1,0,0,1,0,0),i.globalCompositeOperation="source-over",i.globalAlpha=1,i.clearRect(0,0,r,s),nS(i,r,s,n),i.globalCompositeOperation="destination-in",i.drawImage(o,0,0,o.width,o.height,0,0,r,s),i.globalCompositeOperation="source-over",e.drawImage(t.brouillon,0,0,r,s)}function OG(e,t,n,o,r,s){const{W:i,H:a,bx:c}=t,{y:u,h:f}=rS(n,a),d=Math.max(0,Math.floor(u)),h=Math.min(a,Math.ceil(u+f));if(h<=d)return;c.setTransform(1,0,0,1,0,0),c.globalCompositeOperation="source-over",c.clearRect(0,d,i,h-d),gl(c,n,i,a,o,r);const p=s.height/a;c.globalCompositeOperation="destination-in",c.drawImage(s,0,d*p,s.width,(h-d)*p,0,d,i,h-d),c.globalCompositeOperation="source-over",e.drawImage(t.brouillon,0,d,i,h-d,0,d,i,h-d)}function UG(e,t,n,o,r,s,i,a){const{W:c,H:u}=t,f=vo[n],d=Q.defile*f.vit,h=pe(r,s,Math.min(1,i*f.prof));if(a){const A=xI(n,o);if(A<=0)return;ml(e,t,n,d,h,0,A),gl(e,f,c,u,r,A);return}const p=ZE(u),m=u/sy,g=bI(n,o,c,u,SO(p,n)*m);if(!g)return;if(g.sec){ml(e,t,n,d,h),gl(e,f,c,u,r);return}const y=be.monts,b=pe(r,s,Math.min(1,i*f.prof*(1+y.mouille*g.mouille))),M=pe(r,s,Math.min(1,i*f.prof*(1+y.perle))),x={i:n,dec:d,per:Jv(n,u),crete:A=>EO(p,n,A/m)*m,perle:M,grain:null};ml(e,t,n,d,b,0,1,A=>HO(A,c,u,{...x,grain:tS(A)},g)),gl(e,f,c,u,r,g.brume)}function sS(e,t,n,o,r,s,i,a){const c=Q,{lueurs:u,attenue:f}=s,{ef:d,et:h}=i,p=o/375,{nuit:m,haut:g,bas:y,encre:b,soleil:M,contraste:x}=r,A=e.createLinearGradient(0,0,0,o);A.addColorStop(0,Pt(g)),A.addColorStop(1,Pt(y)),e.fillStyle=A,e.fillRect(0,0,n,o);const w=kd(c.heure),{sx:C,sy:E,mx:L,my:T}=oS(n,o,c.heure);if(w<.99&&(e.fillStyle=Pt(pe(y,M,(1-d*.7)*(1-h*.6)),.7*(1-w)),e.beginPath(),e.arc(C,E,46*p,0,Math.PI*2),e.fill()),m>.01&&jt.lueur>0){const S=jt.lueurPortee*p,$=e.createRadialGradient(L,T,6*p,L,T,S);for(let F=0;F<=8;F++)$.addColorStop(F/8,Pt(wf,.55*jt.lueur*m*Math.pow(1-F/8,2)));e.fillStyle=$,e.fillRect(L-S,T-S,S*2,S*2)}const P=pe(y,b,Math.min(1,x*1.7)*(1-d*.7));return e.fillStyle=Pt(pe(P,wf,m)),FG(e,L,T,16*p,rG(c.jours,c.heure)),e.fill(),Dg(e,n,o,u,p,1),ml(e,t,1,c.defile*.04,pe(y,b,Math.min(1,x*.35)),o*.7),kF(e,n,o,u,UE(g),a,c.defile,c.image),dC(e,u,p,0,y,c.defile,f),A}const O2=8;function NG(e,t,n,o,r,s,i){const a=Q,{nuit:c,haut:u,bas:f,encre:d,soleil:h,contraste:p}=o,m=n/375,g=kd(a.heure),{sx:y,sy:b,mx:M,my:x}=oS(t,n,a.heure),A=g<.99?46*m:0,w=c>.01?16*m:0,C=pe(f,h,(1-r*.7)*(1-s*.6)),E=.7*(1-g),L=pe(pe(f,d,Math.min(1,p*1.7)*(1-r*.7)),wf,c),T=jt.lueurPortee*m;return{peindre:P=>sS(P,e,t,n,o,{lueurs:[],attenue:0},{ef:r,et:s},i),teinte:(P,S)=>{const $=(Math.min(O2-1,Math.floor(Math.max(0,S/n)*O2))+.5)/O2;let F=pe(u,f,$);A>0&&Math.hypot(P-y,S-b)<A&&(F=pe(F,C,E));const R=Math.hypot(P-M,S-x);return c>.01&&jt.lueur>0&&R<T&&(F=pe(F,wf,.55*jt.lueur*c*Math.pow(1-R/T,2))),R<16*m&&(F=L),F},astres:{sx:y,sy:b,rs:A,mx:M,my:x,rl:w}}}function QG(e,t,n){if(t<1||n<1)return;const o=PG(t,n);if(!o)return;const r=Q,s=te(),{trou:i}=r.etats,a=jv(r.etats),c=a/Bt.paliDedale,u=s?0:JE(r.coupAge),f=rd(),d=Ol(r.heure,r.etats,u,f),{nuit:h,haut:p,bas:m,encre:g,contraste:y}=d,b=pU(n,r.defile,()=>ZE(n),s),M=Sj()?Rj(t,n,()=>NG(o,t,n,u?Ol(r.heure,r.etats,0,f):d,c,i,f),s):null,x=QO(e,t,n,r.origine,Nj(M?.pouls??0,s));if(x?.couvre){e.save(),GO(e,x,t,n),e.restore();return}e.save();const A=n/375,w=h*(1-Rt.defi*r.etats.defi),C=mF(w,A),E=M?.peint?qj(e,t,n,x?.sphere??null)??e.createLinearGradient(0,0,0,n):sS(e,o,t,n,d,{lueurs:C,attenue:w},{ef:c,et:i},f),L=l.gcPhase==="retour"?sr():null;for(let S=0;S<vo.length;S++){const $=vo[S];if(L!==null)UG(e,o,S,L,m,g,y,s);else if(!b)ml(e,o,S,r.defile*$.vit,pe(m,g,Math.min(1,y*$.prof))),gl(e,$,t,n,m);else if(!b.parti[S]){const R=pe(m,g,Math.min(1,y*$.prof)),{dec:I,opacite:B}=b,O=ow();ml(e,o,S,I[S],R,0,B[S],null,O),O?OG(e,o,$,m,B[S],O):gl(e,$,t,n,m,B[S])}const F=pe(m,g,Math.min(1,y*($.prof+.25)));for(const R of r.vols)R.plan===S&&BG(e,R,n,F);r.fete&&r.fete.plan===S&&RG(e,r.fete,pe(m,g,Math.min(1,y*($.prof+.25)*pn.encre))),S===0?(Dg(e,t,n,C,A,.35),dC(e,C,A,1,m,r.defile,w)):S===1&&Dg(e,t,n,C,A,.12)}const T=y/(1-a)*bn.encre;if(cO(e,{ox:r.origine.x,oy:r.origine.y,ciel:E,teintes:vo.map(S=>Pt(pe(m,g,Math.min(1,T*S.prof)))),image:r.image}),!s){const S=pe(pe(m,g,Math.min(1,y*1.8)),w1,.5*gF(C)),$=b?ow():null;$?iL()<1&&_G(e,o,S,$):nS(e,t,n,S);const F=pe(m,g,Math.min(1,y/(1-a)*1.8));lO(e,r.couloirs,r.origine.x,r.origine.y,R=>Pt(F,R))}const P=tS(e);if(P&&(e.fillStyle=P,e.fillRect(0,0,t,n)),x){jj(e,s),Qj(e,x.sphere,s);const S=mv(l,s);cU(e,t,n,x.sphere,S),VO(e,x,t,n,Pt(g)),lU(e,t,n,x.sphere,S)}if(vj(e,t,n,s),i>.01){const S=e.createRadialGradient(t/2,n/2,n*.35,t/2,n/2,Math.hypot(t,n)*.54);S.addColorStop(0,"rgba(0,0,0,0)"),S.addColorStop(1,`rgba(0,0,0,${(.22*i).toFixed(3)})`),e.fillStyle=S,e.fillRect(0,0,t,n)}if(u*rs.bords>.005){const S=e.createRadialGradient(t/2,n/2,n*.35,t/2,n/2,Math.hypot(t,n)*.54);S.addColorStop(0,"rgba(150,30,20,0)"),S.addColorStop(1,`rgba(150,30,20,${(.18*u*rs.bords).toFixed(3)})`),e.fillStyle=S,e.fillRect(0,0,t,n)}L!==null&&x&&YO(e,t,n,L,p,m,wf,s,S=>zO(S,x,t,n)),e.restore()}const wf=At(Ze),Be={trait:2.9,recul:1.6,eventail:5,courbe:1.2,vie:22,derive:2.5,pointe:{min:.12,vieMin:5,vie:20,largeMin:.3,large:.5,bouffees:.5,trait:2},flotte:{ampleur:.35,onde:90,rythme:2.6,depart:.5},perles:{ampleur:.53,nette:4,ecart:24,irreg:1.5,depart:.65},coup:{etire:1.6,agite:3},bascule:{debut:.3,fondu:.1,dechire:.3,lambeau:30,amincit:1},bouffees:{chance:1,densite:.61,r1:3.5,col:.6,vie:4,ecartY:.2,ecartX:.25,flou:.75}};function gu(){return RR(l.smokeTimer,l.agite,l.penche)}function jG(e){const t=Math.abs(e),{min:n}=Be.pointe;return t<=n?null:{de:e<0?"bas":"haut",force:Math.min(1,(t-n)/(1-n))}}function GG(e){const[t,n]=UR(e);return[t+Be.recul,n*(1-Be.recul/4)]}function zG(e){const t=gu(),[n,o]=e==="queue"?GG(t.queue):NR[e],r=n*t.sx,s=o*t.sy,i=t.rot,a=Math.cos(i),c=Math.sin(i);return[l.birdX+r*a-s*c,l.birdY+r*c+s*a]}function fw(e,t,n,o,r){const[s,i]=zG(e),a={x:s,y:i,life:n,maxLife:n,glycine:r,fil:t,large:o,ne:l.smokeTimer};e!=="queue"&&(a.dePointe=!0),l.smoke.push(a)}function VG(e,t,n){const o=l.sillage;if(!e){o.queue=-1,o.pointe=null;return}o.queue<0&&(o.queue=++o.fils),fw("queue",o.queue,Be.vie,Be.eventail,n);const r=jG(t);if(!r){o.pointe=null;return}r.de!==o.pointe&&(o.pointe=r.de,o.filPointe=++o.fils);const s=Be.pointe,i=Math.round(s.vieMin+(s.vie-s.vieMin)*r.force),a=s.trait+(Be.eventail-s.trait)*s.large*(s.largeMin+(1-s.largeMin)*r.force);fw(r.de,o.filPointe,i,a,n)}function Ul(e){return Math.max(0,Math.min(1,1-e.life/e.maxLife))}function Wv(e){const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}function iS(e){const t=Be.bascule,n=e.ne??0,o=2*Math.PI/t.lambeau,r=.6*Math.sin(n*o+.4)+.4*Math.sin(n*o*2.71+2.1);return t.debut+t.dechire*(r+1)/2}function aS(e){return 1-Wv((Ul(e)-iS(e))/Be.bascule.fondu)}function cS(e){return(e.avance??0)+(e.maxLife-e.life)/Math.max(1,e.fondu??1)}function JG(e){return Wv(cS(e))}function WG(){const e=Be.bouffees,t=[];for(const n of l.smoke){if(n.fil===void 0||n.defait)continue;const o=iS(n);if(Ul(n)<o)continue;n.defait=!0;const r=n.large??Be.eventail,s=e.chance*(r/Be.eventail)*(n.dePointe?Be.pointe.bouffees:1);if(Math.random()>=s)continue;const i=Hv(n)/2,a=n.life+e.vie;t.push({x:n.x,y:n.y,vx:0,vy:0,elanX:(Math.random()-.5)*2*e.ecartX,elanY:(Math.random()-.5)*2*e.ecartY,derive:Be.derive,life:a,maxLife:a,r0:i,gonfle:Math.max(0,e.r1*(r/Be.eventail)*Math.max(e.col,lS(n))-i),a:em*(n.life/n.maxLife)*e.densite,fondu:Be.bascule.fondu*n.maxLife,avance:(Ul(n)-o)/Be.bascule.fondu,debut:o,mere:n.maxLife,glycine:n.glycine??0,bulle:!0})}l.smoke.push(...t)}function HG(e){return Math.min(1,(e.debut??Be.bascule.debut)+(e.avance??0)*Be.bascule.fondu+(e.maxLife-e.life)/Math.max(1,e.mere??e.maxLife))}function YG(e){return Q.pluie.coups.length?YE(e+(Q.largeur-l.width)/2):0}function XG(){if(te())return;const e=Be.flotte,t=l.smokeTimer*Math.PI*2/(e.rythme*60);for(const n of l.smoke){if(n.fil===void 0&&!n.bulle)continue;const o=Math.pow(n.bulle?HG(n):Ul(n),e.depart),r=YG(n.x),s=n.x/e.onde*Math.PI*2,i=.65*Math.sin(s+t)+.35*Math.sin(s*2.3-t*1.7+1.1);if(n.y+=e.ampleur*(1+Be.coup.agite*r)*i*o,n.x-=Be.coup.etire*r*o,n.bulle){const a=Wv(cS(n));n.x+=(n.elanX??0)*a,n.y+=(n.elanY??0)*a}}}function Hv(e){const t=e.large??Be.eventail,n=e.dePointe?Be.pointe.trait:Be.trait;return(n+(t-n)*Math.pow(Ul(e),Be.courbe))*lS(e)*(1-Be.bascule.amincit*(1-aS(e)))}function KG(e,t){const n=Be.bouffees.flou,o=e*(1+.4*n);return{rayon:t*(1+.6*n),arrets:[[0,o],[1-n,o*(1-.5*n)],[1,0]]}}function lS(e){const t=Be.perles,n=e.ne??0,o=n*2*Math.PI/t.ecart+t.irreg*1.8*Math.sin(n*.137+.6),r=Math.pow((1+Math.sin(o))/2,t.nette);return 1+t.ampleur*Math.pow(Ul(e),t.depart)*(2*r-1)}function ZG(e){const t=new Map;for(const o of e){if(o.fil===void 0)continue;const r=t.get(o.fil);r?r.push(o):t.set(o.fil,[o])}const n=[];for(const o of t.values()){if(o.length<2)continue;const r=o.slice().reverse(),s=[],i=[];for(let m=0;m<r.length;m++){const g=r[Math.max(0,m-1)],y=r[Math.min(r.length-1,m+1)];let b=y.x-g.x,M=y.y-g.y;const x=Math.hypot(b,M);x<1e-6?(b=-1,M=0):(b/=x,M/=x);const A=r[m],w=Hv(A)/2;s.push([A.x-M*w,A.y+b*w]),i.push([A.x+M*w,A.y-b*w])}const a=r[0],c=r[r.length-1],u=c.x-a.x,f=c.y-a.y,d=u*u+f*f,h=[];let p=0;for(const m of r){const g=d>1e-6?((m.x-a.x)*u+(m.y-a.y)*f)/d:0;p=Math.max(p,Math.min(1,g)),h.push({t:p,s:m})}n.push({bord:[...s,...i.reverse()],de:[a.x,a.y],a:[c.x,c.y],arrets:h})}return n}let Ft=Tt;function uS(e,t){const n=Ft;Ft=e;const o=t();return Ft=n,o}function lr(e,t){const n=e.tnS??1;if(n>=1&&!e.tnR)return t();const o=-(e.tnR??0),r=Dx(e),s=Bx(e),i=l.birdX-r,a=l.birdY-s,c=Math.cos(o),u=Math.sin(o),f=l.birdX,d=l.birdY,h=Ft;l.birdX=r+(i*c-a*u)/n,l.birdY=s+(i*u+a*c)/n,Ft=h/n;const p=t();return l.birdX=f,l.birdY=d,Ft=h,p}function fS(e){if(e.t==="bar"){const s=e.w??0,i=e.h??0;return b1(l.birdX,l.birdY,Ft,e.x-s/2,(e.y??0)-i/2,s,i)}if(e.t==="square"){const s=e.s??0;return b1(l.birdX,l.birdY,Ft,e.x-s/2,(e.y??0)-s/2,s,s)}const t=e.s??0,n=e.t==="diamond"?t*.6:t*.5,o=l.birdX-e.x,r=l.birdY-(e.y??0);return o*o+r*r<(Ft+n)*(Ft+n)}function dS(){const{birdX:e,birdY:t}=l,n=Ft*.7;return[[e,t],[e-Ft,t],[e+Ft,t],[e,t-Ft],[e,t+Ft],[e-n,t-n],[e+n,t-n],[e-n,t+n],[e+n,t+n]]}function Yv(e){const t=e.cy??0,n=e.half??0,o=e.gap??0,r=e.w??ge,s=t-n,i=t-o/2,a=t+o/2,c=t+n;for(const[u,f]of dS())if(Eg(u,f,e.x,s,e.x+r,s,e.x+r/2,i)||Eg(u,f,e.x,c,e.x+r,c,e.x+r/2,a))return!0;return!1}function ez(e){const t=W8(e);for(const[n,o]of dS())if(Eg(n,o,t[0],t[1],t[2],t[3],t[4],t[5]))return!0;return!1}function Xv(e){return nd(e,l.height).some(([t,n,o,r])=>b1(l.birdX,l.birdY,Ft,t,n,o-t,r-n))}function dw(e,t){const n=l.birdX-e.x,o=l.birdY-(e.y??0);return n*n+o*o<(Ft+t)*(Ft+t)}function tz(e,t){return b1(l.birdX,l.birdY,Ft,e.x-t,(e.y??0)-t,t*2,t*2)}function hS(e,t){const o=l.height;let r=46,s=o-46;for(const u of l.obs){if(u.dead||u.t!=="couloir"&&u.t!=="gate")continue;const f=u.w??ge;if(e+t<u.x||e-t>u.x+f)continue;const d=u.cy??0,h=u.gap??0;u.pan!=="bas"&&(r=Math.max(r,d-h/2+t)),u.pan!=="haut"&&(s=Math.min(s,d+h/2-t))}const i=u=>{let f=0;for(const d of l.obs){if(d.dead||d.t==="couloir"||d.t==="gate")continue;const h=d.y??d.cy;if(h===void 0)continue;const p=d.s??12;if(e+t<d.x-p||e-t>d.x+p)continue;const m=e-d.x,g=u-h,y=t+p-Math.sqrt(m*m+g*g);y>f&&(f=y)}return f};if(r>s)return(r+s)/2;let a=r+$e()*(s-r),c=i(a);for(let u=0;u<12&&c>0;u++){const f=r+$e()*(s-r),d=i(f);d<c&&(c=d,a=f)}return a}function nz(){Ni("ramassable");const e=l.width+22;l.relic={x:e,y:hS(e,13),s:13,bob:0,rot:0}}function oz(){Ni("ramassable");const e=l.width+22;l.braise={x:e,y:hS(e,11),s:11,bob:0,rot:0}}const Dy={taille:15,pousse:2.4};function rz(e){return e.bouLife!==void 0||!e.tnDeb&&!e.tnTouche&&!e.tnAff?!1:(e.s??0)*(e.tnS??1)<Dy.taille}function sz(e){if(!lr(e,()=>fS(e)))return;const t=e.x-l.birdX,n=(e.y??0)-l.birdY,o=Math.hypot(t,n)||.001,r=o>.001?t/o:1,s=o>.001?n/o:0,i=(e.s??0)*(e.tnS??1)*(e.t==="square"?.71:.5),a=Tt+i+1-o;a>0&&(e.x+=r*a,e.y=(e.y??0)+s*a),e.bouncy||ms(e),e.vx0=r*Dy.pousse,e.vy0=s*Dy.pousse,e.om=(e.om??0)+(Math.random()-.5)*.08}function iz(){if(l.svPhase==="none"){Px(l)||(l.svTimer--,l.svTimer<=0&&az());return}l.svT++,l.svPhase==="salve"&&l.svT>=mn.duree?(l.svPhase="repit",l.svT=0):l.svPhase==="repit"&&l.svT>=mn.repit&&(l.svPhase="none",l.svT=0,ed(l,"sv"))}function az(){l.svPhase="salve",l.svT=0,l.spawnTimer=0,oc(),am()}function cz(){return l.svPhase==="repit"}function lz(e){return Math.max(mn.intervalleMin,Math.round(e/mn.cadence))}function uz(){return Math.max(mn.mecheMin,LC(Xn(mn.pres,mn.loin)))}function fz(e){const t=e<mn.carrees,n=t?e/mn.carrees:(e-mn.carrees)/(1-mn.carrees),o=n<mn.gigognes?"gigogne":n<mn.gigognes+mn.muettes?"muette":"simple";return{carree:t,variante:o}}function dz(e,t,n,o,r=mn.ecartHaut){if(t===null||Math.abs(e-t)>=r)return e;const s=e>=t?1:-1,i=t+s*r;if(i>=n&&i<=o)return i;const a=t-s*r;return a>=n&&a<=o?a:Math.abs(n-t)>Math.abs(o-t)?n:o}function hz(){let e=-1/0,t=null;for(const n of l.obs)n.t!=="bomb"&&n.t!=="bombsq"||n.bouncy||n.x<=e||(e=n.x,t=n.y??null);return t}const hw={meche:uz,hauteur:(e,t)=>dz(e,hz(),t,l.height-t)};function pz(){Ni("decor");const{carree:e,variante:t}=fz($e());e?Eh(t,hw):Lh(t,hw)}function mz(){l.bouOn=!1,l.bouT=0,l.bouPh=0,tF()}function gz(){!l.live||l.injecting||(l.bouOn=!0,l.bouT=ee.dur,l.bouPh=0,l.bouOnde=0,l.bouPop=-1,l.bouChocs=[],l.bouTroph=[])}function pS(){Kx()&&gz()}function By(e){return e.s!==void 0?e.s*.5:e.w!==void 0?Math.max(e.w,e.h??0)*.5:8}function yz(e){return uS(ee.r,()=>lr(e,()=>e.t==="gate"?Yv(e):Xv(e)))}function mS(e){const t=e.w??ge,n=V(l.birdX,e.x,e.x+t),o=e.t==="couloir"?nd(e,l.height).map(([,i,,a])=>[i,a]):[[(e.cy??0)-(e.half??0),(e.cy??0)-(e.gap??0)/2],[(e.cy??0)+(e.gap??0)/2,(e.cy??0)+(e.half??0)]];let r=l.birdY,s=1/0;for(const[i,a]of o){if(a<=i)continue;const c=V(l.birdY,i,a),u=Math.abs(c-l.birdY);u<s&&(s=u,r=c)}return[n,r]}function Kv(e,t,n){l.progress+=e,l.souffle+=e,l.floats.push({x:t,y:n-8,t:`+${e}`,life:42,col:yB})}function bz(e){const[t,n]=mS(e);e.bouFis={t:0,y:n,seed:Math.random()*1e9|0},Fx(Math.atan2(n-l.birdY,t-l.birdX),.75),nf(t,n,Math.sign(t-l.birdX)||1,0,.35)}function xz(e,t){const n=e.w??ge,o=e.cy??0,r=e.gap??0,s=e.half??0,i=[{y0:o-s,y1:o-r/2},{y0:o+r/2,y1:o+s}];for(const a of i){const c=a.y1-a.y0;if(c<6)continue;const u=5+(Math.random()*3|0);for(let f=0;f<u;f++)t.push(ck(e.x+n*(.15+Math.random()*.7),a.y0+(f+.15+Math.random()*.7)*(c/u),n*(.25+Math.random()*.25)))}}function gS(e,t){const[n,o]=mS(e),r=t.length;e.t==="couloir"?Wg(e,t):xz(e,t);for(let i=r;i<t.length;i++){const a=t[i];a.bouLife=Math.min(ee.debLife,Math.max(20,l.bouT-12)),a.bouChaud=1,l.bouOn||(a.inerte=!0),X3(a.x,a.y??0),X3(a.x,a.y??0)}e.dead=!0,delete e.bouFis;const s=Math.sign(n-l.birdX)||1;nf(n,o,s,0,1),Fx(Math.atan2(o-l.birdY,n-l.birdX),1),Ix(n,o,ee.trophMur),Kv(ee.ptsMur,n,o)}function vz(e,t,n,o){e.ar&&!e.tnFree&&(e.tnFree=!0),e.bouncy||ms(e),e.tnTouche=1,e.vx0=t*ee.push,e.vy0=n*ee.push,e.om=(e.om??0)+(Math.random()-.5)*.06,e.x+=t*o,e.y=(e.y??0)+n*o;const r=l.birdX+t*ee.r,s=l.birdY+n*ee.r,i=!e.bouCompte&&e.bouLife===void 0;Fx(Math.atan2(n,t),i?.6:.25),nf(r,s,t,n,i?.55:.15),i&&(e.bouCompte=!0,Ix(r,s,ee.trophObjet),Kv(ee.ptsObjet,r,s))}function Mz(){const e=[];for(const t of l.obs){if(t.dead||t.inerte||ps(t)||Sr(t)||t.t==="heart")continue;if(t.t==="couloir"||t.t==="gate"){!t.bouFis&&yz(t)&&bz(t);continue}const n=t.x-l.birdX,o=(t.y??0)-l.birdY,r=Math.hypot(n,o)||.001,s=ee.r+By(t);r>=s||vz(t,n/r,o/r,s-r)}for(const t of e)l.obs.push(t)}function wz(e){return e.t!=="heart"&&e.t!=="dislo"&&e.t!=="bcercle"&&e.t!=="betoile"&&e.t!=="mote"}function Az(){const e=KR().length,t=Math.min(ee.popRMax,ee.popR0+ee.popParTroph*e),n=[];for(const o of l.obs){if(o.dead||o.inerte||ps(o)||Sr(o)||!wz(o))continue;if(o.t==="couloir"||o.t==="gate"){uS(t,()=>lr(o,()=>o.t==="gate"?Yv(o):Xv(o)))&&gS(o,n);continue}const r=o.x-l.birdX,s=(o.y??0)-l.birdY,i=Math.hypot(r,s)||.001;if(i>=t+By(o))continue;if(i<t*ee.popDetruit){o.dead=!0,nf(o.x,o.y??0,r/i,s/i,.5),o.bouLife===void 0&&!o.bouCompte&&(Ix(o.x,o.y??0,ee.trophObjet),Kv(ee.ptsObjet,o.x,o.y??0));continue}o.ar&&!o.tnFree&&(o.tnFree=!0),o.bouncy||ms(o),o.tnTouche=1;const a=1-i/(t+By(o));o.vx0=r/i*ee.push*(.8+.9*a),o.vy0=s/i*ee.push*(.8+.9*a)}for(const o of n)l.obs.push(o);l.invulnTimer=Math.max(l.invulnTimer,ee.popRepit),qx(1);for(let o=0;o<8;o++){const r=o/8*6.2832+Math.random()*.5;nf(l.birdX+Math.cos(r)*ee.r,l.birdY+Math.sin(r)*ee.r,Math.cos(r),Math.sin(r),.6+Math.min(.4,e/ee.trophMax))}l.bouPop=0,l.bouPopX=l.birdX,l.bouPopY=l.birdY,l.bouPopR=t}function Cz(){l.bouOn&&(l.injecting?(l.bouOn=!1,l.bouT=0,qx(.4)):(l.bouPh+=ee.swaySpeed,l.bouT--,l.wipeGauge=Math.max(0,l.bouT/ee.dur),Mz(),l.bouT<=0&&(l.bouOn=!1,Az())));const e=[];for(const t of l.obs)!t.bouFis||t.dead||++t.bouFis.t>=ee.fisDur&&gS(t,e);for(const t of e)l.obs.push(t);for(const t of l.obs)t.bouChaud!==void 0&&t.bouChaud>0&&(t.bouChaud=Math.max(0,t.bouChaud-1/45)),!(t.bouLife===void 0||t.dead)&&(t.bouLife--,t.bouLife<=20&&t.s!==void 0&&(t.s*=.9),t.bouLife<=0&&(t.dead=!0));eF()}function kz(){l.slowWave=Qt.dur,l.slowGraine=Math.random()}function Nl(e){const t=Math.min(1,Math.max(0,e));return t*t*(3-2*t)}function z1(e,t,n){const{meandre:o,meandre2:r,meandre2T:s,rive:i}=Qt,a=l.height,c=Nl(e/i)*Nl((a-e)/i),u=2*Math.PI/l.width,f=l.slowGraine*2*Math.PI;return c*(o*Math.sin(u*t+f)+r*Math.sin(2*u*t+2*Math.PI*n/s+f*2.3))}function yS(e){const{veines:t,veineL:n}=Qt,o=(l.slowGraine-.5)*.08,r=e/l.height-o;let s=0;for(const i of t){const a=(r-i)/n;s+=Math.exp(-a*a)}return Math.min(1,s)}function bS(){return Qt.dur-l.slowWave}const Lz=new Set(["mote","dislo","bcercle","betoile","batt"]);function xS(e,t,n,o){return Nl((l.width-e)/n)*Nl(t/o)}function Ez(){const e=l.height,t=[],n=[];for(const o of l.obs)if(!(o.dead||o.libre||Lz.has(o.t)))if(o.t==="couloir"){let r=0,s=e;for(const c of Cs(o,e))c.cote==="haut"?r=c.rect[3]:s=c.rect[1];const i=o.x+(o.w??ge),a=xS(o.x,i,Qt.ecluseAmont,Qt.ecluseAval);t.push({x0:o.x,x1:i,lo:r,hi:s,force:a})}else if(o.t==="gate"){const r=o.w??ge,s=o.cy??0,i=(o.gap??0)/2,c=((o.half??0)-i)/2,u=o.x+r/2,f=pw(o.x,o.x+r,c);n.push({cx:u,cy:s-i-c,hw:r/2,hh:c,force:f}),n.push({cx:u,cy:s+i+c,hw:r/2,hh:c,force:f})}else{const[r,s,i,a]=wa(o),c=(a-s)/2;n.push({cx:(r+i)/2,cy:(s+a)/2,hw:(i-r)/2,hh:c,force:pw(r,i,c)})}return{ecluses:t,cailloux:n}}function pw(e,t,n){const o=n+Qt.caillouPad;return xS(e,t,o*Qt.caillouAmont,o*Qt.caillouAval)}function Ry(e,t,n,o,r){return e<t?Nl(1-(t-e)/o):e>n?Nl(1-(e-n)/r):1}function Fy(e,t,n){const o=Qt;let r=e,s=1,i=1;for(const c of n.cailloux){const u=c.hh+o.caillouPad,f=c.force*Ry(t,c.cx-c.hw,c.cx+c.hw,u*o.caillouAmont,u*o.caillouAval);if(f<=0)continue;const d=r-c.cy,h=u*u/4;r=c.cy+d*Math.sqrt(1+u*u*f/(d*d+h)),s*=1+o.caillouAcc*f*Math.exp(-(d*d)/(u*u))}const a=n.ecluses.map(c=>({e:c,k:c.force*Ry(t,c.x0,c.x1,o.ecluseAmont,o.ecluseAval)})).filter(c=>c.k>0).sort((c,u)=>c.k-u.k);for(const{e:c,k:u}of a){const f=c.hi-c.lo,d=Math.max(0,c.lo-o.capte*f),h=Math.min(l.height,c.hi+o.capte*f),p=c.lo+o.marge,m=c.hi-o.marge;let g,y;r<d?(y=d>0?p/d:1,g=r*y):r>h?(y=h<l.height?(l.height-m)/(l.height-h):1,g=m+(r-h)*y):(y=(m-p)/(h-d),g=p+(r-d)*y),r+=u*(g-r),i*=1-u+u*y}return{y:r,vite:Math.min(o.viteMax,s),serre:i,voile:Zv(t,r,n)}}function Sz(e,t,n){const o=(e+t)/n-t,r=Math.min(o,Qt.fuiteMax*Math.max(t,e));return{u:r,tasse:e+t>0?(o+t)/(r+t):1}}function Zv(e,t,n){const o=Qt;let r=1;for(const s of n.ecluses)t>=s.lo&&t<=s.hi||(r*=1-Ry(e,s.x0,s.x1,o.voileAmont,o.voileAval));for(const s of n.cailloux)if(Math.abs(e-s.cx)<s.hw&&Math.abs(t-s.cy)<s.hh)return 0;return r}function vS(e,t,n){const{lumBord:o,lumVeine:r,scint:s,scintT:i}=Qt,a=i[0]+(i[1]-i[0])*(t*7.13%1);return(o+(r-o)*e)*(1+s*Math.sin(2*Math.PI*(n/a+t)))}function Pz(e){const{dur:t,rStart:n,rEnd:o,fillFrac:r}=Qt,s=1-e/t,i=Math.min(1,s/r),a=1-(1-i)*(1-i);return n+(o-n)*a}function Tz(e){const{seedRate:t,moteMax:n,seedSpeed:o}=Qt,r=Pz(l.slowWave),s=Math.round(t*(r/100));for(let i=0;i<s;i++){if(l.slowMotes.length>=n)return;const a=Math.random()*6.283,c=r*(.88+Math.random()*.24),u=l.birdX+Math.cos(a)*c,f=l.birdY+Math.sin(a)*c;if(u<0||u>l.width||f<0||f>l.height)continue;const d=o*(.4+Math.random()*.9),h=bS();let p=f;for(let b=0;b<3;b++)p=f-z1(p,u,h);p=Math.min(l.height,Math.max(0,p));const m=Math.random(),g=p+z1(p,u,h),y=Fy(g,u,e);l.slowMotes.push({x:u,y:f+y.y-g,hx:u,hy:y.y,vx:Math.cos(a)*d,vy:Math.sin(a)*d,fade:0,ligne:p,ph:m,lum:vS(yS(p),m,h)*Zv(u,f+y.y-g,e)})}}function Dz(e,t){const{caillouPousse:n,caillouPousseR:o}=Qt;for(const r of t.cailloux){const s=Math.max(r.hw,r.hh)+o,i=e.x-r.cx;if(i>s||i<-s)continue;const a=e.y-r.cy,c=i*i+a*a;if(c>=s*s||c<.01)continue;const u=Math.sqrt(c),f=(1-u/s)*n*r.force;let d=e.hx-r.cx,h=e.hy-r.cy,p=Math.hypot(d,h);p<.01&&(d=i,h=a,p=u),e.vx+=d/p*f,e.vy+=h/p*f}}function Bz(e,t){const{fadeIn:n,fadeOut:o,pushR:r,pushForce:s,spring:i,damp:a,contre:c,lent:u,vif:f}=Qt,d=r*r,h=e?c*l.currentSpeed*l.slowMul:0,p=e?l.currentSpeed*l.slowMul:0,m=bS();for(const g of l.slowMotes){g.fade=e?Math.min(1,g.fade+n):g.fade-o;const y=yS(g.ligne),b=Fy(g.ligne+z1(g.ligne,g.hx,m),g.hx,t),M=Sz(h*(u+(f-u)*y)*b.vite,p,b.serre),x=M.u;let A=g.hx+x,w=g.x+x;const C=A>l.width;C&&(A-=l.width,w-=l.width);const L=Fy(g.ligne+z1(g.ligne,A,m),A,t).y-g.hy,T=C?L:Math.max(-2,Math.min(Qt.glisse,L));g.y+=T,g.x=w,g.hx=A,g.hy+=T,g.lum=vS(y,g.ph,m)/M.tasse;const P=g.x-l.birdX,S=g.y-l.birdY,$=P*P+S*S;if(e&&$<d&&$>.01){const F=Math.sqrt($),R=(1-F/r)*s;g.vx+=P/F*R,g.vy+=S/F*R}e&&Dz(g,t),g.vx+=(g.hx-g.x)*i,g.vy+=(g.hy-g.y)*i,g.vx*=a,g.vy*=a,g.x+=g.vx,g.y+=g.vy}for(const g of l.slowMotes)g.lum*=Zv(g.x,g.y,t);l.slowMotes=l.slowMotes.filter(g=>g.fade>0)}function Rz(){const e=l.slowWave>0;if(!e&&l.slowMotes.length===0)return;const t=Ez();e&&(Tz(t),l.slowWave--),Bz(e,t)}const MS=Math.PI/180;function No(e,t=0,n=1){return e<t?t:e>n?n:e}function mw(e){const t=No(e);return t*t*(3-2*t)}function km(e=Xe.portee){const{tn:t}=l;if(!t||l.tnPhase!=="active"||l.apercu)return 0;const n=Ht(),o=Math.hypot(t.x-l.birdX,t.y-l.birdY),r=e*l.width;return No(1-(o-n)/Math.max(1,r-n))*t.fade}function Fz(e){return Xe.loin*Math.pow(Xe.pres/Xe.loin,No(e))}function wS(){if(l.apercu)return 0;if(l.tnPhase==="warn")return Xe.pressent*Math.min(1,l.tnWarn/wh);const{tn:e}=l;return l.tnPhase!=="active"||!e?0:e.fade*(Xe.pressent+(1-Xe.pressent)*km())}function AS(e=!1){return e?wS():l.peur.effroi}function $z(e,t,n=!1){const o=AS(n);if(o<=.01)return[e,t];const{tn:r}=l,s=r?r.x:l.width+Ht()+40,i=r?r.y:l.height*.5,a=s-l.birdX,c=i-l.birdY,u=Math.hypot(a,c)||1;return CS(e,t,a/u,c/u,o)}function CS(e,t,n,o,r){const s=Math.min(1,r*2.5);return[e+(n-e)*s,t+(o-t)*s]}const P0=["Non","!"],V1=.3,kS=5,LS=3.5,ES=bx,gr=3,gw=56,yw=20;function $y(e,t,n,o){return e*(t+n+o*V1)+Math.max(0,e-1)*2*o*V1}function Iz(e,t,n,o){const r=[];let s=0;for(let i=0;i<e;i++)r.push({x:s,i:0},{x:s+t+o*V1,i:1}),s+=t+n+3*o*V1;return r}function SS(e,t,n){return Math.min(t/2/Math.max(.001,Math.abs(Math.cos(e))),n/2/Math.max(.001,Math.abs(Math.sin(e))))}function bw(e){if(Math.cos(e)<-.9)return!1;const t=ES+SS(e,gw,yw)+Xe.elan,n=l.birdX+Math.cos(e)*t,o=l.birdY+Math.sin(e)*t,r=gr+gw/2,s=gr+yw/2;return n>r&&n<l.width-r&&o>s&&o<l.height-s}function qz(e,t=Math.random){const{tn:n,peur:o}=l;if(!n)return;const r=o.nees++,s=Math.atan2(l.birdY-n.y,l.birdX-n.x),i=(r*.618034+.5)%1-.5,a=s+i*Xe.eventail*MS;let c=a;if(!bw(c)){const u=i<0?-1:1;for(let f=1;f<=12;f++){const d=a+(f%2?1:-1)*Math.ceil(f/2)*.35*u;if(Math.cos(d-s)>-.35&&bw(d)){c=d;break}}}o.bulles.push({age:0,k:r,x:l.birdX,y:l.birdY,p:e,a:c,loin:.75+.5*t(),penche:(t()-.5)*2})}function _z(e=Math.random){const{peur:t}=l;t.effroi+=(wS()-t.effroi)*.15,t.effroi<.004&&(t.effroi=0);const n=km();if(n>0?(t.crie?t.charge=Math.min(2,t.charge+1/Fz(n)):(t.crie=!0,t.charge=1),t.charge>=1&&(t.charge-=1,t.bulles.length<Xe.maxi&&qz(n,e))):(t.crie=!1,t.charge=0,l.tnPhase==="none"&&(t.nees=0)),t.bulles.length!==0){for(const o of t.bulles)o.age++;t.bulles=t.bulles.filter(o=>o.age<Xe.duree)}}function Oz(e,t,n,o){const r=No(e.age/Xe.duree),s=1+Xe.grossit*e.p,i=Xe.corps*s,a=t*s+2*kS,c=i+2*LS,u=1-Math.pow(1-r,3),f=mw(e.age/5),d=ES+SS(e.a,a,c)*f+Xe.elan*e.loin*u;return{x:No(e.x+Math.cos(e.a)*d,gr+a/2,n-gr-a/2),y:No(e.y+Math.sin(e.a)*d,gr+c/2,o-gr-c/2),l:a,h:c,corps:i,echelle:f*(1+Xe.rebond*Math.sin(Math.PI*No(e.age/11))),rot:e.penche*Xe.penche*MS*(.5+.5*u),encre:Math.min(1,e.age/2)*(1-mw((r-.6)/.4))}}function Uz(e){return e<=0?0:e<.34?1:e<.67?2:3}function PS(e,t,n,o){const r=Xe.corps+2*LS,s=t-18-r<gr,i=e+12+n>o-gr;return{x:No(i?e-12-n/2:e+12+n/2,gr+n/2,o-gr-n/2),y:s?t+18+r/2:t-18-r/2,h:r,tx:e+(i?-4:4),ty:t}}const Nz=kS;function Qz(e,t,n,o){const r=Math.hypot(n,o);if(r<1)return null;const s=n/r,i=o/r,a=Math.abs(i)*(e/2)>Math.abs(s)*(t/2),c=a?t/2/Math.abs(i):e/2/Math.abs(s),u=No(r-c-5,0,7);if(u<1.5)return null;const f=a?No(s*c,-e/2+8,e/2-8):s*c,d=a?i*c:No(i*c,-t/2+6,t/2-6);return{bx:f,by:d,ex:a?3.5:0,ey:a?0:3,px:f+s*u,py:d+i*u,rx:a?0:0-Math.sign(s),ry:a?0-Math.sign(i):0}}function Af(e,t=0,n=1){return e<t?t:e>n?n:e}function U2(e){const t=Af(e);return t*t*(3-2*t)}function jz(){return l.injecting||l.dlLock?0:km(Ot.portee)}function Gz(e){return Ot.videLoin*Math.pow(Ot.videPres/Ot.videLoin,Af(e))}function zz(e){return Ot.cadLoin*Math.pow(Ot.cadPres/Ot.cadLoin,Af(e))}function Vz(e,t){const{tn:n,avale:o}=l;if(!n)return;const r=Math.hypot(l.birdX-n.x,l.birdY-n.y);o.chiffres.push({age:0,v:o.dette,q:e,hx:n.x,hy:n.y,r0:Math.max(Ht()*1.5,r-bx),a0:Math.atan2(l.birdY-n.y,l.birdX-n.x)+(t()-.5)*.35}),o.dette=0}function Jz(){return Math.floor(Ot.plafond*l.avale.entree)}function Wz(e=!1,t=Math.random){const{avale:n}=l;l.tnPhase==="none"&&(n.entree=0,n.perdu=0);const o=jz();o>0&&n.entree===0&&(n.entree=l.souffle);const r=Jz(),s=o>0&&l.souffle>0&&n.perdu<r;if(s){const a=Math.floor(l.souffle),c=Math.max(l.souffle-n.entree/Gz(o),a-(r-n.perdu));l.souffle=Math.max(0,c);const u=a-Math.floor(l.souffle);n.dette+=u,n.perdu+=u,u>0&&(n.rougit=Ot.rougit),n.aspire?n.charge=Math.min(2,n.charge+1/zz(o)):(n.aspire=!0,n.charge=1)}else n.aspire=!1,n.charge=0,n.rougit>0&&n.rougit--;if(n.dette>0&&(n.charge>=1||!s)&&(e||!l.tn?n.dette=0:n.chiffres.length<Ot.maxi&&(n.charge=Math.max(0,n.charge-1),Vz(o,t))),n.chiffres.length===0)return;const{tn:i}=l;for(const a of n.chiffres)a.age++,i&&(a.hx=i.x,a.hy=i.y);n.chiffres=n.chiffres.filter(a=>a.age<Ot.chute)}function Hz(e){const t=Af(e.age/Ot.chute),n=Ht()*cn.dessin*.7,o=Ot.arrache*Math.sin(Math.PI*Math.min(1,t/.35))*(1-t),r=Math.pow(t,2.2),s=n+(e.r0-n)*(1-r)+o,i=e.a0+Ot.tours*2*Math.PI*Math.pow(r,1.2),a=U2(e.age/5)*(1+.3*Math.sin(Math.PI*Af(e.age/11)));let c=e.hx+Math.cos(i)*s,u=e.hy+Math.sin(i)*s;const f=c-l.birdX,d=u-l.birdY,h=Math.hypot(f,d),p=bx+6;if(h<p){const m=p/Math.max(.001,h);c=l.birdX+f*m,u=l.birdY+d*m}return{x:c,y:u,corps:Ot.corps*(1+Ot.grossit*e.q),echelle:a*(1-.85*U2((t-.5)/.5)),rot:.7*(i-e.a0),encre:1-U2((t-.82)/.18)}}function TS(e){return`−${e}`}function Yz(e){const{avale:t}=l;if(l.apercu||!l.tn||t.perdu<=0)return null;const o=l.birdY-18-e<3?l.birdY+18+e+12:l.birdY+20;return{x:l.birdX,y:Math.min(l.height-Ot.corps,o),texte:TS(t.perdu)}}function eM(e,t=0,n=1){return e<t?t:e>n?n:e}function DS(){return Ht()*cn.dessin*1.3}function Xz(){const{tn:e}=l;if(!e||l.tnPhase!=="active"||l.apercu)return 0;const t=Math.hypot(e.x-l.birdX,e.y-l.birdY),n=DS()+zn.plein,o=Math.max(n+1,zn.portee*Ht());return Math.pow(eM(1-(t-n)/(o-n)),zn.monte)*e.fade}function Kz(e){const t=l.happe;t.age++;const n=Xz(),o=n>t.e,r=o?zn.tension:zn.retour;if(e)t.e+=(n-t.e)*Math.min(1,3/r),t.ev=0;else{const s=2*Math.PI/Math.max(4,r*1.2),i=o?2*s:2*s*(1-zn.rebond)**1.4;t.ev+=s*s*(n-t.e)-i*t.ev,t.e+=t.ev}t.e=eM(t.e,-.3,1.2),n===0&&Math.abs(t.e)<.001&&Math.abs(t.ev)<.001&&(t.e=0,t.ev=0)}const Zz=-3;function eV(e){const{ux:t,uy:n,e:o,d:r,bord:s,age:i,reduit:a}=e,c=-n,u=t,f=Math.max(0,o);return([d,h],p=1)=>{const m=d-Zz,g=h,y=Math.hypot(m,g)||.001,b=p*Math.pow(Math.max(0,(m*t+g*n)/y),zn.partie)*Math.min(1,y/8);let M=o*zn.longueur*b;if(M>0){const w=Math.max(0,r-s-zn.marge-(d*t+h*n));M=w*(1-Math.exp(-M/Math.max(.1,w)))}let A=-(m*c+g*u)*zn.pince*f*b*(.4+.6*eM(M/10));return A-=zn.courbe*M*M/28,a||(A+=zn.onde*f*b*2.2*Math.sin(M*.45-i*.32)),[d+t*M+c*A,h+n*M+u*A]}}function tV(e,t){const{tn:n}=l,o=l.happe;if(!n||l.apercu||Math.abs(o.e)<.002)return null;const r=n.x-l.birdX,s=n.y-l.birdY,i=Math.hypot(r,s);if(i<.001)return null;const a=Math.cos(-e),c=Math.sin(-e);return eV({ux:(r*a-s*c)/i,uy:(r*c+s*a)/i,e:o.e,d:i,bord:DS(),age:o.age,reduit:t})}const nV=9;function oV(){l.serieAge=0,tq()}function rV(){l.smoke.push({x:l.birdX-nV,y:l.birdY,vx:-1.6,vy:0,life:Te.vie,maxLife:Te.vie,r0:Te.taille,a:Te.encre,derive:Te.emporte,gonfle:Te.taille*Te.gonfle,porte:!0})}function sV(){const e=l.serieAge;e<0||(e%u2.ecart===0&&rV(),l.serieAge=e+1>(u2.bouffees-1)*u2.ecart?-1:e+1)}function iV(e){const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}function aV(e){const t=(e%sn.cadence+sn.cadence)%sn.cadence/sn.cadence,n=(o,r)=>{const s=(t-o)/r;return s>0&&s<1?Math.sin(Math.PI*s):0};return Math.max(.55*n(0,.12),n(.14,.18))}function cV(e){return 1+sn.ampleur*aV(e)}const xw=8;function lV(e){const t=[];for(const n of[0,sn.anneau*sn.second]){const o=(e-n)/sn.anneau;if(o<0||o>=1)continue;const r=1-(1-o)*(1-o);t.push({r:xw+(sn.rayon-xw)*r,encre:sn.encre*(1-iV(o)),trait:sn.trait*(1-.6*o)})}return t}const uV=Math.ceil(sn.anneau*(1+sn.second));function BS(e){const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}const vw=8;function fV(e){const t=e/Wn.anneau;if(t<0||t>=1)return null;const n=1-(1-t)*(1-t);return{r:vw+(Wn.rayon-vw)*n,encre:Wn.encre*(1-BS(t)),trait:Wn.trait*(1-.6*t)}}function dV(e){return e<0||e>=Wn.rentre?null:BS(e/Wn.rentre)}function hV(e){return e>=Wn.yeuxApres&&e<Wn.yeuxApres+Wn.yeux}const pV=Math.max(Wn.anneau,uV,Wn.rentre,Wn.yeuxApres+Wn.yeux);function N2(e){const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}function RS(e){const{elan:t,gonfle:n,hauteur:o,duree:r,poids:s,balance:i,vaEtVient:a,incline:c,taille:u,encre:f,fondu:d}=f1;if(e<t){const g=N2(e/t);return{dx:0,dy:-1.5*g,rot:0,s:1+n*g,a:1}}const h=(e-t)/r;if(h>=1)return null;const p=Math.sqrt(h),m=2*Math.PI*a*h;return{dx:i*Math.sin(m)*p,dy:-1.5+o*Math.pow(h,1+s),rot:c*Math.PI/180*Math.cos(m)*p,s:1+n+(u-1-n)*N2(h),a:f*(h<d?1:1-N2((h-d)/(1-d)))}}function mV(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function gV(){if(mV())return;const e=D("tawLives")?.querySelectorAll(".heart");if(!e)return;const t=e.length-l.lives-1,n=e[t],o=n?.getBoundingClientRect();if(!o||!(o.width>0))return;const r=n?.classList.contains("rare")===!0;l.coeursPerdus.push({x:o.left,y:o.top,age:0,glisse:0,...r?{rare:r}:{}})}const Bc=[];function yV(){const e=document.createElement("span");e.className="g-lives coeur-perdu",e.setAttribute("aria-hidden","true");const t=document.createElement("span");return t.className="heart on",e.appendChild(t),document.body.appendChild(e),e}function FS(){const e=l.coeursPerdus;for(;Bc.length>e.length;)Bc.shift()?.remove();for(;Bc.length<e.length;)Bc.push(yV());e.forEach((t,n)=>{const o=RS(t.age),r=Bc[n];!o||!r||(r.firstElementChild?.classList.toggle("rare",t.rare===!0),r.style.left=`${t.x}px`,r.style.top=`${t.y}px`,r.style.opacity=o.a.toFixed(3),r.style.transform=`translate(${(o.dx-t.glisse).toFixed(2)}px, ${o.dy.toFixed(2)}px) rotate(${o.rot.toFixed(4)}rad) scale(${o.s.toFixed(3)})`)})}function bV(){if(l.coeursPerdus.length){const e=l.currentSpeed*l.slowMul*l.tnScroll;for(const t of l.coeursPerdus)t.age++,t.age>f1.elan&&(t.glisse+=f1.derive*e);l.coeursPerdus=l.coeursPerdus.filter(t=>RS(t.age)!==null)}(Bc.length||l.coeursPerdus.length)&&FS()}function tM(){l.coeursPerdus=[],FS(),zF()}const xV=8;function $S(e,t,n,o,r,s){const i=o.slice();for(let h=i.length-1;h>0;h--){const p=Math.floor(s()*(h+1)),m=i[h];i[h]=i[p],i[p]=m}const a=new Int32Array(t*n).fill(-1),c=h=>a[h]===-1&&(e[h*4+3]??0)>xV,u=[],f=[];for(const h of i){if(a[h]!==-1)continue;const p=r.petite+Math.pow(s(),1.6)*Math.max(0,r.grande-r.petite),m=h%t,g=Math.floor(h/t),y=u.length,b=[];let M=!1;if(r.forme==="rond"){const x=p/2,A=x*x;for(let w=Math.max(0,Math.floor(g-x));w<=Math.min(n-1,Math.ceil(g+x));w++)for(let C=Math.max(0,Math.floor(m-x));C<=Math.min(t-1,Math.ceil(m+x));C++){const E=w*t+C;(C-m)**2+(w-g)**2>A||!c(E)||(a[E]=y,b.push(E))}}else{M=s()<(r.long??.6);const x=Math.max(1,Math.round(M?p*.45:p*.75)),A=Math.max(1,Math.round(M?p:p*.75)),w=m-Math.floor(x/2),C=g-Math.floor(A/2);for(let E=Math.max(0,C);E<Math.min(n,C+A);E++)for(let L=Math.max(0,w);L<Math.min(t,w+x);L++){const T=E*t+L;c(T)&&(a[T]=y,b.push(T))}}u.push(b),f.push(M)}const d=u.map((h,p)=>{let m=0,g=0,y=1/0,b=1/0,M=-1/0,x=-1/0;for(const L of h){const T=L%t,P=Math.floor(L/t);m+=T,g+=P,T<y&&(y=T),P<b&&(b=P),T>M&&(M=T),P>x&&(x=P)}const A=h.length||1,w=m/A+.5,C=g/A+.5;let E=0;for(const L of h){const T=Math.hypot(L%t+.5-w,Math.floor(L/t)+.5-C);T>E&&(E=T)}return{pixels:h,cx:w,cy:C,rayon:E+.5,x0:y,y0:b,x1:M,y1:x,long:f[p]??!1}});return{proprio:a,morceaux:d}}function vV(e,t){let n=0,o=1/0;return t.forEach((r,s)=>{const i=Math.abs(e-(r.haut+r.bas)/2);i<o&&(o=i,n=s)}),n}const MV=2;function IS(e,t=1024){const n=MV,o=Math.max(t,...e.map(c=>c.x1-c.x0+1+2*n)),r=[];let s=n,i=n,a=0;for(const c of e){const u=c.x1-c.x0+1,f=c.y1-c.y0+1;s+u+n>o&&(s=n,i+=a+n,a=0),r.push({x:s,y:i}),s+=u+n,a=Math.max(a,f)}return{places:r,l:o,h:i+a+n}}function wV(e,t,n,o,r){const s=new Uint8ClampedArray(o.l*o.h*4);return n.forEach((i,a)=>{const c=o.places[a];if(!c)return;const u=r?.(a);for(const f of i.pixels){const d=((c.y+Math.floor(f/t)-i.y0)*o.l+(c.x+f%t-i.x0))*4,h=f*4;s[d]=u?u[0]:e[h]??0,s[d+1]=u?u[1]:e[h+1]??0,s[d+2]=u?u[2]:e[h+2]??0,s[d+3]=e[h+3]??0}}),s}function Iy(e,t,n,o,r){const s=document.createElement("canvas");s.width=o.l,s.height=o.h;const i=s.getContext("2d");if(!i)return null;const a=i.createImageData(o.l,o.h);return a.data.set(wV(e,t,n,o,r)),i.putImageData(a,0,0),s}function qS(e,t,n,o){const r=document.createElement("canvas"),s=o.droite-o.gauche+1,i=o.bas-o.haut+1;r.width=s,r.height=i;const a=r.getContext("2d");if(!a)return null;const c=a.createImageData(s,i),u=f=>((Math.floor(f/t)-o.haut)*s+(f%t-o.gauche))*4;for(const f of n){const d=u(f),h=f*4;c.data[d]=e[h]??0,c.data[d+1]=e[h+1]??0,c.data[d+2]=e[h+2]??0,c.data[d+3]=e[h+3]??0}return a.putImageData(c,0,0),{cv:r,x:o.gauche,y:o.haut,retirer(f){for(const d of f.pixels)c.data[u(d)+3]=0;a.putImageData(c,0,0,f.x0-o.gauche,f.y0-o.haut,f.x1-f.x0+1,f.y1-f.y0+1)}}}const qh=(e,t=0,n=1)=>Math.min(n,Math.max(t,e));function AV(e,t){const n=t-e.depart;if(n<0||n>e.vie)return null;const o=n/e.vie,r=n/1e3,s=e.vitesse*(r-We.lancer*(1-Math.exp(-r/We.lancer))),i=1-Math.exp(-r/.12),a=1-Math.exp(-r/.25),c=2*Math.PI*e.rythme*r+e.phase,u=qh(1-o/We.encre);return{x:e.x+e.ex*i+e.balance*a*(Math.sin(c)-Math.sin(e.phase)),y:e.y+e.ey*i-s,s:1+.12*o,encre:u*u*(3-2*u),cerne:Math.min(qh(o/.14),qh((1-o)/.45))}}function _S(e){return e*We.ecart}function CV(e){return _S(Math.max(0,e-1))+We.effrite+We.vie[1]}const kV={cote:40,haut:220,bas:20};function Q2(e){const t=document.createElement("span");t.style.color=`var(${e})`,t.style.display="none",document.body.appendChild(t);const n=getComputedStyle(t).color;return t.remove(),n}const J1=new Set;function LV(){for(const e of J1)e.boucle.stop(),e.cv.remove();J1.clear()}function EV(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function OS(e,t,n){if(EV())return!1;const o=QL(e,kV);if(!o)return!1;const{c:r,dpr:s,cw:i,lu:a,xs:c,ys:u}=o,f=[];for(let P=0;P<c.length;P++)f.push(u[P]*i+c[P]);const{morceaux:d}=$S(a,i,o.ch,f,{forme:"rond",petite:We.petite*s,grande:We.grande*s},Math.random),h=qS(a,i,f,o);if(!h||!d.length)return!1;const p=IS(d),m=Iy(a,i,d,p);if(!m)return!1;const g=[];d.forEach((P,S)=>{const $=P.cx/s,F=P.cy/s,R=vV(P.cy,o.lignes),I=o.lignes[R],B=I?(I.haut+I.bas)/2/s:F,O=(o.gauche+o.droite)/2/s,U=Math.atan2(F-B,$-O)+(Math.random()-.5)*.8,J=We.eclat[0]+Math.random()*(We.eclat[1]-We.eclat[0]),G=Math.max(1.2,2*P.rayon/s),Y=qh((G-We.petite)/Math.max(.5,We.grande-We.petite));g.push({b:{x:$,y:F,d:G,depart:_S(R)+Math.random()*We.effrite,vie:We.vie[0]+Math.random()*(We.vie[1]-We.vie[0]),ex:Math.cos(U)*J,ey:Math.sin(U)*J,vitesse:We.montee*(.7+.6*Y)*(.85+.3*Math.random()),balance:We.balance*(.5+.5*Y)*(.7+.6*Math.random()),rythme:We.rythme*(.8+.4*Math.random()),phase:Math.random()*Math.PI*2},m:P,place:p.places[S]??{x:0,y:0},faux:t==="meles"&&Math.random()<.5,parti:!1})});const y=P=>P.pixels.length<s*s,b=yn(Q2("--muted"),We.cerne.gris),M=yn(Q2("--bad"),We.cerne.faux),x=Q2("--surface"),A=yn(x,We.reflet),w=yn(x,0),C=CV(o.lignes.length);let E=0;const L=()=>{r.setTransform(1,0,0,1,0,0),r.clearRect(0,0,i,o.ch),r.drawImage(h.cv,h.x,h.y),r.setTransform(s,0,0,s,0,0);for(const{b:P,m:S,place:$,faux:F}of g){const R=AV(P,E);if(!R)continue;const I=P.d*R.s/2;if(R.encre>0){r.globalAlpha=R.encre;const J=S.x1-S.x0+1,G=S.y1-S.y0+1,Y=J/s*R.s,X=G/s*R.s;r.drawImage(m,$.x,$.y,J,G,R.x+(S.x0/s-P.x)*R.s,R.y+(S.y0/s-P.y)*R.s,Y,X)}if(y(S)||R.cerne<=0)continue;r.globalAlpha=.9*R.cerne;const B=R.x-.36*I,O=R.y-.4*I,U=r.createRadialGradient(B,O,0,B,O,I*.6);U.addColorStop(0,A),U.addColorStop(.6,A),U.addColorStop(1,w),r.fillStyle=U,r.beginPath(),r.arc(R.x,R.y,I,0,Math.PI*2),r.fill(),r.strokeStyle=F?M:b,r.lineWidth=.75,r.beginPath(),r.arc(R.x,R.y,Math.max(.1,I-.375),0,Math.PI*2),r.stroke()}r.globalAlpha=1},T={boucle:null,cv:o.cv};return T.boucle=ji({step(){E+=1e3/to;for(const P of g)P.parti||E<P.b.depart||(P.parti=!0,h.retirer(P.m));return E<C?!0:(T.boucle.stop(),T.cv.remove(),J1.delete(T),!1)},draw:L}),jL(o,n),L(),J1.add(T),T.boucle.start(),!0}let Ae=null,US=null,Lm=0,Ks=0,Em=!1,W1=1,qy=[],_h=0;const NS=560,QS=320,SV=NS+QS,jS=1e3;function Cf(e,t,n){e.style.left=`${t}px`,e.style.top=`${n}px`}function PV(e,t){WS(),Lm=Math.floor(e);const n=D("tawSouffle");if(!n)return;const o=n.getBoundingClientRect();US=o,Ae=document.createElement("div"),Ae.id="zscoreFly";const r=document.createElement("b");r.textContent=String(e);const s=document.createElement("span");s.className="zmult",s.textContent=Tl(t),s.style.setProperty("--mult-l",`${BV(t)}ch`),Ae.append(r,s),Ae.classList.add("descente"),t>1&&Ae.classList.add("withmult","porte");const i=Ae;setTimeout(()=>i.classList.remove("descente"),l1.descente+100),document.body.appendChild(Ae);const a=Ae.getBoundingClientRect().width;Cf(Ae,o.left+(a>0?a:o.width)/2,o.top),n.style.visibility="hidden";const c=D("tawFerveur");c&&(c.style.visibility="hidden",c.classList.add("cedee"))}function TV(){return Ae}function GS(e,t){Ae&&(Ae.classList.add("en-paire"),Cf(Ae,e,t))}function DV(e){if(!Ae)return;const t=e.getBoundingClientRect();t.width>0&&GS(t.left+t.width/2,t.top)}function BV(e){return Math.max(Tl(Math.max(1,e)).length,...hk.map(t=>Tl(t).length))}function RV(e){if(!Ae)return;const t=typeof e=="string"?D(e):e;if(!t)return;const n=t.getBoundingClientRect();Ae.offsetWidth,Cf(Ae,n.left+n.width/2,n.top)}function FV(){return US}function $V(){Ae?.classList.add("withmult")}function zS(e){if(Em){W1=e;return}const t=Ae,n=t?.querySelector(".zmult");if(!t||!n||t.classList.contains("fusion")||t.classList.contains("fondu"))return;const o=Tl(e),r=e>1&&t.classList.contains("withmult")&&n.textContent!==o;e>1&&(n.textContent=o),t.classList.toggle("withmult",e>1),n.classList.remove("saut"),r&&!Sm()&&(n.offsetWidth,n.classList.add("saut"))}const VS=840;function Sm(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function IV(e){nM(),Ae&&(Em=!0,qy=[setTimeout(()=>oM(e,!0),l1.descente+l1.lecture)])}function nM(){for(const e of qy)clearTimeout(e);qy=[],Em=!1,W1=1}function qV(e){JS(e),nM();const t=Ae,n=t?.querySelector("b");return!t||!n?!1:!(t.classList.contains("withmult")||t.classList.contains("fusion"))&&parseInt(n.textContent??"",10)===e?(t.classList.add("fondu"),!1):(oM(e),!0)}function oM(e,t=!1){const n=Ae,o=n?.querySelector("b");if(!n||!o||n.classList.contains("fondu"))return;n.classList.remove("porte");const r=++_h,s=parseInt(o.textContent??"",10)||0,i=n.querySelector(".zmult"),a=()=>{if(Ae!==n||r!==_h)return;if(o.textContent=String(e),!t){n.classList.remove("withmult","fusion"),n.classList.add("fondu");return}i&&(i.style.transition="none"),n.classList.remove("withmult","fusion"),i&&(i.style.maxWidth="",i.offsetWidth,i.style.transition=""),Em=!1;const f=W1;W1=1,f>1&&zS(f)};if(Sm()||typeof requestAnimationFrame!="function"){a();return}i&&(i.style.maxWidth=`${i.getBoundingClientRect().width}px`,i.offsetWidth),n.classList.add("fusion"),i&&(i.offsetWidth,i.style.maxWidth="0px");const c=performance.now(),u=()=>{if(Ae!==n||r!==_h)return;const f=Math.min(1,(performance.now()-c)/VS),d=1-Math.pow(1-f,3);o.textContent=String(Math.round(s+(e-s)*d)),f<1?requestAnimationFrame(u):a()};requestAnimationFrame(u)}function _V(){Ae?.classList.add("acquis")}function JS(e){Lm=Math.max(0,Math.floor(e))}const OV=620;function UV(e){const t=Ae,n=t?.querySelector("b");if(!t||!n)return;const o=s8(Lm,e),r=parseInt(n.textContent??"",10)||0;if(Ks&&cancelAnimationFrame(Ks),Ks=0,Sm()||typeof requestAnimationFrame!="function"||r<=o){n.textContent=String(o);return}t.classList.remove("fond"),t.offsetWidth,t.classList.add("fond"),Mw(n,{nombre:5,retard:80,teinte:"faux"}),Mw(n,{nombre:6,retard:320});const s=performance.now(),i=()=>{if(Ae!==t)return;const a=Math.min(1,(performance.now()-s)/OV),c=1-Math.pow(1-a,3);n.textContent=String(Math.round(r+(o-r)*c)),Ks=a<1?requestAnimationFrame(i):0};Ks=requestAnimationFrame(i)}function NV(e){const t=Ae?.querySelector("b");t&&(t.textContent=String(e))}const _n={nombre:24,min:1.5,max:6,eclatMin:5,eclatMax:16,monteeMin:40,monteeMax:110,derive:14,etalement:90};function Mw(e,t={}){if(Sm())return;const n=e.getBoundingClientRect();if(!(n.width>0))return;const o=n.left+n.width/2,r=n.top+n.height/2,s=t.retard??0;for(let i=0;i<(t.nombre??_n.nombre);i++){const a=document.createElement("span");a.className=t.teinte==="faux"?"zbulle faux":"zbulle";const c=_n.min+Math.pow(Math.random(),1.6)*(_n.max-_n.min),u=900+Math.random()*600,f=n.left+Math.random()*n.width,d=n.top+n.height*(.2+Math.random()*.6),h=Math.atan2(d-r,f-o)+(Math.random()-.5)*.8,p=_n.eclatMin+Math.random()*(_n.eclatMax-_n.eclatMin);a.style.left=`${f}px`,a.style.top=`${d}px`,a.style.setProperty("--ex",`${(Math.cos(h)*p).toFixed(1)}px`),a.style.setProperty("--ey",`${(Math.sin(h)*p).toFixed(1)}px`),a.style.setProperty("--d",`${c.toFixed(1)}px`),a.style.setProperty("--monte",`${(-(_n.monteeMin+Math.random()*(_n.monteeMax-_n.monteeMin))).toFixed(0)}px`),a.style.setProperty("--derive",`${((Math.random()-.5)*2*_n.derive).toFixed(1)}px`),a.style.animationDuration=`${u.toFixed(0)}ms`,a.style.animationDelay=`${(s+Math.random()*_n.etalement).toFixed(0)}ms`,document.body.appendChild(a),setTimeout(()=>a.remove(),s+u+_n.etalement+50)}}function QV(){if(!Ae)return;const e=Ae;Ae=null,OS(e,"gris","zbulles")?e.style.visibility="hidden":(e.offsetWidth,e.classList.add("evap")),setTimeout(()=>{const t=D("tawSouffle");t&&(t.style.visibility="");const n=D("tawFerveur");n&&(n.style.visibility="",n.classList.remove("cedee")),e.remove()},jS)}function WS(){Ks&&cancelAnimationFrame(Ks),Ks=0,nM(),_h++,Lm=0,Ae&&(Ae.remove(),Ae=null),D("zmultFly")?.remove();const e=D("tawSouffle");e&&(e.style.visibility="");const t=D("tawFerveur");t&&(t.style.visibility="",t.classList.remove("cedee"))}function jV(e){if(!Ae){e();return}const t=Ae;Ae=null;const n=D("tawSouffle"),o=D("tawFerveur"),r=t.querySelector(".zmult");let s=null;const i=t.classList.contains("fondu");if(r&&t.classList.contains("withmult")&&o?.classList.contains("on")){const a=r.getBoundingClientRect();s=document.createElement("div"),s.id="zmultFly",s.textContent=`✦ ${r.textContent??""}`,s.style.left=`${a.left+a.width/2}px`,s.style.top=`${a.top}px`,document.body.appendChild(s)}if(t.classList.remove("withmult"),r&&(r.style.display="none"),n){const a=n.getBoundingClientRect();t.offsetWidth,Cf(t,a.left+a.width/2,a.top)}if(s&&o){const a=o.getBoundingClientRect();s.offsetWidth,Cf(s,a.left+a.width/2,a.top)}setTimeout(()=>{n&&(n.style.opacity="0",n.style.visibility="",requestAnimationFrame(()=>{n.style.transition="opacity .3s ease",n.style.opacity="1"})),t.style.opacity="0",s&&(s.style.opacity="0"),setTimeout(()=>{t.remove(),s?.remove(),n&&(n.style.transition="",n.style.opacity=""),o&&(o.style.visibility="",o.classList.remove("cedee"),(s||i)&&o.classList.contains("on")&&(o.classList.remove("bump"),o.offsetWidth,o.classList.add("bump"))),e()},QS)},NS)}const ut={setMult:zS,start:PV,toEl:RV,origine:FV,showMult:$V,porterFerveur:IV,valider:qV,fondre:oM,miser:JS,entamer:UV,acquire:_V,setValue:NV,bloc:TV,placer:GS,suivre:DV,evaporate:QV,kill:WS,home:jV};function HS(e=1){return{p:e,v:0,cible:e,mode:"repos"}}function ww(e,t){const n=o=>t*o/(o+t);return e<1?1-n(1-e):e>5?5+n(e-5):e}const YS=e=>Math.min(5,Math.max(1,e));function XS(e){return Xf(Math.round(YS(e.p)))}function KS(e){return e.mode==="ressort"?e.cible:XS(e)}function GV(e,t,n){e.v=t,e.cible=Xf(Math.round(YS(e.p+t*n/1e3))),(e.p>5&&e.v>0||e.p<1&&e.v<0)&&(e.v*=.3),e.mode="ressort"}function zV(e,t){e.v=0,e.cible=t,e.mode="ressort"}function Pm(e,t){e.p=t,e.v=0,e.cible=t,e.mode="repos"}const Aw=4;function VV(e,t,n,o){if(e.mode!=="ressort")return e.mode==="tire";const r=2*o*Math.sqrt(n),s=t/Aw;for(let i=0;i<Aw;i++)e.v+=(-n*(e.p-e.cible)-r*e.v)*s,e.p+=e.v*s;return Math.abs(e.p-e.cible)<.0015&&Math.abs(e.v)<.02?(Pm(e,e.cible),!1):!0}function JV(e,t,n){const o=(e-t)/n;return Math.abs(o)>=Math.PI/2?null:{angle:o,y:n*Math.sin(o)}}const WV=1/60;let ze=HS(),_y=null,T0=!1,kf=!1,Oy=1,Tm=0,Uy=[],ZS=()=>{},Wc=null,j2=0,Cw=0,bc=1,$s=[],yr=0;function rM(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}const sM=()=>Tm*st.repere,D0=()=>st.ecart;function HV(e){re(e),Uy=[];for(let t=1;t<=5;t++){const n=document.createElement("div");n.className="ti-grad";const o=document.createElement("i"),r=document.createElement("span");r.className="ti-chiffre",r.textContent=String(t),n.append(o,r),e.append(n),Uy.push({el:n,u:t})}}function YV(){const e=D("tiLuCorps");e&&!rM()&&(e.classList.remove("cran"),e.offsetWidth,e.classList.add("cran"));try{navigator.vibrate?.(st.vibre)}catch{}}function e9(e){const t=D("tiLuNiv"),n=D("tiLuMult");t&&(t.textContent=k0(e)),n&&(n.textContent=Tl(af(e))),D("tiRoulette")?.setAttribute("aria-valuenow",String(e)),D("tiRoulette")?.setAttribute("aria-valuetext",`${k0(e)}, mise ${Tl(af(e))}`)}function Lf(){const e=sM();for(const n of Uy){const o=JV(n.u,ze.p,st.rayon);if(!o){n.el.style.opacity="0";continue}const r=1-Math.abs(o.angle)/(Math.PI/2),s=Math.min(1,r/st.fondu),i=e-o.y*D0();n.el.style.transform=`translateY(${i.toFixed(2)}px) scaleY(${Math.cos(o.angle).toFixed(3)})`,n.el.style.opacity=s.toFixed(3)}const t=XS(ze);t!==Oy&&(Oy=t,e9(t),YV(),ZS(t))}function Oh(){_y??=ji({step:()=>VV(ze,WV,st.raideur,st.amorti),draw:Lf}),_y.start()}function Ny(e){if(GV(ze,e,st.elan),rM()){Pm(ze,ze.cible),Lf();return}Oh()}function XV(e,t){const n=e-t.getBoundingClientRect().top,o=st.rayon,r=Math.max(-1,Math.min(1,(sM()-n)/(o*D0())));return Xf(Math.round(Math.min(5,Math.max(1,ze.p+o*Math.asin(r)))))}function KV(e){e.addEventListener("pointerdown",n=>{if(!(!T0||kf)){n.preventDefault();try{e.setPointerCapture(n.pointerId)}catch{}Wc=n.pointerId,ze.mode="tire",ze.v=0,bc=ze.p,j2=Cw=n.clientY,$s=[{t:n.timeStamp,y:n.clientY}],Oh()}}),e.addEventListener("pointermove",n=>{if(n.pointerId!==Wc||ze.mode!=="tire")return;const o=n.clientY-j2;for(j2=n.clientY,bc+=o*st.sensibilite/D0(),ze.p=ww(bc,st.elastique),$s.push({t:n.timeStamp,y:n.clientY});$s.length>2&&n.timeStamp-($s[0]?.t??0)>100;)$s.shift()});const t=n=>{if(n.pointerId!==Wc||(Wc=null,ze.mode!=="tire"))return;if(Math.abs(n.clientY-Cw)<4){zV(ze,XV(n.clientY,e)),rM()?(Pm(ze,ze.cible),Lf()):Oh();return}const o=$s[0],r=$s[$s.length-1];let s=0;o&&r&&n.timeStamp-r.t<60&&(s=(r.y-o.y)/Math.max(1,r.t-o.t)*1e3),Ny(s*st.sensibilite/D0())};e.addEventListener("pointerup",t),e.addEventListener("pointercancel",t),window.addEventListener("resize",()=>{T0&&(Tm=e.clientHeight,t9(),Lf())}),e.addEventListener("wheel",n=>{if(n.preventDefault(),!T0||kf)return;ze.mode!=="tire"&&(bc=ze.p),ze.mode="tire";const o=n.deltaMode===1?n.deltaY*16:n.deltaY;bc-=o*st.molette/D0(),ze.p=ww(bc,st.elastique),Oh(),yr&&clearTimeout(yr),yr=setTimeout(()=>{yr=0,Ny(0)},130)},{passive:!1})}let kw=!1;function t9(){const e=D("tawInject");if(!e)return;const t=(n,o)=>e.style.setProperty(n,o);t("--roulette-l",`${st.largeur}px`),t("--repere",`${sM()}px`),t("--lu-echelle",String(st.badge)),t("--cran-echelle",String(st.cranEchelle)),t("--cran-ms",`${st.cranMs}ms`),t("--jouer-d",`${st.bouton}px`),t("--jouer-y",`${Tm*st.boutonHaut}px`),t("--jouer-bord",`${st.boutonBord}px`)}function ZV(e){const t=D("tiRoulette"),n=D("tiGraduee");!t||!n||(kw||(kw=!0,KV(t)),ZS=e,Tm=t.clientHeight,t9(),HV(n),ze=HS(1),Oy=1,kf=!1,T0=!0,e9(1),Lf(),t.classList.remove("fold"),D("tiJouer")?.classList.remove("fold"),t.classList.add("on"),D("tiJouer")?.classList.add("on"))}function eJ(){yr&&(clearTimeout(yr),yr=0),ze.mode==="tire"&&Ny(0),kf=!0,Wc=null;const e=KS(ze);return D("tiRoulette")?.classList.add("valide"),e}function tJ(){return KS(ze)}function nJ(){D("tiRoulette")?.classList.add("fold"),D("tiJouer")?.classList.add("fold")}function n9(){T0=!1,kf=!1,Wc=null,yr&&clearTimeout(yr),yr=0,_y?.stop(),Pm(ze,1);for(const e of["tiRoulette","tiJouer"])D(e)?.classList.remove("on","fold","valide")}const le=Yn.vitrail,Ie=CB,Ii=(e,t=0,n=1)=>Math.max(t,Math.min(n,e)),Do=(e,[t,n])=>Ii((e-t)/(n-t)),Jo=e=>{const t=Ii(e);return t*t*(3-2*t)},H1=e=>{const t=Ii(e);return t<.5?4*t*t*t:1-(-2*t+2)**3/2},Qy=e=>1-(1-Ii(e))**3;function G2(e,t){let n=(t-e)%(2*Math.PI);return n>Math.PI&&(n-=2*Math.PI),n<-Math.PI&&(n+=2*Math.PI),n}function oJ(e,t,n){const o=a=>[1,3,5].map(c=>parseInt(a.slice(c,c+2),16)),r=o(e),s=o(t),i=Ii(n);return`#${[0,1,2].map(a=>Math.round((r[a]??0)+((s[a]??0)-(r[a]??0))*i).toString(16).padStart(2,"0")).join("")}`}const ya=e=>{const t=Math.sin(e*12.9898)*43758.5453;return t-Math.floor(t)};function rJ(e,t,n,o){const r=Math.cos(o),s=Math.sin(o),i=[];for(const[a,c]of[[0,-n],[n,0],[0,n],[-n,0]])i.push(e+a*r-c*s,t+a*s+c*r);return i}const Lw=(1+Math.sqrt(5))/2,sJ=(()=>{const e=[];for(const t of[-1,1])for(const n of[-Lw,Lw])e.push([0,t,n],[t,n,0],[n,0,t]);return e.map(([t,n,o])=>{const r=Math.hypot(t,n,o);return[t/r,n/r,o/r]})})(),Mi=e=>sJ[e],iM=(()=>{const e=(r,s)=>{const i=Mi(r),a=Mi(s);return Math.hypot(i[0]-a[0],i[1]-a[1],i[2]-a[2])};let t=1/0;for(let r=1;r<12;r++)t=Math.min(t,e(0,r));const n=(r,s)=>Math.abs(e(r,s)-t)<1e-6,o=[];for(let r=0;r<12;r++)for(let s=r+1;s<12;s++)for(let i=s+1;i<12;i++)n(r,s)&&n(s,i)&&n(r,i)&&o.push([r,s,i]);return o})();function o9(e,t){const[n,o,r]=e,s=Math.cos(t)*n+Math.sin(t)*r,i=-Math.sin(t)*n+Math.cos(t)*r,a=.5;return[s,Math.cos(a)*o-Math.sin(a)*i,Math.sin(a)*o+Math.cos(a)*i]}const Rc=(e,t)=>[e[0]-t[0],e[1]-t[1],e[2]-t[2]],$o=(e,t)=>[e[0]+t[0],e[1]+t[1],e[2]+t[2]],Yr=(e,t)=>[e[0]*t,e[1]*t,e[2]*t],Y1=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],r9=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],B0=e=>Yr(e,1/(Math.hypot(...e)||1));function Ew(e,t,n,o){const r=Rc(e,t),s=Math.cos(o),i=Math.sin(o);return $o(t,$o($o(Yr(r,s),Yr(r9(n,r),i)),Yr(n,Y1(n,r)*(1-s))))}function jy(e,t){const[n,o,r]=iM[e],s=[Mi(n),Mi(o),Mi(r)].map(c=>o9(c,t.a)),i=B0($o($o(s[0],s[1]),s[2])),a=c=>[t.cx+c[0]*t.r*t.sx,t.cy+c[1]*t.r*t.sy];return{pts:s.map(a),n:i,c:a(i)}}function iJ(e,t,n,o,r,s){const i=Ie.petale,[a,c,u]=iM[e],[f,d,h]=[Mi(a),Mi(c),Mi(u)].map(U=>o9(U,t.a)),p=(U,J)=>{const G=Yr($o(U,J),.5);return Yr(G,1+(1/Math.hypot(...G)-1)*n)},m=p(f,d),g=p(d,h),y=p(h,f),b=U=>[t.cx+U[0]*t.r*t.sx,t.cy+U[1]*t.r*t.sy],M=(U,J,G)=>{const Y=B0(r9(Rc(J,U),Rc(G,U)));return Y1(Y,$o($o(U,J),G))<0?Yr(Y,-1):Y},x=Math.floor(ya(e+.5)*3)%3,[A,w,C]=x===0?[f,d,h]:x===1?[d,h,f]:[h,f,d],E=B0(Rc(w,A)),L=i.tremble*o*(.6*Math.sin(r*i.vite[0]+6.28*ya(e+.2))+.4*Math.sin(r*i.vite[1]+6.28*ya(e+.8)));let T=i.angle*o+L;Math.hypot(...Ew(C,A,E,.1))<Math.hypot(...C)&&(T=-T);const P=U=>{const J=Rc(U,A),G=Rc(J,Yr(E,Y1(J,E)));return Ew($o(U,Yr(G,i.pointe*s+i.effile*o)),A,E,T)},[S,$,F,R,I,B]=[f,d,h,m,g,y].map(P),O=(U,J,G)=>({pts:[b(U),b(J),b(G)],n:M(U,J,G)});return{faces:[O(S,R,B),O(R,$,I),O(B,I,F),O(R,I,B)],bord:[S,R,$,I,F,B].map(b),bord0:[f,m,d,g,h,y].map(b),n:B0($o($o(f,d),h))}}function s9(e,t,n){const o=Math.max(12,n[1]-e.K0[1]),r=[n[0],e.K0[1]+o],s=[Math.max(r[0],Math.min(t[0]-30,(t[0]+r[0])/2+30)),Math.min(t[1],r[1]+90)],i=e.K0[0]-r[0],a=e.K0[1]-r[1],c=Math.hypot(i,a)||1,u=[i/c,a/c];return{p0:t,haut:r,ctl:s,rayon:o,dir:u,touche:[r[0]+u[0]*o,r[1]+u[1]*o],thTouche:Math.atan2(r[1]-e.K0[1],r[0]-e.K0[0])}}function Sw(e){return 1-(1-Jo(Do(Math.min(e,le.monte[1]),le.monte)))**1.65}function yu(e,t){const n=Sw(t),o=1-n,r=Math.min(t,le.touche[1]);return{cx:o*o*e.p0[0]+2*o*n*e.ctl[0]+n*n*e.haut[0],cy:o*o*e.p0[1]+2*o*n*e.ctl[1]+n*n*e.haut[1],r:le.rayonLache+(e.rayon-le.rayonLache)*H1(Do(t,le.serre)),sx:1,sy:1,a:.03*r+2.4*Sw(r)}}function Pw(e,t){if(t<0||t>=le.casse)return null;const n=yu(e,t);return{x:n.cx,y:n.cy,r:n.r}}function Tw(e,t){const n=yu(e,t);return[n.cx,n.cy]}const Dm=e=>e-le.pose[0];function Gy(e){const t=Dm(e);if(t<=0)return 0;const n=e-(le.casse-2*Ie.souffle.periode);return Jo(t/Ie.souffle.entree)*.5*(1-Math.cos(2*Math.PI*n/Ie.souffle.periode))}function aJ(e,t){const n=Dm(t),o=n<=0?0:Jo(n/Ie.murmure.entree);let r=0,s=0,i=0;for(const a of Ie.murmure.vagues){const c=a.tour*n+a.ph,u=B0([Math.cos(c),.7*Math.sin(c),.6*Math.sin(c*.7+1)]),f=Y1(e,u),d=a.nombre*f-a.allure*n;r+=a.amp*Math.sin(d);const h=Ie.murmure.serre*(a.amp/.08)*Math.cos(d);s+=h*(u[0]-f*e[0]),i+=h*(u[1]-f*e[1])}return[r*o,s*o,i*o]}function cJ(){return{escortes:[],feuilles:[],miettes:[],choisi:!1,rond:null}}function lJ(e,t){const n=u1,o=n.slice(0,e);for(;o.length<e;)o.push(n[t()*n.length|0]);for(let r=o.length-1;r>0;r--){const s=t()*(r+1)|0;[o[r],o[s]]=[o[s],o[r]]}return o}function uJ(e,t){const n=le.escortes,[o,r]=e.p0,s=lJ(n,t),i={...yu(e,le.pose[1]),cx:o,cy:r,r:le.rayonLache},a=c=>{const u=jy(c,i).c;return(Math.atan2(u[1]-r,u[0]-o)+Math.PI/2+4*Math.PI)%(2*Math.PI)};return iM.map((c,u)=>u).sort((c,u)=>a(c)-a(u)).map((c,u)=>({f:c,arrivee:le.pose[0]+(le.pose[1]-le.pose[0])*u/(n-1),col:s[u]}))}function i9(e,t,n,o){const r=Dm(o),s=Jo((o-t.arrivee)/12),i=.42+.58*H1(Do(o,le.ferme)),a=Qy((o-t.arrivee)/Ie.nait),c=(Ie.petale.min+(1-Ie.petale.min)*Gy(o))*s,u=iJ(t.f,n,s,c,r,s),f=u.bord0.reduce((y,b)=>[y[0]+b[0]/6,y[1]+b[1]/6],[0,0]),[d,h,p]=aJ(u.n,o),m=1+(Ie.souffle.ampl*Gy(o)+d)*s,g=y=>[n.cx+(f[0]-n.cx)*m+(y[0]-f[0])*Ie.retrait*i*a+h*s*n.r*n.sx,n.cy+(f[1]-n.cy)*m+(y[1]-f[1])*Ie.retrait*i*a+p*s*n.r*n.sy];if(e){const y=Jo(r/Ie.chaos.entree)*s;u.faces.forEach((b,M)=>{const x=b.n[2]<0,A=t.f*4+M,w=.6*Math.sin(r*(.05+.04*ya(A))+6.28*ya(A+.3))+.4*Math.sin(r*(.11+.05*ya(A+.7))+6.28*ya(A+.9)),C=Math.max(0,w-Ie.chaos.seuil)/(1-Ie.chaos.seuil)*y*Ie.chaos.ecart,E=[(b.pts[0][0]+b.pts[1][0]+b.pts[2][0])/3,(b.pts[0][1]+b.pts[1][1]+b.pts[2][1])/3];let L=E[0]-f[0],T=E[1]-f[1];(M===3||Math.hypot(L,T)<.5)&&(L=f[0]-n.cx,T=f[1]-n.cy);const P=Math.hypot(L,T)||1,S=L/P*C,$=T/P*C;(x?e.dos:e.devant).push({pts:b.pts.flatMap(F=>{const R=g(F);return[R[0]+S,R[1]+$]}),col:t.col,a:Ii(2*a),dos:x})})}return[u.bord[0],u.bord[2],u.bord[4]].map(g)}function fJ(e,t,n){const o={dos:[],devant:[]};if(n>=le.casse||!e.escortes.length)return o;const r=yu(t,n);for(const s of e.escortes)n>=s.arrivee&&i9(o,s,r,n);return o}function dJ(e,t,n){const o=le.casse-1,r=yu(t,o),s=t.touche;e.feuilles=e.escortes.map(i=>{const a=i9(null,i,r,o),c=[(a[0][0]+a[1][0]+a[2][0])/3,(a[0][1]+a[1][1]+a[2][1])/3],u=c[0]-s[0],f=c[1]-s[1],d=Math.hypot(u,f)||1,h=.8+2.2*Math.exp(-d/16),p=Math.hypot(c[0]-r.cx,c[1]-r.cy)||1;return{x:c[0],y:c[1],vx:u/d*h+(c[0]-r.cx)/p*.9+.6+n()*1.4,vy:Math.max(.3,f/d*h+(c[1]-r.cy)/p*.9),loc:a.map(m=>[m[0]-c[0],m[1]-c[1]]),rot:0,vrot:(n()-.5)*.3,flip:0,vflip:(.05+n()*.06)*(n()<.5?-1:1),ampl:10+n()*14,puls:.05+n()*.035,ph:n()*Math.PI*2,vent:.25+n()*.75,col:i.col,teinte:i.col,t:0,spin:0,bascule:0,touche:!1}})}function hJ(e){const t=Ie.feuille;e.t++;const n=Jo(e.t/45),o=e.puls*e.t+e.ph;e.vx*=t.freinX,e.vy=e.vy*t.frein+t.pese,e.x+=e.vx+e.ampl*e.puls*Math.cos(o)*n+e.vent*n,e.y+=e.vy*(1-.35*n*Math.abs(Math.cos(o))),e.rot+=e.vrot*(1-n)+.035*Math.cos(o)*n,e.vrot*=.97,e.flip+=e.vflip;const r=Ie.rond;e.rot+=e.spin,e.flip+=e.bascule,e.spin*=r.amortiSpin,e.bascule*=r.amortiBascule}function a9(e){const t=Math.cos(e.flip),n=Math.sign(t||1)*Math.max(.06,Math.abs(t)),o=Math.cos(e.rot),r=Math.sin(e.rot);return e.loc.map(([s,i])=>[e.x+s*n*o-i*r,e.y+s*n*r+i*o])}function pJ(e,t){const n=Ie.rond;e.touche&&(e.x-=e.vent*Jo(e.t/45));const o=a9(e),r=o.length;for(let A=0;A<r;A++){const w=o[A],C=o[(A+1)%r];o.push([(w[0]+C[0])/2,(w[1]+C[1])/2])}let s=0,i=null;for(const A of o){const w=t.r-Math.hypot(A[0]-t.x,A[1]-t.y);w>s&&(s=w,i=A)}if(e.touche=i!==null,!i)return;const a=Math.hypot(i[0]-t.x,i[1]-t.y)||1,c=(i[0]-t.x)/a,u=(i[1]-t.y)/a;e.x+=c*s,e.y+=u*s;const f=e.vx*c+e.vy*u;let d=0;f<0&&(d=-f,e.vx+=d*c,e.vy+=d*u);const h=-u,p=c,m=e.vx*h+e.vy*p,g=-Math.sign(m)*Math.min(Math.abs(m),n.frottement*d);e.vx+=g*h,e.vy+=g*p;const y=i[0]-e.x,b=i[1]-e.y,M=d*c+g*h,x=d*u+g*p;e.spin+=n.rotation*n.spin*(y*x-b*M),e.bascule+=n.rotation*n.bascule*d*(e.vflip<0?-1:1)}function mJ(e,t,n,o){const r=Dm(n);if(n>=le.casse||r<=10)return;const s=Ie.miette,i=n-(le.casse-2*Ie.souffle.periode);let a=r%s.cadence===0?1:0;if(i%Ie.souffle.periode===Ie.souffle.periode/2&&(a+=s.auSouffle),!a)return;const c=yu(t,n),u=1+Ie.souffle.ampl*Gy(n),f=e.escortes.filter(d=>n>=d.arrivee&&jy(d.f,c).n[2]>.2);for(let d=0;d<a&&f.length;d++){const h=f[Math.floor(o()*f.length)],p=jy(h.f,c).pts[Math.floor(o()*3)],m=p[0]-c.cx,g=p[1]-c.cy,y=Math.hypot(m,g)||1;e.miettes.push({x:c.cx+m*u,y:c.cy+g*u,vx:m/y*s.elan*(.5+o()),vy:Math.max(0,g/y*s.elan),s:s.taille[0]+o()*(s.taille[1]-s.taille[0]),rot:o()*Math.PI,spin:(o()-.5)*.2,col:h.col})}}function gJ(e,t,n,o,r){Number.isFinite(o)&&mJ(e,n,o,r),o===le.casse&&e.escortes.length&&dJ(e,n,r);for(const i of e.feuilles)hJ(i),e.rond&&pJ(i,e.rond);e.feuilles=e.feuilles.filter(i=>i.y<t.hauteur+12);const s=Ie.miette;for(const i of e.miettes)i.vx*=s.frein,i.vy=i.vy*s.frein+s.pese,i.x+=i.vx,i.y+=i.vy,i.rot+=i.spin;e.miettes=e.miettes.filter(i=>i.y<t.hauteur+6)}function yJ(e,t){const n=[];for(const o of e.feuilles){const r=a9(o).flat(),s=oJ(o.teinte,o.col,Jo(o.t/20));n.push({pts:r,col:s,a:Ii((t.hauteur-6-o.y)/40)})}for(const o of e.miettes)n.push({pts:rJ(o.x,o.y,o.s,o.rot),col:o.col,a:Ii((t.hauteur-6-o.y)/40)});return n}function bJ(e,t,n,o){const r=s9(e,[n.cx,n.cy],[o.cx,o.cy]),s={...n,q:null,peur:0,rieur:0,doute:0,douteY:0};if(t<le.casse){if([s.cx,s.cy]=Tw(r,t),s.queue=.6*Math.sin(t*.2),s.reg=t<le.ferme[0]?[Math.cos(t*.11)*.8,-.5+.3*Math.sin(t*.07)]:t<le.monte[0]?[0,0]:[-.3,-.9],s.peur=t<le.monte[0]?.35*Do(t,[0,le.ferme[1]]):0,t>=le.monte[0]&&t<le.arret[0]&&(s.rieur=.6*Math.sin(Math.PI*Do(t,[le.monte[0],le.arret[0]]))),t>=le.arret[0]&&(s.reg=[0,-1],s.queue=0),t>=le.elan[0]){const b=H1(Do(t,le.elan));s.th=n.th+G2(n.th,r.thTouche)*b,s.reg=[r.dir[0]*.6,r.dir[1]*.6];const M=Math.cos(s.th),x=Math.sin(s.th),A=[s.cx-8*M,s.cy-8*x],w=[A[0]-M*4*b-x*6*b,A[1]-x*4*b+M*6*b];let C=w;if(t>=le.touche[0]){const E=Qy(Do(t+1,le.touche));C=[w[0]+(r.touche[0]-w[0])*E,w[1]+(r.touche[1]-w[1])*E],s.reg=[r.dir[0],r.dir[1]]}t>=le.touche[1]&&(s.peur=.6*Jo(Do(t,[le.touche[1],le.casse]))),s.q={libre:!0,K:C,R:2.6,pas:3.2,tours:2.5,ext:1,extTours:0,ondule:0,ph:0}}return s}const{K0:i}=e,a=Math.hypot(o.cx-i[0],o.cy-i[1]),c=Math.atan2(o.cx-i[0],o.cy-i[1]),u=Tw(r,le.casse),f=le.lance[1]-le.casse,d=le.casse+f,h=[u[0],u[1]+Ie.pese/2*f*f],p=b=>r.thTouche+G2(r.thTouche,Math.PI/2)*(1-.88**b),m={...o,q:null,doute:0,douteY:0,tete:0};if(t<d){const b=t-le.casse;m.cx=u[0],m.cy=u[1]+Ie.pese/2*b*b,m.th=p(b),m.sx=1,m.sy=1}else{const b=t-d,M=Math.hypot(h[0]-i[0],h[1]-i[1]),x=Math.max(1,M-a),A=(M-a)*Math.cos(.45*b)*Math.exp(-b/7),w=Math.atan2(h[0]-i[0],h[1]-i[1]),C=Math.exp(-b/14);let E=c+C*((w-c)*Math.cos(.24*b)+.22*Math.sin(.24*b));const L=H1(Do(t,le.raccord));E+=(c-E)*L;const T=a+A*(1-L);m.cx=i[0]+T*Math.sin(E),m.cy=i[1]+T*Math.cos(E);const P=Math.PI/2-E;m.th=P+G2(P,p(f))*.65**b;const S=A*(1-L)/x;m.sx=1+.1*Math.max(0,S)-.05*Math.max(0,-S),m.sy=1-.06*Math.max(0,S)+.04*Math.max(0,-S)}const g={...o.q};if(t<le.lance[1]){const b=Qy(Do(t+1,le.lance));g.libre=!0,g.K=[r.touche[0]+(i[0]-r.touche[0])*b,r.touche[1]+(i[1]-r.touche[1])*b],g.ondule=1.5}else g.K=i,g.libre=!1,g.extTours=Jo(Do(t,le.enroule)),g.ondule=t>=d?0:1.2;g.ext=1,m.q=g;const y=t>=d?t-d:-1;return m.peur=y<0?1:1-Jo(y/16),m.reg=y<0?[0,-1]:y<18?[0,0]:o.reg,m.rieur=y>=6&&y<30?.6*Math.sin(Math.PI*(y-6)/24):0,m.oG=1,m.oD=1,m}const Ef=(e,t=0,n=1)=>Math.max(t,Math.min(n,e)),lt=(e,t,n)=>e+(t-e)*n,yt=e=>{const t=Ef(e);return t*t*(3-2*t)},Et=(e,t,n)=>e<=t||e>=n?0:Math.sin(Math.PI*(e-t)/(n-t)),Hc=(e,t,n=10)=>e<=0||e>=t?0:Math.min(yt(e/n),yt((t-e)/n)),Dw=e=>e>=0&&e<9?Math.abs(e-4.5)/4.5:1,xJ=e=>Math.min(Dw((e%197+197)%197),Dw((e%431+431)%431-14)),Bm=(e,t)=>{const n=Math.hypot(e,t)||1;return[e/n,t/n]};function c9(e,t,n,o,r){const s=1-r;return[s*s*s*e[0]+3*s*s*r*t[0]+3*s*r*r*n[0]+r*r*r*o[0],s*s*s*e[1]+3*s*s*r*t[1]+3*s*r*r*n[1]+r*r*r*o[1]]}function l9(e,t,n,o,r){const s=1-r;return[3*s*s*(t[0]-e[0])+6*s*r*(n[0]-t[0])+3*r*r*(o[0]-n[0]),3*s*s*(t[1]-e[1])+6*s*r*(n[1]-t[1])+3*r*r*(o[1]-n[1])]}function Bw(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let n=t;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}const qu=3,_u=20,X1=3.5,vJ=Yn.debut,MJ=Yn.arrivee,bs=Yn.vitrail.debut,Sf=bs+Yn.vitrail.duree,wJ=128,u9=e=>e>=Sf?e-(Sf-wJ):e,aM=e=>e>=bs&&e<Sf;function Rm(){return{cx:0,cy:0,th:0,sx:1,sy:1,queue:0,oG:1,oD:1,peur:0,rieur:0,reg:[1,0],tete:0,q:null,doute:0,douteY:0}}function Fo(e,t={}){return{libre:!1,K:e,R:2.1,pas:3.2,tours:X1,ext:1,extTours:1,ondule:0,ph:0,...t}}function Qs(e,t,n,o,r=0){e.cx=t[0]+o*Math.sin(n),e.cy=t[1]+o*Math.cos(n),e.th=Math.PI/2-n+r}function Pf(e,t){if(aM(t))return bJ(e,t-bs,Pf(e,bs-1),Pf(e,Sf));const n=u9(t),o=Rm(),{F:r,K0:s,tige:i}=e;if(n<56)return o.cx=r[0],o.cy=r[1],o.queue=1.5*Math.sin(n*.5),o;if(n<180){const f=n-128,d=.5*Math.exp(-f/24)*Math.cos(.17*f),h=Et(f,0,10);return Qs(o,s,d,lt(24,i,yt(f/30))-3*h),o.sx=1-.16*h,o.sy=1+.1*h,o.q=Fo(s,{tours:2.5,R:2.6-.5*Et(f,0,12)}),o.peur=.3*(1-yt(f/30)),o.reg=Bm(-Math.sin(d)*3+1,.6),o}if(n<200){const f=n-180,d=Hc(f,20,6);return Qs(o,s,.5*Math.exp(-52/24)*Math.cos(.17*52)*(1-yt(f/10)),i),o.sx=1+.04*d,o.sy=1+.03*d,o.q=Fo(s,{tours:2.5,R:2.6}),o.reg=f<6?[.97,.25]:[0,0],o.rieur=f>=7&&f<18?1:0,o}if(n<214){const f=n-200,d=yt(f/14);return Qs(o,s,.05*Math.sin(f*1.3)*d,i+3*d),o.q=Fo(s,{tours:lt(2.5,.6,d),R:2.6+2.2*d,ondule:.8*d}),o.peur=f<5?0:.85*yt((f-5)/4),o.reg=f<5?[0,0]:[0,-1],o}const a=[s[0],s[1]+i+3],c=i+3+31;if(n<228){const f=n-214;o.cx=a[0]+1.5*Math.sin(f*.6),o.cy=a[1]+.5*.32*f*f,o.th=Math.PI/2+.15*Math.sin(f*.7),o.peur=.9,o.reg=[0,-1];const d=[o.cx-8*Math.cos(o.th),o.cy-8*Math.sin(o.th)],h=[d[0]+6*Math.sin(f*.9),d[1]-22+3*Math.cos(f*1.3)],p=yt((f-9)/5);return o.q={...Fo([lt(h[0],s[0],p),lt(h[1],s[1],p)]),libre:!0,ondule:2*(1-p)},o}if(n<266){const f=n-228;let d;if(f<5)d=c+8*Math.sin(Math.PI/2*(f/5));else{const p=f-5;d=c-4+12*Math.exp(-p/9)*Math.cos(.33*p)}Qs(o,s,.1*Math.sin(f*.2)*Math.exp(-f/20),d);const h=f>=5?Math.max(0,Math.cos(.33*(f-5)))*Math.exp(-(f-5)/9):0;return o.sx=1+.08*h,o.sy=1-.05*h,o.q=Fo(s,{tours:1.5,extTours:yt(f/6),R:2.4}),o.peur=lt(.9,.2,yt(f/22)),o.reg=[0,-1],o.oG=1-.95*Et(f,26,33),o.oD=1-.95*Et(f,29,36),o}if(n<266+qu*_u){const f=n-266,d=Math.floor(f/_u),h=f%_u/_u,p=d%2?1:-1,m=c-4,g=(m-i)/qu,y=(X1-1.5)/qu,b=yt(h/.6),M=m-g*(d+b);Qs(o,s,p*.12*Math.sin(Math.PI*h),M,p*.08*Math.sin(Math.PI*h));const x=Et(h,.6,1);return o.sx=1-.06*x,o.sy=1+.04*x,o.q=Fo(s,{tours:1.5+y*(d+b),R:lt(2.4,2.1,(d+b)/qu)}),o.tete=-p*2.2*Math.sin(Math.PI*h),o.reg=[0,-1],o}const u=n-(266+qu*_u);return Qs(o,s,0,i),o.sx=1+.04*Et(u,0,6)-.05*Et(u,6,14),o.sy=o.sx,o.oG=o.oD=1-.95*Et(u,1,14),o.q=Fo(s),o.reg=[0,0],o}function AJ(e,{reduit:t=!1,graine:n=Math.random()*2**31|0}={}){const o=Bw(n),r={geo:e,reduit:t,mode:t?"vie":"arrivee",t:vJ,v:0,pose:Rm(),fumee:[],rnd:o,vitrail:cJ(),chemin:null,rndVerre:Bw(n^625341585),reactions:[],decisif:0,decisifOn:!1,decisifDepuis:0,content:!1,desserres:[],inclins:[],coupsDOeil:[],prochainDesserre:600+o()*500,prochainIncline:200+o()*200,prochainCoupDOeil:360+o()*360,geste:null,gesteDepuis:-1/0,regard:[0,0],attente:-1,retourU:0,retourF:e.F,retourDepart:{cx:0,cy:0,th:0,K:null}};return r.pose=Yc(r),r}function CJ(e){for(let t=e.reactions.length-1;t>=0;t--){const n=e.reactions[t],o=e.v-n.v0;if(n.type==="victoire"&&o<110)return e.geo.centre;if(n.type==="echec"&&o<120)return o>=24&&o<112?"joueur":e.geo.centre;if(n.cible&&o<80)return n.cible}return e.coupsDOeil.some(t=>e.v-t>=0&&e.v-t<20)?"joueur":!e.decisifOn&&e.geste&&e.v-e.gesteDepuis<Yn.suitGeste?e.geste:e.geo.centre}function kJ(e){let t=0;for(const n of e.inclins)t+=n.a*Hc(e.v-n.v0,n.d,10);return t}function f9(e){return{bond:52,petards:56,sursaut:90,penche:80,victoire:110,echec:120}[e]}function LJ(e){const t=Rm(),{v:n,geo:o}=e,r=o.K0;if(t.oG=t.oD=xJ(n),t.reg=e.regard,e.reduit)return Qs(t,r,0,o.tige),t.q=Fo(r,{tours:X1}),t.rieur=e.content||e.reactions.some(g=>EJ(g,n))?1:0,t;const s=Math.sin(n*2*Math.PI/80);let i=.035*Math.sin(n*.045),a=kJ(e),c=o.tige,u=2.1,f=X1,d=0;t.sx=1+.03*s,t.sy=1-.03*s;let h=0,p=0;for(const g of e.desserres){const y=Et(n-g.v0,0,16);i+=.04*g.cote*y,c+=2*y,u+=.5*y}for(const g of e.reactions){const y=n-g.v0;if(!(y<0)){if(g.type==="bond"&&y<52){if(y<6){const b=yt(y/6);c+=2.5*b,t.sx*=1+.06*b}else if(y<28){const b=(y-6)/22;c+=-12*Math.sin(Math.PI*b)+2.5*(1-yt(b*4)),t.sx*=1+.07*Math.sin(Math.PI*b)}else if(y<38){const b=Et(y,28,38);c+=3*b,t.sx*=1+.08*b,t.sy*=1-.05*b}y>=6&&y<46&&(t.rieur=1),d+=1.2*Math.sin(y*.5)*(1-y/52)}else if(g.type==="petards"&&y<56){const b=Math.abs(Math.sin(y*.33));i+=.12*Math.sin(y*.33)*(1-y/56),t.sy*=1+.05*b,y<50&&(t.rieur=1)}else if(g.type==="sursaut"&&y<90){y<50&&(i-=.5*Math.sin(y*.17)*Math.exp(-y/16)*Ef(y/2)),c+=2*Et(y,0,8),t.peur=Math.max(t.peur,.75*Ef(y/2)*(1-yt((y-4)/18))),u-=.3*Et(y,2,22);const b=Hc(y-22,66,14);a-=.26*b,t.oD=Math.min(t.oD,lt(1,.58,b));const M=y-26;M>=0&&M<50&&(t.doute=.55*Hc(M,50,8),t.douteY=2*yt(M/12))}else if(g.type==="penche"&&y<80){const b=Hc(y,76,16);a+=.22*b;const M=Et(y,32,54);t.oG=Math.min(t.oG,1-.95*M),t.oD=Math.min(t.oD,1-.95*M)}else if(g.type==="victoire"&&y<110){y>=10&&y<34&&(c-=12*Math.sin(Math.PI*(y-10)/24)),y>=40&&y<68&&(c-=16*Math.sin(Math.PI*(y-40)/28));const b=Et(y,34,42)+Et(y,68,76);c+=3*b,t.sx*=1+.08*b,t.sy*=1-.05*b,i+=.1*Math.sin(y*.2)*(1-y/110),y>=10&&(t.rieur=1),t.sy*=1+.07*Hc(y-76,30,8),d+=1.5*Math.sin(y*.5)}else if(g.type==="echec"&&y<120){const b=Et(y,0,26);c+=2*b,t.sy*=1-.04*b,t.oG=Math.min(t.oG,1-.35*b),t.oD=Math.min(t.oD,1-.35*b),a+=.12*(Et(y,34,52)+Et(y,56,74)),y>=78&&y<114&&(t.rieur=1)}}}const m=yt(e.decisif);if(m>0){i+=.18*m,c-=5*m,u=lt(u,1.8,m),f+=.8*m,t.sx=lt(t.sx,.965,m),t.sy=lt(t.sy,1.02,m),t.oG=lt(t.oG,.72,m),t.oD=lt(t.oD,.72,m);const g=n-e.decisifDepuis;e.decisifOn&&g>60&&(h+=.35*Math.sin(g*2.1)*m,p+=.25*Math.sin(g*2.7)*m)}return e.content&&t.rieur===0&&!e.reactions.some(g=>n-g.v0<f9(g.type))&&(t.rieur=1),Qs(t,r,i,c,a),t.cx+=h,t.cy+=p,t.q=Fo(r,{R:u,tours:f,ondule:d,ph:n*.25}),t}function EJ(e,t){const n=t-e.v0;return e.type==="bond"?n>=6&&n<46:e.type==="petards"?n>=0&&n<50:e.type==="victoire"?n>=10:e.type==="echec"?n>=78&&n<114:!1}function SJ(e){const t=Rm(),n=e.retourU,o=e.retourF,r=e.retourDepart,s=r.K,i=[r.cx,r.cy-4];if(n<8){const a=yt(n/8);return t.cx=lt(r.cx,i[0],a),t.cy=lt(r.cy,i[1],a),t.th=lt(r.th,Math.PI/2,a),t.sx=1-.1*a,t.sy=1+.05*a,s&&(t.q=Fo(s)),t.reg=Bm(o[0]-t.cx,o[1]-t.cy),t}if(n<Yn.retour){const a=[i[0]+28,i[1]+24],c=[o[0]-50,o[1]-30],u=yt((n-8)/48),f=c9(i,a,c,o,u),d=l9(i,a,c,o,Math.min(.999,Math.max(.001,u))),h=Math.atan2(d[1],d[0]);t.cx=f[0],t.cy=f[1],t.th=lt(lt(Math.PI/2,h,yt((n-8)/10)),0,yt((u-.75)/.25));const p=Et(n,8,16);t.sx=1+.1*p,t.sy=1-.05*p;const m=1-yt((n-10)/16);return s&&m>0&&(t.q=Fo(s,{ext:m,ondule:2})),t.queue=.8*Math.sin(n*.4),t.reg=[Math.cos(h),Math.sin(h)],t}return t.cx=o[0],t.cy=o[1],t.reg=[1,0],t}function Yc(e){if(e.mode==="arrivee"){const t=Pf(e.geo,e.t);return t.q&&(t.q.ph=e.t*.25),t}return e.mode==="retour"||e.mode==="fini"?SJ(e):LJ(e)}function wi(e,[t,n],o,r,s={}){e.reduit||e.fumee.push({x:t,y:n,vx:o,vy:r,u:0,vie:s.vie??30,r0:s.r0??3,a:s.a??.4,g:s.g??2})}const zy=e=>[e.cx-12*Math.cos(e.th),e.cy-12*Math.sin(e.th)];function Ea(e,t=.3){return(e.rnd()-.5)*2*t}function Uh(e,t,n,o){wi(e,[t.cx+Ea(e,3),t.cy+12],n+Ea(e),o+Ea(e),{vie:20,r0:2.2,a:.32})}function Rw(e,t,n,o){for(let r=0;r<n;r++){const s=r/n*2*Math.PI+e.rnd();wi(e,[t.cx+Math.cos(s)*11,t.cy+Math.sin(s)*11],Math.cos(s)*1.3,Math.sin(s)*1.3,o)}}function PJ(e,t){if(e.t<bs&&e.t%3===0){const o=zy(t);wi(e,[o[0],o[1]+Ea(e,1.5)],-.5,0)}if(aM(e.t))return;const n=u9(e.t);n===150&&wi(e,[t.cx+10,t.cy],1,.1,{vie:18,r0:1.8,a:.28}),n>=215&&n<230&&(n-215)%3===0&&Uh(e,t,0,1.3),(n===328||n===332||n===336)&&wi(e,[t.cx+1,t.cy+12],.25,.45,{vie:22,r0:1.2,a:.3,g:1.5})}function TJ(e,t){for(const n of e.reactions){const o=e.v-n.v0;n.type==="bond"&&o>=7&&o<10?Uh(e,t,.2,1):n.type==="petards"&&(o===2||o===13||o===24)?Rw(e,t,6,{vie:16,r0:1.6,a:.32,g:1.6}):n.type==="sursaut"&&o>=0&&o<2?Uh(e,t,.5,1):n.type==="victoire"?((o>=11&&o<14||o>=41&&o<44)&&Uh(e,t,.2,1),o===76&&Rw(e,t,8,{vie:22,r0:1.8,a:.32})):n.type==="echec"&&(o===44||o===80)&&wi(e,[t.cx+9,t.cy+2],.12,-.3,{vie:56,r0:2.2,a:.28,g:3})}}function DJ(e,t){const n=e.retourU;if(n>=9&&n<13&&wi(e,zy(t),-1.3*Math.cos(t.th)+Ea(e),-1.3*Math.sin(t.th)+Ea(e),{vie:22,r0:2.4,a:.34}),n>=15&&(n-15)%3===0){const o=zy(t);wi(e,[o[0],o[1]+Ea(e,1.5)],-.6,0)}}function Fw(e){if(e.reduit)return;const t=e.mode==="arrivee"?e.t-bs:1/0;if(t===0&&!e.vitrail.choisi){const n=Pf(e.geo,bs-1),o=Pf(e.geo,Sf);e.chemin=s9(e.geo,[n.cx,n.cy],[o.cx,o.cy]),e.vitrail.escortes=uJ(e.chemin,e.rndVerre),e.vitrail.choisi=!0}!e.vitrail.choisi||!e.chemin||gJ(e.vitrail,e.geo,e.chemin,t,e.rndVerre)}function BJ(e){e.v++;const t=e.v;e.reduit||(t>=e.prochainDesserre&&(e.desserres.push({v0:t,cote:e.rnd()<.5?-1:1}),e.prochainDesserre=t+600+e.rnd()*500),t>=e.prochainIncline&&(e.inclins.push({v0:t,d:30+e.rnd()*30,a:(e.rnd()<.5?-1:1)*(.06+e.rnd()*.08)}),e.prochainIncline=t+240+e.rnd()*300)),t>=e.prochainCoupDOeil&&(e.coupsDOeil.push(t),e.prochainCoupDOeil=t+360+e.rnd()*360),e.desserres=e.desserres.filter(s=>t-s.v0<16),e.inclins=e.inclins.filter(s=>t-s.v0<s.d),e.coupsDOeil=e.coupsDOeil.filter(s=>t-s<20),e.reactions=e.reactions.filter(s=>t-s.v0<f9(s.type)),e.decisif=e.decisifOn?Math.min(1,e.decisif+1/24):Math.max(0,e.decisif-1/10);const n=CJ(e),o=e.pose,r=n==="joueur"?[0,0]:Bm(n[0]-o.cx,n[1]-o.cy);e.regard=[lt(e.regard[0],r[0],.3),lt(e.regard[1],r[1],.3)]}function RJ(e){if(e.reduit||e.mode!=="arrivee"||!e.chemin)return null;const t=e.t-bs;if(t<Yn.vitrail.ferme[1])return null;const n=Pw(e.chemin,t);if(!n)return null;const o=Pw(e.chemin,t-1)??n;return{...n,vx:n.x-o.x,vy:n.y-o.y,dr:n.r-o.r}}function FJ(e){for(const t of e.fumee)t.u++;e.fumee=e.fumee.filter(t=>t.u<t.vie),e.mode!=="arrivee"&&Fw(e),e.mode!=="fini"&&(e.mode==="arrivee"?(e.t++,e.t>=MJ?(e.mode="vie",e.regard=[0,0],e.pose=Yc(e)):(e.pose=Yc(e),PJ(e,e.pose)),Fw(e)):e.mode==="vie"?(BJ(e),e.pose=Yc(e),TJ(e,e.pose)):(e.retourU++,e.retourU>=Yn.retour&&(e.mode="fini"),e.pose=Yc(e),e.mode==="retour"&&DJ(e,e.pose)),(e.mode==="vie"||e.mode==="arrivee")&&e.attente>=0&&(e.attente===0?(e.attente=-1,d9(e)):e.attente--))}function d9(e){const t=e.pose;e.retourDepart={cx:t.cx,cy:t.cy,th:t.th,K:t.q&&!t.q.libre?t.q.K:null},e.mode=e.reduit?"fini":"retour",e.retourU=0,e.pose=Yc(e)}function $J(e,t,n=null){if(e.mode==="retour"||e.mode==="fini")return;const o=e.v+(e.mode==="arrivee"?0:1);if(t==="chrono-bas"){e.decisifOn||(e.decisifDepuis=o),e.decisifOn=!0;return}if(t==="chrono-repris"){e.decisifOn=!1;return}if(e.mode==="arrivee"&&t!=="gagne"&&t!=="perdu")return;if(t==="gagne"||t==="perdu"){e.decisifOn=!1,e.reactions=[],e.content=t==="gagne",e.reactions.push({type:t==="gagne"?"victoire":"echec",v0:o,cible:null});return}const r=t==="manche-gagnee"?e.rnd()<.5?"bond":"petards":e.rnd()<.5?"sursaut":"penche";e.reactions.push({type:r,v0:o,cible:n})}function h9(e,t){e.geste=t,e.gesteDepuis=e.v}function IJ(e,t,n){if(e.mode==="retour"||e.mode==="fini")return;e.retourF=t;const o=Math.round(n)-Yn.retour-1;o<0?d9(e):e.attente=o}function qJ(e,t){const n=1+.75*t.peur,o=1.6*t.peur,r=1.5*(1-.3*t.peur),s=1+1.6*t.peur;for(const i of[-1,1]){const a=i<0?t.oG:t.oD;e.save(),e.translate(2+.8*o,i*(5+o)),e.scale(1/t.sx,1/t.sy),e.rotate(-t.th),e.translate(t.tete,0),t.rieur>.5?(e.strokeStyle=Ze,e.lineWidth=1.1,e.lineCap="round",e.beginPath(),e.moveTo(-2.8,1.2),e.lineTo(0,-1.3),e.lineTo(2.8,1.2),e.stroke()):a>.15?(e.fillStyle=Ze,e.beginPath(),e.ellipse(0,0,3.5*n,3.5*n*a,0,0,7),e.fill(),t.peur>.05&&(e.strokeStyle=W,e.lineWidth=.4,e.stroke()),e.fillStyle=W,e.beginPath(),e.ellipse(t.reg[0]*s,t.reg[1]*s*a,r,r*a,0,0,7),e.fill()):(e.strokeStyle=Ze,e.lineWidth=1,e.beginPath(),e.moveTo(-3*n,0),e.lineTo(3*n,0),e.stroke()),e.restore()}}function _J(e,t){e.save(),e.translate(t.cx,t.cy),e.rotate(t.th),e.scale(t.sx,t.sy),e.fillStyle=W,tm(e,t.queue),e.fill(),qJ(e,t),e.restore()}function OJ(e,t,n){const o=t.q;if(!o)return;const r=Math.cos(t.th),s=Math.sin(t.th),i=[t.cx-8*r*t.sx,t.cy-8*s*t.sx],a=o.K,c=Math.hypot(a[0]-i[0],a[1]-i[1]),u=[i[0]-r*c*.45,i[1]-s*c*.45],f=o.libre?[a[0],a[1]+c*.3]:[a[0],a[1]+c*.45],d=[],h=18;for(let M=0;M<=h;M++){const x=M/h,A=c9(i,u,f,a,x),w=l9(i,u,f,a,Math.min(.999,Math.max(.001,x))),C=Bm(-w[1],w[0]),E=o.ondule*Math.sin(Math.PI*x)*Math.sin(x*7-o.ph);d.push({x:A[0]+C[0]*E,y:A[1]+C[1]*E,devant:!0,helice:!1})}if(!o.libre){const M=Math.round(o.tours*24*o.extTours);for(let x=1;x<=M;x++){const A=x/24;d.push({x:a[0]+o.pas*A,y:a[1]+o.R*Math.sin(2*Math.PI*A),devant:Math.cos(2*Math.PI*A)>=0,helice:!0})}}const p=Math.max(2,Math.round(o.ext*d.length)),m=o.libre?h+1:h+1+Math.round(o.tours*24),g=Ef(1-(c-13)/60,.55,1),y=M=>d[M].helice?lt(1.3,2.4,Ef((m-1-M)/10)):lt(3,2.4,M/h)*lt(1,g,Math.sin(Math.PI*M/h)),b=(M,x,A)=>{const w=d[M-1],C=d[M];e.strokeStyle=A,e.lineWidth=x,e.beginPath(),e.moveTo(w.x,w.y),e.lineTo(C.x,C.y),e.stroke()};e.lineCap="round";for(let M=1;M<p;M++){const x=d[M];x.helice&&x.devant||b(M,y(M),W)}if(p>h+1){const M=d[p-1].x+2;e.lineCap="butt";const x=`rgb(${Pr().join(",")})`;e.strokeStyle=x,e.lineWidth=3.6,e.beginPath(),e.moveTo(a[0]+1.5,n),e.lineTo(M,n),e.stroke(),e.strokeStyle=W,e.lineWidth=1.5,e.beginPath(),e.moveTo(a[0],n),e.lineTo(M+4,n),e.stroke(),e.lineCap="round";for(let A=h+1;A<p;A++)d[A].devant&&b(A,y(A)+1,x);for(let A=h+1;A<p;A++)d[A].devant&&b(A,y(A),W)}}function UJ(e,t){e.fillStyle=et;for(const n of t.fumee){const o=n.u/n.vie;e.globalAlpha=(1-o)*n.a,e.beginPath(),e.arc(n.x+n.vx*n.u*(1-.4*o),n.y+n.vy*n.u*(1-.4*o),n.r0+o*n.g,0,7),e.fill()}e.globalAlpha=1}function NJ(e,t){t.doute<=0||(e.globalAlpha=t.doute,e.fillStyle=W,e.font="600 9px ui-monospace, SFMono-Regular, Menlo, monospace",e.textBaseline="middle",e.textAlign="left",e.fillText("?",t.cx+12,t.cy-4-t.douteY),e.globalAlpha=1)}function z2(e,t,n=1){if(!(t.a<=0||t.pts.length<6)){e.beginPath(),e.moveTo(t.pts[0],t.pts[1]);for(let o=2;o<t.pts.length;o+=2)e.lineTo(t.pts[o],t.pts[o+1]);e.closePath(),e.globalAlpha=Math.min(1,t.a)*n,e.fillStyle=Yx(t.col),e.fill(),e.globalAlpha=1}}function QJ(e,t){const n=t.pose;UJ(e,t);const o=t.mode==="arrivee"&&aM(t.t)&&t.chemin?fJ(t.vitrail,t.chemin,t.t-bs):null;if(o)for(const r of o.dos)z2(e,r);if(OJ(e,n,t.geo.K0[1]),_J(e,n),NJ(e,n),o)for(const r of o.devant)z2(e,r,p8.devant);for(const r of yJ(t.vitrail,t.geo))z2(e,r)}const ci=16,jJ=30,p9=e=>Math.max(ci,Math.min(jJ,Math.floor(e)));let Xt=null,Lt=null,li=null,Vy=null,Jy=[0,0];function GJ(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function Ed(){for(const e of Array.from(document.querySelectorAll(".g-cadre"))){const t=e.getBoundingClientRect();if(t.width>0&&t.height>0)return{cadre:e,r:t}}return null}function m9(){const e=D("tawCanvas"),t=e?.closest(".g-cadre");if(e&&t){const n=e.getBoundingClientRect(),o=t.getBoundingClientRect();if(n.width>0&&o.width>0)return[n.left-o.left,n.top-o.top]}return[1.5,1.5]}function zJ(){const e=Ed();return e?{w:e.r.width,h:e.r.height}:{w:l.width+3,h:l.height+3}}function g9(e,t){const n=Ed();if(!n)return null;const{r:o}=n;return e<o.left||e>o.right||t<o.top||t>o.bottom?null:[e-o.left,t-o.top]}function y9(e){if(!e)return null;const t=e.getBoundingClientRect();return t.width>0?g9(t.left+t.width/2,t.top+t.height/2):null}function K1(e){if(!Xt||e.type==="pointermove"&&e.pointerType!=="mouse")return;const t=g9(e.clientX,e.clientY);t&&h9(Xt,t)}function b9(){if(!Xt)return;const e=y9(document.activeElement);e&&h9(Xt,e)}function VJ(e){Xt&&$J(Xt,e.signal,y9(e.cible))}function JJ(e){if(!Lt||!li)return;const t=Math.max(1,Math.min(3,window.devicePixelRatio||1)),n=p9(e.top),o=Math.round(e.width+2*ci),r=Math.round(e.height+ci+n),s=`${e.left-ci}px`,i=`${e.top-n}px`;Lt.style.left!==s&&(Lt.style.left=s),Lt.style.top!==i&&(Lt.style.top=i),(Lt.width!==Math.round(o*t)||Lt.height!==Math.round(r*t))&&(Lt.width=Math.round(o*t),Lt.height=Math.round(r*t),Lt.style.width=`${o}px`,Lt.style.height=`${r}px`),li.setTransform(t,0,0,t,t*ci,t*n)}function WJ(){const e=Xt;if(!e)return;const t=Ed();if(e.mode==="fini"&&(l.spectateur=!1,l.phase==="play")){bu();return}if(li&&Lt){const n=t?.r??{left:0,top:0,width:l.width+3,height:l.height+3};JJ(n);const o=p9(n.top);li.clearRect(-ci,-o,n.width+2*ci,n.height+ci+o),QJ(li,e),Hx(li)}}function HJ(){const e=D("tiJouer");if(!e?.classList.contains("on")||e.classList.contains("fold"))return null;const t=Ed(),n=e.getBoundingClientRect();return!t||!(n.width>0)?null:{x:n.left+n.width/2-t.r.left,y:n.top+n.height/2-t.r.top,r:n.width/2}}const x9=ji({step(){Xt&&(Xt.vitrail.rond=Xt.vitrail.feuilles.length?HJ():null,FJ(Xt))},draw:WJ});function YJ(){const e=Xt?RJ(Xt):null;return e?{...e,x:e.x-Jy[0],y:e.y-Jy[1]}:null}function XJ(e,t){bu();const[n,o]=m9();Jy=[n,o];const{w:r,h:s}=zJ(),i=du()?Yn.coinTel:Yn.coin,a=Ed()?.r.top??125;Xt=AJ({F:[e+n,t+o],K0:[i,.75],tige:Yn.tige,centre:[r/2,s/2],largeur:r,hauteur:s,haut:a},{reduit:GJ()}),l.spectateur=!0,Lt=document.createElement("canvas"),Lt.className="zspectateur",Lt.setAttribute("aria-hidden","true"),document.body.appendChild(Lt),li=Lt.getContext("2d"),Vy=H.ecouter(VJ),document.addEventListener("pointerdown",K1,{capture:!0,passive:!0}),document.addEventListener("pointermove",K1,{capture:!0,passive:!0}),document.addEventListener("keydown",b9,{capture:!0}),x9.start()}function KJ(e,t,n){if(!Xt)return;if(!(n>0)){bu();return}const[o,r]=m9();IJ(Xt,[e+o,t+r],n/1e3*60)}function bu(){x9.stop(),Vy?.(),Vy=null,document.removeEventListener("pointerdown",K1,{capture:!0}),document.removeEventListener("pointermove",K1,{capture:!0}),document.removeEventListener("keydown",b9,{capture:!0}),Lt?.remove(),Lt=null,li=null,Xt=null,l.spectateur=!1}const rn=AB;function $w(e){return e.detour??={ox:0,oy:0,or:0,bx:0,by:0,bs:0},e.detour}const V2=e=>Math.abs(e)<.001?0:e;function J2(e){const t=e.detour;t&&(e.x+=t.bx,e.y+=t.by,e.rot+=t.bs,t.bx=V2(t.bx*rn.amorti),t.by=V2(t.by*rn.amorti),t.bs=V2(t.bs*rn.amorti))}function ZJ(e,t){const n=e.detour;n&&(n.ox+=n.bx,n.oy+=n.by,n.or+=n.bs,n.bx*=rn.amorti,n.by*=rn.amorti,n.bs*=rn.amorti,e.x+=n.ox*t,e.y+=n.oy*t,e.rot+=n.or*t)}function eW(e,t,n,o,r,s){const i=Math.min(1,s*s/(r*r)),a=n*n-o*o,c=2*n*o;let u=-i*(e*a+t*c),f=-i*(e*c-t*a);const d=-o,h=n,p=e*d+t*h,m=e*n+t*o,g=p===0?1:Math.sign(p);return u+=d*g*rn.biais*Math.abs(m)*i,f+=h*g*rn.biais*Math.abs(m)*i,[u,f]}function tW(e,t,n){for(const o of e){if((o.a??1)<.05)continue;const r=n(o);if(r!==null&&r<rn.arcMin)continue;const s=o.x-t.x,i=o.y-t.y,a=Math.hypot(s,i)||.001,c=t.r+rn.epaisseur+o.s*.5;if(a>=c+rn.portee)continue;const u=s/a,f=i/a,d=(o.px===void 0?0:o.x-o.px)-t.vx-u*t.dr,h=(o.py===void 0?0:o.y-o.py)-t.vy-f*t.dr;if(d*u+h*f<0){const[p,m]=eW(d,h,u,f,a,c),g=$w(o);g.bx+=p*rn.prise,g.by+=m*rn.prise,g.bs+=V((p*-f+m*u)*rn.prise*rn.tour*.02,-.08,.08)}if(a<c){const p=Math.min(rn.sortieMax,c-a);if(r!==null){const m=$w(o);m.ox+=u*p/r,m.oy+=f*p/r}o.x+=u*p,o.y+=f*p}}}const Tf=e=>{const t=V(e,0,1);return t*t*(3-2*t)},Wy=e=>1-(1-V(e,0,1))**3;function nW(e,t){const n=V(e,0,1)-1;return 1+(t+1)*n*n*n+t*n*n}const v9=2.5*fn.depassement;function oW(e,t,n){const o=Math.abs(e)/Math.max(1,t)+(n-.5)*.12;return Math.round(fn.etalement*V(o,0,1))}function rW(e){const t=fn.elan*fn.trajet/(3+v9),n=e.x+e.vx*t,o=e.y+e.vy*t,r=e.tx??e.x,s=e.ty??e.y;e.arc={x0:e.x,y0:e.y,c1x:n,c1y:o,c2x:n+(r-n)*.6,c2y:o+(s-o)*.6,r0:e.rot,s0:e.s}}function sW(e,t,n){const o=e.arc;if(!o)return;const r=V(t/fn.trajet,0,1),s=nW(r,v9),i=1-s,a=e.tx??o.x0,c=e.ty??o.y0;e.x=i*i*i*o.x0+3*i*i*s*o.c1x+3*i*s*s*o.c2x+s*s*s*a,e.y=i*i*i*o.y0+3*i*i*s*o.c1y+3*i*s*s*o.c2y+s*s*s*c,e.s=o.s0+(n-o.s0)*Wy(r);const u=o.r0+(e.spin??.08)*fn.trajet*.6*Wy(r),f=Math.round(u/(Math.PI/2))*(Math.PI/2);e.rot=u+(f-u)*Tf((r-.6)/.4)}function M9(e){return 1-Tf(e/fn.trajet)}function Hy(e){const t=(e+3)/fn.diffusion;return t<=0?{rayon:0,pigment:0,eclat:1}:{rayon:fn.tache*Wy(t),pigment:fn.pigment*.32*(1-Tf(t*.9-.1)),eclat:1-Tf(t*1.5)}}const w9=e=>e+fn.diffusion;function iW(e,t){const n=fn.diffusion*.35;return Tf((e-(t-n))/n)}function aW(e){const t=e/fn.bondPas;return t<=0||t>=1?1:1+fn.bond*.07*Math.sin(Math.PI*t)*(1-t*.3)}let kn=[],la=null,R0=null;function cW(){const e=new URLSearchParams(location.search).get("defi");return Al.find(t=>t===e)??null}function rae(e){R0=e}function A9(){kn=[],la=null,R0=cW()}function lW(){Ni("sac"),kn=Jt(Al);const e=kn[kn.length-1];if(kn.length>1&&e===la){const t=$e()*(kn.length-1)|0;kn[kn.length-1]=kn[t],kn[t]=e}}function uW(){return kn.length||lW(),R0?(la=R0,R0=null,kn=kn.filter(e=>e!==la),la):(la=kn.pop(),la)}const Yy={pixele:"Oracle",memoire:"Réminiscence",carte:"Méridien",code:"Arcane",compte:"Abaque",parfait:"Clepsydre",pansophie:"Pansophie"};let so=null,Tn=null,jn=null,Un=null,qo=null,en=null;const C9=1.2,k9=1.4;let Z1=2.4,Xy=0,L9=0,Ky=!1,E9={x:0,y:0};function fW(){Tn=null}function dW(){try{return getComputedStyle(document.documentElement).getPropertyValue("--sans").trim()||"system-ui,sans-serif"}catch{return"system-ui,sans-serif"}}function Nh(e,t){return`${m8} ${e}px ${t}`}function Zy(e){try{e.letterSpacing=g8}catch{}}function hW(e,t,n,o){try{const r=dW(),s=document.createElement("canvas");let i=s.getContext("2d");if(!i)return null;let a=Math.round(Math.min(n*.72,pB));Zy(i),i.font=Nh(a,r);let c=i.measureText(e).width||1;const u=Math.max(60,t*mB);c>u&&(a=Math.max(17,Math.floor(a*u/c)),i.font=Nh(a,r),c=i.measureText(e).width||1);const f=Math.ceil(c)+12,d=Math.ceil(a*1.6)+12;if(s.width=f,s.height=d,i=s.getContext("2d"),!i)return null;Zy(i),i.font=Nh(a,r),i.textAlign="center",i.textBaseline="middle",i.fillStyle="#000",i.fillText(e,f/2,d/2);const h=i.getImageData(0,0,f,d).data;let p=null,m=4,g=1e9;for(let y=2;y<=6;y++){const b=[];for(let x=1;x<d;x+=y)for(let A=1;A<f;A+=y)h[(x*f+A)*4+3]>120&&b.push([A-f/2,x-d/2]);if(!b.length)continue;const M=Math.abs(b.length-o);M<g&&(g=M,p=b,m=y)}return p?{points:p,step:m,fs:a,pw:f,ph:d,fam:r}:null}catch{return null}}function S9(){return u1[Math.random()*u1.length|0]}function pW(){if(l.injecting)return;const{relic:e}=l;e&&(l.injecting=!0,l.injPhase="blink",l.injT=0,l.invulnTimer=0,e.s0=e.s,e.rot=0,E9={x:e.x,y:e.y},l.shards=[])}function mW(){const{height:e}=l;l.shards=[];const t=[];for(const o of l.obs){if(o.dead)continue;const r=o.x+(o.w??0)/2,s=o.cy??0,i=o.gap??0;if(o.t==="couloir")for(const[,a,,c]of nd(o,e))t.push([r,a,c,o.w??ge]);else if(o.t==="gate"){const a=o.half??0;t.push([r,s-a,s-i/2,o.w??ge]),t.push([r,s+i/2,s+a,o.w??ge])}else{const a=o.y??o.cy??e/2;t.push([o.x,a-8,a+8,16])}}const n=(o,r,s,i,a)=>{const c=Math.random()*Math.PI*2,u=s+Math.random()*i;l.shards.push({x:o,y:r,s:a,s0:a,rot:Math.random()*Math.PI,vx:Math.cos(c)*u,vy:Math.sin(c)*u,spin:(Math.random()-.5)*.26,col:S9()})};for(const[o,r,s,i]of t){const a=Math.max(4,s-r),c=Math.max(6,Math.min(26,Math.round(a/11)));for(let u=0;u<c;u++)n(o+(Math.random()-.5)*i,r+Math.random()*a,2,7.2,3+Math.random()*6)}l.obs=[],l.floats=[]}function gW(e,t,n,o,r,s=Math.random){const i=e.length;for(;e.length<t;){const a=i?e[s()*i|0]:null,c=a?Math.max(3,a.s*(.7+s()*.3)):3+s()*4,u=a?Math.hypot(a.vx,a.vy):0,f=a&&u>.01?Math.atan2(a.vy,a.vx)+(s()-.5)*1.2:s()*Math.PI*2,d=Math.max(.8,u)*(.7+s()*.6)+(a?0:1.6*s()),h=(a?a.s:6)*s(),p=s()*Math.PI*2,m=(a?a.x:r.x)+Math.cos(p)*h,g=(a?a.y:r.y)+Math.sin(p)*h;e.push({x:V(m,c,n-c),y:V(g,c,o-c),s:c,s0:c,rot:s()*Math.PI,vx:Math.cos(f)*d,vy:Math.sin(f)*d,spin:(s()-.5)*.2,col:a?.col??S9()})}}function yW(){if(!so)return;const e=V(l.shards.length,170,460),t=hW(l.injName,so.w,so.h,e);if(!t||!t.points.length){l.shards=[];return}Z1=Math.max(1.6,t.step*.68),Tn={cx:so.cx,cy:so.cy,fs:t.fs,pw:t.pw,ph:t.ph,fam:t.fam,txt:l.injName};const n=window.devicePixelRatio||1;try{jn=document.createElement("canvas"),jn.width=Math.round(t.pw*C9*n),jn.height=Math.round(t.ph*k9*n),Un=jn.getContext("2d"),qo=document.createElement("canvas"),qo.width=jn.width,qo.height=jn.height,en=qo.getContext("2d")}catch{jn=null,Un=null,qo=null,en=null}gW(l.shards,t.points.length,l.width,l.height,E9);const o=l.shards.slice().sort((f,d)=>f.x-d.x||f.y-d.y),r=t.points.slice().sort((f,d)=>f[0]-d[0]||f[1]-d[1]),s=o.length,i=r.length,a=new Array(s).fill(!1),c=r.reduce((f,d)=>Math.max(f,Math.abs(d[0])),1);for(let f=0;f<i;f++){const d=Math.min(s-1,Math.floor(f*s/i));let h=d;for(;h<s&&a[h];)h++;if(h>=s)for(h=d;h>=0&&a[h];)h--;if(h<0||h>=s)continue;a[h]=!0;const p=o[h],m=r[f];p.tx=so.cx+m[0],p.ty=so.cy+m[1],p.keep=!0,p.cf=p.col??W,p.depart=oW(m[0],c,Math.random()),p.pose=p.depart+fn.trajet,p.a=1}const u=[];for(let f=0;f<s;f++){const d=o[f];if(a[f]){u.push(d);continue}const h=Math.atan2(d.y-so.cy,d.x-so.cx);delete d.tx,d.keep=!1,d.nx=Math.cos(h),d.ny=Math.sin(h),d.dly=Math.random(),d.a=1}Xy=u.reduce((f,d)=>Math.max(f,d.pose??0),0),Ky=R9(),L9=w9(Xy)+(Ky?0:fn.bondPas)}const W2=new Map;function Iw(e,t){const n=`${e}${t?"+":""}`;if(W2.has(n))return W2.get(n)??null;let o=null;try{o=document.createElement("canvas"),o.width=64,o.height=64;const r=o.getContext("2d");if(!r)throw new Error("2d");const[s,i,a]=[1,3,5].map(f=>parseInt(e.slice(f,f+2),16)),c=f=>`rgba(${s},${i},${a},${f})`,u=r.createRadialGradient(32,32,0,32,32,32);u.addColorStop(0,c(1)),t&&u.addColorStop(.55,c(.85)),u.addColorStop(1,c(0)),r.fillStyle=u,r.fillRect(0,0,64,64)}catch{o=null}return W2.set(n,o),o}function P9(e,t,n,o){Zy(e),e.font=Nh(t.fs,t.fam),e.textAlign="center",e.textBaseline="middle",e.fillStyle=W,e.fillText(t.txt,n,o)}function bW(e){if(Tn){if(l.injPhase==="mot"){xW(e,Tn);return}l.injPhase==="tirage"&&(e.save(),P9(e,Tn,Tn.cx,Tn.cy),e.restore())}}function xW(e,t){const n=l.injT;for(const h of l.shards){if(!h.keep||h.pose===void 0)continue;const p=Hy(n-h.pose);if(p.pigment<=.005)continue;const m=Iw(h.cf??W,!1);if(!m)continue;const g=Z1*p.rayon*1.7;e.globalAlpha=p.pigment,e.drawImage(m,(h.tx??0)-g,(h.ty??0)-g,2*g,2*g)}e.globalAlpha=1;const o=Iw("#000000",!0);if(!en||!qo||!Un||!jn||!o)return;const r=window.devicePixelRatio||1,s=t.pw*C9,i=t.ph*k9,a=t.cx-s/2,c=t.cy-i/2,u=w9(Xy);Un.setTransform(1,0,0,1,0,0),Un.clearRect(0,0,jn.width,jn.height),Un.setTransform(r,0,0,r,0,0);for(const h of l.shards){if(!h.keep||h.pose===void 0)continue;const p=Z1*Hy(n-h.pose).rayon;p<=0||Un.drawImage(o,(h.tx??0)-a-p,(h.ty??0)-c-p,2*p,2*p)}const f=iW(n,u);f>0&&(Un.globalAlpha=f,Un.fillStyle="#000",Un.fillRect(0,0,s,i),Un.globalAlpha=1),en.setTransform(1,0,0,1,0,0),en.globalCompositeOperation="source-over",en.clearRect(0,0,qo.width,qo.height),en.setTransform(r,0,0,r,0,0);const d=Ky?1:aW(n-u);en.translate(s/2,i/2),en.scale(d,d),P9(en,t,0,0),en.globalCompositeOperation="destination-in",en.setTransform(1,0,0,1,0,0),en.drawImage(jn,0,0),en.globalCompositeOperation="source-over",e.drawImage(qo,a,c,s,i)}function T9(){D("tiScoreSlot")?.classList.remove("on"),n9(),l.tapArm=!1}function vW(){D("tawInject")?.classList.add("on")}function MW(){const e=D("tawInject");e&&(e.classList.remove("on"),l.tapArm=!1)}function wW(){T9();const{width:e,height:t}=l;let n=Math.max(120,e*.9),o=78,r=e/2,s=t*.42;try{const i=D("tawInject"),a=D("tiBand"),c=D("tawCanvas");if(i&&a&&c){i.style.visibility="hidden",i.style.display="flex";const u=a.getBoundingClientRect(),f=c.getBoundingClientRect();u.width>40&&(n=u.width,o=u.height,r=u.left+u.width/2-f.left,s=u.top+u.height/2-f.top),i.style.display="",i.style.visibility=""}}catch{}so={cx:r,cy:s,w:n,h:o}}let Sa=0,yl=0,Df=!1;const AW=l1.attente;function D9(e,t){return Math.floor(Math.floor(e)*Math.max(1,t))}function CW(e,t,n){return Math.floor(D9(e,t)*af(n))}function B9(){Sa&&clearTimeout(Sa),yl&&clearTimeout(yl),Sa=0,yl=0}function R9(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function F9(){Sa&&clearTimeout(Sa),Sa=0,!(Df||!l.injecting)&&(Df=!0,D("tiScoreSlot")?.classList.add("on"),rc.onStake(Math.floor(l.souffle),Math.max(1,l.mult),af(tJ())))}function kW(e){Df&&ut.setMult(af(e))}function LW(){l.injPhase="tirage",l.rouletteDone=!0,l.chosenKey&&(ZV(kW),B9(),Df=!1,l.tapArm=!0,Sa=setTimeout(F9,AW))}function qw(e,t,n,o){e.x+=e.vx,e.y+=e.vy,e.vx*=t,e.vy*=t,e.rot+=e.spin??.08;const r=e.s*Math.max(Math.abs(Math.cos(e.rot)),Math.abs(Math.sin(e.rot)));e.y<r?(e.y=r,e.vy=-e.vy*.72):e.y>o-r&&(e.y=o-r,e.vy=-e.vy*.72),e.x<r?(e.x=r,e.vx=-e.vx*.72):e.x>n-r&&(e.x=n-r,e.vx=-e.vx*.72)}function EW(e,t){e.vx*=.9,e.vy*=.9,e.x+=e.vx,e.y+=e.vy;const n=V((t-4-(e.dly??0)*12)/18,0,1);e.a=1-n,e.x+=(e.nx??0)*2.4*n,e.y+=(e.ny??0)*2.4*n}function _w(e){const t=YJ();t&&tW(l.shards,t,n=>e!==null&&n.keep&&e>=(n.depart??0)?M9(e-(n.depart??0)):null);for(const n of l.shards)n.px=n.x,n.py=n.y}function SW(){const{width:e,height:t}=l;if(l.injPhase==="blink"){l.injT++;const{relic:n}=l;if(n){const o=Math.min(1,l.injT/dB);n.s=(n.s0??n.s)*(1-o),n.rot+=.06+.5*o,o>=1&&(l.relic=null)}l.injT>=fB&&(l.relic=null,mW(),XJ(l.birdX,l.birdY),l.injPhase="burst",l.injT=0)}else if(l.injPhase==="burst"){l.injT++;for(const n of l.shards)qw(n,.994,e,t),J2(n);if(_w(null),l.injT>=hB){wW();const n=uW();l.chosenKey=n,l.injName=Yy[n].toUpperCase(),yW(),T9(),vW(),l.injPhase="mot",l.injT=0}}else if(l.injPhase==="mot"){l.injT++;const n=l.injT;for(const o of l.shards){if(!o.keep){EW(o,n),J2(o);continue}const r=o.depart??0;if(n<r){qw(o,.95,e,t),J2(o);continue}o.arc||rW(o),sW(o,n-r,Z1),ZJ(o,M9(n-r)),o.a=Hy(n-(o.pose??0)).eclat}_w(n),n>=L9&&(l.shards=[],jn=null,Un=null,qo=null,en=null,so=null,LW())}for(const n of l.pulses)n.life++;return l.pulses=l.pulses.filter(n=>n.life<h8),l.injPhase!=="tirage"}function PW(){if(!l.tapArm||!l.injecting||l.injPhase!=="tirage"||!l.chosenKey)return!1;l.tapArm=!1;const e=eJ();F9(),l.mise=CW(l.souffle,l.mult,e);const t=ut.valider(l.mise),n=l.chosenKey,o=()=>{if(yl=0,!(!l.injecting||l.chosenKey!==n)){if(l.phase==="paused"){yl=setTimeout(o,400);return}rc.onLaunch(n,e)}},r=R9()?0:st.lancer+(t?VS:0);return r>0?yl=setTimeout(o,r):o(),!0}function $9(){B9(),n9(),Df=!1,l.injecting=!1,l.injPhase="none",l.rouletteDone=!1,l.chosenKey=null,l.shards=[],l.pulses=[],l.injT=0,l.injName="",l.tapArm=!1,so=null,Tn=null,jn=null,Un=null,qo=null,en=null}function TW(){const e=D("tawCanvas");if(!Tn||!e)return null;try{const t=e.getBoundingClientRect();return{txt:Tn.txt,fs:Tn.fs,fam:Tn.fam,weight:m8,track:g8,x:t.left+Tn.cx,y:t.top+Tn.cy}}catch{return null}}const He={active:!1,dx:0,dy:0,cote:0},Bf=Math.PI/180;function I9(e,t){const n=e*Bf,o=t*Bf;return{x:-Math.sin(o)*Math.cos(n),y:Math.sin(n),z:Math.cos(n)*Math.cos(o)}}function q9(e,t){const n=t*Bf,o=Math.cos(n),r=Math.sin(n);return{x:e.x*o-e.y*r,y:e.x*r+e.y*o,z:e.z}}function _9(e){return{pitch:Math.atan2(e.y,e.z)/Bf,roll:Math.asin(Math.max(-1,Math.min(1,-e.x)))/Bf}}function eb(e,t){let n=e-t;for(;n>180;)n-=360;for(;n<=-180;)n+=360;return n}function tb(e){const t=(Math.abs(e)-ha.mort)/ha.plein;return t<=0?0:Math.sign(e)*Math.pow(Math.min(1,t),ha.courbe)}function DW(e,t){let n=tb(eb(e.roll,t.roll)),o=tb(eb(e.pitch,t.pitch));const r=Math.hypot(n,o);return r>1&&(n/=r,o/=r),{dx:n,dy:o}}function O9(){const e=screen.orientation?.angle;return typeof e=="number"?e:window.orientation??0}function U9(){return(Math.round(O9())%360+360)%360}const Ql=new Map;let Ow=null,ua=[],Uw=0;function N9(){Ql.clear(),ua=[],He.dx=0,He.dy=0,He.cote=0}function BW(e){let t=0,n=0;for(const o of e)t+=o.pitch,n+=o.roll;return{pitch:t/e.length,roll:n/e.length}}function Qh(e){D("taw")?.classList.toggle("prise",e)}function RW(e,t,n=performance.now()){if(e===null||t===null)return;const o=U9(),r=_9(q9(I9(e,t),o));o!==Ow&&(Ow=o,ua=[],He.dx=0,He.dy=0,He.cote=0,Qh(!1));let s=Ql.get(o);if(!s){if(ua.length||(Uw=n,Qh(!0)),ua.push(r),n-Uw<ha.prise){Nw();return}s=BW(ua),Ql.set(o,s),ua=[],Qh(!1)}const i=DW(r,s);He.dx+=(i.dx-He.dx)*ha.lissage,He.dy+=(i.dy-He.dy)*ha.lissage,He.cote+=(tb(eb(r.roll,s.roll))-He.cote)*ha.lissage,Math.abs(He.dx)<.02&&(He.dx=0),Math.abs(He.dy)<.02&&(He.dy=0),Math.abs(He.cote)<.02&&(He.cote=0),Nw()}function Nw(){He.active||(He.active=!0,D("taw")?.classList.add("tilt"))}let Qw=!1,jw=!1,Yi=null;const ep=new Set;function Gw(){jw||(jw=!0,window.addEventListener("deviceorientation",FW))}function FW(e){if(e.beta===null||e.gamma===null)return;const t=performance.now();if(ep.size){const n=_9(q9(I9(e.beta,e.gamma),O9()));for(const o of ep)o(n,t)}RW(e.beta,e.gamma,t)}function tp(){if(Yi)return Yi;if(typeof matchMedia!="function"||!matchMedia(td).matches)return Promise.resolve(!1);const e=window.DeviceOrientationEvent;if(!e)return Promise.resolve(!1);const t=e.requestPermission;return typeof t!="function"?(Gw(),Yi=Promise.resolve(!0),Yi):(Yi=t.call(e).then(n=>(n==="granted"&&Gw(),n==="granted")).catch(()=>(Yi=null,!1)),Yi)}function Q9(e){return ep.add(e),()=>ep.delete(e)}function $W(e){Ql.clear(),Ql.set(U9(),{...e}),ua=[],Qh(!1)}function j9(){return Ql.size>0}function IW(){if(Qw||(Qw=!0,!matchMedia(td).matches))return;const e=window.DeviceOrientationEvent;if(!e)return;if(typeof e.requestPermission!="function"){tp();return}const t=n=>{n.target instanceof Element&&n.target.closest("[data-sans-capteur]")||tp().then(o=>{o&&document.removeEventListener("click",t,!0)})};document.addEventListener("click",t,!0)}const En={u:!1,d:!1,l:!1,r:!1},Sn={active:!1,dx:0,dy:0};function qW(){let e=0,t=0,n=0;const o=En.l||En.r||En.u||En.d;return Sn.active?(e=Sn.dx,t=Sn.dy,n=e):o||!He.active?(En.l&&(e-=1),En.r&&(e+=1),En.u&&(t-=1),En.d&&(t+=1),n=e):(e=He.dx,t=He.dy,n=He.cote),{dx:e,dy:t,mag:Math.hypot(e,t),cote:n}}function Fm(){En.u=!1,En.d=!1,En.l=!1,En.r=!1,Sn.active=!1,Sn.dx=0,Sn.dy=0}function zw(e){switch(e.key){case"ArrowUp":case"w":case"W":case"z":case"Z":return"u";case"ArrowDown":case"s":case"S":return"d";case"ArrowLeft":case"a":case"A":case"q":case"Q":return"l";case"ArrowRight":case"d":case"D":return"r";default:return null}}let Vw=!1;function _W(e){Vw||(Vw=!0,rr(t=>{if(l.phase==="suspended"||l.phase==="cashing")return!1;if(t.key==="p"||t.key==="P")return l.phase==="play"||l.phase==="paused"?(e.togglePause(),t.preventDefault(),!0):!1;if((t.key==="Enter"||t.key===" ")&&!t.repeat&&e.fireTirage()||l.injecting)return t.preventDefault(),!0;if(!l.live||l.phase==="paused")return!1;if(t.key===" "||t.code==="Space")return e.activateSlow(),t.preventDefault(),!0;if(t.key==="Shift")return pS(),t.preventDefault(),!0;const n=zw(t);return n?(En[n]=!0,t.preventDefault(),!0):!1},{section:"taw"}),document.addEventListener("keyup",t=>{const n=zw(t);n&&(En[n]=!1)}),px(Fm),IW(),UW(),OW(e),NW(e))}function OW(e){const t=D("tiJouer");if(!t)return;const n=o=>{l.tapArm&&e.fireTirage()&&(o.preventDefault(),o.stopPropagation())};t.addEventListener("pointerdown",n),t.addEventListener("click",n)}function UW(){const e=D("tawStick"),t=D("tawKnob");if(!e||!t)return;const n=32,o=4;let r=null,s=0,i=0;function a(u,f){const d=Math.hypot(u,f),h=d>n?n/d:1;t.style.transform=`translate(calc(-50% + ${u*h}px),calc(-50% + ${f*h}px))`,d<o?(Sn.dx=0,Sn.dy=0):(Sn.dx=u/d,Sn.dy=f/d)}e.addEventListener("pointerdown",u=>{u.preventDefault(),u.stopPropagation();const f=e.getBoundingClientRect();s=f.left+f.width/2,i=f.top+f.height/2,r=u.pointerId;try{e.setPointerCapture(r)}catch{}Sn.active=!0,a(u.clientX-s,u.clientY-i)}),e.addEventListener("pointermove",u=>{u.pointerId===r&&(u.preventDefault(),a(u.clientX-s,u.clientY-i))});const c=u=>{u.pointerId===r&&(r=null,Sn.active=!1,Sn.dx=0,Sn.dy=0,t.style.transform="translate(-50%,-50%)")};e.addEventListener("pointerup",c),e.addEventListener("pointercancel",c)}function NW(e){const t=D("tawCanvas");t&&t.addEventListener("pointerdown",n=>{if(n.pointerType!=="touch")return;const o=t.getBoundingClientRect();n.preventDefault(),n.clientX-o.left<o.width/2?e.activateSlow():pS()})}function xc(){return l.invulnTimer>0||l.apercu||l.bouOn?!1:hC()?(l.invulnTimer=90,l.stunTimer=90,!1):(l.lives--,l.lives>0&&(gV(),l.coups++),l.invulnTimer=90,l.stunTimer=90,l.rebuildT=0,l.mult>1&&(l.mult=1,cd(!1),l.floats.push({x:l.birdX,y:l.birdY-42,t:"✦ ×1",life:60,col:yx})),l.lives<=0?(rc.onDeath(),!0):!1)}function QW(){const e=Math.floor(l.souffle);l.souffle=0,Yu(0),e>0&&l.floats.push({x:l.birdX,y:l.birdY-24,t:`◇ −${e}`,life:60,col:yx}),l.mult>1&&(l.mult=1,cd(!1)),l.lives=0,l.invulnTimer=0,l.stunTimer=0,rc.onDeath()}function jW(){l.cycleStep=l.gatesPassed%6,l.cycleNum=Math.floor(l.gatesPassed/6),l.inRushPhase=l.cycleStep<3,l.targetSpeed=2.4*SR(tf())*z8(l.width)*PI(),l.targetGap=V(130-Math.min(45,l.progress*.025),65,170),l.intervalMul=l.inRushPhase?.65:Math.max(1,1.4-l.cycleNum*.06)}function GW(e){if(e.phase==="forward"){e.x-=l.currentSpeed*l.slowMul*Pl(e.x),e.x<-40&&(e.phase="gone",e.pauseLeft=30);return}if(e.phase==="gone"){e.pauseLeft=(e.pauseLeft??0)-1,e.pauseLeft<=0&&(e.phase="returning",e.x=-40);return}const t=e.phase==="returning"?1:-1;e.x+=t*1.3*l.slowMul,e.phase==="returning"&&e.x>=l.width/4?e.phase="inward":e.phase==="inward"&&e.x<-40&&(e.phase="done")}function zW(e){const{height:t}=l,n=e.amort??.96;let o=e.vx0??0,r=e.vy0??0;const s=(e.s??12)*.5;let i=e.x+(o-l.currentSpeed*Pl(e.x))*l.slowMul,a=(e.y??0)+r*l.slowMul,c=!1;a<an+s?(a=2*(an+s)-a,r<0&&(r=-r)):a>t-an-s&&(a=2*(t-an-s)-a,r>0&&(r=-r));for(const u of l.obs){if(u===e||u.dead||u.t==="heart"||ps(u)||Sr(u)||u.vx0||u.vy0||u.t==="couloir")continue;const f=[];if(u.t==="gate"){const d=u.cy??0,h=u.half??0,p=u.gap??0,m=u.w??ge;f.push([u.x,d-h,u.x+m,d-p/2]),f.push([u.x,d+p/2,u.x+m,d+h])}else if(u.t==="bomb")f.push([u.x-7,(u.y??0)-7,u.x+7,(u.y??0)+7]);else if(u.t==="bombsq")f.push([u.x-8,(u.y??0)-8,u.x+8,(u.y??0)+8]);else{const d=u.w?u.w/2:u.s?u.s/2:8,h=u.h?u.h/2:u.s?u.s/2:8;f.push([u.x-d,(u.y??0)-h,u.x+d,(u.y??0)+h])}for(const d of f){const h=V(i,d[0],d[2]),p=V(a,d[1],d[3]),m=i-h,g=a-p,y=m*m+g*g;if(y>=s*s)continue;c=!0;let b,M;if(y>1e-4){const A=Math.sqrt(y);b=m/A,M=g/A;const w=s-A;i+=b*w,a+=M*w}else{const A=i-d[0],w=d[2]-i,C=a-d[1],E=d[3]-a,L=Math.min(A,w,C,E);L===A?(b=-1,M=0,i=d[0]-s):L===w?(b=1,M=0,i=d[2]+s):L===C?(b=0,M=-1,a=d[1]-s):(b=0,M=1,a=d[3]+s)}const x=o*b+r*M;x<0&&(o-=2*x*b,r-=2*x*M)}}o*=n,r*=n,Math.abs(o)<.05&&(o=0),Math.abs(r)<.05&&(r=0),e.x=i,e.y=a,e.vx0=o,e.vy0=r,c&&(e.t==="bomb"||e.t==="bombsq")&&SC(e)}const js={tous:5,ecart:7,elan:.9,derive:1.2,vie:20};function VW(e,t,n){const o=(Math.random()-.5)*4;l.smoke.push({x:l.birdX+e*js.ecart+0,y:l.birdY+t*js.ecart+o,vx:e*js.elan,vy:t*js.elan,life:js.vie,maxLife:js.vie,r0:2,a:.26,glycine:n})}function Jw(){if(l.phase!=="play")return!1;const{dx:e,dy:t,mag:n,cote:o}=qW();__(e,t,n);const r=!l.apercu&&!l.dlLock&&(!pa()||Jg())&&(!l.injecting||l.injPhase==="blink");let s=0,i=0;if(n>.001&&r){const x=e/n,A=t/n,w=mi*(l.injecting?.45:1)*Math.min(1,n),C=x<0?LR(l.currentSpeed*l.slowMul):1,E=l.birdX,L=l.birdY;l.birdX=V(l.birdX+x*w*C,De,l.width-De),l.birdY=V(l.birdY+A*w,an+De,l.height-an-De),s=(l.birdX-E)/(mi*C),i=(l.birdY-L)/mi}n>.001?(l.lookX=e/n,l.lookY=t/n):(l.lookX*=.85,l.lookY*=.85,Math.abs(l.lookX)<.05&&(l.lookX=0),Math.abs(l.lookY)<.05&&(l.lookY=0));const a=FR(l.agite,l.penche,r&&Math.hypot(s,i)>.05,Math.max(-1,Math.min(1,i*1.4)));l.agite=a.agite,l.penche=a.penche,l.smokeTimer++;const c=IR();r&&l.smokeTimer%js.tous===0&&s<-.35&&VW(1,0,c),XG(),WG();for(const x of l.smoke)x.vx===void 0?x.x-=Be.derive:(x.x+=x.vx-(x.derive??js.derive),x.y+=x.vy??0,x.vx*=.9,x.vy=(x.vy??0)*.9),x.life--;l.smoke=l.smoke.filter(x=>x.life>0),VG(r,i,c),Rz(),l.slowActive&&(l.slowTimer--,l.slowGauge=Math.max(0,l.slowTimer/xx),l.slowTimer<=0&&(l.slowActive=!1)),l.invulnTimer>0&&l.invulnTimer--,l.stunTimer>0&&l.stunTimer--,l.rebuildT>0&&l.rebuildT--,!l.injecting&&!l.slowActive&&!l.dlLock&&!El("bleue")&&l.slowGauge<1&&(l.slowGauge=Math.min(1,l.slowGauge+1/MB)),!l.injecting&&!l.dlLock&&!El("rouge")&&!l.bouOn&&l.wipeGauge<1&&(l.wipeGauge=Math.min(1,l.wipeGauge+1/wB)),l.wipeFlash>0&&l.wipeFlash--;const u=l.injPhase==="blink"?v0.relique:l.slowActive?v0.ralenti:1;if(l.frein=DR(l.frein,u),l.slowMul=l.frein*l.bouVit,jW(),l.currentSpeed+=(l.targetSpeed-l.currentSpeed)*.05,l.currentGap+=(l.targetGap-l.currentGap)*.05,!l.injecting){if(qI(),_I(QW))return!1;iz(),nj(),pj(o)}cm(),xk();let f=l.tnPhase==="warn"?0:1;if(l.tnPhase==="active"&&l.tn){const x=V((l.tn.x-l.width*.55)/(l.width*.3),0,1);f=1+(ZD-1)*x*l.tn.fade}const d=f*l.bouVit*CR(l.width,l.height)*(l.apercu?cB:1);l.spawnTimer-=d,l.couloirCD>0&&(l.couloirCD-=d),l.porteCD>0&&(l.porteCD-=d),l.serieCD>0&&(l.serieCD-=d),NI();const h=l.progress+kR(),p=h<300?Math.max(40,Math.round(100-h*.04)):Math.max(28,Math.round(88-(h-300)*.05)),m=Math.round(Math.max(18,Math.round(p*l.intervalMul))*aB),g=!l.injecting&&!Sx(l),y=g||!l.injecting&&(l.gcOuverture>=0||l.gcPhase==="montee"&&!_4());g&&!y1(l)&&dk.relics&&(l.relicTimer--,l.relicTimer<=0&&!l.relic&&l.souffle>=uB&&(nz(),l.relicTimer=d8)),y&&l.mult<vg&&(l.braiseTimer--,l.braiseTimer<=0&&!l.braise&&(oz(),l.braiseTimer=rB)),l.spawnTimer<=0&&(!l.injecting&&f$()?l.spawnTimer=4:(!l.injecting&&l.dlPhase==="none"&&!cz()&&!pa()&&!_4()&&(l.svPhase==="salve"?pz():p$()),l.spawnTimer=l.svPhase==="salve"?lz(m):m));for(const x of l.obs)if(x.pvx=x.x,x.pvy=x.t==="couloir"||x.t==="gate"?x.cy??0:x.y??0,x.ar&&!x.tnFree)GW(x);else if(x.bouncy)zW(x);else if(x.libre){const A=(x.plaqT??0)>0?l.tnScroll:Pl(x.x);x.x+=((x.vx0??0)-l.currentSpeed*A)*l.slowMul,x.y=(x.y??0)+(x.vy0??0)*l.slowMul,x.vx0=(x.vx0??0)*.988,x.vy0=(x.vy0??0)*.988,x.tnR=(x.tnR??0)+(x.om??0)*l.slowMul,x.om=(x.om??0)*.995,x.t==="dislo"&&(x.rotA=(x.rotA??0)+(x.omA??0)*l.slowMul,x.rotB=(x.rotB??0)+(x.omB??0)*l.slowMul)}else{let A=-l.currentSpeed*(x.t==="couloir"?l.tnScroll:Pl(x.x)),w=0;x.vx0&&(A+=x.vx0,x.vx0*=.93,Math.abs(x.vx0)<.05&&(x.vx0=0)),x.vy0&&(w=x.vy0,x.vy0*=.93,Math.abs(x.vy0)<.05&&(x.vy0=0)),x.x+=A*l.slowMul,x.y=(x.y??0)+w*l.slowMul}if(o$(),UI(),OI(),Cz(),SI()&&nQ(),l.obs=l.obs.filter(x=>x.dead?!1:x.ar&&!x.tnFree?x.phase!=="done":x.x>-80&&x.x<l.width+80),!l.injecting&&!pa()){for(const x of l.obs)if(!(x.dead||x.inerte||ps(x)||Sr(x))){if(x.t==="gate"){if(lr(x,()=>Yv(x))&&xc())return!1;const A=x.cy??0,w=x.gap??0,C=x.w??ge;if((x.flash??0)>0&&(x.flash=(x.flash??0)-1),!x.scored&&x.x+C/2<=l.birdX)if(x.scored=!0,l.gatesPassed++,!l.apercu&&l.birdY>A-w/2&&l.birdY<A+w/2){const E=w<=80?40:w<=120?15:5;l.progress+=E,l.souffle+=E,x.flash=16,l.floats.push({x:x.x+C/2,y:A,t:`+${E}`,life:42,col:$a}),x.series&&(x.series.ok>=0&&x.series.ok++,x.sLast&&x.series.ok===x.series.total&&(l.progress+=50,l.souffle+=50,l.floats.push({x:x.x+C/2,y:A-22,t:"+50",life:60,col:$a}),oV()))}else x.series&&(x.series.ok=-1)}else if(x.t==="batt"){if(lr(x,()=>ez(x))&&xc())return!1}else if(x.t==="couloir"){if(lr(x,()=>Xv(x))&&xc())return!1;!x.passe&&x.x+(x.w??ge)<=l.birdX&&(x.passe=!0,l.couloirsPassed++)}else if(x.t==="bomb"){if(x.life=(x.life??0)+1,lr(x,()=>dw(x,7))&&xc())return!1;if(x.life>=(x.fuse??0)){x.dead=!0;const A=[4,3,4];Pg(x).map((C,E)=>[(A[E]??4)*Math.cos(C),(A[E]??4)*Math.sin(C)]).forEach((C,E)=>{x.nested&&E===1?l.obs.push({t:"bomb",x:x.x,y:x.y??0,life:0,fuse:p5(x.x,C[0]),nested:!1,vx0:C[0],vy0:C[1],bouncy:!0,...v1("bomb")}):l.obs.push({t:"dot",x:x.x,y:x.y??0,s:12,vx0:C[0],vy0:C[1],bouncy:!0})})}}else if(x.t==="bombsq"){if(x.life=(x.life??0)+1,lr(x,()=>tz(x,8))&&xc())return!1;if(x.life>=(x.fuse??0)){x.dead=!0;const A=[8.5,6,8.5];Pg(x).map((C,E)=>[(A[E]??8.5)*Math.cos(C),(A[E]??8.5)*Math.sin(C)]).forEach((C,E)=>{if(x.nested&&E===1){l.obs.push({t:"bombsq",x:x.x,y:x.y??0,life:0,fuse:p5(x.x,C[0]),nested:!1,vx0:C[0],vy0:C[1],bouncy:!0,amort:.97,...v1("bombsq")});return}l.obs.push({t:"dot",x:x.x,y:x.y??0,s:12,vx0:C[0],vy0:C[1],bouncy:!0,amort:.97})})}}else if(x.t==="heart"){if(x.rare&&(x.battu=(x.battu??0)+1),lr(x,()=>dw(x,(x.s??0)*.5))){x.dead=!0;const A=l.lives<(x.rare?Tx:fo);A&&l.lives++,l.apercu||(l.cueillette={x:x.x,y:x.y??0,s:x.s??0,age:0,...x.rare?{rare:!0}:{}},A&&eq())}}else if(rz(x))sz(x);else if(lr(x,()=>fS(x))&&xc())return!1}}for(const x of l.floats)x.y-=.6,x.life--;l.floats=l.floats.filter(x=>x.life>0),bV(),GF(),l.cueillette&&++l.cueillette.age>=pV&&(l.cueillette=null),!l.injecting&&!l.dlLock&&!pa()&&(l.progress+=.5*l.bouVit,l.avale.aspire||(l.souffle+=.5*l.bouVit),l.flightFrames++),!l.injecting&&l.gcPhase!=="choix"&&l.dureePas++;const{braise:b}=l;if(b&&!l.injecting){const x=l.currentSpeed*l.slowMul*l.tnScroll;if(b.x-=x,b.bob+=.11,b.rot+=.03,b.x<-30)l.braise=null;else if($v()&&EQ(b,x)||b.noir)SQ(b)&&(l.braise=null);else if(_g(b))b.trem=(b.trem??0)+1,b.rot+=vr.vrille*b.trem/Math.max(1,vr.tremble),b.trem>=vr.tremble&&lk();else{const A=l.birdX-b.x,w=l.birdY-b.y,C=Tt+b.s*.7;A*A+w*w<C*C&&(l.braise=null,l.mult=Math.min(vg,l.mult+1),cd(!0),l.floats.push({x:l.birdX,y:l.birdY-26,t:`✦ ×${l.mult}`,life:66,col:Pi}))}}else b&&l.injecting&&(l.braise=null);const{relic:M}=l;if(M&&!l.injecting)if(M.x-=l.currentSpeed*l.slowMul*l.tnScroll,M.bob+=.09,M.x<-30)l.relic=null;else if(_g(M))M.trem=(M.trem??0)+1,M.trem>=Rr.tremble&&uk();else{const x=l.birdX-M.x,A=l.birdY-M.y,w=Tt+M.s*.7;x*x+A*A<w*w&&l.dlPhase==="none"&&!Ls()&&!y1(l)&&rc.onRelicCaptured()}return y$(),aq(),LQ(),sV(),_z(),Wz(te()),Kz(te()),Aq(),r_(),SW()}let Ww=null,fa=null,Hw=!1;function Yw(e,t){t!==Hw&&(Hw=t,e?.classList.toggle("plie",t))}function JW(e,t){const n=e.offsetParent;if(!n)return null;const o=t.getBoundingClientRect(),r=n.getBoundingClientRect();if(!(o.width>0&&o.height>0))return null;e.style.left=`${o.left-r.left-n.clientLeft}px`,e.style.top=`${o.top-r.top-n.clientTop}px`,e.style.width=`${o.width}px`,e.style.height=`${o.height}px`;const s=window.devicePixelRatio||1,i=Math.round(o.width*s),a=Math.round(o.height*s);if((e.width!==i||e.height!==a)&&(e.width=i,e.height=a),e!==Ww&&(Ww=e,fa=e.getContext("2d")),!fa)return null;const c=getComputedStyle(t),u=parseFloat(c.borderLeftWidth)||1.5;return fa.setTransform(s,0,0,s,0,0),fa.clearRect(0,0,o.width,o.height),fa.translate(u,u),{trait:u,rayon:parseFloat(c.borderTopLeftRadius)||0}}function Gs(e,t){t.length<2||(e.beginPath(),t.forEach(([n,o],r)=>r?e.lineTo(n,o):e.moveTo(n,o)),e.stroke())}function cM(e){const t=[0];for(let n=1;n<e.length;n++){const[o,r]=e[n-1],[s,i]=e[n];t.push(t[n-1]+Math.hypot(s-o,i-r))}return t}function Xw(e,t,n){let o=1;for(;o<t.length-1&&t[o]<n;)o++;const r=t[o-1],s=(n-r)/(t[o]-r||1),[i,a]=e[o-1],[c,u]=e[o];return[i+(c-i)*s,a+(u-a)*s]}function nb(e,t,n,o){if(o<=n||e.length<2)return[];const r=[Xw(e,t,n)];for(let s=0;s<e.length;s++)t[s]>n&&t[s]<o&&r.push(e[s]);return r.push(Xw(e,t,o)),r}function ur(e,t,n,o){if(o<=.01)return[e];const r=[e[0]-t[0]*o,e[1]-t[1]*o],s=[r[0]+n[0]*o,r[1]+n[1]*o],i=[e[0]+n[0]*o,e[1]+n[1]*o],a=Math.atan2(r[1]-s[1],r[0]-s[0]);let c=Math.atan2(i[1]-s[1],i[0]-s[0]);for(;c-a>Math.PI;)c-=2*Math.PI;for(;a-c>Math.PI;)c+=2*Math.PI;const u=Math.max(6,Math.ceil(Math.abs(c-a)*o/2)),f=[];for(let d=0;d<=u;d++){const h=a+(c-a)*d/u;f.push([s[0]+Math.cos(h)*o,s[1]+Math.sin(h)*o])}return f}function WW(e,t){const[n,o]=e[0];if(e.length===2){const[s,i]=e[1];return[[n,o],[n+(s-n)*t,o+(i-o)*t]]}const r=cM(e);return nb(e,r,0,r[r.length-1]*t)}function Kw(e,t,n){const o=[];for(const[r,s]of e){const i=[r+t,s];if(i[0]<=n){if(o.push(i),i[0]===n)break;continue}const a=o[o.length-1];if(a){const c=(n-a[0])/(i[0]-a[0]);o.push([n,a[1]+(i[1]-a[1])*c])}break}return o}function Zw(e,t,n){const[o,r]=e[0],[s,i]=e[1],a=Math.hypot(s-o,i-r)||1;return s!==o?[[o+t,r]]:ur([o+t,r],[1,0],[0,(i-r)/a],Math.min(n,a))}function HW(e,t,n,o,r,s,i){const a=Math.min(o+Ve,t.boite.x1+r),c=hd(e),u=[];for(let C=s;C<a;C+=3)u.push(C);for(const C of[e.xPente-c,e.xPente+c,e.xGoulot-c,e.xGoulot+c])C+r>s&&C+r<a&&u.push(C+r);u.push(a),u.sort((C,E)=>C-E);const f=e.xBouche+r,d=V(f-Math.max(s,e.xGoulot+c+r),0,6),{haut:h,bas:p}=t.enroule,m=[],g=[];let y=-1,b=-1;for(const C of u){const E=C-r;if(C>=f||E>=e.xBouche){y=m.length,b=g.length,m.push(...Zw(h,r,d),...Kw(h,r,a).slice(1)),g.push(...Zw(p,r,d),...Kw(p,r,a).slice(1));break}C>f-d||(m.push([C,fd(e,n,E)]),g.push([C,dd(e,n,E)]))}const M=e.xPente-c+r,x=C=>C>=hm?C:0,A=x(V(M-s,0,i)),w=x(V(M-(a-i),0,i));return{haut:m,bas:g,xG:s,xD:a,rG:A,rD:w,nH:y<0?m.length:y,nB:b<0?g.length:b}}function YW(e,t,n,o,r,s,i){const a=u=>Rk(t,u[0]-r,u[1]),c=t.grille?void 0:u=>b_(t,u[0]-r,u[1]);return i_(XW(HW(e,t,n,o,r,s,i)),hm,!0,void 0,a,c)}function XW(e){const{haut:t,bas:n,rG:o,rD:r}=e,s=(f,d)=>f.filter(([h],p)=>(p>=d||h>=e.xG+o-1e-6)&&h<=e.xD-r+1e-6),i=t[0],a=t[t.length-1],c=n[0],u=n[n.length-1];return[...ur(i,[0,-1],[1,0],o),...s(t,e.nH),...ur(a,[1,0],[0,1],r),...ur(u,[0,1],[-1,0],r),...s(n,e.nB).reverse(),...ur(c,[-1,0],[0,-1],o),ur(i,[0,-1],[1,0],o)[0]]}function KW(e,t,n){const o=-Ve,r=e+Ve,s=-Ve,i=t+Ve,a=Math.max(0,n-Ve),c=[[o,t/2],...ur([o,s],[0,-1],[1,0],a),...ur([r,s],[1,0],[0,1],a),[r,t/2]],u=cM(c),f=u[u.length-1];return c.push(...ur([r,i],[0,1],[-1,0],a),...ur([o,i],[-1,0],[0,-1],a),[o,t/2]),{p:c,milieuD:f,demiCote:t/2+Ve-a+Math.PI*a/2}}function ZW(e,t,n,o,r){const{p:s,milieuD:i,demiCote:a}=KW(t,n,o),c=cM(s),u=c[c.length-1],f=(1-r)*a,d=[nb(s,c,f,i-f),nb(s,c,i+f,u-f)];for(const h of d)Gs(e,h)}function eH(){const e=D("tawDedale"),t=D("tawCanvas")?.parentElement??null;if(!(e instanceof HTMLCanvasElement)||!t)return;const n=l.dlPlan,o=l.dlLab;if(!l.dlLock||!n||!o){e.style.display!=="none"&&(e.style.display="none"),Yw(t,!1);return}e.style.display="block";const r=JW(e,t);if(!r||!fa)return;Yw(t,!0);const s=fa,{width:i,height:a}=l;s.strokeStyle=W,s.lineWidth=r.trait,s.lineJoin="round",s.lineCap="round";const c=l.dlPhase,u=l.dlT,f=l.dlJeuT,d=pd(),h=o.ploie,p=Math.max(0,r.rayon-Ve);if(c==="arrivee"){const m=te(),g=Math.min(l.dlXG,n.xBouche+l.dlS);Gs(s,YW(n,o,a,i,l.dlS,g,p));const y=m?1:md(n);for(const b of o.murs){const M=Ok(y,b.rang);M<=.001||(s.globalAlpha=m?M:1,Gs(s,WW(b.base,m?1:M).map(([x,A])=>[x+l.dlS,A])))}s.globalAlpha=1;return}if(c==="jeu"||c==="porte"){for(const m of F1(o,d,f))Gs(s,m);for(const m of o.murs)Gs(s,ja(m.base,m.graine,d,f,h,10));return}if(c==="teleporte"){for(const g of l.dlDebris)Gs(s,Tk(g));const m=oe.sortie;eA(s,i,a,r.rayon,(u-m.recadre)/(m.recadreFin-m.recadre));return}if(c==="effondre"){const m=[...F1(o,d,f).map((g,y)=>[g,o.contour[y].chute]),...o.murs.map(g=>[ja(g.base,g.graine,d,f,h,10),g.graine])];if(u-oe.effondre<tH)for(const[g,y]of m)Gs(s,G9(g,y));l.lives>0&&u>=dr.recadre&&eA(s,i,a,r.rayon,(u-dr.recadre)/(dr.recadreFin-dr.recadre));return}}const tH=120;function eA(e,t,n,o,r){const s=er(r/.45),i=er((r-.4)/.45),a=Math.max(0,o-Ve);if(i<=0&&s>0){const c=(t/2+Ve-a)*s;for(const u of[-Ve,n+Ve])Gs(e,[[t/2-c,u],[t/2+c,u]])}i>0&&ZW(e,t,n,o,i)}function G9(e,t){const n=Math.max(0,l.dlT-oe.effondre);if(n<=0)return e;const o=e.reduce((f,[d])=>f+d,0)/e.length,r=e.reduce((f,[,d])=>f+d,0)/e.length,s=(t-.5)*n*.05,i=(t-.5)*n*1.4,a=.5*.3*(.75+.5*t)*n*n,c=Math.cos(s),u=Math.sin(s);return e.map(([f,d])=>{const h=f-o,p=d-r;return[o+h*c-p*u+i,r+h*u+p*c+a]})}function nH(e){const t=l.dlLab,n=l.dlPhase;if(!t||!l.dlLock)return;if(n==="teleporte"){sH(e,t);return}let[o,r]=Qa(t,t.sortie),s=1,i=0;if(n==="arrivee"){o+=l.dlS;const m=l.dlPlan;s=te()||!m?1:V(md(m)*1.5,0,1)}else n==="porte"?i=er((l.dlT/oe.porte-.35)/.65):n==="effondre"&&([o,r]=G9([[o,r]],.5)[0]);if(s<=.01)return;const a=Ca(t),c=n==="jeu"||n==="porte"||n==="effondre",u=c?l.dlChrono:l.dlChronoMax,f=Math.ceil(u/60),d=c?u%60/60:0,h=f%2===0?W:Ze,p=h===W?Ze:W;e.save(),e.globalAlpha=s,e.fillStyle=h,e.beginPath(),e.arc(o,r,a,0,6.2832),e.fill(),d>0&&(e.fillStyle=p,e.beginPath(),e.moveTo(o,r),e.arc(o,r,a,-Math.PI/2,-Math.PI/2+(1-d)*Math.PI*2),e.closePath(),e.fill()),i<1&&(e.globalAlpha=s*(1-i),e.globalCompositeOperation="difference",e.fillStyle="#FFFFFF",e.font=`600 ${Math.round(a*1.05)}px ui-monospace,SFMono-Regular,Menlo,monospace`,e.textAlign="center",e.textBaseline="middle",e.fillText(String(f),o,r+.5),e.globalCompositeOperation="source-over"),i>0&&(e.globalAlpha=s*i,e.fillStyle=Ze,e.beginPath(),e.arc(o,r,a,0,6.2832),e.fill(),e.globalAlpha=s*(1-i),e.strokeStyle=W,e.lineWidth=1,e.beginPath(),e.arc(o,r,a+i*16,0,6.2832),e.stroke()),e.globalAlpha=s,e.strokeStyle=W,e.lineWidth=1.2,e.beginPath(),e.arc(o,r,a,0,6.2832),e.stroke(),e.restore()}const oH=Array.from({length:11},(e,t)=>{const n=o=>{const r=Math.sin(o*127.1+311.7)*43758.5453;return r-Math.floor(r)};return{a:-1.25+.25*t+(n(t)-.5)*.25,v:9+n(t+20)*10,r:1.1+n(t+40)*1.6}});function rH(e,t,n,o,r,s,i,a){if(!(o<=0)){if(e.save(),e.lineCap="round",s>0){e.strokeStyle=et,e.lineWidth=1;for(let c=0;c<3;c++){const u=r+c*2*Math.PI/3;for(let f=0;f<4;f++)e.globalAlpha=s*.8*(1-f/4),e.beginPath(),e.arc(t,n,o*(.62-.12*c),u-.3*(f+1),u-.3*f),e.stroke()}}e.globalAlpha=1,e.strokeStyle=i,e.lineWidth=a,e.beginPath(),e.arc(t,n,o,0,6.2832),e.stroke(),e.restore()}}function sH(e,t){const n=l.dlT,o=oe.sortie,r=te(),s=qk(t,l.height,n);if(e.save(),e.lineCap="round",s){const f=r?0:s.ici?.6*er(n/30):.7;rH(e,s.x,s.y,s.r,s.tourne,f,W,1.2)}const i=n>=o.efface+.8*(o.effaceFin-o.efface)&&n<o.effaceFin?{...iH(t),k:(o.effaceFin-n)/(.2*(o.effaceFin-o.efface))}:n>=o.revient&&n<o.revient+5?{x:Ca(t)+6,y:l.height/2,k:1-(n-o.revient)/5}:null;i&&(e.globalAlpha=V(i.k,0,1),e.fillStyle=W,e.beginPath(),e.arc(i.x,i.y,1.6,0,6.2832),e.fill());const a=Ca(t)+6,c=l.height/2,u=n-o.crache;if(u>=0&&u<26&&!r){const f=Ca(t);u<14&&(e.globalAlpha=.7*(1-u/14),e.strokeStyle=W,e.lineWidth=1,e.beginPath(),e.arc(a,c,f*1.1+(1-(1-u/14)**3)*14,0,6.2832),e.stroke()),e.fillStyle=et;for(const d of oH){const h=f+2+d.v*(1-(1-V(u/18,0,1))**3);e.globalAlpha=.85*(1-u/26),e.beginPath(),e.arc(a+Math.cos(d.a)*h,c+Math.sin(d.a)*h,d.r*(1+u/30),0,6.2832),e.fill()}}if(n>=o.crache&&n<o.atterrit&&!r){const f=(n-o.crache)/(o.atterrit-o.crache);e.strokeStyle=et,e.lineWidth=1;for(let d=-1;d<=1;d++)e.globalAlpha=.6*(1-f),e.beginPath(),e.moveTo(l.birdX-8-4*Math.abs(d),l.birdY+d*3.5),e.lineTo(l.birdX-16-8*(1-f),l.birdY+d*3.5),e.stroke()}e.restore()}function iH(e){const[t,n]=Qa(e,e.sortie);return{x:t,y:n}}const aH=[[0,0,1],[.943,0,-.333],[-.471,.816,-.333],[-.471,-.816,-.333],[.6,.6,.53],[-.6,-.2,.77]];function cH(e,t,n,o,r,s){e.save(),e.globalAlpha=.16*s,e.fillStyle=W,e.beginPath(),e.ellipse(t+o*.35,n+o*.55,o*1.05,o*.8,0,0,6.2832),e.fill(),e.globalAlpha=1,e.fillStyle=W,e.beginPath(),e.arc(t,n,o,0,6.2832),e.fill(),e.fillStyle=et;const i=a=>r[a];for(const[a,c,u]of aH){const f=i(0)*a+i(1)*c+i(2)*u,d=i(3)*a+i(4)*c+i(5)*u,h=i(6)*a+i(7)*c+i(8)*u;h<=0||(e.globalAlpha=s*Math.min(1,h*1.6),e.beginPath(),e.ellipse(t+f*o*.82,n+d*o*.82,o*.24,o*.24*(.35+.65*h),Math.atan2(d,f),0,6.2832),e.fill())}e.globalAlpha=.85*s,e.fillStyle="#FFFFFF",e.beginPath(),e.ellipse(t-o*.36,n-o*.4,o*.3,o*.2,-.6,0,6.2832),e.fill(),e.restore()}const ob=dr,rb=oi,An=(e,t)=>e[t];function lH(e,t){return gi.large*(1-t*(1-V((1-e)/.2,.35,1)))}const lh=new Float32Array(To),uh=new Float32Array(To);function uH(e,t,n){const o=t.t;if(o>=rb.retraitFin)return;const r=An(t.qx,0),s=An(t.qy,0),i=An(t.qx,To-1),a=An(t.qy,To-1),c=Math.hypot(i-r,a-s)||1,u=-(a-s)/c,f=(i-r)/c,d=o<ob.accroche?1:xt((o-rb.lache)/8);for(let p=0;p<To;p++){const m=p/(To-1),g=t.vib*Math.sin(Math.PI*m)*Math.sin(o*1.7+m*2);lh[p]=An(t.qx,p)+u*g,uh[p]=An(t.qy,p)+f*g}const h=(p,m)=>{const g=Math.max(0,p-1),y=Math.min(To-1,p+1),b=An(lh,y)-An(lh,g),M=An(uh,y)-An(uh,g),x=Math.hypot(b,M)||1,A=m*lH(p/(To-1),d)/2;return[An(lh,p)-M/x*A,An(uh,p)+b/x*A]};e.fillStyle=n,e.beginPath(),e.moveTo(...h(0,1));for(let p=1;p<To;p++)e.lineTo(...h(p,1));for(let p=To-1;p>=0;p--)e.lineTo(...h(p,-1));e.closePath(),e.fill()}function fH(e,t,n,o,r,s){e.strokeStyle=s,e.lineWidth=r,e.lineCap="round",e.beginPath(),e.ellipse(t.x,t.y,t.rx,t.ry,o,n?0:Math.PI,n?Math.PI:2*Math.PI),e.stroke()}function z9(e,t,n,o){if(t.t<ob.accroche||t.t>=rb.mue+ob.efface)return;e.save(),e.globalAlpha*=1-DF(t.t);const r=An(t.qx,0)-t.vuX,s=An(t.qy,0)-t.vuY,i=Math.hypot(r,s)||1,a=r/i,c=s/i,u=Math.atan2(c,a)+Math.PI/2;for(const f of[-1.7,1.7])fH(e,{x:t.vuX+a*f,y:t.vuY+c*f,rx:5.7,ry:1.9},n,u,gi.large,o);e.restore()}function dH(e,t,n,o){!t.nee||t.a<=.005||(e.save(),e.globalAlpha=t.a*o,uH(e,t,n),z9(e,t,!1,n),e.restore())}function hH(e,t,n,o){!t.nee||t.a<=.005||(e.save(),e.globalAlpha=t.a*o,z9(e,t,!0,n),e.restore())}function pH(e,t,n,o){const r=document.createElement("canvas"),s=r.getContext("2d",{willReadFrequently:!0});if(!s)return[];s.font=t;const i=Math.ceil(s.measureText(e).width);r.width=i+4,r.height=Math.ceil(n*1.4+4),s.font=t,s.textAlign="center",s.textBaseline="middle",s.fillStyle="#000",s.fillText(e,r.width/2,r.height/2);const a=s.getImageData(0,0,r.width,r.height).data,c=[];for(let u=o/2;u<r.height;u+=o)for(let f=o/2;f<r.width;f+=o)a[(Math.floor(u)*r.width+Math.floor(f))*4+3]>60&&c.push([f-r.width/2,u-r.height/2]);return c}const fh=new Map;function mH(e){const t=`${e.police}|${e.texte}`;let n=fh.get(t);return n||(n=xL(pH(e.texte,e.police,e.corps,Math.max(2,e.corps*As.pas))),fh.size>8&&fh.clear(),fh.set(t,n)),n}const tA=(e,t)=>(e%t+t)%t,vc=8;function V9(e,t,n,o,r={dx:0,dy:0},s=!1){if(n<0)return;const i=As,a=mH(t);if(!a.length)return;const c=Array.from({length:vc},()=>new Path2D),u=Array.from({length:vc},()=>new Path2D);for(const d of a){const{part:h,eclat:p,alpha:m}=AU(d,n,!1,s);if(m<=.01)continue;const g=t.x+d.tx,y=t.y+d.ty,b=o.x+d.u*o.w,M=o.y+d.v*o.h,x=g+(b-g)*h+Math.sin(h*Math.PI)*(d.v-.5)*40,A=y+(M-y)*h,w=h>0?o.x+tA(x+r.dx*h-o.x,o.w):x,C=h>0?o.y+tA(A+r.dy*h-o.y,o.h):A,E=.85+.15*Math.sin(n*5+d.phase),L=i.etoile.r*(.6+.8*d.taille)*h+i.eclat.r*p,T=(i.etoile.force*h+E*p)*m,P=Math.min(vc-1,Math.floor(T*vc));if(!(P<=0)&&(u[P].moveTo(w+L,C),u[P].arc(w,C,L,0,Math.PI*2),p>.05)){const S=i.eclat.halo*p;c[P].moveTo(w+S,C),c[P].arc(w,C,S,0,Math.PI*2)}}const f=qe.etoiles[0];for(let d=1;d<vc;d++){const h=(d+.5)/vc;e.fillStyle=`rgba(${f},${(h*i.eclat.force).toFixed(3)})`,e.fill(c[d]),e.fillStyle=`rgba(${f},${h.toFixed(3)})`,e.fill(u[d])}}let t0=null,n0=null;function gH(e,t,n){const o=iv(e,t);return{x:(te()?0:-n*_*q.derive)+o.x,y:o.y}}function yH(e,t,n,o,r){if(te())return;const s=gv(),i=t.age*_,a=Math.round(s.lu/_),c=gH(t,n,t.age);(t.age<a||n0?.tube!==t)&&(n0={tube:t,...c}),!(i<s.lu)&&(t0?.tube!==t&&(t0={tube:t,texte:r()}),t0.texte&&V9(e,t0.texte,i-s.lu,o,{dx:c.x-n0.x,dy:c.y-n0.y}))}function bH(){t0=null,n0=null}let jh=null;function xH(e,t){const n={etoiles:[],ligne:[],lignes:[],demi:0,corps:t},o=document.createElement("canvas"),r=o.getContext("2d",{willReadFrequently:!0});if(!r)return n;const s=yv({etape:e}).map(m=>m.texte),i=`800 ${t}px system-ui, -apple-system, sans-serif`;r.font=i;const a=s.map(m=>Math.ceil(r.measureText(m).width)),c=Math.max(...a),u=t*fs.interligne;o.width=c+4,o.height=Math.ceil(u*s.length+4),r.font=i,r.textAlign="left",r.textBaseline="middle",r.fillStyle="#000",s.forEach((m,g)=>r.fillText(m,2,2+u*(g+.5)));const f=r.getImageData(0,0,o.width,o.height).data,d=Math.max(2,t*fs.pas),h=[],p=[];for(let m=d/2;m<o.height;m+=d)for(let g=d/2;g<o.width;g+=d)f[(Math.floor(m)*o.width+Math.floor(g))*4+3]>128&&(h.push([g-o.width/2,m-o.height/2]),p.push(Math.min(s.length-1,Math.floor((m-2)/u))));return{etoiles:xL(h),ligne:p,lignes:a.map((m,g)=>({g:2-o.width/2,d:2+m-o.width/2,y:2+u*(g+.5)-o.height/2})),demi:o.width/2,corps:t}}function vH(e,t){const n=Math.round(t.h*fs.corps),o=`${e}|${n}`;return jh?.cle!==o&&(jh={cle:o,texte:xH(e,n)}),jh.texte}let np=[],On=null;function MH(){return np}const nA=(e,t)=>(e%t+t)%t,Ou=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)},Mc=8;function wH(e,t,n,o,r,s){if(np=[],!n){On=null;return}const i=As,a=fs,c=te(),u=o*_,f=n.repondu>=0?n.repondu*_:1/0,d=iv(t,r),h={x:(c?0:-t.age*_*q.derive)+d.x,y:d.y};u<f||!On?On={tube:t,x:h.x,y:h.y,dx:0,dy:0}:On.tube!==t?Object.assign(On,{tube:t,x:h.x,y:h.y}):(On.dx+=h.x-On.x,On.dy+=h.y-On.y,On.x=h.x,On.y=h.y);const{dx:p,dy:m}=On,g=vH(n.etape,s);if(!g.etoiles.length)return;const{demi:y,corps:b}=g,M=yv(n),x=Math.min(s.x+s.w*a.cote,s.x+s.w-y-12),A=s.y+s.h*a.hauteur,w=$r(r),C=M.map((S,$)=>IU(n,$,o,c)),E=Array.from({length:Mc},()=>new Path2D),L=Array.from({length:Mc},()=>new Path2D);g.etoiles.forEach((S,$)=>{const F=C[g.ligne[$]];if(F<=0)return;const R=c?F:Ou((F-S.allume*.75)/.25);let I=0;if(u>=f){const se=i.disperse*(1-i.ecart);I=c?1:Ou((u-f-S.depart*i.disperse*i.ecart)/se)}if(R<=.01)return;const B=1-I,O=T2(x+S.tx,A+S.ty,x,y,w.cx,w.cy,a.fuite),U=s.x+S.u*s.w,J=s.y+S.v*s.h,G=O.x+(U-O.x)*I+Math.sin(I*Math.PI)*(S.v-.5)*40,Y=O.y+(J-O.y)*I,X=I>0?s.x+nA(G+p*I-s.x,s.w):G,ve=I>0?s.y+nA(Y+m*I-s.y,s.h):Y,z=.85+.15*Math.sin(u*5+S.phase),N=i.etoile.r*(.6+.8*S.taille)*I+i.eclat.r*O.s*B,K=(i.etoile.force*I+z*B)*R,Z=Math.min(Mc-1,Math.floor(K*Mc));if(!(Z<=0)&&(L[Z].moveTo(X+N,ve),L[Z].arc(X,ve,N,0,Math.PI*2),B>.05)){const se=i.eclat.halo*O.s*B;E[Z].moveTo(X+se,ve),E[Z].arc(X,ve,se,0,Math.PI*2)}});const T=CH(n),P=T&&u>=f?kH(qe.etoiles[0],k4(T,n.precedent),Ou((u-f)/a.teinte)):qe.etoiles[0];for(let S=1;S<Mc;S++){const $=(S+.5)/Mc;e.fillStyle=`rgba(${P},${($*i.eclat.force).toFixed(3)})`,e.fill(E[S]),e.fillStyle=`rgba(${P},${$.toFixed(3)})`,e.fill(L[S])}u>=f+i.disperse||M.forEach((S,$)=>{if(!S.reponse)return;const F=C[$];if(F<=0)return;const R=g.lignes[$],I=T2(x+R.g-a.ecart*b,A+R.y,x,y,w.cx,w.cy,a.fuite),B=T2(x+R.d,A+R.y,x,y,w.cx,w.cy,a.fuite),O=S.reponse===T;let U=F,J=1;if(u>=f){const se=(u-f)/i.disperse;O?(J=1+1.2*Math.sin(Math.min(1,se*2)*Math.PI*.5),U*=1-Ou((se-.4)/.6)):U*=1-Ou(se*3)}const G=c?1:1+.12*Math.sin(u*Math.PI*2*a.etoile.bat+$),Y=Math.max(2.5,a.etoile.r*b*I.s)*G*J,X=Math.max(8,a.etoile.halo*b*I.s)*G*J,ve=k4(S.reponse,n.precedent);U>.01&&AH(e,I.x,I.y,Y,X,ve,U);const z=b*a.interligne*Math.min(I.s,B.s),N=a.cible,K=Math.min(I.x-X,B.x)-N,Z=Math.max(B.x,I.x+X)+N;np.push({reponse:S.reponse,texte:S.texte,x:I.x,y:I.y,r:Y,boite:{x:K,y:(I.y+B.y)/2-z/2,w:Z-K,h:z},ouverte:F>=1&&!n.mode})})}function AH(e,t,n,o,r,s,i){const a=e.createRadialGradient(t,n,0,t,n,r),c=fs.etoile;a.addColorStop(0,`rgba(${s},${(c.force*i).toFixed(3)})`),a.addColorStop(.35,`rgba(${s},${(.35*c.force*i).toFixed(3)})`),a.addColorStop(1,`rgba(${s},0)`),e.fillStyle=a,e.beginPath(),e.arc(t,n,r,0,Math.PI*2),e.fill();const u=r*c.long;e.strokeStyle=`rgba(${s},${(c.rayons*i).toFixed(3)})`,e.lineWidth=Math.max(.6,o*.18),e.lineCap="round",e.beginPath(),e.moveTo(t-u,n),e.lineTo(t+u,n),e.moveTo(t,n-u),e.lineTo(t,n+u),e.stroke(),e.fillStyle=`rgba(${qe.etoiles[0]},${i.toFixed(3)})`,e.beginPath(),e.arc(t,n,o,0,Math.PI*2),e.fill()}function CH(e){return e.mode?e.etape==="meme"?"meme":e.mode:null}function kH(e,t,n){const o=e.split(",").map(Number),r=t.split(",").map(Number);return o.map((s,i)=>Math.round(s+((r[i]??s)-s)*n)).join(",")}function LH(){jh=null,np=[],On=null}const _o=Gi.depart.etoiles,F0=Math.PI*2,oA=(e,t)=>(e%t+t)%t,zs=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)},Ns=12;function EH(e,t,n=t){const{cx:o,cy:r,f:s}=$r(t),i=q.cases,a=F0/i,c=q.paroi.lignes,u=[],f=(p,m)=>p>=n.x&&p<=n.x+n.w&&m>=n.y&&m<=n.y+n.h,d=(p,m,g)=>o+s*(Math.cos(p)+g)/m,h=(p,m,g)=>r-s*(Math.sin(p)+g)/m;for(const p of nL(e.avance,e)){const{k:m,z0:g,z1:y,fondu:b}=p,M=yi(e,m),x=w=>!!M&&M.trous[oA(w,i)]===1,A=Math.pow(Math.max(0,1-g/q.loin),c.fuite)*b;if(!(A<=.02))for(let w=0;w<c.n;w++){const C=e.tour+(w+.5)*F0/c.n;if(x(Math.floor(oA(C-e.tour,F0)/a)))continue;const[E,L]=fl(p,g),[T,P]=fl(p,y),S=Math.hypot(d(C,y,T)-d(C,g,E),h(C,y,P)-h(C,g,L)),$=Math.max(1,Math.round(S/_o.ligne));for(let F=0;F<$;F++){const R=(F+xe(Ns,m,w,F))/$,I=1/(1/g+(1/y-1/g)*R),[B,O]=fl(p,I),U=d(C,I,B),J=h(C,I,O);f(U,J)&&u.push({x:U,y:J,force:A,ligne:w})}}}return u}function SH(e,t,n,o=0){let r=e.map((a,c)=>({...a,i:c}));if(r.length>_o.max){const a=_o.max/r.length;r=r.filter(c=>xe(Ns,c.i,7,0)<a).slice(0,_o.max)}const s=new Map,i=a=>Math.hypot(a.x-t.x,a.y-t.y);for(const a of r)s.set(a.ligne,Math.max(s.get(a.ligne)??1,i(a)));return r.map(a=>{const c=a.i,u=1-i(a)/(s.get(a.ligne)??1),f=E8(a.ligne,o)+_o.long*Math.min(1,.85*u+.15*xe(Ns,c,11,0));return{x0:a.x,y0:a.y,x1:n.x+xe(Ns,c,8,0)*n.w,y1:n.y+xe(Ns,c,9,0)*n.h,allume:f,depart:f+_o.tenue*(.6+.8*xe(Ns,c,14,0)),force:.4+.6*Math.min(1,a.force*2),taille:xe(Ns,c,12,0),phase:xe(Ns,c,13,0)*F0}})}let Uu=null;function PH(e,t,n=t){const o=`${t.x}|${t.y}|${t.w}|${t.h}|${n.x}|${n.y}|${n.w}|${n.h}`;if(Uu&&Uu.tube===e&&Uu.cle===o)return Uu.etoiles;const{cx:r,cy:s}=$r(t),i=SH(EH(e,t,n),{x:r,y:s},n,L8(e));return Uu={tube:e,cle:o,etoiles:i},i}function TH(e,t){const n=zs((t-e.allume)/.3);if(n<=0)return{x:e.x0,y:e.y0,r:0,alpha:0,eclat:1};const o=zs((t-e.depart)/_o.vol),r=1-o,s=Math.sin(o*Math.PI)*(e.phase/F0-.5)*60,i=e.x1-e.x0,a=e.y1-e.y0,c=Math.hypot(i,a)||1,u=.85+.15*Math.sin(t*3+e.phase);return{x:e.x0+i*o-a/c*s,y:e.y0+a*o+i/c*s,r:_o.r*(.7+.8*e.taille)*(.9+.2*r),alpha:n*e.force*(_o.calme+(_o.vif-_o.calme)*r)*u,eclat:r}}const rA=Gi.depart.carte.de,DH=ie.parait;function BH(e,t=!1){if(e<0||t)return-1;const n=e*_;return Math.max(0,Math.min(1,(n-rA)/(DH-rA)))}function RH(e,t,n,o){const r=Gi.depart.carte,s=Math.max(0,Math.min(1,e)),i=2*t.r,a=zs(s),c=i+(n.w-i)*a,u=1-(1-r.ecrase)*Math.sin(Math.PI*Math.min(1,s/(2*r.ecraseA))),f=Math.min(n.h,i+(n.h-i)*a*(s<2*r.ecraseA?u:1)),d=Math.min(c,f)/2;return{cx:t.x+(n.x+n.w/2-t.x)*a,cy:t.y+(n.y+n.h/2-t.y)*a,w:c,h:f,rayon:Math.min(d,d+(o-d)*zs((s-.2)/.7)),balle:1-zs((s-.2)/.45),fond:zs((s-.05)/.5),bord:zs((s-.75)/.25),flou:r.flou*(1-zs((s-.5)/.5))}}const sA=Math.PI*2,{trait:o0,juste:iA,faux:aA}=ie.couleurs;function cA(e,t,n,o,r,s,i,a=1,c=1,u=1,f=!0){const d=t.pts[n],h=t.sols[n],p=RL(t,n,i),m=Math.max(2,Math.round(d.length*s)),g=e.globalAlpha;if(e.lineCap="round",e.lineJoin="round",f&&c>.002){e.strokeStyle=o,e.beginPath();for(let w=0;w<m;w++){const[C,E]=p(d[w],h);w?e.lineTo(C,E):e.moveTo(C,E)}e.globalAlpha=g*ie.ombre*c,e.lineWidth=r*2.2,e.stroke(),e.beginPath();for(let w=0;w<m;w+=ie.filsPas){const C=d[w];if(C.z-h<.4)continue;const[E,L]=p(C,h),[T,P]=p(C,C.z);e.moveTo(E,L),e.lineTo(T,P)}e.globalAlpha=g*ie.fils*c,e.lineWidth=ie.filsLarge,e.stroke()}e.strokeStyle=o,e.beginPath();for(let w=0;w<m;w++){const[C,E]=p(d[w],d[w].z);w?e.lineTo(C,E):e.moveTo(C,E)}e.globalAlpha=g*ie.trainee*a,e.lineWidth=r*3.5*u,e.stroke(),e.globalAlpha=g*a,e.lineWidth=r*u,e.stroke();const[y,b]=p(d[0],d[0].z);e.globalAlpha=g*c,e.beginPath(),e.arc(y,b,r*1.6,0,sA),e.fillStyle=qe.fond,e.fill(),e.lineWidth=1.3,e.stroke();const M=d[m-1],[x,A]=p(M,M.z);e.globalAlpha=g*a,e.beginPath(),e.arc(x,A,r*1.2,0,sA),e.fillStyle=o,e.fill(),e.globalAlpha=g}function FH(e,t,n){const o=e.pts[t],r=o[o.length-1];return RL(e,t,n)(r,r.z)}function $0(e,t,n){const{x:o,y:r,w:s,h:i}=t;e.beginPath(),e.moveTo(o+n,r),e.arcTo(o+s,r,o+s,r+i,n),e.arcTo(o+s,r+i,o,r+i,n),e.arcTo(o,r+i,o,r,n),e.arcTo(o,r,o+s,r,n),e.closePath()}const[$H,IH,qH]=qe.fondRgb,J9=`rgba(${$H},${IH},${qH},${ie.carte.fond})`;function sb(e,t,n,o,r=!1,s=null,i=null){if(o<=0)return;const a=ie.carte,c=e.globalAlpha;for(let u=t.pts.length-1;u>=0;u--){const f=xd(t,u,n);if(f.alpha<=0||f.boite.x+f.boite.w<n.x-f.boite.h)continue;const d=i?i(u):{part:1,alpha:1,marques:1};if(d.alpha<=0)continue;const h=uN(t,u),p=s?s(u,f):0;if(p>=1)continue;const m=p>0?Math.pow(1-p,1.6):1,g=p>0?(1-p)*(1-p):1,y=p>0?1+(be.page.bavure-1)*p:1,b=c*o*d.alpha*f.alpha;if(e.save(),!r&&d.alpha<1){const w=Qc(n);e.translate(0,-(1-d.alpha)*(f.cy-(w.y+w.h/2)))}f.angle&&(e.translate(f.cx,f.cy),e.rotate(f.angle),e.translate(-f.cx,-f.cy)),$0(e,f.boite,a.rayon*f.s),e.globalAlpha=b*g,e.fillStyle=J9,e.fill();const M=h.tenu,x=M&&t.verdict>=0?h.faux?aA:iA:null;e.strokeStyle=x??o0,e.globalAlpha=b*g*(M?a.bordPris:a.bord),e.lineWidth=M?1.6:1,e.stroke(),f.trace>0&&(e.save(),e.clip(),e.globalAlpha=b*h.alpha*f.trace,cA(e,t,u,h.faux?aA:o0,2.2,d.part,f,m,g,y),u===t.iVrai&&qL(t)&&(e.globalAlpha=b*f.trace,cA(e,t,u,iA,3,lN(t,r),f,m,g,y,!1)),e.restore());const A=b*g*f.trace*(d.marques??1);A>0&&(OH(e,BL(f),M,x??o0,A),_H(e,u+1,f,x??o0,A)),e.restore()}e.globalAlpha=c}function _H(e,t,n,o,r){const s=ie.carte.numero;e.globalAlpha=r*s.force,e.fillStyle=o,e.font=`600 ${Math.round(s.corps*n.s)}px ui-monospace,SFMono-Regular,Menlo,monospace`,e.textAlign="left",e.textBaseline="top",e.fillText(String(t),n.boite.x+s.marge*n.s,n.boite.y+s.marge*n.s)}function OH(e,t,n,o,r){const s=t.w/18;e.globalAlpha=r*(n?1:ie.carte.bordPris*.85),e.strokeStyle=o,e.lineWidth=1.5*s,$0(e,t,3*s),e.stroke(),n&&(e.lineWidth=2.2*s,e.lineCap="round",e.lineJoin="round",e.beginPath(),e.moveTo(t.x+4.5*s,t.y+9.5*s),e.lineTo(t.x+7.8*s,t.y+12.8*s),e.lineTo(t.x+13.5*s,t.y+5.5*s),e.stroke())}const Nu=8;function lA(e,t,n,o=n){if(t.sortie<0)return;const r=t.sortie*_,s=Gi.depart.etoiles,i=PH(t,n,o);if(!i.length)return;const a=Array.from({length:Nu},()=>[]);for(const f of i){const d=TH(f,r),h=Math.min(Nu-1,Math.floor(d.alpha*Nu));h<=0||a[h].push(d.x,d.y,d.r,d.eclat>.05?s.halo*d.eclat:0)}const c=qe.etoiles[0],u=(f,d)=>{e.beginPath();for(let h=0;h+3<f.length;h+=4){const p=d?f[h+3]:f[h+2];p<=0||(e.moveTo(f[h]+p,f[h+1]),e.arc(f[h],f[h+1],p,0,Math.PI*2))}e.fill()};for(let f=1;f<Nu;f++){const d=a[f];if(!d.length)continue;const h=(f+.5)/Nu;e.fillStyle=`rgba(${c},${(h*.12).toFixed(3)})`,u(d,!0),e.fillStyle=`rgba(${c},${h.toFixed(3)})`,u(d,!1)}}const H2=6;function UH(e,t,n,o,r,s=!1){const i=BH(t.sortie,s);if(i<0||i>=1)return;const a=av(t,$r(o)),c=xd(n,0,r),u=ie.carte,f=RH(i,a,c.boite,u.rayon*c.s),d={x:f.cx-f.w/2,y:f.cy-f.h/2,w:f.w,h:f.h},h=e.globalAlpha;if(e.save(),f.fond>0){const p=1-Math.pow(1-f.fond,1/H2);e.fillStyle=J9,e.globalAlpha=h*p;for(let m=0;m<H2;m++){const g=f.flou*(.5-m/(H2-1)),y={x:d.x-g,y:d.y-g,w:d.w+2*g,h:d.h+2*g};y.w<=0||y.h<=0||($0(e,y,Math.max(0,Math.min(f.rayon+g,Math.min(y.w,y.h)/2))),e.fill())}}if(f.balle>0){e.save(),$0(e,d,f.rayon),e.clip(),e.globalAlpha=h*f.balle,e.translate(f.cx,f.cy);const p=Math.min(f.w,f.h)/(2*a.r);e.scale(p,p),uv(e,0,0,a.r,{balle:t.balle,w:Q8(t),contact:vx(t.roulis),lisere:Ze,liseA:Math.max(0,1-i/.15)}),e.restore()}f.bord>0&&($0(e,d,f.rayon),e.globalAlpha=h*f.bord*u.bord,e.strokeStyle=o0,e.lineWidth=1,e.stroke()),e.restore(),e.globalAlpha=h}let r0=null;function W9(e,t,n,o,r=!1){r||t.verdict<0||(r0?.ch!==t&&(r0={ch:t,texte:o()}),r0.texte&&V9(e,r0.texte,t.verdict*_,n,void 0,t.cache&&!Ps(t)))}function NH(){r0=null}const QH=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)},jH=8,GH=350,zH=.0015;function Is(e,t,n){const o=document.createElement(e);return o.className=t,n!==void 0&&(o.textContent=n),o}function VH(e){const t=Is("div","tc");t.style.visibility="hidden",t.inert=!0;const n=Is("div","tc-tete"),o=Is("div","tc-textes"),r=Is("p","tc-question",nN),s=Is("p","tc-verdict");s.setAttribute("role","status");const i=Is("p","tc-aide");o.append(r,s,i);const a=Is("button","btn tc-valider","Valider");a.type="button",n.append(o,a);const c=Is("button","tc-case");c.type="button",c.setAttribute("role","checkbox"),c.setAttribute("aria-checked","false"),t.append(n,c),e.append(t);let u=null;c.addEventListener("click",()=>{u&&FL(u)}),a.addEventListener("click",()=>{u&&IL(u)});const f=new WeakMap,d=(g,y,b)=>{f.get(g)!==y&&(f.set(g,y),b())},h=(g,y)=>{g.style.visibility=y?"":"hidden"},p=new WeakMap,m=(g,y)=>{const b=Math.round(Math.max(0,Math.min(1,y))*100)/100;p.get(g)!==b&&(p.set(g,b),g.style.opacity=String(b),h(g,b>0))};return{racine:t,poser(g,y,b,M,x=""){u=g,d(t,`${y.x},${y.y},${y.w},${y.h},${b},${M}`,()=>{Object.assign(t.style,{left:`${y.x}px`,top:`${y.y}px`,width:`${y.w}px`,height:`${y.h}px`,opacity:String(b),visibility:b>0?"":"hidden"}),t.inert=!M});const A=g.verdict>=0,w=Ps(g),C=A?g.verdict*_:-1,E=te(),L=A?E?Math.max(0,1-C/As.disperse):0:1;m(r,L);const T=ie.question,P=A?E?C>=T.verdictDe?1:0:QH((C-T.verdictDe)/T.verdictEn):0,S=sN(g);d(s,S,()=>{s.textContent=S}),m(s,P);const $=A?x:"";d(i,$,()=>{i.textContent=$}),m(i,P);const F=$L(g);d(a,`${A},${F},${M}`,()=>{h(a,M&&!A),a.disabled=!F});const R=A?g.choisi===g.ici:g.coche===g.ici,I=g.bascule<0&&g.glisse===0,B=BL(xd(g,g.ici,y)),O=I?`${B.x-y.x},${B.y-y.y},${B.w}`:"part";d(c,`${R},${A},${w},${O}`,()=>{c.setAttribute("aria-checked",String(R)),c.setAttribute("aria-label",`Tracé ${g.ici+1}`),c.disabled=A,h(c,I),I&&Object.assign(c.style,{left:`${B.x-y.x}px`,top:`${B.y-y.y}px`,width:`${B.w}px`,height:`${B.h}px`})})},mesurerQuestion(g){return bL(r,g)},cacher(){u=null,d(t,"cachee",()=>{t.style.visibility="hidden",t.inert=!0})},retirer(){u=null,re(t),t.remove()}}}function JH(e,t,n){const o=new Map;let r=null,s=null,i=0;const a=(m,g)=>{const y=e.getBoundingClientRect();return[m-y.left,g-y.top]},c=()=>{const[m,g]=[...o.values()],[y,b]=a((m[0]+g[0])/2,(m[1]+g[1])/2);return{d:Math.hypot(m[0]-g[0],m[1]-g[1]),x:y,y:b}},u=m=>{const g=Qc(m);return[g.x+g.w/2,g.y+g.h/2]},f=m=>{const{ch:g,b:y,ouvert:b}=t();if(!(!g||!b)){if(e.setPointerCapture?.(m.pointerId),o.set(m.pointerId,[m.clientX,m.clientY]),o.size===2){const M=c(),[x,A]=u(y);r={d0:M.d,z0:g.zoom,px:g.pan.x,py:g.pan.y,cx:M.x-x,cy:M.y-A},s&&(s.glisse=!0),P4(g,0);return}s={x:m.clientX,y:m.clientY,px:g.pan.x,py:g.pan.y,t:performance.now(),glisse:!1,sens:null,dernierY:m.clientY}}},d=m=>{o.has(m.pointerId)&&o.set(m.pointerId,[m.clientX,m.clientY]);const{ch:g,b:y,ouvert:b}=t();if(!g||!b)return;if(r&&o.size>=2){const A=c(),[w,C]=u(y),E=r.z0*A.d/Math.max(r.d0,1);_1(g,E,{x:A.x-w-(r.cx-r.px)*E/r.z0,y:A.y-C-(r.cy-r.py)*E/r.z0});return}if(!s)return;const M=m.clientX-s.x,x=m.clientY-s.y;if(Math.hypot(M,x)>jH&&(s.glisse=!0),!!s.glisse){if(g.zoom>1.01){_1(g,g.zoom,{x:s.px+M,y:s.py+x});return}if(s.sens??=Math.abs(x)>Math.abs(M)?"tour":"cartes",s.sens==="cartes"){P4(g,M/Qc(y).ecart);return}eN(g,(s.dernierY-m.clientY)/(Qc(y).h*ie.tour.parHauteur)),s.dernierY=m.clientY}},h=m=>{if(o.delete(m.pointerId),r){o.size<2&&(r=null),s=null;return}const g=s;o.size===0&&(s=null);const{ch:y,b,ouvert:M}=t();if(!g||!y||g.glisse&&g.sens==="tour")return;if(g.glisse){const C=Math.max(1,performance.now()-g.t)/1e3;KU(y,(m.clientX-g.x)/Qc(b).ecart/C);return}if(m.type!=="pointerup"||o.size>0||!M||y.verdict>=0)return;const[x,A]=a(m.clientX,m.clientY);if(!XU(y,b,x,A))return;const w=performance.now();w-i<GH?(tN(y),i=0):i=w},p=m=>{const{ch:g,ouvert:y}=t();!g||!y||(m.preventDefault(),ZU(g,Math.exp(-m.deltaY*zH)))};return e.addEventListener("pointerdown",f),e.addEventListener("pointermove",d),e.addEventListener("pointerup",h),e.addEventListener("pointercancel",h),e.addEventListener("wheel",p,{passive:!1}),()=>{e.removeEventListener("pointerdown",f),e.removeEventListener("pointermove",d),e.removeEventListener("pointerup",h),e.removeEventListener("pointercancel",h),e.removeEventListener("wheel",p)}}const H9=.05;function op(e,t,n=0,o=0,r=1,s){e.beginPath();for(const i of hE){if(i.h<=t||s?.(i.i))continue;const a=i.s/2+H9;e.rect(n+(i.x-a)*r,o+(i.y-a)*r,2*a*r,2*a*r)}e.clip()}function Y9(e,t,n,o,r=H9,s){e.beginPath();for(let i=0;i<2;i++){const[a,c]=n[i],u=pE[i];for(let f=0;f<u.length;f++){const d=u[f];d.h<=t||s?.(i,f)||e.rect(a+(d.u-ai/2)*o-r,c+(d.v-ai/2)*o-r,ai*o+2*r,ai*o+2*r)}}e.clip()}function WH(e,t,n,o,r){if(t.echelle<=.01)return;const s=wm(o)*t.echelle,i=1.5*(1-.3*o)*t.echelle,a=s-i-.4*t.echelle;if(e.save(),r>ka){e.beginPath();for(const c of pE[n])c.h<=r||e.rect(t.x+(c.u-ai/2)*s-.1,t.y+(c.v-ai/2)*s-.1,ai*s+.2,ai*s+.2);e.clip()}e.fillStyle=Ze,e.beginPath(),e.arc(t.x,t.y,s,0,Math.PI*2),e.fill(),e.strokeStyle=W,e.lineWidth=Math.max(.5,.4*t.echelle),e.stroke(),e.fillStyle=W,e.beginPath(),e.arc(t.x+Math.cos(t.tour)*a,t.y+Math.sin(t.tour)*a,i,0,Math.PI*2),e.fill(),e.restore()}function X9(e,t,n,o,r,s,i,a=!1){const c=mQ(t,a);if(!c.length)return;const u=s/375;e.save(),e.beginPath();for(const{q:f,k:d}of c){const h=f.s*r/2,p=n+f.x*r+Math.cos(f.an)*f.loin*u*d,m=o+f.y*r+Math.sin(f.an)*f.loin*u*d;e.rect(p-h,m-h,2*h,2*h)}e.fillStyle=W,e.fill(),e.globalAlpha*=it.lisereA,e.lineWidth=it.lisere,e.strokeStyle=i,e.stroke(),e.restore()}let Gh=null;function HH(e,t,n){const o=`${e.x}|${e.y}|${n}`;return Gh?.cle!==o&&(Gh={cle:o,ch:yQ(e,t)}),Gh.ch}Cd(()=>{Gh=null});let Bn=null,Xr=null,Xc=null,ib=null,I0=null;const Zi=(e,t)=>({x:0,y:0,w:e,h:t});function K9(){const e=D("tawCanvas"),t=D("tawStage");if(!e||!t)return{x:0,y:0};const n=e.getBoundingClientRect(),o=t.getBoundingClientRect();return{x:Math.round(n.left-o.left-t.clientLeft),y:Math.max(0,Math.round(n.top-o.top-t.clientTop))}}const Z9=()=>K9().y;function eP(e,t){const{x:n,y:o}=K9();return{x:n,y:0,w:e,h:t+o}}const jl=(e,t)=>{const n=Z9();return{x:0,y:-n,w:e,h:t+n}};function tP(){const e=l.gcTube,t=!!e&&e.sortie>=0&&!!l.gcChoix&&!te(),n={rogne:si(),rayonMax:1/0,zephyr:!t,lueur:1};return l.gcT<uQ&&!te()?{...n,balle:YH}:n}function YH(e,t,n,o,r){const s=l.gcT,i=o/gs;X9(e,s,t,n,i,l.height,Ze);const a=py(s);if(!(a>=mf)){if(a<=ka){r();return}e.save(),op(e,a,t,n,i),r(),e.restore()}}let Cn=null;function XH(){const e=D("cassureFond"),t=Q.largeur,n=Q.hauteur;if(!e||!(t>0)||!(n>0))return null;if(!Cn||Cn.canvas!==e){const s=e.getContext("2d");if(!s)return null;Cn={canvas:e,ctx:s,l:0,h:0,dpr:0}}const o=window.devicePixelRatio||1;(Cn.l!==t||Cn.h!==n||Cn.dpr!==o)&&(e.width=Math.round(t*o),e.height=Math.round(n*o),Cn.l=t,Cn.h=n,Cn.dpr=o);const{ctx:r}=Cn;return r.setTransform(o,0,0,o,0,0),r.clearRect(0,0,t,n),r}function nP(){Cn&&(Cn.canvas.width=0,Cn.canvas.height=0,Cn=null)}function KH(e,t){const n=l.gcTube,o=l.gcPhase,r=te(),s=!r&&!!n&&n.sortie>=0,i=o==="effondrement"||o==="entree"||(o==="tube"||o==="choix")&&n&&(wx(n.sortie,r).verre>0||s||n.sortie*_<S8)||o==="retour"&&s&&!!l.gcChoix&&!ZH();if(!n||!i){nP();return}const a=XH();if(!a)return;if(a.translate(Q.origine.x,Q.origine.y),o==="effondrement"||o==="entree"){eY(a,e,t);return}if(o==="retour"){const u=lM(sr()),f=si();a.save(),a.beginPath(),a.rect(f.x,u,f.w,f.y+f.h-u),a.clip(),lA(a,n,Zi(e,t),f),a.restore();return}const c=a.globalAlpha;a.globalAlpha=c*SU(l.gcEssais,l.gcT,r),l.gcQuestion&&wH(a,n,l.gcQuestion,l.gcT,Zi(e,t),si()),iy(a,n,Zi(e,t),tP()),r||lA(a,n,Zi(e,t),si()),l.gcChoix&&UH(a,n,l.gcChoix,Zi(e,t),jl(e,t),r),!l.gcQuestion&&AL(l.gcEssais)&&yH(a,n,Zi(e,t),si(),()=>{const u=D("tawCanvas");return Xr&&u?Xr.mesurerAnnonce(u):null}),a.globalAlpha=c}Cd(nP);function ZH(){const e=si();return lM(sr())>=e.y+e.h}function eY(e,t,n){const o=l.gcTube;if(!o||l.gcPhase!=="effondrement"&&l.gcPhase!=="entree")return;const r=l.gcT,s=Zi(t,n),i=e.globalAlpha;if(te()){const S=Zo(r).entree;if(S<=0)return;e.globalAlpha=i*S,iy(e,o,s,tP()),e.globalAlpha=i;return}const a=ek(r);if(a<tY)return;const c=Fl(r,!1),u=Fl(Math.max(ks,r-rU),!1);if(!(c.r>.5)||!(u.r>.5))return;const f=$r(s),d=c.r/lL(),h=si(),p=Math.max(h.x,u.x-u.r),m=Math.max(h.y,u.y-u.r),g=Math.min(h.x+h.w,u.x+u.r),y=Math.min(h.y+h.h,u.y+u.r);if(!(g>p)||!(y>m))return;const b=(S,$)=>[f.cx+(S-c.x)/d,f.cy+($-c.y)/d],[M,x]=b(p,m),[A,w]=b(g,y);e.save(),e.globalAlpha=i*a,e.translate(c.x,c.y),e.scale(d,d),e.translate(-f.cx,-f.cy),iy(e,o,s,{rogne:{x:M,y:x,w:A-M,h:w-x},rayonMax:u.r/d*(1+nY),zephyr:!1,lueur:kL(r)}),e.restore();const C=h.x-u.x,E=h.x+h.w-u.x,L=h.y-u.y,T=h.y+h.h-u.y;Math.max(Math.hypot(C,L),Math.hypot(E,L),Math.hypot(C,T),Math.hypot(E,T))<=u.r||(e.save(),e.globalCompositeOperation="destination-out",e.beginPath(),e.rect(p,m,g-p,y-m),e.arc(u.x,u.y,u.r,0,Math.PI*2,!0),e.fill(),e.restore())}const tY=.01,nY=.05;function lM(e){const t=D("lavisFond")?.clientHeight||l.height;return k1(e,t).y-Q.origine.y}function oY(e,t,n){const o=l.gcChoix;if(l.gcPhase!=="retour"||!o)return;const r=sr();if(te()){sb(e,o,jl(t,n),Vg(r),!0);return}const i=D("lavisFond")?.clientHeight||l.height,a=Q.origine.y,c=jl(t,n),u=k5(r,a+c.y+ie.haut/2,i,!1);if(u<1&&l.gcTube){const f=e.globalAlpha;e.globalAlpha=f*(1-u),W9(e,o,c,oP),e.globalAlpha=f}sb(e,o,c,1,!1,(f,d)=>k5(r,a+d.caseY,i,o.verdict>=0&&f===o.iVrai))}function rY(e,t){const n=l.gcChoix;if(!n)return null;const o=xd(n,n.iVrai,jl(e,t)),[r,s]=FH(n,n.iVrai,o);return{x:r,y:s}}let ea={masque:"",stick:"",bandeau:""};function sY(e,t,n){if(l.gcPhase!=="retour")return;const o=sr(),r=te(),s=l.gcChoix,i=D("tawCanvas");if(Bn&&s&&i){const u=lM(o),f=be.page.masque,d=r?Vg(o)<=0:u-f>=n,h=Z9();Bn.poser(s,eP(t,n),d?0:r?Math.round(Vg(o)*100)/100:1,!1);const p=r||d||u+h<=0?"":`linear-gradient(to bottom, transparent ${(u+h-f).toFixed(1)}px, #000 ${(u+h).toFixed(1)}px)`;p!==ea.masque&&(ea.masque=p,Bn.racine.style.maskImage=p,Bn.racine.style.setProperty("-webkit-mask-image",p))}const a=`${Math.round(o*60)}`;a!==ea.bandeau&&(ea.bandeau=a,bk((u,f)=>CI(u,f,o,r)));const c=(r?o>=rk.main?1:0:kI(o)).toFixed(2);if(c!==ea.stick){ea.stick=c;const u=D("tawStick");u&&(u.style.opacity=c==="1.00"?"":c)}}function iY(e,t,n){const o=l.gcTube;if(!o||l.gcPhase!=="tube"&&l.gcPhase!=="choix")return!1;const r=jl(t,n),s=l.gcChoix,i=te();if(lY(),cY(AL(l.gcEssais)?!l.gcQuestion&&!s?kU(o.age,i):0:null,PU(l.gcEssais,l.gcT,i)),!s)return Bn?.cacher(),!0;const a=zU(o,i);W9(e,s,r,oP,i),sb(e,s,r,1,i,null,u=>JU(o,u,i));const c=D("tawCanvas");return c&&uY(c).poser(s,eP(t,n),a,zh(),aY(s)),!0}function aY(e){const t=l.gcEssais;return!t||e.verdict<0||!Ps(e)?"":TU(t)}function oP(){const e=D("tawCanvas");return Bn&&e?Bn.mesurerQuestion(e):null}function cY(e,t){if(!(!Xr&&(e??0)<=0&&t.alpha<=0)){if(!Xr){const n=D("tawStage");if(!n)return;Xr=LU(n)}Xr.annonce(e),Xr.etiquette(t.texte,t.alpha)}}function lY(){const e=l.gcQuestion,t=MH(),n=D("tawCanvas");if(!e||!n||!t.length&&!Xc)return;if(!Xc){const u=document.createElement("div");u.className="tube-question",u.setAttribute("role","group"),(n.parentElement??document.body).append(u),Xc={racine:u,boutons:new Map,ecrit:""}}const o=Xc,r=l.phase==="play"&&l.gcPhase==="tube",s=n.offsetLeft,i=n.offsetTop,a=`${e.etape}|${r}|${t.map(u=>`${u.reponse}:${Math.round(u.boite.x)},${Math.round(u.boite.y)},${Math.round(u.boite.w)},${Math.round(u.boite.h)},${u.ouverte}`).join(";")}`;if(a===o.ecrit)return;o.ecrit=a,o.racine.setAttribute("aria-label",yv(e)[0].texte);const c=new Set;for(const u of t){c.add(u.reponse);let f=o.boutons.get(u.reponse);if(!f){f=document.createElement("button"),f.type="button",f.className="tube-etoile";const d=u.reponse;f.addEventListener("click",h=>{h.stopPropagation(),qv(d)}),o.boutons.set(d,f),o.racine.append(f)}f.setAttribute("aria-label",u.texte),f.disabled=!(r&&u.ouverte),Object.assign(f.style,{left:`${Math.round(s+u.boite.x)}px`,top:`${Math.round(i+u.boite.y)}px`,width:`${Math.round(u.boite.w)}px`,height:`${Math.round(u.boite.h)}px`})}for(const[u,f]of o.boutons)c.has(u)||(f.remove(),o.boutons.delete(u))}function uY(e){return Bn||(Bn=VH(D("tawStage")??e.parentElement??document.body),ib=JH(e,()=>({ch:l.gcChoix,b:jl(l.width,l.height),ouvert:zh()})),I0=t=>{const n=l.gcChoix;if(!(!n||!zh())){if(t.key==="ArrowLeft"||t.key==="ArrowRight")iN(n,t.key==="ArrowRight"?1:-1);else if(t.key==="Enter")t.repeat||aN(n);else return;t.preventDefault(),t.stopPropagation()}},window.addEventListener("keydown",I0,!0),Bn.racine.addEventListener("click",t=>{zh()||(t.preventDefault(),t.stopPropagation())},!0),Bn)}function zh(){return l.phase==="play"&&l.gcPhase==="choix"&&!!l.gcChoix&&!!l.gcTube&&WU(l.gcTube)}function fY(){Bn?.retirer(),Bn=null,Xc?.racine.remove(),Xc=null,Xr?.retirer(),Xr=null,bH(),NH(),LH(),ib?.(),ib=null,I0&&window.removeEventListener("keydown",I0,!0),I0=null}function dY(){fY(),ea={masque:"",stick:"",bandeau:""}}Cd(dY);let v,Vh=null;function Eo(e){return Vh??e}function hY(e){v=e}let uA=!1,fA=!1;function pY(e,t){if(e===uA&&t===fA)return;uA=e,fA=t;const n=v.canvas?.parentElement;n&&(n.classList.toggle("clignote",e),n.classList.toggle("pale",t))}function rp(e,t,n,o,r){v.beginPath(),v.moveTo(e+r,t),v.arcTo(e+n,t,e+n,t+o,r),v.arcTo(e+n,t+o,e,t+o,r),v.arcTo(e,t+o,e,t,r),v.arcTo(e,t,e+n,t,r),v.closePath()}function mY(e){const t=!!e.ar,n=()=>{t?v.stroke():v.fill()},o=e.y??0;if(e.t==="dot")v.beginPath(),v.arc(e.x,o,(e.s??0)*.5,0,7),n();else if(e.t==="square"){const r=e.s??0;rp(e.x-r/2,o-r/2,r,r,4),n()}else if(e.t==="diamond"){const r=(e.s??0)*.62;v.beginPath(),v.moveTo(e.x,o-r),v.lineTo(e.x+r,o),v.lineTo(e.x,o+r),v.lineTo(e.x-r,o),v.closePath(),n()}else{const r=e.w??0,s=e.h??0;rp(e.x-r/2,o-s/2,r,s,Math.min(r,s)/2),n()}}function rP(e,t,n){const o=[],r=[];for(let s=0;s<=n;s++){const i=s/n,[a,c]=e(i),[u,f]=e(Math.min(1,i+.01)),[d,h]=e(Math.max(0,i-.01)),p=-(f-h),m=u-d,g=Math.hypot(p,m)||1,y=t(i)/2;o.push([a+p/g*y,c+m/g*y]),r.push([a-p/g*y,c-m/g*y])}v.beginPath();for(const[s,i]of o.entries())s===0?v.moveTo(i[0],i[1]):v.lineTo(i[0],i[1]);for(let s=r.length-1;s>=0;s--){const i=r[s];i&&v.lineTo(i[0],i[1])}v.closePath(),v.fill()}function sP(e,t){const n=t*Math.PI/2-Math.PI/2,o=Math.cos(n),r=Math.sin(n);rP(s=>{const i=Math.sin(s*3)*1.2;return[o*e*1.1*s-r*i,r*e*1.1*s+o*i]},s=>e*.38*Math.pow(1-s,.8)+.4,24)}function iP(e,t){const n=t*Math.PI/2-Math.PI/4,o=Math.cos(n),r=Math.sin(n);rP(s=>[o*e*.5*s,r*e*.5*s],s=>e*.14*(1-s)+.3,8)}function ab(e,t){v.fillStyle=e;for(let n=0;n<4;n++)sP(t,n);v.fillStyle=wd(e,.35);for(let n=0;n<4;n++)iP(t,n)}function gY(e,t,n){v.fillStyle=e,sP(t,n),v.fillStyle=wd(e,.35),iP(t,n)}function aP(e,t,n){v.beginPath(),v.moveTo(e,t-n),v.lineTo(e+n,t),v.lineTo(e,t+n),v.lineTo(e-n,t),v.closePath()}function yY(e){return l.injPhase!=="blink"||Math.floor((l.injT+12-4*e)/6)%2===1?1:.2}function cb(e,t){if(e.muet)return;const n=Pg(e),o=(.3+.7*V((e.life??0)/Math.max(1,e.fuse??1),0,1))*bl;v.save(),v.globalAlpha=o,v.strokeStyle=W,v.fillStyle=W,v.lineWidth=1.4,v.lineCap="round",n.forEach((r,s)=>{const i=Math.cos(r),a=Math.sin(r);v.globalAlpha=o*yY(s);const[c,u]=t(i,a),f=c+i*8,d=u+a*8;v.beginPath(),v.moveTo(c,u),v.lineTo(f,d),v.stroke();const h=-a,p=i;v.beginPath(),v.moveTo(f,d),v.lineTo(f-i*3+h*2.2,d-a*3+p*2.2),v.lineTo(f-i*3-h*2.2,d-a*3-p*2.2),v.closePath(),v.fill()}),v.restore()}function dh(e){return e==="mote"?Ia:Pi}function bY(e,t){const n=1+.06*Math.sin(t*1.6);return Math.max(0,e*.6*n-Wp/2)}function cP(e,t,n,o,r,s=Hp.lavis){tE(v,e,t,n,o,r,s)}function lP(e){const{couleur:t,alpha:n}=Sh(e*Rr.terniT,fu);return{couleur:t,alpha:n,queue:wd(t,gi.encre),alphaQueue:n*gi.opacite}}function xY(){const e=l.porteur;if(!e)return;const{queue:t,alphaQueue:n}=lP(e.terni);dH(v,e,t,n)}function vY(){const e=l.porteur;if(!e)return;const{couleur:t,alpha:n,queue:o,alphaQueue:r}=lP(e.terni);hH(v,e,o,r),!(e.relais<0||e.a<=.005)&&(v.save(),v.translate(e.x,e.y),v.rotate(e.rot),v.scale(e.sx,e.sy),v.globalAlpha=1,cP(0,0,e.largeur,t,e.a*n),v.restore())}function lb(e){const t=e.y??0;if(e.t==="bomb"){const o=vd(e);return(r,s)=>[e.x+r*(o+2),t+s*(o+2)]}const n=Md(e)+2;return(o,r)=>{const s=Math.min(n/Math.max(.001,Math.abs(o)),n/Math.max(.001,Math.abs(r)));return[e.x+o*s,t+r*s]}}function MY(e){const t=e.gc,n=Dv(e),o=l.gcT,r=e.x-t.x0,s=vi(e)-t.y0;v.globalAlpha=n,v.fillStyle=e.t==="gate"?(e.flash??0)>0?$a:Eo(et):Eo(W),v.beginPath();let i=!1;for(const a of t.eclats)a.avale>=0&&(i=!0),!(a.cache>=0&&a.cache<=o||a.avale>=0)&&dA(a.poly,r,s);v.fill();for(let a=i?Pa:0;a>0;a--){let c=0;for(const u of t.eclats)u.avale<0||uP(aQ(u))!==a||(c||v.beginPath(),dA(u.poly,r,s),c++);c&&(v.globalAlpha=n*a/Pa,v.fill())}v.globalAlpha=n,bl=n*uE(e),(e.t==="bomb"||e.t==="bombsq")&&bl>0&&cb(e,lb(e)),bl=1,v.globalAlpha=1}const Pa=8;function uP(e){return Math.max(0,Math.min(Pa,Math.round(e*Pa)))}function dA(e,t,n){v.moveTo(e[0]+t,e[1]+n);for(let o=2;o<e.length;o+=2)v.lineTo(e[o]+t,e[o+1]+n);v.closePath()}let bl=1,s0=1;function ub(e){const t=e.y??0;if(e.t==="gate"){v.fillStyle=(e.flash??0)>0?$a:Eo(et);const n=e.cy??0,o=e.half??0,r=e.gap??0,s=e.w??ge;v.beginPath(),v.moveTo(e.x,n-o),v.lineTo(e.x+s,n-o),v.lineTo(e.x+s/2,n-r/2),v.closePath(),v.fill(),v.beginPath(),v.moveTo(e.x,n+o),v.lineTo(e.x+s,n+o),v.lineTo(e.x+s/2,n+r/2),v.closePath(),v.fill();return}if(e.t==="dislo"){const n=(e.ax??0)*(e.ec??0)*.5,o=(e.ay??0)*(e.ec??0)*.5;v.save(),v.translate(e.x-n,t-o),v.rotate(e.rotB??0),ab(gn(dh("dislo")),(e.rB??0)/.92),v.restore();return}if(e.t==="bcercle"){const n=e.terni===void 0?null:Sh(e.terni,gn(Pi),vr),o=n?n.couleur:gn(dh("bcercle")),r=v.globalAlpha;n&&(v.globalAlpha=r*n.alpha),v.save(),v.translate(e.x,t),v.fillStyle=o,v.beginPath(),v.arc(0,0,(e.s??0)*.5,0,7),v.fill(),v.restore(),v.globalAlpha=r;return}if(e.t==="betoile"){const n=e.terni===void 0?null:Sh(e.terni,gn(Pi),vr),o=n?n.couleur:gn(dh("betoile")),r=v.globalAlpha;n&&(v.globalAlpha=r*n.alpha),v.save(),v.translate(e.x,t),v.rotate(e.rot0??0);const s=(e.s??0)*.5/.92;e.branche!==void 0?gY(o,s,e.branche):ab(o,s),v.restore(),v.globalAlpha=r;return}if(e.t==="mote"){const{couleur:n,alpha:o}=e.terni===void 0?{couleur:gn(dh("mote")),alpha:1}:Sh(e.terni,gn(Ia)),r=v.globalAlpha;v.globalAlpha=r*o,v.beginPath(),e.arcL!==void 0?(v.strokeStyle=n,v.lineWidth=Wp,v.lineCap="round",v.arc(e.x,t,(e.s??0)*.5,e.arcA??0,(e.arcA??0)+e.arcL),v.stroke(),v.lineCap="butt"):(v.fillStyle=n,v.arc(e.x,t,(e.s??0)*.5,0,7),v.fill()),v.globalAlpha=r;return}if(e.t==="batt"){v.fillStyle=Eo(et);const n=W8(e);v.beginPath(),v.moveTo(n[0],n[1]),v.lineTo(n[2],n[3]),v.lineTo(n[4],n[5]),v.closePath(),v.fill();return}if(e.t==="couloir"){v.fillStyle=Eo(W);for(const{cote:n,rect:o}of Cs(e,l.height)){const[r,s,i,a]=o,c=KL(e,n);v.fillRect(r+c,s,i-r,a-s)}return}if(e.t==="bomb"){v.fillStyle=Eo(W),v.strokeStyle=Eo(W),v.lineWidth=2;const n=vd(e);v.beginPath(),v.arc(e.x,t,n,0,7),U1(e)?v.stroke():v.fill(),cb(e,lb(e));return}if(e.t==="bombsq"){v.fillStyle=Eo(W),v.strokeStyle=Eo(W),v.lineWidth=2;const n=Md(e);rp(e.x-n,t-n,n*2,n*2,3),U1(e)?v.stroke():v.fill(),cb(e,lb(e));return}if(e.t==="heart"){const n=e.rare?Ia:fu,o=e.rare&&!te()?cV(e.battu??0):1,r=(e.s??0)*Tv*o;cP(e.x,t,r,n,1,Hp.cueilli),e.rare&&(v.globalAlpha=.75*s0,v.strokeStyle=wd(n,.35),v.lineWidth=.8,v.beginPath(),eE(v,e.x,t,r+sn.cerne),v.stroke()),v.globalAlpha=1;return}v.fillStyle=Eo(W),v.strokeStyle=Eo(W),v.lineWidth=2,mY(e)}function wY(e,t){return Math.sin(e*3+t*1.1)*.5+Math.sin(e*5-t*.7)*.3+Math.sin(e*8+t*1.7)*.2}function hA(e,t,n,o,r){const i=[],a=[];for(let c=0;c<28;c++){const u=c/28*6.2832,f=n*(1+o*(.5+.5*wY(u,r)));i.push(e+Math.cos(u)*f),a.push(t+Math.sin(u)*f)}v.beginPath(),v.moveTo((i[27]+i[0])/2,(a[27]+a[0])/2);for(let c=0;c<28;c++){const u=(c+1)%28;v.quadraticCurveTo(i[c],a[c],(i[c]+i[u])/2,(a[c]+a[u])/2)}v.closePath()}const pA=new WeakMap;function AY(e){const t=Ht()*cn.dessin,n=e.ring,o=e.fade;if(o<=0)return;const r=t*cn.halo;v.save(),v.translate(e.x,e.y),v.rotate(Math.sin(n*.23)*.3),v.scale(1.16+.1*Math.sin(n*.31),.86+.09*Math.cos(n*.27));const s=v.createRadialGradient(0,0,t*.55,0,0,r);s.addColorStop(0,`rgba(22,22,15,${(.9*o).toFixed(3)})`),s.addColorStop(.22,`rgba(22,22,15,${(.5*o).toFixed(3)})`),s.addColorStop(.55,`rgba(22,22,15,${(.17*o).toFixed(3)})`),s.addColorStop(1,"rgba(22,22,15,0)"),v.fillStyle=s,v.beginPath(),v.arc(0,0,r,0,6.2832),v.fill(),v.restore(),v.fillStyle=W;const i=t*nB+Vx()*cn.pouss;if(!e.dust){e.dust=[];for(let h=0;h<40;h++)e.dust.push({a:Math.random()*6.2832,r:t*1.4+Math.random()*(i-t*1.4),s:.5+Math.random()*1.1,v:.5+Math.random()*.9})}const a=(pA.get(e)??0)+1;pA.set(e,a);const c=Math.min(1,a/60),u=c*c*(3-2*c),f=t*1.4+(i-t*1.4)*u;for(const h of e.dust){if(h.r-=(.35+22/Math.max(t,h.r))*h.s*.55,h.a+=.9/Math.max(4,h.r*.16)*h.s,h.r<=t*.85&&(h.r=i,h.a=Math.random()*6.2832),h.r>f)continue;const p=Math.min(1,(h.r-t*.85)/(t*1.6)),m=Math.min(1,(f-h.r)/Math.max(8,t*1.2));v.globalAlpha=(.16+.5*(1-Math.min(1,h.r/i)))*p*m*u*o,v.beginPath(),v.arc(e.x+Math.cos(h.a)*h.r,e.y+Math.sin(h.a)*h.r*.84,h.v,0,6.2832),v.fill()}const d=1+.045*(.5+.5*Math.sin(n*1.6));v.globalAlpha=.32*o,hA(e.x,e.y,t*d*1.26,.3,n*.9+1.7),v.fill(),v.globalAlpha=o,hA(e.x,e.y,t*d,.22,n*.9),v.fill(),v.globalAlpha=1}function mA(e,t,n,o,r=1){const s=1-r,i=3.5*(1-s);i>.55?(v.fillStyle=Ze,v.beginPath(),v.ellipse(e,t,3.5,i,0,0,7),v.fill(),v.fillStyle=W,v.beginPath(),v.ellipse(e+n,t+o*(1-s),1.5,1.5*(1-s*.85),0,0,7),v.fill()):(v.strokeStyle=W,v.lineWidth=1,v.beginPath(),v.moveTo(e-3,t),v.lineTo(e+3,t),v.stroke())}function fP(e,t,n=1){mA(2,-5,e,t,n),mA(2,5,e,t,n)}function CY(){v.strokeStyle=Ze,v.lineWidth=1.1,v.lineCap="round",v.lineJoin="round",v.beginPath();for(const e of[-5,5])v.moveTo(2-2.8,e+1.2),v.lineTo(2,e-1.3),v.lineTo(2+2.8,e+1.2);v.stroke()}function gA(e,t,n,o,r,s,i,a,c,u,f){v.save(),v.translate(e,t),v.rotate(i),v.scale(a,a),v.globalAlpha=c,v.strokeStyle=W,v.lineWidth=1,v.lineJoin="round",v.fillStyle=hf(Ze,Xe.papier),rp(-n/2,-o/2,n,o,5),v.fill(),v.stroke();const d=u-e,h=f-t,p=Math.cos(-i),m=Math.sin(-i),g=Math.max(.3,a),y=Qz(n,o,(d*p-h*m)/g,(d*m+h*p)/g);y&&(v.fillStyle=Ze,v.beginPath(),v.moveTo(y.bx-y.ex+y.rx,y.by-y.ey+y.ry),v.lineTo(y.px,y.py),v.lineTo(y.bx+y.ex+y.rx,y.by+y.ey+y.ry),v.closePath(),v.fill(),v.beginPath(),v.moveTo(y.bx-y.ex,y.by-y.ey),v.lineTo(y.px,y.py),v.lineTo(y.bx+y.ex,y.by+y.ey),v.stroke()),v.font=uM(r),v.fillStyle=W,v.textAlign="left",v.textBaseline="middle";const b=v.measureText(P0[0]).width,M=v.measureText(P0[1]).width,x=-$y(s,b,M,r)/2;for(const A of Iz(s,b,M,r))v.fillText(P0[A.i],x+A.x,.5);v.restore()}function uM(e){return`600 ${e}px ui-monospace,SFMono-Regular,Menlo,monospace`}function kY(){if(l.apercu)return;const{bulles:e}=l.peur,t=te(),n=t?Uz(km()):0;if(t?n===0:e.length===0)return;v.save(),v.font=uM(Xe.corps);const o=v.measureText(P0[0]).width,r=v.measureText(P0[1]).width;if(t){const s=$y(n,o,r,Xe.corps)+2*Nz,i=PS(l.birdX,l.birdY,s,l.width);gA(i.x,i.y,s,i.h,Xe.corps,n,0,1,1,i.tx,i.ty)}else{const s=$y(1,o,r,Xe.corps);for(const i of e){const a=Oz(i,s,l.width,l.height);gA(a.x,a.y,a.l,a.h,a.corps,1,a.rot,a.echelle,a.encre,i.x+4,i.y)}}v.restore()}function yA(e,t,n,o,r,s,i){v.save(),v.translate(t,n),v.rotate(r),v.scale(s,s),v.globalAlpha=i,v.font=uM(o),v.textAlign="center",v.textBaseline="middle",v.strokeStyle=Ze,v.lineWidth=3,v.lineJoin="round",v.strokeText(e,0,.5),v.fillStyle=W,v.fillText(e,0,.5),v.restore()}function LY(){if(!l.apercu){if(te()){const e=Yz(PS(l.birdX,l.birdY,0,l.width).h);e&&yA(e.texte,e.x,e.y,Ot.corps,0,1,1);return}for(const e of l.avale.chiffres){const t=Hz(e);yA(TS(e.v),t.x,t.y,t.corps,t.rot,t.echelle,t.encre)}}}function EY(){const e=l.cueillette;if(!e||te())return;const t=dV(e.age);t!==null&&ub({t:"heart",x:e.x+(l.birdX-e.x)*t,y:e.y+(l.birdY-e.y)*t,s:e.s*(1-t),...e.rare?{rare:!0}:{}});const n=e.rare?Ia:fu,o=fV(e.age);for(const r of e.rare?lV(e.age):o?[o]:[])v.strokeStyle=hf(n,r.encre),v.lineWidth=r.trait,v.beginPath(),v.arc(l.birdX,l.birdY,r.r,0,7),v.stroke()}const wc=[2,80,87],Jh=[40,171,186],SY=[74,145,159],Rf=()=>lm(SY),fb=[1,99,111],bA=[24,102,113],dP=[15,109,122],PY=[171,211,235],TY=[3,79,88],xn=(e,t)=>`rgba(${e[0]},${e[1]},${e[2]},${t})`,DY=18;function ln(e,t){const n=1/(Ss()||1),o=Math.min(255,(wc[0]+(Jh[0]-wc[0])*e)*n),r=Math.min(255,(wc[1]+(Jh[1]-wc[1])*e)*n),s=Math.min(255,(wc[2]+(Jh[2]-wc[2])*e)*n);return`rgba(${o|0},${r|0},${s|0},${t.toFixed(3)})`}function fM(e,t){return Math.sin(e*2+t*.9)*.42+Math.sin(e*3-t*1.3)*.28+Math.sin(e*5+t*.6)*.19+Math.sin(e*7-t*1.9)*.11}function ui(e,t,n,o,r=[],s=0){const a=[];for(let c=0;c<34;c++){const u=c/34*6.2832,[f,d]=r.length?WR(u,r,s):[0,0],h=e*(1+t*(.5+.5*fM(u+o,n))*(1-f)+d);a.push([Math.cos(u)*h,Math.sin(u)*h])}return a}function sp(e,t,n){const o=e[t],r=e[n];return[(o[0]+r[0])/2,(o[1]+r[1])/2]}function fi(e,t=!0){const n=e.length,o=sp(e,n-1,0);t&&v.beginPath(),v.moveTo(o[0],o[1]);for(let r=0;r<n;r++){const s=(r+1)%n,i=sp(e,r,s),a=e[r];v.quadraticCurveTo(a[0],a[1],i[0],i[1])}v.closePath()}function xA(e,t,n,o,r,s){const i=e.length;v.lineCap="round";for(let a=0;a<i;a++){const c=(a+1)%i,u=a/i*6.2832,f=V((.5+.5*fM(u-n*1.7,t*1.4))*o,0,1),d=sp(e,a===0?i-1:a-1,a),h=sp(e,a,c),p=e[a];v.strokeStyle=ln(f,r*(.42+.58*f)),v.lineWidth=s*(.55+.95*f),v.beginPath(),v.moveTo(d[0],d[1]),v.quadraticCurveTo(p[0],p[1],h[0],h[1]),v.stroke()}}let Y2=null;function BY(){const e=[];for(let t=0;t<34;t++)e.push({a:Math.random()*6.2832,r:.8+Math.random()*.3,v:(Math.random()<.5?-1:1)*(.004+Math.random()*.017),s:.5+Math.random()*1,ph:Math.random()*6.2832});return e}function RY(){if(l.bouOn){const e=l.bouPh,t=ee.r,n=ee.dur-l.bouT-(te()?0:ee.ondeImplo),o=V(n/DY,0,1);let r=o*o*(3-2*o);const s=n>0?1+.4*Math.exp(-n/7):1;let i=1,a=0;if(l.bouT<=ee.endWin){const x=l.bouT/ee.endWin,A=3+Math.round(x*15),w=.92-.62*(1-x)*(1-x);r*=Math.floor(l.bouT/A)%2===0?1:w,i=.18+.82*x*x,a=(1-x)*.14}const c=l.birdX+(Math.random()-.5)*1.2,u=l.birdY+(Math.random()-.5)*1.2;v.save(),v.translate(c,u);const f=Math.sin(e*.21)*.22;v.rotate(f),v.scale(s*(1+.09*(.5+.5*Math.sin(e*.37))),s*(1+.09*(.5+.5*Math.cos(e*.29)))),v.lineJoin="round";const d=t*1.5,h=v.createRadialGradient(0,0,t*.32,0,0,d);h.addColorStop(0,xn(Rf(),0)),h.addColorStop(.66,xn(Rf(),(.06*r).toFixed(3))),h.addColorStop(.88,xn(fb,(.18*r).toFixed(3))),h.addColorStop(1,xn(fb,0)),v.fillStyle=h,v.beginPath(),v.arc(0,0,d,0,7),v.fill();const p=1+.05*(.5+.5*Math.sin(e*1.6)),m=e*.33,g=l.bouChocs,y=ui(t*p*1.06,.38+a,e*.62+1.7,-m*.7,g,f);v.fillStyle=ln(.06,.2*r),fi(y),fi(ui(t*.74,.3,e*.71+4.2,m*1.3),!1),v.fill("evenodd");const b=ui(t*p,.3+a,e*.85+.6,m,g,f),M=ui(t*.84,.24,e*1.05+2.4,-m*1.6,g,f);v.fillStyle=ln(.22,.42*r),fi(b),fi(M,!1),v.fill("evenodd"),xA(b,e*.85,m,i,r,1.1),xA(M,e*1.05,-m*1.6,i*.7,.4*r,.6),v.lineCap="round";for(let x=0;x<22;x++){const A=x/22*6.2832+m*.8,w=.5+.5*fM(A,e*.7+x*.13),C=(.86+.04*Math.sin(e*.9+x))*t,E=C+(.1+.12*w)*t,L=.16*Math.sin(e*.6+x*1.7),T=V(w*i,0,1);v.strokeStyle=ln(T,(.1+.3*T)*r),v.lineWidth=.4+.5*w,v.beginPath(),v.moveTo(Math.cos(A)*C,Math.sin(A)*C);const P=A+L,S=(C+E)/2;v.quadraticCurveTo(Math.cos(P)*S,Math.sin(P)*S,Math.cos(A+L*.4)*E,Math.sin(A+L*.4)*E),v.stroke()}Y2??=BY();for(const x of Y2){x.a+=x.v*(1+.4*Math.sin(e*.5+x.ph));const A=x.r+.07*Math.sin(e*1.3+x.ph*2),w=V((A-.76)/.4,0,1)*i;v.fillStyle=ln(w,(.22+.55*w)*r),v.beginPath(),v.arc(Math.cos(x.a)*A*t,Math.sin(x.a)*A*t,x.s,0,7),v.fill()}v.restore()}else Y2=null;QY(),GY(),zY(),JY()}function FY(e,t){const n=l.bouFond;if(n<=0)return;const o=l.bouOn&&!te()?.85+.15*Math.sin(l.bouPh*1.6):1;v.fillStyle=xn(Rf(),(.035*n).toFixed(3)),v.fillRect(0,0,e,t);const r=v.createRadialGradient(e/2,t/2,Math.min(e,t)*.3,e/2,t/2,Math.hypot(e,t)/2);r.addColorStop(0,xn(bA,0)),r.addColorStop(1,xn(bA,(.2*n*o).toFixed(3))),v.fillStyle=r,v.fillRect(0,0,e,t)}const $Y={bleue:Ti,rouge:uu};function IY(){if(!te())for(const e of l.nueeGrains){const t=e.cote==="bleue"?l.nueeBleue:l.nueeRouge;if(t<=0)continue;const n=Math.sin(Math.PI*(1-e.vie/e.vieMax));v.fillStyle=hf(gn($Y[e.cote]),Number((ct.grainAlpha*t*n).toFixed(3))),v.beginPath(),v.arc(e.x,e.y,e.r,0,7),v.fill()}}function qY(){if(!l.bouOn||l.bouFond<.02)return null;const e=v.createRadialGradient(l.birdX,l.birdY,ee.r*.8,l.birdX,l.birdY,ee.chaleurR);return e.addColorStop(0,xn(Jh,.95)),e.addColorStop(.25,xn(Rf(),.8)),e.addColorStop(.6,xn(fb,.35)),e.addColorStop(1,xn(dP,0)),e}function _Y(e){return e.t!=="heart"&&e.t!=="dislo"&&e.t!=="bcercle"&&e.t!=="betoile"&&e.t!=="mote"}function OY(e){const t=ee.chaleurR;if(e.t==="couloir"||e.t==="gate"){const n=e.w??ge;return Math.abs(V(l.birdX,e.x,e.x+n)-l.birdX)<t}return Math.hypot(e.x-l.birdX,(e.y??0)-l.birdY)<t+20}function UY(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let n=t;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}function NY(e){const t=e.bouFis;if(!t)return;const n=V((t.t+1)/ee.fisDur,0,1),o=e.w??ge,r=UY(t.seed);if(v.save(),v.beginPath(),e.t==="couloir")for(const{rect:s}of Cs(e,l.height)){const[i,a,c,u]=s;v.rect(i,a,c-i,u-a)}else{const s=e.cy??0,i=e.half??0,a=e.gap??0;v.moveTo(e.x,s-i),v.lineTo(e.x+o,s-i),v.lineTo(e.x+o/2,s-a/2),v.closePath(),v.moveTo(e.x,s+i),v.lineTo(e.x+o,s+i),v.lineTo(e.x+o/2,s+a/2),v.closePath()}v.clip(),v.lineCap="round",v.lineJoin="round";for(let s=0;s<7;s++){const i=s%2===0?-1:1,a=(40+r()*90)*n;let c=e.x+o/2+(r()-.5)*o*.4,u=t.y;const f=[[c,u]];for(let d=0;d<5;d++)u+=i*a/5*(.6+r()*.8),c=V(c+(r()-.5)*o*.7,e.x+1,e.x+o-1),f.push([c,u]);for(const[d,h,p]of[[3.4,.55,.35],[1.3,1,.95]])v.strokeStyle=ln(h,p),v.lineWidth=d,v.beginPath(),f.forEach(([m,g],y)=>y===0?v.moveTo(m,g):v.lineTo(m,g)),v.stroke()}v.restore()}function QY(){if(l.bouOnde<0||!l.bouOn||te())return;const{birdX:e,birdY:t,width:n,height:o}=l,r=Math.max(Math.hypot(e,t),Math.hypot(n-e,t),Math.hypot(e,o-t),Math.hypot(n-e,o-t)),s=l.bouPh,i=ee.r;if(v.save(),v.translate(e,t),v.lineJoin="round",v.lineCap="round",l.bouOnde<ee.ondeImplo){const a=l.bouOnde/ee.ondeImplo,c=Math.pow(a,2.2),f=Math.max(e,n-e,t,o-t)*1.02*(1-c)+i*.6*c;if(fi(ui(f,.08,s*.9,s*.3)),v.strokeStyle=ln(.3+.7*a,.3+.5*a),v.lineWidth=.9+1.3*a,v.stroke(),a>.75){const d=(a-.75)/.25,h=v.createRadialGradient(0,0,0,0,0,i*1.3);h.addColorStop(0,xn(PY,(.85*d).toFixed(3))),h.addColorStop(.5,xn(Rf(),(.45*d).toFixed(3))),h.addColorStop(1,xn(dP,0)),v.fillStyle=h,v.beginPath(),v.arc(0,0,i*1.3,0,7),v.fill()}}else{const a=(l.bouOnde-ee.ondeImplo)/ee.ondeExplo,c=1-(1-a)*(1-a)*(1-a),u=i+(r*1.05-i)*c;fi(ui(u,.1,s*.9,s*.3)),v.fillStyle=ln(.4,.2*(1-a)*(1-a)),v.fill(),v.strokeStyle=ln(1-a*.6,.7*(1-a)),v.lineWidth=1+3*(1-a),v.stroke();const f=1-Math.pow(1-a*.82,3);fi(ui(i+(r-i)*f,.14,s*1.1+2,-s*.4)),v.strokeStyle=ln(.7,.35*(1-a)),v.lineWidth=.8,v.stroke()}v.restore()}function jY(e,t){if(e===0){aP(0,0,t);return}v.beginPath(),e===1?(v.moveTo(0,-t),v.lineTo(t*.9,t*.7),v.lineTo(-t*.9,t*.7),v.closePath()):v.rect(-t*.75,-t*.75,t*1.5,t*1.5)}function GY(){if(l.bouTroph.length){v.save();for(const e of l.bouTroph){const t=e.lache?V(e.life/30,0,1):1;t<=0||(v.save(),v.translate(e.x,e.y),v.rotate(e.rot),jY(e.forme,e.s),v.globalAlpha=t,v.fillStyle=W,v.fill(),v.fillStyle=ln(1,e.chaud*t),v.fill(),v.restore())}v.restore()}}function zY(){if(l.bouParts.length){v.save(),v.lineCap="round";for(const e of l.bouParts){const t=V(e.life/e.max,0,1);if(e.k!=="trait"){if(e.k==="etincelle"){v.strokeStyle=ln(1,t),v.lineWidth=1.2,v.beginPath(),v.moveTo(e.x,e.y),v.lineTo(e.x-e.vx*2,e.y-e.vy*2),v.stroke();continue}e.k==="cendre"?(v.globalAlpha=.4*Math.min(1,t*2),v.fillStyle=et):(v.globalAlpha=1,v.fillStyle=ln(t*t*(3-2*t),.9*Math.min(1,t*2))),v.beginPath(),v.arc(e.x,e.y,e.k==="braise"?e.s*(.45+.55*t):e.s,0,7),v.fill()}}v.globalAlpha=1,v.restore()}}function VY(){if(l.bouParts.length){v.save(),v.lineCap="round";for(const e of l.bouParts){if(e.k!=="trait")continue;const t=Math.min(1,(e.max-e.life)/6,e.life/10),n=(e.a??.12)*t;if(n<=.005)continue;const o=Math.hypot(e.vx,e.vy)||1;v.strokeStyle=e.rouge?xn(TY,n.toFixed(3)):`rgba(22,22,15,${n.toFixed(3)})`,v.lineWidth=.6+(e.a??.12)*2.5,v.beginPath(),v.moveTo(e.x,e.y),v.lineTo(e.x-e.vx/o*e.s,e.y-e.vy/o*e.s),v.stroke()}v.restore()}}function JY(){if(l.bouPop<0)return;const e=l.bouPop/nC,t=1-(1-e)*(1-e)*(1-e),n=ee.r+(l.bouPopR*1.05-ee.r)*t;v.save(),v.translate(l.bouPopX,l.bouPopY),v.lineJoin="round",e<.3&&(v.fillStyle=ln(.6,.22*(1-e/.3)),v.beginPath(),v.arc(0,0,n,0,7),v.fill()),fi(ui(n,.2,l.bouPop*.2,l.bouPop*.05)),v.strokeStyle=ln(1-e,(1-e)*.75),v.lineWidth=1+3*(1-e),v.stroke(),v.restore()}function WY(){const{braise:e}=l;if(!e)return;v.save();const t=gn(Pi);v.fillStyle=t;const n=e.noir?[]:Nx(e,vr);for(const r of n)v.globalAlpha=r.a,v.beginPath(),v.arc(r.x,r.y,r.d,0,7),v.fill();v.globalAlpha=1;const o=e.trem!==void 0&&!te()?DC(e.trem,vr):{dx:0,dy:0};if(v.translate(e.x+o.dx,e.y+o.dy),v.rotate(e.rot),e.noir){const{pas:r,c:s}=xE(e.s),i=r/2+.05;v.beginPath(),s.forEach((a,c)=>{vE(e,c)||v.rect(a.x-i,a.y-i,2*i,2*i)}),v.clip()}ab(t,e.s),v.restore()}function HY(){const{relic:e}=l;if(!e)return;v.save();const t=gn(Ia);if(!l.injecting){v.fillStyle=t;for(const r of Nx(e))v.globalAlpha=r.a,v.beginPath(),v.arc(r.x,r.y,r.d,0,7),v.fill();v.globalAlpha=1}const n=e.trem!==void 0&&!te()?DC(e.trem):{dx:0,dy:0};v.translate(e.x+n.dx,e.y+n.dy);const o=bY(e.s,e.bob);o>0&&(v.strokeStyle=t,v.lineWidth=Wp,v.beginPath(),v.arc(0,0,o,0,7),v.stroke()),v.restore()}function YY(){const{ondes:e,motesRejetees:t}=l;if(!(!e.length&&!t.length)){v.save();for(const n of e){const o=n.age/n.vie;v.strokeStyle=gn(n.teinte),v.lineWidth=1.2*(1-o),v.globalAlpha=n.a*(1-o),v.beginPath(),v.arc(n.x,n.y,n.r0+n.s*n.portee*Math.sqrt(o),0,7),v.stroke()}for(const n of t)v.fillStyle=gn(n.teinte),v.globalAlpha=n.a*Math.max(0,1-n.age/n.vie),v.beginPath(),v.arc(n.x,n.y,n.d,0,7),v.fill();v.restore()}}function XY(e){const t=e.s;return e.b?[[0,-t],[t*.9,t*.7],[-t*.9,t*.7]]:[[0,-t],[t,0],[0,t],[-t,0]]}function KY(){if(l.shards.length){v.save();for(const e of l.shards){let t=V(e.s/6,.25,1);if(e.a!==void 0&&(t*=V(e.a,0,1)),!(t<=.01)){v.save(),v.translate(e.x,e.y),v.rotate(e.rot),v.globalAlpha=t,v.beginPath();for(const[n,o]of XY(e).entries())n===0?v.moveTo(o[0],o[1]):v.lineTo(o[0],o[1]);v.closePath(),v.fillStyle=e.col?Yx(e.col):W,v.fill(),v.restore()}}v.restore()}}function ZY(){if(l.pulses.length){v.save(),v.strokeStyle=W,v.lineWidth=1.5;for(const e of l.pulses){if(e.life<=0)continue;const t=e.life/h8;v.globalAlpha=(1-t)*.7,v.beginPath(),v.arc(l.width/2,l.height/2,12+t*80,0,7),v.stroke()}v.restore()}}function eX(e,t){if(e.length!==0){v.save(),v.fillStyle=t;for(const n of e)v.globalAlpha=V(V(n.fade,0,1)*.8*n.lum,0,1),v.beginPath(),v.arc(n.x,n.y,1.2,0,7),v.fill();v.globalAlpha=1,v.restore()}}let X2=!1;function tX(){v.globalAlpha=1;for(const e of ZG(l.smoke)){const[t,n]=e.de,[o,r]=e.a,s=i=>K8(i.glycine??0,i.life/i.maxLife*aS(i)*Z8(em,i.glycine??0));if(Math.hypot(o-t,r-n)<.5)v.fillStyle=s(e.arrets[0].s);else{const i=v.createLinearGradient(t,n,o,r);for(const{t:a,s:c}of e.arrets)i.addColorStop(a,s(c));v.fillStyle=i}v.beginPath(),e.bord.forEach(([i,a],c)=>c?v.lineTo(i,a):v.moveTo(i,a)),v.closePath(),v.fill()}}function nX(){const e=l.gcPhase;if(e!=="montee"&&e!=="effondrement"&&e!=="entree")return;const t=z$(l.gcT);if(t<=.01)return;const n=Sl(Pr(),hs()),o=Qe.lisere.largeur;for(let r=Pa;r>0;r--)for(const s of[!1,!0]){let i=0;for(const a of l.obs)if(!(a.dead||ps(a)||a.gc?.sorte==="fendu"&&a.gc.eclats.length||a.tnS!==void 0&&a.tnS<1||a.tnR||(a.gc?uP(Dv(a)):Pa)!==r||(!!a.ar||(a.t==="bomb"||a.t==="bombsq")&&U1(a))!==s)){for(const u of UN(a,l.height))if(!(u.length<6)){i||v.beginPath(),v.moveTo(u[0],u[1]);for(let f=2;f<u.length;f+=2)v.lineTo(u[f],u[f+1]);v.closePath(),i++}}i&&(v.globalAlpha=Qe.lisere.force*t*r/Pa,v.lineWidth=s?Pv+2*o:2*o,v.strokeStyle=n,v.stroke())}v.globalAlpha=1}function hP(e){if(l.apercu||l.spectateur)return;if(v.globalAlpha=l.injPhase==="blink"?e?1:.2:1,v.fillStyle=W,v.strokeStyle=W,v.lineWidth=1.5,l.injecting&&l.injPhase!=="blink"){v.globalAlpha=1;return}if(oX()||sX()){v.globalAlpha=1;return}const t=l.dlLock?l.dlEchelle:1;if(t<=.01){v.globalAlpha=1;return}if(t<1&&!X2){X2=!0,v.save(),v.translate(l.birdX,l.birdY),v.scale(t,t),v.translate(-l.birdX,-l.birdY),hP(e),v.restore(),X2=!1;return}const n=E_();if(l.dlBoule>0||n>0){hX(l.dlBoule,n);return}let o=!1;if(l.stunTimer>0)o=Math.floor(l.smokeTimer/6)%2===1;else if(l.slowActive&&l.slowTimer<60){const x=Math.max(2,Math.round(l.slowTimer/5));o=Math.floor(l.smokeTimer/x)%2===1}const r=l.rebuildT>0?1-l.rebuildT/u8:1;if(l.rebuildT>0){v.save(),v.fillStyle=W;for(let x=0;x<11;x++){const A=x*.5712+r*.9,w=(1-r)*(30+x*13%18);v.globalAlpha=Math.min(1,r*1.4)*(1-r)*1.2;const C=2.2+x*7%5*.5;v.save(),v.translate(l.birdX+Math.cos(A)*w,l.birdY+Math.sin(A)*w),v.rotate(A+r*3),aP(0,0,C),v.fill(),v.restore()}v.restore()}v.save(),v.translate(l.birdX,l.birdY);const s=gu();if(v.rotate(s.rot),v.scale(s.sx,s.sy),l.rebuildT>0){const x=r-1,w=.55+.45*(1+2.70158*x*x*x+1.70158*x*x);v.scale(w,w),v.globalAlpha*=Math.min(1,r*1.9)}const i=te(),a=l.gcPhase==="montee"?pP(l.gcT,i):0,c=l.gcPhase==="montee"?dM(l.gcT,i):0,u=l.gcPremier,f=l.gcT-Oe.relais,d=l.gcPhase==="montee"&&u.noirZephyr.size>0,h=d?x=>(u.noirZephyr.get(x)??1/0)<=f:void 0,p=l.gcPhase==="montee"&&u.noirYeux.size>0,m=p?(x,A)=>(u.noirYeux.get(100*x+A)??1/0)<=f:void 0,g=a>ka||d;g&&(v.save(),op(v,a,0,0,1,h));const y=tV(s.rot,i);y?(v.beginPath(),QR(s.queue).forEach((x,A)=>{const[w,C]=y(x);A?v.lineTo(w,C):v.moveTo(w,C)}),v.closePath()):tm(v,s.queue),o?v.stroke():v.fill();const b=l.gcPhase==="montee"&&i?WC(l.gcT):0;if(b>.004&&!o){const x=v.globalAlpha;v.globalAlpha=x*b,v.lineWidth=cv,v.strokeStyle=Sl(Pr(),hs()),v.stroke(),v.globalAlpha=x,v.strokeStyle=W,v.lineWidth=1.5}g&&v.restore();const M=c>ka||p;if(M){v.save();const x=l.gcPhase==="montee"?sf(l.gcT):0;Y9(v,c,Rv(x),wm(x),void 0,m)}if(l.stunTimer>0)v.strokeStyle=W,v.lineWidth=1.2,v.beginPath(),v.moveTo(-.5,-7.5),v.lineTo(4.5,-2.5),v.moveTo(-.5,-2.5),v.lineTo(4.5,-7.5),v.moveTo(-.5,2.5),v.lineTo(4.5,7.5),v.moveTo(-.5,7.5),v.lineTo(4.5,2.5),v.stroke();else{l.rebuildT>0&&(v.globalAlpha*=Math.max(0,(r-.58)/.42));const x=l.cueillette!==null&&hV(l.cueillette.age),A=l.gcPhase==="montee",w=A?sf(l.gcT):AS(i);if(x)CY();else if(w>.01){const C=A?mP(Fl(l.gcT,i),l.birdX,l.birdY,1,w):$z(...N1(l.lookX,l.lookY),i),E=y?(L,T)=>{const[P,S]=y([L,T],zn.yeux);return[P-L,S-T]}:void 0;od(v,Math.max(s.ouv,Math.min(1,w*3)),w*(A?1:Xe.yeux),C,E)}else{const[C,E]=N1(l.lookX,l.lookY);fP(C,E,s.ouv)}}M&&v.restore(),v.restore(),v.globalAlpha=1}function pP(e,t){return e<nc?py(Math.max(0,e-Oe.relais),t):py(e,t)}function dM(e,t){return e<nc?O4(Math.max(0,e-Oe.relais),t):O4(e,t)}function oX(){if(l.gcPhase!=="effondrement"&&l.gcPhase!=="entree")return!1;const e=te(),t={x:l.birdX,y:l.birdY},n=pv(e),o=xv(l.gcT,t,n,e);if(!o)return!1;if(o.alpha<=0)return!0;if(o.croise)return o.roule<1&&K2(o,0,o.alpha*(1-o.roule)),o.roule>0&&K2(o,1,o.alpha*o.roule),!0;const r=l.gcT,s=Sl(Pr(),hs());X9(v,r,o.x,o.y,o.echelle,l.height,s);const i=Fv(r)>.01;return K2(o,o.roule,o.alpha,pP(r,!1),i),i&&rX(o,t,n),!0}function rX(e,t,n){const o=l.gcT,r=sf(o),s=gu(),i=1-e.roule,a=Math.cos(s.rot*i),c=Math.sin(s.rot*i),u=(1+(s.sx-1)*i)*e.echelle,f=(1+(s.sy-1)*i)*e.echelle,d=Rv(r).map(([g,y])=>[e.x+g*u*a-y*f*c,e.y+g*u*c+y*f*a]),h=HH(t,n,sU()),p=vQ(o,{x:e.x,y:e.y,echelle:e.echelle,peur:r},d,h);if(!p)return;const m=dM(o,!1);m>=mf||(v.save(),v.globalAlpha=e.alpha,p.forEach((g,y)=>WH(v,g,y,r,m)),v.restore())}function sX(){if(l.gcPhase!=="retour")return!1;const e=sr(),t={x:l.width/3,y:l.height*.5},n={x:l.birdX,y:l.birdY},o=te()?AI(e,t,n):wI(e,rY(l.width,l.height)??t,t,n);return o&&iX(o),!0}function iX(e){const t=gu();v.save(),v.globalAlpha=e.alpha,v.translate(e.x,e.y);let n=1;if(e.vol)v.rotate(t.rot),v.scale(t.sx,t.sy),tm(v,t.queue);else{const r=e.g;v.rotate(t.rot*r),v.scale(1+(t.sx-1)*r,1+(t.sy-1)*r),v.scale(e.echelle,e.echelle),n=e.echelle,Ux(v,e.roule,gs,t.queue)}v.fillStyle=W,v.fill();const o=e.reserve;if(o){if(o.fil>.002&&(v.globalAlpha=e.alpha*o.fil,v.lineWidth=(o.lisere+2*be.reserve.filLarg)/n,v.strokeStyle=W,v.stroke()),o.liseA>.002&&o.lisere>.01){v.globalAlpha=e.alpha*o.liseA,v.lineWidth=o.lisere/n;const[r,s,i]=Pr();v.strokeStyle=`rgb(${Math.round(r)},${Math.round(s)},${Math.round(i)})`,v.stroke()}v.globalAlpha=e.alpha}if(e.vol){const[r,s]=N1(l.lookX,l.lookY);fP(r,s,t.ouv)}else od(v,Math.max(t.ouv,Math.min(1,e.peur*3)),e.peur,[e.regard[0],e.regard[1]]);v.restore()}function K2(e,t,n,o=0,r=!1){if(o>=mf)return;const s=gu(),i=1-t;v.save(),v.globalAlpha=n,v.translate(e.x,e.y),v.rotate(s.rot*i),v.scale(1+(s.sx-1)*i,1+(s.sy-1)*i),v.scale(e.echelle,e.echelle);const a=o>ka;a&&(v.save(),op(v,o)),v.fillStyle=W,Ux(v,t,gs,s.queue),v.fill(),e.lisere>.004&&(v.globalAlpha=n*e.lisere,v.lineWidth=cv/e.echelle,v.strokeStyle=Sl(Pr(),hs()),v.stroke(),v.globalAlpha=n),a&&v.restore();const c=e.croise||!l.gcTube?0:Zo(l.gcT).entree,u=sf(l.gcT),f=e.croise?0:dM(l.gcT,!1);c<1&&!r&&f<mf&&(v.globalAlpha=n*(1-c),f>ka&&(v.save(),Y9(v,f,Rv(u),wm(u))),od(v,Math.max(s.ouv,Math.min(1,u*3)),u,mP({x:e.sx,y:e.sy},e.x,e.y,e.regard,u)),f>ka&&v.restore()),v.restore(),c>0&&l.gcTube&&(v.save(),v.globalAlpha=n*c,a&&op(v,o,e.x,e.y,e.echelle),uv(v,e.x,e.y,gs*e.echelle,{balle:l.gcTube.balle,w:[0,0,0],contact:{dx:0,dy:1},lisere:Sl(Pr(),hs()),liseA:e.lisere}),v.restore())}function mP(e,t,n,o,r){const[s,i]=N1(l.lookX,l.lookY),a=e.x-t,c=e.y-n,u=Math.hypot(a,c)||1;return CS(s,i,a/u*o,c/u*o,r)}function hh(e){const t=Math.sin(e*127.1+311.7)*43758.5453;return t-Math.floor(t)}const aX=[-2.05,-1.35,-.7,-.05,.6,1.25],cX=[-1.75,-.85,.25],lX=10,uX=8,fX=60;function dX(e,t,n){if(n<=.02)return;const o=l.dlPeurT,r=e+4;v.save(),v.strokeStyle=W,v.lineCap="round",v.lineWidth=1,aX.forEach((s,i)=>{if((Math.floor(o/uX)+i)%2===1)return;const a=13+i%2*1.5;v.globalAlpha=.7*n,v.beginPath(),v.moveTo(r+Math.cos(s)*a,t+Math.sin(s)*a),v.lineTo(r+Math.cos(s)*(a+4),t+Math.sin(s)*(a+4)),v.stroke()}),v.lineWidth=.8,cX.forEach((s,i)=>{const a=fX,c=(o+i*a/3)%a,u=c*30/a,f=9+u*.25,d=r+Math.cos(s)*f,h=t+Math.sin(s)*f+u*u*.03;v.globalAlpha=n*(1-c/a),v.fillStyle=Ze,v.beginPath(),v.moveTo(d,h-3),v.quadraticCurveTo(d+1.6,h-.6,d,h+1.3),v.quadraticCurveTo(d-1.6,h-.6,d,h-3),v.closePath(),v.fill(),v.stroke()}),v.restore()}function hX(e,t){const n=oe.boule,{tasse:o,tour:r,repli:s,yeux:i,rond:a,bond:c,rot:u,sx:f,sy:d}=EF(e),h=t*(1-o),p=l.dlPeurT,m=l.birdX+(hh(p*1.3)-.5)*2.4*h,g=l.birdY-c+(hh(p*1.7+9)-.5)*2.4*h,y=Math.floor(p/lX),b=hh(y)*Math.PI*2,M=.55+.45*hh(y+71),x=[l.lookX+(Math.cos(b)*M-l.lookX)*h,l.lookY+(Math.sin(b)*M-l.lookY)*h],A=Math.sin(Math.PI*a),w=f*(1+.22*A),C=d*(1-.18*A);if(SF(v,m,g,u,r,l.dlPhase==="teleporte"?-1:1),v.save(),v.translate(m,g),v.scale(w,C),v.rotate(u),v.fillStyle=W,Ux(v,s,n),v.fill(),i>.01){v.save(),v.globalAlpha=i;const E=1-.45*s;v.scale(E,E),od(v,1-o,h,x),v.restore()}v.restore(),dX(m,g,h),a>0&&cH(v,l.birdX,l.birdY,n*(1+.1*A),l.dlRot,a)}function $m(){const{width:e,height:t}=l;if(v.clearRect(0,0,e,t),KH(e,t),iY(v,e,t)){N5();return}oY(v,e,t),FY(e,t),VY(),IY(),kY();const n=l.injPhase==="blink"&&Math.floor(l.injT/6)%2===1;n&&(v.globalAlpha=.2),nX();const o=qY();for(const r of l.obs){if(r.dead||ps(r))continue;if(r.gc?.sorte==="fendu"&&r.gc.eclats.length){MY(r);continue}r.gc&&(s0=Dv(r),bl=s0*uE(r),v.globalAlpha=s0);const s=r.tnS!==void 0&&r.tnS<1||!!r.tnR;if(s){const a=Dx(r),c=Bx(r),u=r.tnS??1;v.save(),v.translate(a,c),v.rotate(r.tnR??0),v.scale(u,u),v.translate(-a,-c)}ub(r);const i=r.bouChaud??0;if(i>0||o&&_Y(r)&&OY(r)){const a=v.globalAlpha;i>0?(Vh=ln(i,1),v.globalAlpha=a*i):(Vh=o,v.globalAlpha=a*l.bouFond),ub(r),Vh=null,v.globalAlpha=a}r.bouFis&&NY(r),s&&v.restore(),r.gc&&(s0=1,bl=1,v.globalAlpha=1)}v.globalAlpha=1;for(const r of l.eclatsFente)v.globalAlpha=V(r.life/tt.eclatVie,0,1),v.fillStyle=W,v.fillRect(r.x-1.2,r.y-1.2,2.4,2.4);v.globalAlpha=1,l.tn&&AY(l.tn),l.slowActive&&(v.globalAlpha=.06,v.fillStyle=gn(Ti),v.fillRect(0,0,e,t),v.globalAlpha=1),l.wipeFlash>0&&(v.fillStyle=`rgba(255,255,255,${l.wipeFlash/6*.85})`,v.fillRect(0,0,e,t)),pY(l.injPhase==="blink",l.injPhase==="blink"&&Math.floor((l.injT+9)/6)%2!==1),YY(),WY(),HY(),bW(v),KY(),ZY(),v.font="600 13px ui-monospace,SFMono-Regular,Menlo,monospace",v.textAlign="center";for(const r of l.floats)v.globalAlpha=V(r.life/42,0,1),v.fillStyle=r.col||gB,v.fillText(r.t,r.x,r.y);v.globalAlpha=1,v.textAlign="start",tX();for(const r of l.smoke){if(r.fil!==void 0)continue;const s=(r.r0??3)+(1-r.life/r.maxLife)*(r.gonfle??2),i=r.glycine??0;v.fillStyle=r.porte?$a:r.pouvoir===void 0?OR(i):gn(gE(r.pouvoir));const a=r.bulle?JG(r):1,c=r.life/r.maxLife*a*Z8(r.a??em,i);if(r.bulle){const u=KG(c,s),f=v.createRadialGradient(r.x,r.y,0,r.x,r.y,u.rayon);for(const[d,h]of u.arrets)f.addColorStop(d,K8(i,h));v.globalAlpha=1,v.fillStyle=f,v.beginPath(),v.arc(r.x,r.y,u.rayon,0,7),v.fill();continue}v.globalAlpha=c,v.beginPath(),v.arc(r.x,r.y,s,0,7),v.fill()}eX(l.slowMotes,gn(Ti)),nH(v),xY(),EY(),LY(),uU(v,e,t),hP(n),vY(),RY(),N5(),Mj(v,e,t),Aj(),eH(),Hx(v,hs()),Cj(v),sY(v,e,t)}const vA=24,MA=8;function pX(e,t,n,o,r){const s=o*r;let i={x:t/3,y:n/2,champ:-1/0};const a=De+vA,c=n-De-vA;for(let u=t*.2;u<=t*.4;u+=MA)for(let f=a;f<=c;f+=MA){let d=1/0;for(const p of e)if(!p.dead&&(d=Math.min(d,mX(p,p.x-s,u,f,n,o)),d<=i.champ))break;const h=-.02*Math.abs(f-n/2);d+h>i.champ&&(i={x:u,y:f,champ:d+h})}return{x:i.x,y:i.y,champ:i.champ}}function mX(e,t,n,o,r,s){if(e.t==="couloir"){let a=1/0;for(const{rect:d}of Cs({...e,x:t},r))a=Math.min(a,gX(n,o,d));const c=e.cy??0,u=(e.gap??0)/2-De,f=Math.max(0,Math.abs(o-c)-u);return t>n&&f>0&&(a=Math.min(a,t-n-f/mi*s)),a}if(e.t==="gate"){const a=e.cy??0,c=(e.gap??0)/2;return Math.min(Math.hypot(n-t,o-a+c),Math.hypot(n-t,o-a-c))-De}const i=Math.max(e.w??0,e.h??0,2*(e.s??0),16)/2;return Math.hypot(n-t,o-(e.y??0))-i-De}function gX(e,t,[n,o,r,s]){const i=Math.max(n-e,0,e-r),a=Math.max(o-t,0,t-s);return Math.hypot(i,a)-De}let Xi=null,wA=null;function gP(){if(Xi)return Xi;const e=k("tawCanvas");return Xi=hx(e,(t,n)=>{l.width=t,l.height=n,l.birdX=V(l.birdX,De,t-De),l.birdY=V(l.birdY,an+De,n-an-De)}),hY(Xi.ctx),l.width=Xi.width,l.height=Xi.height,Xi}const yP=XD(()=>bP());function yX(){const e=c8(),t=e?performance.now():0;$m(),e?.("vol",performance.now()-t)}function Ao(){return wA??=ji({step:yP.pas,draw:yX}),wA}const AA=["score","progress","souffle","flightFrames","dureePas","gatesPassed","couloirsPassed","dernierFendu","mult","slowGauge","wipeGauge","relicTimer","braiseTimer","tnTimer","dlTimer","svTimer"];function bP(){if(!l.apercu)return Jw();const e=AA.map(n=>l[n]),t=Jw();return AA.forEach((n,o)=>{l[n]=e[o]}),t}const bX=40;function xX(e){gM({garderTenue:!0},!0),Im(),l.apercu=!0,e&&vX(e(l.width,l.height)),Ao().start()}function vX({obs:e,allure:t}){l.obs=e.filter(o=>o.x>-80&&o.x<l.width+80),l.currentSpeed=t;let n=-1/0;for(const o of l.obs)n=Math.max(n,o.x+(o.w??0)),o.t==="couloir"&&o.x>l.width-70*t&&(l.couloirCD=70);l.spawnTimer=Math.max(l.spawnTimer,(n-l.width+bX)/t),$m()}function MX(e){if(!l.apercu)return;const t=pX(l.obs,l.width,l.height,l.currentSpeed,e);l.birdX=t.x,l.birdY=t.y}function wX({garderTenue:e=!1}={}){l.apercu&&(l.apercu=!1,kP(),(pi.actif||pM!==null)&&(ed(l,null),A9()),(!e||!j9())&&N9(),mM(),cm())}function hM(e){const t=D("tawPauseBtn");t&&(t.classList.toggle("en-pause",e),t.setAttribute("aria-label",e?"Reprendre":"Pause"))}function xP(){l.injecting||l.apercu||l.phase!=="play"||(l.phase="paused",Ao().stop(),Fm(),D("tawPauseOverlay")?.classList.add("on"),hM(!0))}function vP(){l.injecting||l.phase!=="paused"||(l.phase="play",D("tawPauseOverlay")?.classList.remove("on"),hM(!1),Ao().start())}function db(){l.injecting||l.apercu||(l.phase==="play"?xP():l.phase==="paused"&&vP())}function sae(){return l.injecting||l.apercu||l.phase!=="play"?!1:(l.phase="paused",Ao().stop(),Fm(),!0)}function iae(){l.phase==="paused"&&(l.phase="play",Ao().start())}function aae(){return l.phase!=="paused"||(l.phase="play",bP(),$m(),l.phase!=="play")?!1:l.injecting?(Ao().start(),!1):(l.phase="paused",!0)}function cae(e){yP.regler(e)}let pM=null;function lae(e){pM=e}function AX(){l.apercu||Xx()&&(l.slowActive=!0,l.slowTimer=xx,kz())}let Wh=0;const CX=["left","top","width","height"];function MP(e){const t=e.offsetParent,n=e.getBoundingClientRect();if(!t||!(n.width>0))return!1;const o=t.getBoundingClientRect();return e.style.left=`${n.left-o.left-t.clientLeft}px`,e.style.top=`${n.top-o.top-t.clientTop}px`,e.style.width=`${n.width}px`,e.style.height=`${n.height}px`,!0}function wP(e){for(const t of CX)e.style.removeProperty(t)}function ip(){Wh&&window.clearTimeout(Wh),Wh=0;const e=k("tawStage");e.classList.remove("part","revient"),wP(e)}function kX(){ip();const e=k("tawStage"),t=()=>{ip(),e.classList.remove("show"),Im()};if(!MP(e))return t();e.classList.add("part");const n=dx(e);if(!(n>1))return t();Wh=window.setTimeout(t,n)}let Hh=0;function q0(){Hh&&window.clearTimeout(Hh),Hh=0;const e=k("tawResult");e.classList.remove("part"),wP(e)}function LX(){q0();const e=k("tawResult"),t=e.classList.contains("show")&&MP(e);if(e.classList.remove("show"),!t)return!1;e.classList.add("part");const n=dx(e);return n>1?(Hh=window.setTimeout(q0,n),!0):(q0(),!1)}const AP="distance",CP="duree",CA={libre:"Vol terminé",jour:"Vol du jour"};function EX(){l.phase="over",l.live=!1,Ao().stop(),tM(),Cm(),l.souffle=0;const e=Math.floor(l.score),t=D("tawFilet");if(k("tawScoreFinal").textContent=`Score ${e}`,pi.actif){const n=pi.finir(e);Xo("#tawResult .g-over-title").textContent=CA.jour,t&&(t.textContent=n?`Meilleur du jour : ${e}`:`Meilleur du jour ${pi.resultat().meilleur}`)}else{const n=i2("zephyr",e);i2(AP,l.progress);const o=Math.floor(l.dureePas/to);i2(CP,o),Mt.noterVol({duree:o,score:e,distance:l.progress}),Xo("#tawResult .g-over-title").textContent=CA.libre,t&&(t.textContent=n?`Nouveau record : ${e}`:`Record ${x0("zephyr")}`)}kX(),q0(),k("tawResult").classList.add("show")}function Im(){D("tawStick")?.classList.remove("on"),D("tawPauseOverlay")?.classList.remove("on")}function mM(){D("tawStick")?.classList.add("on")}function SX(){Ao().stop(),bu(),tM(),Cm(),fx(null),H.jour(!1),l.apercu=!1,l.phase="idle",l.live=!1,Fm(),ip(),q0(),k("tawStage").classList.remove("show"),k("tawResult").classList.remove("show"),Im()}function kP(){const e=pi.commencer();fx(e??pM),H.jour(e!==null),GD()}function PX(){fx(null)}function gM({garderTenue:e=!1}={},t=!1){const n=LX();ip();const o=k("tawStage");o.classList.add("show"),o.classList.toggle("revient",n);const r=gP();r.measure(),r.ctx.clearRect(0,0,r.width,r.height),bu(),tM(),Cm(),t?PX():kP(),ER(),mz(),HI(),$9(),A9(),l.phase="play",l.live=!0,(!e||!j9())&&N9(),wr("tawScore",0),wr("tawSouffle",0),cd(!1),Bi(),xk(),mM(),D("tawPauseOverlay")?.classList.remove("on"),hM(!1)}function LP(){Ao().start()}function EP(e={}){gM(e),LP()}function TX(){const e=k("tawCanvas").getBoundingClientRect();return{x:e.left+l.birdX,y:e.top+l.birdY}}function DX(){fW(),$m()}function BX(){Ao().stop(),l.phase="suspended"}function RX(e,t=0,n=0,o=e){MW(),D("tiScoreSlot")?.classList.remove("on"),$9();const r=o?s8(l.mise,n):0;l.mise=0;const s=Math.floor(l.score);l.score+=r,l.souffle=0,e&&l.defisGagnes++,Bi(),l.relicTimer=d8,l.invulnTimer=80,l.stunTimer=0,l.rebuildT=0,Zp(),KJ(l.birdX,l.birdY,t);const i=Math.round(f8*60);l.tnTimer=Math.max(l.tnTimer,i),l.dlTimer=Math.max(l.dlTimer,i),l.svTimer=Math.max(l.svTimer,i),l.gcA=Math.max(l.gcA,l.flightFrames+i),k("tawStage").classList.add("show"),k("tawResult").classList.remove("show"),mM(),Ao().stop();const a=t>0?t:0;let c=!1;const u=()=>{c||(c=!0,l.phase="play",l.live=!0,Ao().start())};let f=a<=0,d=!o;const h=()=>{f&&d&&u()};if(a>0&&setTimeout(()=>{f=!0,h()},a),e||(l.mult=1,cd(!1)),!o){Yu(0),wr("tawScore",Math.floor(l.score)),Bi(),h();return}l.phase="cashing",l.live=!1;const p=Math.floor(l.score),m=D("tawSouffle");Yu(r),m&&ut.suivre(m);const g=t>0?Math.max(200,t-SV):1500,y=performance.now(),b=M=>{const x=Math.min(1,Math.max(0,(M-y)/g)),A=1-Math.pow(1-x,3);wr("tawScore",Math.round(s+(p-s)*A));const w=Math.round(r*(1-A));if(ut.setValue(w),Yu(w),m&&ut.suivre(m),x<1){requestAnimationFrame(b);return}wr("tawScore",p),ut.setValue(0),Yu(0),ut.home(()=>{d=!0,h()})};requestAnimationFrame(b)}let kA=!1;function FX(){if(kA)return;kA=!0,gP(),fk({onDeath:EX,onRelicCaptured:pW,onStake:(t,n,o)=>{Im(),ut.start(t,n),requestAnimationFrame(()=>ut.toEl("tiScoreSlot")),n>1?ut.porterFerveur(D9(t,n)):ut.setMult(o)}}),_W({togglePause:db,activateSlow:AX,fireTirage:PW}),k("tawAgainBtn").addEventListener("click",()=>EP());const e=k("tawStage");e.addEventListener("animationend",t=>{t.target===e&&e.classList.remove("revient")}),D("tawPauseBtn")?.addEventListener("click",t=>{t.preventDefault(),db()}),D("tawPauseOverlay")?.addEventListener("click",t=>{t.target instanceof Element&&t.target.closest("#tawPauseHome")||(t.preventDefault(),vP())}),px(()=>{l.phase==="play"&&xP()}),cm()}function $X(e){l.gaugesHeld=e}const Gt={install:FX,start:EP,preparer:gM,envol:LP,placeDeDepart:TX,apercu:xX,choisirDepart:MX,finApercu:wX,stop:SX,suspend:BX,togglePause:db,resumeFromInjection:RX,arreterSpectateur:bu,holdGauges:$X,nameInfo:TW,hideName:DX,features:dk};function Rn(e){return e.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9]/g,"")}function hb(e,t){const n=e.length,o=t.length;if(!n)return o;if(!o)return n;let r=new Array(o+1),s=new Array(o+1);for(let i=0;i<=o;i++)r[i]=i;for(let i=1;i<=n;i++){s[0]=i;for(let c=1;c<=o;c++){const u=r[c-1]+(e[i-1]===t[c-1]?0:1),f=r[c]+1,d=s[c-1]+1;s[c]=Math.min(u,f,d)}const a=r;r=s,s=a}return r[o]}function IX(e,t,n){return n?!!(Rn(e)===n||t.some(o=>Rn(o)===n)||n.length>=4&&(hb(n,Rn(e))<=2||t.some(o=>{const r=Rn(o);return r.length>=4&&hb(n,r)<=2}))):!1}function qX(e){try{const t=new Intl.Segmenter("fr",{granularity:"grapheme"});return Array.from(t.segment(e),n=>n.segment)}catch{return Array.from(e)}}function SP(e){return e&&e.charAt(0).toUpperCase()+e.slice(1)}const _X=5,OX=[{at:3,label:"EN SÉRIE"},{at:5,label:"IMPARABLE"},{at:8,label:"INTOUCHABLE"},{at:12,label:"COMBO MAX"}];function Ji(e){return Math.max(1,Math.min(_X,e|0))}function UX(e,t){e&&(t!=null&&(e.textContent=String(t)),Fa(e,"juice-pop"))}function NX(e,t,n){if(!e||!t)return;const o=e.getBoundingClientRect(),r=document.createElement("div");r.className=n?`juice-float ${n}`:"juice-float",r.textContent=t,r.style.left=`${o.left+o.width/2}px`,r.style.top=`${o.top+2}px`,document.body.appendChild(r),setTimeout(()=>r.remove(),820)}function yM(e){return e?.querySelector(":scope > .juice-combo")??null}function Sd(e,t,n=!1){if(!e)return;let o=yM(e);if(!t||t<=1){if(o){o.classList.add("out");const s=o;setTimeout(()=>s.remove(),240)}return}o||(o=document.createElement("span"),o.className="juice-combo",e.appendChild(o)),o.classList.remove("out","warn","brk");const r=Ji(t);o.dataset.tier=String(r>=5?4:r>=4?3:r>=2?2:1),o.textContent="",o.append("✦",Object.assign(document.createElement("b"),{textContent:`×${r}`})),Fa(o,"bump"),n&&Fa(o,"shake")}function PP(e,t){yM(e)?.classList.toggle("warn",t)}function ac(e){const t=yM(e);t&&(t.classList.add("brk"),setTimeout(()=>t.remove(),360))}function QX(e){if(H.active||!e)return;const t=document.createElement("div");t.className="juice-stamp",t.textContent=e,document.body.appendChild(t),setTimeout(()=>t.remove(),1100)}function cc(e){const t=e.combo??0,n=Ji(t);if(e.scoreEl&&e.scoreValue!=null&&UX(e.scoreEl,e.scoreValue),e.host&&Sd(e.host,t,e.perfect??!1),H.active)return;const o=e.anchor??e.scoreEl??null;let r="";e.gain&&(r=`+${e.gain}`),t>1&&(r=`${r?`${r} `:""}✦×${n}`);const s=e.tone??(e.perfect||n>=4?"good":"");r&&NX(o,r,s);const i=OX.find(a=>a.at===t);i&&QX(i.label)}let Z2=null;function TP(){return Z2??=ux(()=>import("./drapeaux-CPi3PctS.js"),[],import.meta.url).then(e=>JSON.parse(e.default),e=>{throw Z2=null,e}),Z2}const jX=`[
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
]`,GX=`{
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
}`,zX=`{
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
`,fr=JSON.parse(jX),VX=JSON.parse(GX),JX=JSON.parse(zX);function DP(e){return VX[e]??null}function WX(e){return JX[e]??null}function i0(e){return e!==""&&e!=="—"}function HX(e){return i0(e)?e.split(" et "):[]}const LA={film:"ecran",série:"ecran","Jeu vidéo":"jeu","Personnage de dessin animé":"personnage"};function YX(e,t){return LA[e.kind]===LA[t.kind]}function EA(e,t){return Rn(e.title)===t||e.accepted.some(n=>Rn(n)===t)}function XX(e,t,n){return IX(e.title,e.accepted,t)?EA(e,t)?!0:!n.some(o=>o!==e&&EA(o,t)):!1}function lc(e,t){k(e).addEventListener("click",()=>{H.active||t()})}const ap=new Set;function BP(e){return ap.add(e),()=>ap.delete(e)}function uae(e){for(const t of ap)e?t.figer():t.rendre()}function fae(){for(const e of[...ap])e.ecouler()}function Pd({fillId:e,duration:t,onExpire:n}){let o=0,r=0,s=0,i=!1,a=!1;function c(h){if(e){const p=D(e);p&&(p.style.width=`${h*100}%`)}H.showTime(h)}function u(){const h=Date.now()-r,p=Math.max(0,1-h/t);if(c(p),p<=0){f(),n();return}o=requestAnimationFrame(u)}function f(){o&&cancelAnimationFrame(o),o=0,i=!1,s=0}const d={start(h){f(),h&&(r=Date.now(),s=0,i=!0,c(1),o=requestAnimationFrame(u))},stop:f,pause(){!i||s||(s=Date.now(),o&&cancelAnimationFrame(o),o=0)},resume(){!i||!s||(r+=Date.now()-s,s=0,o=requestAnimationFrame(u))},remaining(){if(!i)return 1;const h=s||Date.now();return Math.max(0,1-(h-r)/t)}};return BP({figer(){!i||s||(d.pause(),a=!0)},rendre(){a&&(a=!1,d.resume())},ecouler(){i&&(a=!1,c(0),f(),n())}}),d}const eg=[["A","Z","E","R","T","Y","U","I","O","P"],["Q","S","D","F","G","H","J","K","L","M"]],KX=["1","2","3","4","5","6","7","8","9","0"],ZX=["W","X","C","V","B","N","'","-"],bM="⌫",SA="123",eK="ABC";function tK(e,t){return t===bM?e.slice(0,-1):t===" "?e.length&&!e.endsWith(" ")?`${e} `:e:e+t.toLowerCase()}function Ac(e,t){const n=document.createElement("button");return n.type="button",n.className=t?`g-touche ${t}`:"g-touche",n.dataset.k=e,n.textContent=e===" "?"espace":e,e===bM&&n.setAttribute("aria-label","Effacer"),n}function ph(e){const t=document.createElement("div");t.className="g-rangee";for(const n of e)t.appendChild(n);return t}function RP(e,t){const n=ph(eg[0].map(c=>Ac(c))),o=Ac(SA,"large");e.append(n,ph(eg[1].map(c=>Ac(c))),ph([...ZX.map(c=>Ac(c)),Ac(bM,"large")]),ph([o,Ac(" ","espace")]));let r=!1;const s=()=>{r=!r;const c=r?KX:eg[0];Array.from(n.children).forEach((u,f)=>{const d=c[f];u.dataset.k=d,u.textContent=d}),o.textContent=r?eK:SA};e.addEventListener("click",c=>{const u=c.target?.closest(".g-touche");if(!u||t.disabled)return;if(u===o){s();return}const f=u.dataset.k;if(f==null)return;const d=tK(t.value,f);d!==t.value&&(t.value=d,t.dispatchEvent(new Event("input",{bubbles:!0})))});const i=window.matchMedia(td),a=()=>{t.readOnly=i.matches,i.matches?t.setAttribute("inputmode","none"):t.removeAttribute("inputmode")};a(),i.addEventListener?.("change",a)}const nK="(orientation: landscape) and (max-height: 500px)",Cr={duree:620,retour:520,ecart:.45,flou:2.5,pigment:.2,listePart:240},FP=42,oK=24,xl=e=>Math.min(1,Math.max(0,e)),pb=e=>e*e*(3-2*e),$P=e=>1-(1-e)**3;function ba(e,t,n){const o=Math.sin(e*12.9898+t*78.233+n*37.719)*43758.5453;return o-Math.floor(o)}function IP(){return matchMedia("(prefers-reduced-motion: reduce)").matches}function qP(){return matchMedia(nK).matches}function rK(e,t,n,o=Cr.ecart){const r=Math.max(.2,1-o),s=n>1?(1-r)/(n-1):0;return xl((e-t*s)/r)}function sK(e,t){const n=o=>{const r=e[o];return Math.hypot(t-r.x,FP-r.y)};return e.map((o,r)=>r).sort((o,r)=>n(o)-n(r))}function _P(e){return e.filter(t=>t.rayon>0).map(t=>`radial-gradient(circle ${t.rayon.toFixed(1)}px at ${t.x.toFixed(1)}px ${t.y.toFixed(1)}px, rgb(0 0 0 / 0%), rgb(0 0 0 / 20%) 50%, rgb(0 0 0 / 75%) 80%, #000)`).join(", ")}function OP(e,t){e.setProperty("-webkit-mask-image",t),e.setProperty("mask-image",t),e.setProperty("-webkit-mask-composite","source-in"),e.setProperty("mask-composite","intersect"),e.setProperty("mask-clip","no-clip")}function xM(e){for(const t of["-webkit-mask-image","mask-image","-webkit-mask-composite","mask-composite","mask-clip"])e.removeProperty(t)}function iK(e){return e.attributeName==="style"&&e.target instanceof Element&&e.target.hasAttribute("data-eau")}function UP(e){let t=0,n=0,o=!1;const r=()=>{if(o){if(t>0){e.ecrire(t);return}n===0&&(e.rendre(),o=!1)}},s=c=>{t=n>t?Math.min(n,t+c/Cr.duree):Math.max(n,t-c/Cr.retour)},i=ji({step(){return s(1e3/to),t!==n},draw:r}),a=c=>{n=c,IP()?(t=c,i.stop(),r()):t!==n&&i.start()};return{ouvrir(){qP()&&(o||(e.poser(),o=!0),a(1))},fermer(){o&&a(0)},oublier(){i.stop(),t=0,n=0,r()},enCours:()=>o,retourRestant:()=>o?Math.ceil(t*Cr.retour):0,pas(c){s(c),r()}}}function aK(e,t,n){const o=Math.max(3,Math.round(t/12));return Array.from({length:o},(r,s)=>({x:ba(e,s,1)*t,y:ba(e,s,2)*n,rayon:n*.5+ba(e,s,4)*n*.45,retard:ba(e,s,3)*.32}))}function cK(e,t){const{style:n}=e.el;if(t<=0){NP(e),e.el.dataset.eau="";return}if(n.setProperty("transition","none"),n.opacity=(1-pb(xl((t-.6)/.38))).toFixed(3),e.eau.style.opacity=(Cr.pigment*Math.sin(Math.PI*t)).toFixed(3),t>=1){n.removeProperty("filter"),xM(n);return}n.filter=`blur(${(pb(xl(t*1.7))*Cr.flou).toFixed(2)}px)`,OP(n,_P(e.taches.map(o=>({x:o.x,y:o.y,rayon:o.rayon*$P(xl((t-o.retard)/.62))}))))}function NP(e){const{style:t}=e.el;t.removeProperty("transition"),t.removeProperty("opacity"),t.removeProperty("filter"),xM(t),e.eau.style.opacity="0",delete e.el.dataset.eau}function QP(e,t){let n=[];return UP({poser(){const o=e(),r=t(),s=r.map(i=>({x:i.offsetLeft+i.offsetWidth/2,y:i.offsetTop+i.offsetHeight/2}));n=sK(s,o.clientWidth).map(i=>{const a=r[i],c=s[i],u=document.createElement("i");u.className="eau-tache",u.dataset.eau="";const f=a.offsetWidth*.62+10,d=a.offsetHeight*.9+10;return u.style.left=`${c.x-f}px`,u.style.top=`${c.y-d}px`,u.style.width=`${f*2}px`,u.style.height=`${d*2}px`,u.style.opacity="0",o.appendChild(u),a.dataset.eau="",{el:a,eau:u,taches:aK(i,a.offsetWidth,a.offsetHeight)}})},ecrire(o){n.forEach((r,s)=>cK(r,rK(o,s,n.length)))},rendre(){for(const o of n)NP(o),o.eau.remove();n=[]}})}function lK(e,t,n=oK){const[o,r,s,i]=e,a=Math.max(s,i)/7,c=[];for(let f=0;f*a<i;f++)for(let d=0;d*a<s;d++){const h=o+(d+.3+ba(f,d,7)*.4)*a,p=r+(f+.3+ba(f,d,8)*.4)*a;t(h,p)&&c.push({x:h,y:p,i:c.length})}if(!c.length)return[{x:o+s/2,y:r+i/2,i:0}];const u=Math.ceil(c.length/n);return c.filter((f,d)=>d%u===0)}function uK(e){if(typeof Path2D!="function")return()=>!0;const t=document.createElement("canvas").getContext("2d");if(!t)return()=>!0;const n=new Path2D(e);return(o,r)=>t.isPointInPath(n,o,r)}function fK(e,t){let n=null,o=[];return UP({poser(){n=e();const r=t(),s=n?.querySelector("path")?.getAttribute("d");if(!n||!r||!s)return;const i=(n.getAttribute("viewBox")??"").split(/\s+/).map(Number),[a=0,c=0,u=1]=i,f=n.clientWidth||n.getBoundingClientRect().width,d=f/u,h=Math.max(r[2],r[3])/7*d,p=lK(r,uK(s)).map(b=>({...b,px:(b.x-a)*d,py:(b.y-c)*d})),m=p.map(b=>Math.hypot(f-b.px,FP-b.py)),g=Math.min(...m),y=Math.max(1,Math.max(...m)-g);o=p.map((b,M)=>({x:b.px,y:b.py,rayon:h*(.9+ba(b.i,M,9)*.7),d:(m[M]-g)/y})),n.dataset.eau=""},ecrire(r){if(!n)return;const s=Math.max(.2,1-Cr.ecart);n.style.opacity=(1-pb(xl((r-.68)/.3))).toFixed(3),n.style.setProperty("--eau",`${(Cr.pigment*160*Math.sin(Math.PI*r)).toFixed(1)}%`),OP(n.style,_P(o.map(i=>({x:i.x,y:i.y,rayon:i.rayon*$P(xl((r-i.d*Cr.ecart)/s))}))))},rendre(){n&&(n.style.removeProperty("opacity"),n.style.removeProperty("--eau"),xM(n.style),delete n.dataset.eau),n=null,o=[]}})}const cp=new WeakMap;function jP(e){const t=cp.get(e);t!==void 0&&clearTimeout(t),cp.delete(e)}function GP(e){jP(e),e.classList.remove("part"),e.classList.toggle("arrive",!e.classList.contains("show")),e.classList.add("show")}function qm(e,t=!1){jP(e);const n=e.classList.contains("show");if(e.classList.remove("show","arrive"),t||!n||!qP()||IP()){e.classList.remove("part"),re(e);return}e.classList.add("part"),cp.set(e,setTimeout(()=>{cp.delete(e),e.classList.remove("part"),re(e)},Cr.listePart))}const dK={marge:10,ecart:16,ecartMin:4,candidats:40,essais:900,voisins:3,lointain:2.5};function hK(e,t,n,o=Math.random){const r=dK,s=[],i=(u,f,d,h,p)=>s.every(m=>u+d+p<=m.x||m.x+m.w+p<=u||f+h+p<=m.y||m.y+m.h+p<=f),a=(u,f,d,h)=>{let p=0;for(const m of s){const g=Math.max(0,Math.min(u+d,m.x+m.w)-Math.max(u,m.x)),y=Math.max(0,Math.min(f+h,m.y+m.h)-Math.max(f,m.y));p+=g*y}return p},c=(u,f,d)=>{let h=1/0;for(const p of s){const m=Math.hypot(u+d.w/2-(p.x+p.w/2),f+d.h/2-(p.y+p.h/2)),g=Math.abs(p.rang-d.rang)<=r.voisins?1:r.lointain;h=Math.min(h,m*g)}return h};return e.map(u=>{let f=null,d=-1/0,h=0,p=r.ecart;for(let m=1;m<=r.essais&&h<r.candidats;m++){m%150===0&&!f&&(p=Math.max(r.ecartMin,p-3));const g=r.marge+o()*Math.max(1,t-u.w-2*r.marge),y=r.marge+o()*Math.max(1,n-u.h-2*r.marge);if(!i(g,y,u.w,u.h,p))continue;h++;const b=c(g,y,u);b>d&&(d=b,f={x:g,y})}if(!f){const m=Math.max(12,(t-u.w-2*r.marge)/6),g=Math.max(12,(n-u.h-2*r.marge)/6);let y=1/0;f={x:r.marge,y:r.marge};e:for(let b=r.marge;b<=n-u.h-r.marge;b+=g)for(let M=r.marge;M<=t-u.w-r.marge;M+=m){if(i(M,b,u.w,u.h,r.ecartMin)){f={x:M,y:b};break e}const x=a(M,b,u.w,u.h);x<y&&(y=x,f={x:M,y:b})}}return s.push({...f,w:u.w,h:u.h,rang:u.rang}),f})}const mh=2e4,zP=45e3,PA=4e3,TA=.45,pK=2400,mK=2600,gK=3800,yK=2e3,bK=2400,xK=[0,.2,.4,.55,.7];let _m=!1,ta=[],tr=null,_0=0,os=0,Zn=!1,O0=0,jr=0,U0=3,lp=0,Qo=!1,br=0,up=!0,vM=0,Ye=!1,di=[],fp=0,Vs=0,mb=[],Om=[],Ff=0,Js=[];const dp=new Set,Va=QP(()=>k("stage"),()=>Js.filter(e=>e.el.classList.contains("in")).map(e=>e.el));function vK(e){return e==="info"?2200+Math.random()*1400:2600+Math.random()*1400}function MK(){const e=Ye?xK[Math.min(4,Math.max(0,H.level-1))]:Math.min(1,vM/8);return{cap:TA-(TA-.2)*e,start:PA+(8e3-PA)*e,flashMul:1-.35*e,finalWin:5e3-2e3*e}}function wK(){if(Ye){const t=fr.filter(n=>n.tier===H.level);return c1("pixele",t.length?t:fr,n=>n.title)}ta.length||(ta=Jt(fr.map((t,n)=>n)));let e=ta.pop();return tr&&fr[e].title===tr.title&&ta.length&&(ta.unshift(e),e=ta.pop()),fr[e]}function AK(e){const t=k("stage"),n=s=>s==="emoji"?1:2,o=e.map((s,i)=>({token:s,i})).sort((s,i)=>n(s.token.kind)-n(i.token.kind)),r=hK(o.map(({token:s,i})=>({w:s.el.offsetWidth,h:s.el.offsetHeight,rang:i})),t.clientWidth,t.clientHeight);o.forEach(({token:s},i)=>{const a=r[i];s.el.style.left=`${a.x}px`,s.el.style.top=`${a.y}px`})}const CK=/[a-z0-9\u00c0-\u024f]/i;function VP(e){return CK.test(e)}function kK(e){const t=[...e].map(VP),n=t.map((i,a)=>i?a:-1).filter(i=>i>=0),o=i=>i===0||!t[i-1],r=n.filter(o),s=Jt(n.filter(i=>!o(i)));return r.concat(s)}function LK(e,t){return t>0&&e>=t?1:0}function EK(e){mb=[...e].map(n=>({ch:n,letter:VP(n)})),Om=kK(e),Ff=0;const t=k("amask");t.style.setProperty("--mask-n",String(mb.length)),t.classList.remove("rate")}function gb(){const e=new Set(Om.slice(0,Ff)),t=k("amask");re(t),mb.forEach((n,o)=>{const r=document.createElement("span");n.letter?e.has(o)?(r.className="on",r.textContent=n.ch):(r.className="off",r.textContent="·"):n.ch===" "?r.className="sp":(r.className="off",r.textContent=n.ch),t.appendChild(r)})}function SK(e,t){Array.from(e.querySelectorAll(".flap")).forEach((o,r)=>{let s=0;const i=10+r*5,a=setInterval(()=>{s++,s>=i?(o.textContent=t[r]??"",clearInterval(a),dp.delete(a)):o.textContent=String(Math.floor(Math.random()*10))},60);dp.add(a)})}function JP(e,t){Array.from(e.querySelectorAll(".flap")).forEach((n,o)=>{n.textContent=t[o]??""})}function MM(){for(const e of dp)clearInterval(e);dp.clear()}function PK(e){const t=document.createElement("span");t.className="flag";const n=WX(e);return n?(t.innerHTML=n,t):(TP().then(o=>{const r=o[e];if(!r){t.remove();return}const s=document.createElement("img");s.alt="",s.src=`data:image/svg+xml;charset=utf-8,${encodeURIComponent(r)}`,t.append(s)},()=>t.remove()),t)}function TK(e){const t=document.createElement("div");if(t.className=`tok ${e.kind}`,e.kind==="pal")for(const n of e.val){const o=document.createElement("span");o.style.background=n,t.appendChild(o)}else if(e.kind==="year")for(let n=0;n<e.val.length;n++){const o=document.createElement("span");o.className="flap",o.textContent="0",t.appendChild(o)}else if(e.kind==="motif")t.innerHTML=DP(e.val)??"";else if(e.kind==="pays")t.append(...HX(e.val).map(PK),e.val);else{const n=e.val;t.textContent=e.kind==="info"||e.kind==="studio"?SP(n):n}return t}function N0(){tr=wK();const e=tr;cancelAnimationFrame(os),Zn=!0,k("result").textContent="",k("result").className="result";const t=k("answer");t.value="",t.disabled=!1,k("go").disabled=!1,k("go").textContent="Valider",Ja(),Va.oublier(),t.focus(),EK(e.title),gb();const n=qX(e.rebus),o=[e.genre,e.director,e.actor,e.composer,e.keyword].filter(i0),r=[];n.forEach((y,b)=>{const M=n.length>1?pK*Math.pow(b/(n.length-1),1.7):0;r.push({kind:"emoji",val:y,at:M})}),r.push({kind:"pal",val:e.palette,at:mK}),i0(e.year)&&r.push({kind:"year",val:e.year,at:gK}),i0(e.studio)&&r.push({kind:"studio",val:e.studio,at:yK}),DP(e.title)&&r.push({kind:"motif",val:e.title,at:bK}),i0(e.country)&&r.push({kind:"pays",val:e.country,at:0});for(const y of o)r.push({kind:"info",val:y,at:0});const s=900,i=mh-6e3,a=Jt(r);a.forEach((y,b)=>{y.at=Math.round(s+(i-s)*(a.length>1?b/(a.length-1):0))}),MM();const c=k("stage");re(c),Js=[{kind:"categorie",val:SP(e.kind),at:0},...a].map(y=>{const b=TK(y);return c.appendChild(b),{...y,shown:!1,gone:!1,hideAt:0,el:b}}),AK(Js);const f=MK(),d=Ye?0:Math.floor(Om.length*f.cap);let h=!1;_0=performance.now();let p=0,m=_0;const g=y=>{if(Vs){m=y,os=requestAnimationFrame(g);return}const b=y-_0,M=Math.min(1,b/mh),x=Va.enCours();x||(p+=y-m),m=y;let A=0;Ye?A=WP(y):k("timebar").style.width=`${100-M*100}%`;const w=k("score").parentElement;if(PP(w,Zn&&(Ye?A:M)>.82&&jr>=2),!x)if(b>=mh-f.finalWin){if(!h){h=!0;for(const L of Js)L.shown=!0,L.gone=!1,L.el.classList.add("in"),L.kind==="year"&&JP(L.el,L.val)}}else for(const L of Js)!L.shown&&p>=L.at&&(L.shown=!0,L.el.classList.add("in"),L.hideAt=p+vK(L.kind)*f.flashMul,L.kind==="year"&&SK(L.el,L.val)),L.shown&&!L.gone&&p>=L.hideAt&&(L.gone=!0,L.el.classList.remove("in"));const C=p-f.start,E=Ye?LK(Js.filter(L=>L.shown).length,Js.length):C<=0?0:Math.min(d,Math.floor(d*Math.min(1,C/(mh-f.start))));if(E>Ff&&(Ff=E,gb()),Ye?A>=1:M>=1){Gl(!1);return}Zn&&(os=requestAnimationFrame(g))};os=requestAnimationFrame(g)}function WP(e){const t=Math.min(1,(e-fp)/zP);return k("timebar").style.width=`${100-t*100}%`,H.showTime(1-t),t}function HP(e){!Vs&&WP(e)>=1||(os=requestAnimationFrame(HP))}function DA(){if(br=0,Ye&&H.ecoule){Qo=!0,k("go").disabled=!0,xb();return}N0()}function Gl(e){if(!tr)return;const t=tr;Zn=!1,cancelAnimationFrame(os);const n=e&&Va.enCours();Ja(e);const o=e?0:Va.retourRestant();H.signaler(e?"manche-gagnee":"manche-ratee",e?null:k("answer")),e&&(Mt.reconnaitre("pixele",t.title),Mt.mesurer("pixele",Math.round(performance.now()-_0)));const r=k("score").parentElement;PP(r,!1);let s=!1;const i=k("answer");i.disabled=!0,e&&(i.value=""),k("go").disabled=e||Ye,e||(k("go").textContent="Suivant"),MM();for(const a of n?[]:Js)a.shown=!0,a.gone=!1,a.el.classList.add("in"),a.kind==="year"&&JP(a.el,a.val);if(Ff=Om.length,gb(),k("amask").classList.toggle("rate",!e),Ye||(k("timebar").style.width="0%"),e){jr++;const c=100*(Ye?1:Ji(jr));O0+=c,vM++,jr>lp&&(lp=jr),cc({scoreEl:k("score"),scoreValue:O0,gain:c,host:r,combo:jr,perfect:!0}),k("result").className="result bad",re(k("result")),Ye&&(di.push(!0),bb(),ls(di)&&(Qo=!0,k("go").disabled=!0,xb())),Qo||(br=setTimeout(DA,o+$l))}else jr=0,ac(r),U0--,Es("aLives",U0,Ye?_t:3),k("result").className="result bad",re(k("result")),Ye?(di.push(!1),bb(),s=ls(di)||H.ecoule,s||(br=setTimeout(DA,o+ys))):s=U0<=0;k("score").textContent=String(O0),k("streak").textContent=String(jr),Ye&&!Qo&&!s&&(os=requestAnimationFrame(HP)),s&&(Qo=!0,k("go").disabled=!0,br=setTimeout(()=>{br=0,xb()},o+ys))}function yb(e){if(!Zn||!tr)return;const t=Rn(e);if(t){if(XX(tr,t,fr)){Gl(!0);return}Gl(!1)}}let Ai=[],Bo=-1;function Ja(e=!1){qm(k("sug")),Ai=[],Bo=-1,e||Va.fermer()}function YP(){const e=k("sug");re(e),Ai.forEach((t,n)=>{const o=document.createElement("div");o.dataset.i=String(n),o.style.setProperty("--n",String(n)),n===Bo&&(o.className="hi"),o.textContent=t.title,e.appendChild(o)})}function DK(){const e=Rn(k("answer").value),t=tr;if(!Zn||!t||e.length<1){Ja();return}if(Ai=fr.filter(n=>YX(n,t)&&Rn(n.title).includes(e)).slice(0,6),!Ai.length){Ja();return}Bo=-1,YP(),GP(k("sug")),Va.ouvrir()}function BA(e){const t=Ai[e];t&&(k("answer").value=t.title,Ja(!0),yb(t.title))}function bb(){const e=D("aRemain");if(!e)return;if(!Ye){e.style.display="none";return}const t=ec(di);e.textContent=tc(t),e.style.display="",H.showDiamonds(t)}function xb(){Qo=!0,Zn=!1,cancelAnimationFrame(os),k("go").disabled=!0,k("answer").disabled=!0;const e=Ye&&!H.ecoule&&lu(di);sc("aOver",e);const t=k("aOverSub");re(t),Ye?(H.report(e),k("aOverScore").textContent=`${di.filter(Boolean).length} / ${Qi}`,t.style.display="none"):(k("aOverScore").textContent=`Score ${O0}`,t.style.display="",t.append(`Série max ${lp}`)),Ye||k("aPlay").classList.add("aend"),k("aOver").classList.add("show")}function XP(){br&&clearTimeout(br),br=0}function KP(){XP(),Ye=H.active,di=[],O0=0,jr=0,vM=0,U0=Ye?_t:3,lp=0,Qo=!1,k("score").textContent="0",k("streak").textContent="0",Sd(k("score").parentElement,0),Es("aLives",U0,Ye?_t:3),k("aOver").classList.remove("show"),k("aPlay").classList.remove("aend"),k("go").disabled=!1,k("answer").disabled=!1,ta=[],Zn=!1,k("result").textContent="",k("result").className="result",bb()}function vb(){_m=!0,KP(),up=!1,k("aIntro").classList.remove("show"),k("aPlay").style.display="",fp=performance.now(),N0()}function BK(){_m=!0,up=!0,KP(),k("aPlay").style.display="none",k("aIntro").classList.add("show")}function RK(){XP(),_m=!1,Zn=!1,cancelAnimationFrame(os),MM(),Ja(),qm(k("sug"),!0),Va.oublier(),k("aOver").classList.remove("show"),k("aPlay").classList.remove("aend")}let RA=!1;function FK(){if(RA)return;RA=!0;const e=k("answer");e.addEventListener("input",DK),RP(k("aClavier"),e),k("sug").addEventListener("click",t=>{const n=t.target?.closest("div");n&&BA(Number(n.dataset.i))}),k("go").addEventListener("click",()=>{Qo||up||br||(Zn?e.value.trim()?yb(e.value):Gl(!1):N0())}),k("aGoBtn").addEventListener("click",vb),lc("aOverAgain",vb),rr(t=>{if(!_m)return!1;if(br)return t.key==="Enter";if(Qo)return t.key==="Enter"?(t.preventDefault(),D("aOverAgain")?.click(),!0):!1;if(up)return!1;const n=k("sug").classList.contains("show");return n&&(t.key==="ArrowDown"||t.key==="ArrowUp")?(t.preventDefault(),Bo+=t.key==="ArrowDown"?1:-1,Bo<0&&(Bo=Ai.length-1),Bo>=Ai.length&&(Bo=0),e.value=Ai[Bo].title,YP(),!0):t.key==="Escape"?(Ja(),!0):t.key!=="Enter"?!1:n&&Bo>=0?(t.preventDefault(),BA(Bo),!0):Zn?(e.value.trim()?yb(e.value):N0(),!0):(N0(),!0)},{section:"game",allowWhileTyping:!0})}function $K(){Qo||!Zn||!tr||Gl(!1)}function IK(){Qo||!Zn||!tr||Gl(!0)}BP({figer(){Ye&&!Vs&&(Vs=performance.now())},rendre(){if(!Vs)return;const e=performance.now()-Vs;Vs=0,_0+=e,fp+=e},ecouler(){if(!Ye)return;Vs=0,fp=performance.now()-zP-1}});const qK={key:"pixele",section:"game",hudSelector:".g-bande > .foot",againButtonId:"aOverAgain",open:BK,stop:RK,begin:vb,passer:$K,reussir:IK},Td=[{name:"Rouge",jeton:"--remi-rouge"},{name:"Orange",jeton:"--remi-orange"},{name:"Jaune",jeton:"--remi-jaune"},{name:"Vert",jeton:"--remi-vert"},{name:"Cyan",jeton:"--remi-cyan"},{name:"Bleu",jeton:"--remi-bleu"},{name:"Lavande",jeton:"--remi-lavande"},{name:"Violet",jeton:"--remi-violet"},{name:"Rose",jeton:"--remi-rose"},{name:"Marron",jeton:"--remi-marron"}],_K=Td.length,wM=3,ZP=[[2,2,1e3],[2,2,1e3],[3,3,1e3],[3,3,1e3],[4,2,2e3],[4,2,2e3],[5,3,3e3],[5,3,3e3],[6,3,3e3],[6,3,3e3],[7,4,4e3],[7,4,4e3],[8,4,4e3],[8,4,4e3]],Mb=ZP.length,OK=[[2,4,4],[5,6,6],[7,8,8],[8,9,9],[9,10,10]],FA={2:"min(208px,58vw)",3:"min(270px,74vw)",4:"min(320px,86vw)"},UK=4e4;let a0=0,xa=1,hp=wM,da=0,ft=!1,hi=[],Wo=2,Zs=2,Ta=[],xs=[],jo=0,dt="idle",e7=0;const pp=new Set;function AM(e,t){const n=setTimeout(()=>{pp.delete(n),e()},t);pp.add(n)}function xu(){for(const e of pp)clearTimeout(e);pp.clear()}const Um=Pd({fillId:"mtimeFill",duration:UK,onExpire:()=>{!ft||dt==="over"||Cb(!1)}}),t7=e=>ZP[Math.min(e,Mb)-1];function NK(e){const t=t7(e)[2];return e<=Mb?t:Math.max(2e3,Math.round(t*Math.pow(.92,e-Mb)))}const $A=e=>25*e;function QK(e){const t=H.level,n=OK[t-1][Math.min(2,Math.max(0,e))],o=n<=4?2:n<=9?3:4;return[n,o,1e3*(t+1)]}function jK(e){return Kf([...Array(Td.length).keys()]).slice(0,e)}const tg=e=>`var(${Td[e].jeton})`;function wb(){const e=k("mhud");re(e);const t=ec(hi);if(ft){const o=document.createElement("span");o.className="a-remain",o.style.margin="0",o.textContent=tc(t),e.appendChild(o)}const n=document.createElement("span");n.className="g-lives",n.id="mLives",e.appendChild(n),Es("mLives",hp,ft?_t:wM),ft&&H.showDiamonds(t)}function GK(){const e=k("mgrid");re(e),e.style.gridTemplateColumns=`repeat(${Zs},1fr)`,e.style.width=FA[Zs]??FA[4];for(let t=0;t<Wo;t++){const n=document.createElement("div");n.className="m-cell";const o=document.createElement("span");o.className="m-mark",n.appendChild(o),n.addEventListener("click",()=>{dt==="recall"&&(jo=t,qi())}),e.appendChild(n)}}function qi(){Array.from(k("mgrid").children).forEach((t,n)=>{t.classList.remove("m-cur","m-right","m-wrong");const o=t.querySelector(".m-mark");if(o&&(o.textContent=""),dt==="observe"){t.style.backgroundColor=tg(Ta[n]);return}if(dt==="reveal"){t.style.backgroundColor=tg(Ta[n]),xs[n]===Ta[n]?(t.classList.add("m-right"),o&&(o.textContent="✓")):(t.classList.add("m-wrong"),o&&(o.textContent="✕"));return}const r=xs[n];t.style.backgroundColor=r>=0?tg(r):"transparent",dt==="recall"&&n===jo&&t.classList.add("m-cur")})}function zK(){const e=k("mswatches");re(e),Td.forEach((t,n)=>{const o=document.createElement("button");o.type="button",o.className="m-sw",o.setAttribute("aria-label",t.name);const r=document.createElement("span");r.className="m-dot",r.style.backgroundColor=`var(${t.jeton})`,o.append(r),o.addEventListener("click",()=>r7(n)),e.appendChild(o)})}function n7(e){for(const t of eo("#mswatches button"))t.disabled=e}function Ab(){xu();const e=ft?QK(Math.min(hi.length,2)):t7(xa);Wo=Math.min(e[0],_K),Zs=e[1],Ta=jK(Wo),xs=new Array(Wo).fill(-1),jo=0,dt="idle",GK(),wb(),qi(),k("mrecall").classList.add("hidden"),k("mresult").classList.remove("show"),k("mstartBtn").classList.add("hidden"),re(k("mbanner")),AM(o7,950)}function o7(){if(k("mstartBtn").classList.add("hidden"),dt="observe",e7=performance.now(),qi(),re(k("mbanner")),ft){const e=k("mstartBtn");e.textContent="Masquer",e.classList.remove("hidden");return}AM(Nm,NK(xa))}function IA(){dt==="observe"&&(k("mstartBtn").classList.add("hidden"),Nm())}function Nm(){dt="recall",xs=new Array(Wo).fill(-1),jo=0,k("mrecall").classList.remove("hidden"),k("mvalidBtn").disabled=!1,n7(!1),re(k("mbanner")),qi()}function r7(e){dt==="recall"&&(xs[jo]=e,jo=Math.min(Wo-1,jo+1),qi())}function mp(){if(dt!=="recall")return;dt="reveal",k("mvalidBtn").disabled=!0,n7(!0);let e=0;for(let r=0;r<Wo;r++)xs[r]===Ta[r]&&e++;qi();const t=e===Wo;t&&Mt.mesurer("memoire",Math.round(performance.now()-e7));const n=Ta.findIndex((r,s)=>xs[s]!==r);H.signaler(t?"manche-gagnee":"manche-ratee",t?null:k("mgrid").children[n]??null);const o=k("mhud");if(t){a0++;const r=$A(xa)*e*(ft?1:Ji(a0));da+=r,k("mtotal").textContent=String(da),cc({scoreEl:k("mtotal"),scoreValue:da,gain:r,host:o,combo:a0,perfect:!0})}else a0=0,da+=$A(xa)*e,k("mtotal").textContent=String(da),ac(o),hp--,wb();if(ft&&(hi.push(t),wb()),!t){const r=k("mbanner");re(r);const s=document.createElement("b");s.textContent=`${e}/${Wo}`,r.append(s," cases")}ft&&ls(hi)&&Um.pause(),AM(()=>{if(ft){if(ls(hi)){Cb(lu(hi));return}xa++,Ab();return}if(hp<=0){Cb(!1);return}t&&xa++,Ab()},t?$l:ys)}function Cb(e){xu(),Um.stop(),dt="over",ft||(k("mrecall").classList.add("hidden"),k("mstartBtn").classList.add("hidden"),re(k("mbanner"))),sc("mresult",e),ft?(H.report(e),k("mgain").textContent=`${hi.filter(Boolean).length} / ${Qi}`):k("mgain").textContent=`Total ${da} points`,k("mroundName").textContent="",ft||k("mPlay").classList.add("mend"),k("mresult").classList.add("show")}function s7(){xu(),ft=H.active,hi=[],xa=ft?5:1,hp=ft?_t:wM,da=0,a0=0,Sd(k("mhud"),0),k("mtotal").textContent="0",k("mPlay").classList.remove("mend"),k("mPlay").classList.toggle("mdefi",ft),k("mresult").classList.remove("show"),zK(),k("mswatches").classList.remove("hidden"),Ab(),Um.start(ft)}function VK(){k("mPlay").style.display="none",k("mTotalWrap").style.display="none",k("mIntro").classList.add("show")}function JK(){xu(),Um.stop(),dt="idle",k("mrecall").classList.add("hidden");const e=k("mswatches");e.classList.add("hidden"),re(e),k("mresult").classList.remove("show"),k("mPlay").classList.remove("mend")}function i7(){k("mIntro").classList.remove("show"),k("mPlay").style.display="",s7()}let qA=!1;function WK(){qA||(qA=!0,k("mstartBtn").addEventListener("click",()=>{ft?IA():o7()}),k("mvalidBtn").addEventListener("click",mp),lc("mnextBtn",s7),k("mGoBtn").addEventListener("click",i7),rr(e=>{if(ft&&dt==="observe"&&e.key==="Enter")return e.preventDefault(),e.stopPropagation(),IA(),!0;if(dt!=="recall")return!1;const t=e.key;if(t==="ArrowUp"||t==="ArrowDown"||t==="ArrowLeft"||t==="ArrowRight"){e.preventDefault();const n=Math.ceil(Wo/Zs);let o=Math.floor(jo/Zs),r=jo%Zs;t==="ArrowUp"&&(o=Math.max(0,o-1)),t==="ArrowDown"&&(o=Math.min(n-1,o+1)),t==="ArrowLeft"&&(r=Math.max(0,r-1)),t==="ArrowRight"&&(r=Math.min(Zs-1,r+1));const s=o*Zs+r;return s<Wo&&(jo=s),qi(),!0}if(t==="Enter")return e.preventDefault(),mp(),!0;if(t==="Backspace")return e.preventDefault(),xs[jo]=-1,qi(),!0;if(/^[0-9]$/.test(t)){const n=t==="0"?10:Number(t);return n<=Td.length&&(e.preventDefault(),r7(n-1)),!0}return!1},{section:"memoire"}))}function HK(){!ft||dt==="over"||dt==="reveal"||(xu(),k("mstartBtn").classList.add("hidden"),dt!=="recall"&&Nm(),mp())}function YK(){!ft||dt==="over"||dt==="reveal"||(xu(),k("mstartBtn").classList.add("hidden"),dt!=="recall"&&Nm(),xs=[...Ta],mp())}const XK={key:"memoire",section:"memoire",hudSelector:".m-hud",againButtonId:"mnextBtn",open:VK,stop:JK,begin:i7,passer:HK,reussir:YK};let ng=null;function a7(){return ng??=ux(()=>import("./countries-D8TvlVlT.js"),[],import.meta.url).then(e=>JSON.parse(e.default),e=>{throw ng=null,e}),ng}function KK(e){const t=new Map;for(const n of e){const o=t.get(n.tier);o?o.push(n):t.set(n.tier,[n])}return t}const ZK=1.5,eZ=1.04;function tZ(e){const[t,n,o,r]=e,s=CM(e);return`${t+o/2-s/2} ${n+r/2-s/2} ${s} ${s}`}function CM(e){const[,,t,n]=e;return Math.max(Math.sqrt(t*n)*ZK,Math.max(t,n)*eZ)}const nZ=.1,oZ=.1,_A=new WeakMap;function c7(e){let t=_A.get(e);return t||(t=rZ(e.d),_A.set(e,t)),t}function rZ(e){const t=sZ(e);if(t.length===0)return{d:e,vb:[0,0,0,0]};const n=Math.max(...t.map(c=>c.aire)),o=t.filter(c=>c.aire>=n*nZ),r=OA(o.map(c=>c.boite)),s=cZ(r),i=CM(r)*oZ,a=t.filter(c=>o.includes(c)||lZ(c.boite,s)||uZ(c.boite,r)<=i);return{d:a.map(c=>c.d).join(" "),vb:OA(a.map(c=>c.boite))}}function sZ(e){const t=[],n=/-?(?:\d+\.?\d*|\.\d+)(?:e[-+]?\d+)?/gi;let o=0,r=0;for(const s of e.split(/(?=m)/i)){const i=(s.match(n)??[]).map(Number);if(i.length<2)continue;const a=s.startsWith("M");let c=(a?0:o)+(i[0]??0),u=(a?0:r)+(i[1]??0);o=c,r=u;const f=[[c,u]];for(let p=2;p+1<i.length;p+=2)c+=i[p]??0,u+=i[p+1]??0,f.push([c,u]);const d=i.slice(2).join(" "),h=/z\s*$/i.test(s);h||(o=c,r=u),t.push({d:`M${f[0]?.[0]},${f[0]?.[1]}${d?` l${d}`:""}${h?"z":""}`,boite:aZ(f),aire:iZ(f)})}return t}function iZ(e){let t=0;for(let n=0;n<e.length;n++){const[o,r]=e[n]??[0,0],[s,i]=e[(n+1)%e.length]??[0,0];t+=o*i-s*r}return Math.abs(t/2)}function aZ(e){const t=e.map(s=>s[0]),n=e.map(s=>s[1]),o=Math.min(...t),r=Math.min(...n);return[o,r,Math.max(...t)-o,Math.max(...n)-r]}function OA(e){const t=Math.min(...e.map(s=>s[0])),n=Math.min(...e.map(s=>s[1])),o=Math.max(...e.map(s=>s[0]+s[2])),r=Math.max(...e.map(s=>s[1]+s[3]));return[t,n,o-t,r-n]}function cZ(e){const[t,n,o,r]=e,s=CM(e);return[t+o/2-s/2,n+r/2-s/2,s,s]}function lZ(e,t){return e[0]>=t[0]&&e[1]>=t[1]&&e[0]+e[2]<=t[0]+t[2]&&e[1]+e[3]<=t[1]+t[3]}function uZ(e,t){const n=Math.max(0,t[0]-(e[0]+e[2]),e[0]-(t[0]+t[2])),o=Math.max(0,t[1]-(e[1]+e[3]),e[1]-(t[1]+t[3]));return Math.hypot(n,o)}const l7=["contour","drapeau","capitale"],u7=new Set(["Algérie","Andorre","Brésil","Djibouti","Guatemala","Guinée-Bissau","Koweït","Luxembourg","Mexique","Monaco","Panama","République dominicaine","Saint-Marin","Salvador","Sao Tomé-et-Principe","Singapour","Tunisie","Vatican"]),fZ=new Set(["Indonésie","Monaco","Nicaragua","Paraguay","République dominicaine","Roumanie","Salvador","Tchad"]);function dZ(e){return l7.filter(t=>!(t==="capitale"&&u7.has(e.fr))&&!(t==="drapeau"&&fZ.has(e.fr)))}function hZ(){const e=new URLSearchParams(location.search).get("forme");return l7.find(t=>t===e)??null}function pZ(e,t=$e){const n=dZ(e),o=hZ();return o&&n.includes(o)?o:n[Math.min(n.length-1,Math.floor(t()*n.length))]}function mZ(e,t){const n=[["continent",e.cont],["hémisphère",e.hemi==="N"?"Nord":"Sud"]];if(t==="capitale")return n;const o=["capitale",`commence par « ${e.cap.charAt(0)} »`];return u7.has(e.fr)?[...n,o]:[...n,o,["capitale",e.cap]]}const UA=2,gZ=4;function yZ(e,t,n){const o=Rn(e);if(!o)return null;const r=t.find(c=>Rn(c.fr)===o);if(r)return r;if(o.length<gZ)return null;const s=c=>hb(o,Rn(c.fr));if(n&&s(n)<=UA)return n;let i=null,a=UA+1;for(const c of t){const u=s(c);u<a&&(i=c,a=u)}return i}const kM=[1e3,750,500,300,150],bZ=45e3,NA="http://www.w3.org/2000/svg";let c0=0,un=null,is=0,dn=!1,zl=0,Q0=0,LM=[],QA=null,Vl=3,va=0,Mo=!1,Fe=!1,Wa=[],Tr=!1,f7=0,mo=[],gp=new Map,d7={},kb=0;const yp=new Set;function bp(e,t){const n=setTimeout(()=>{yp.delete(n),e()},t);yp.add(n)}function h7(){for(const e of yp)clearTimeout(e);yp.clear()}const EM=Pd({fillId:"ctimeFill",duration:bZ,onExpire:()=>xZ()});function xZ(){!Fe||Mo||!un||(dn=!0,Mo=!0,k("canswer").disabled=!0,k("cgo").disabled=!0,_i(),SM(un.fr,!0,!0),ac(Xo("#carte .g-hud")),bp(()=>{Tr||jm()},ys))}function Lb(){return Xo("#carte .g-hud")}function Qm(){k("cHudTotal").textContent=String(zl),k("ctotal").textContent=String(zl),Es("cLives",Vl,Fe?_t:3)}function p7(){const e=D("cRemain");if(!e)return;if(!Fe){e.style.display="none",e.textContent="";return}const t=ec(Wa);e.textContent=tc(t),e.style.display="block",H.showDiamonds(t)}function vZ(e){return yZ(e,mo,un)}function SM(e,t,n=!1){const o=k("cmask");re(o),o.classList.toggle("rate",n),o.style.setProperty("--mask-n",String([...e].length));for(const r of e){const s=document.createElement("span");r===" "?s.className="sp":/[a-zA-ZÀ-ɏ]/.test(r)?t?(s.className="on",s.textContent=r):(s.className="off",s.textContent="·"):(s.className="off",s.textContent=r),o.appendChild(s)}}let Kr=[],Ro=-1,m7=null;const Dd=fK(()=>k("cshape").querySelector("svg"),()=>m7),Bd=QP(()=>k("cshape"),()=>Array.from(k("cshape").querySelectorAll(".c-drapeau, .c-capitale")));function _i(e=!1){qm(k("csug")),Kr=[],Ro=-1,!e&&(Dd.fermer(),Bd.fermer())}function g7(){const e=k("csug");re(e),Kr.forEach((t,n)=>{const o=document.createElement("div");o.dataset.i=String(n),o.style.setProperty("--n",String(n)),n===Ro&&(o.className="hi"),o.textContent=t.fr,e.appendChild(o)})}function MZ(){const e=Rn(k("canswer").value);if(!Fe||dn||e.length<1){_i();return}if(Kr=mo.filter(t=>Rn(t.fr).includes(e)).slice(0,6),!Kr.length){_i();return}Ro=-1,g7(),GP(k("csug")),Dd.ouvrir(),Bd.ouvrir()}function Qu(e){if(!Fe||dn)return;const t=vZ(e);t&&PM(t===un)}function PM(e){_i(e),dn=!0;const t=k("canswer");t.disabled=!0,e&&(t.value=""),k("cgo").disabled=!0,e?vp(!0,kM[is]):(Vl--,Qm(),vp(!1,0))}function wZ(){const e=gp.get(H.level)??[];return c1("carte",e.length?e:mo,t=>t.fr)}function y7(){const e=k("cstages");re(e);for(let o=0;o<5;o++){const r=document.createElement("i");o<=is&&(r.className="on"),e.appendChild(r)}const t=k("chint");re(t);const n=document.createElement("b");n.textContent=String(kM[is]),t.append(n," pts en jeu")}function AZ(e){const t=LM[e];if(!t)return;const n=document.createElement("div");n.className="c-clue";const o=document.createElement("span");o.className="k",o.textContent=t[0];const r=document.createElement("span");r.className="v",r.textContent=t[1],n.append(o,r),k("cclues").appendChild(n),requestAnimationFrame(()=>n.classList.add("in"))}function jA(e){const t=k("cchoices");re(t);for(const n of e){const o=document.createElement("button");o.type="button",o.className="c-choice",o.textContent=n.fr,o.addEventListener("click",()=>PZ(n,o)),t.appendChild(o)}}function CZ(){if(!un)return;const e=un;if(Fe){const o=gp.get(e.tier)??[];let r=Jt(o.filter(s=>s!==e)).slice(0,3);if(r.length<3){const s=Jt(mo.filter(i=>i!==e&&!r.includes(i))).slice(0,3-r.length);r=r.concat(s)}jA(Jt([e,...r]));return}const t=va<=6?4:va<=9?5:6;let n;if(va<=3)n=Jt((gp.get(e.tier)??[]).filter(o=>o!==e));else{let o=Jt(mo.filter(r=>r!==e&&r.cont===e.cont));if(va>=10){const r=o.filter(s=>s.hemi===e.hemi);r.length>=t-1&&(o=r)}n=o.concat(Jt(mo.filter(r=>r!==e&&!o.includes(r))))}n.length<t-1&&(n=n.concat(Jt(mo.filter(o=>o!==e&&!n.includes(o))))),jA(Jt([e,...n.slice(0,t-1)]))}function kZ(e){const t=c7(e),[n,o,r,s]=t.vb;m7=t.vb;let i;if(Fe)i=tZ(t.vb);else{const f=Math.max(r,s)*1.28;i=`${n+r/2-f/2} ${o+s/2-f/2} ${f} ${f}`}const a=k("cshape");re(a);const c=document.createElementNS(NA,"svg");c.setAttribute("viewBox",i),c.setAttribute("preserveAspectRatio","xMidYMid meet"),c.setAttribute("role","img"),c.setAttribute("aria-label","Silhouette du pays à reconnaître");const u=document.createElementNS(NA,"path");u.setAttribute("d",t.d),c.appendChild(u),a.appendChild(c)}function LZ(e){const t=k("cshape");re(t);const n=document.createElement("img");n.className="c-drapeau",n.alt="Drapeau du pays à reconnaître",n.src=`data:image/svg+xml;charset=utf-8,${encodeURIComponent(d7[e.fr]??"")}`,t.appendChild(n)}function EZ(e){const t=k("cshape");re(t);const n=document.createElement("div");n.className="c-capitale";const o=document.createElement("span");o.className="c-capitale-nom",o.textContent=e.cap;const r=e.cap.split(/[\s-]+/).map(s=>[...s].length);o.style.setProperty("--cap-n",String(Math.max(...r))),n.append(o),t.appendChild(n)}function SZ(e,t){Dd.oublier(),Bd.oublier(),t==="drapeau"?LZ(e):t==="capitale"?EZ(e):kZ(e)}function b7(){const e=k("cmoreBtn").parentElement;e&&(e.style.visibility=Q0<LM.length?"":"hidden")}function xp(){if(dn=!1,is=0,Q0=0,va++,Fe)un=wZ();else do un=EB(mo);while(mo.length>1&&un.fr===QA);const e=un;QA=e.fr;const t=pZ(e);if(LM=mZ(e,t),SZ(e,t),f7=performance.now(),re(k("cclues")),y7(),Fe){SM(e.fr,!1),_i(),re(k("cchoices"));const o=k("canswer");o.value="",o.disabled=!1,k("cgo").disabled=!1,bp(()=>{!Tr&&Fe&&!dn&&o.focus()},60)}else CZ();k("cresult").classList.remove("show");const n=k("cmoreBtn").parentElement;n&&(n.style.display=""),b7(),k("cnextBtn").textContent="Suivant",Qm()}function x7(){if(!(is>=4)){for(is++,y7();Q0<is;)AZ(Q0),Q0++;b7()}}function PZ(e,t){if(!dn){if(e===un){dn=!0,t.classList.add("right");for(const n of Array.from(k("cchoices").children))n!==t&&n.classList.add("dim"),n.disabled=!0;vp(!0,kM[is]);return}t.classList.add("wrong"),t.disabled=!0,Vl--,Qm(),Vl<=0||is>=4?(dn=!0,vp(!1,0)):x7()}}function vp(e,t){if(!un)return;const n=un,o=e?0:Math.max(Dd.retourRestant(),Bd.retourRestant());if(H.signaler(e?"manche-gagnee":"manche-ratee"),e&&(Mt.reconnaitre("carte",n.fr),Mt.mesurer("carte",Math.round(performance.now()-f7))),!Fe&&!e){const i=k("cmoreBtn").parentElement;i&&(i.style.display="none")}if(Fe&&SM(n.fr,!0,!e),!e&&!Fe)for(const i of Array.from(k("cchoices").children))i.textContent===n.fr&&i.classList.add("right"),i.disabled=!0;let r=t;if(e?Fe||(c0++,r=t*Ji(c0)):c0=0,zl+=r,Qm(),e?cc({scoreEl:k("cHudTotal"),scoreValue:zl,gain:r,host:Lb(),combo:Fe?0:c0,perfect:!0}):ac(Lb()),Fe){Wa.push(e),p7(),Mo=ls(Wa),bp(()=>{Tr||(Mo?jm():xp())},o+(e?$l:ys));return}if(e){bp(()=>{Tr||xp()},o+$l);return}k("cverdict").textContent="raté",k("canswerName").textContent=n.fr,k("canswerName").classList.add(mU);const s=k("cgain");re(s),s.className="pts",Vl<=0&&(Mo=!0,k("cnextBtn").textContent="Voir le score"),k("cresult").classList.add("show")}function jm(){EM.stop(),h7(),Fe||k("cresult").classList.remove("show");const e=Fe&&!H.ecoule&&lu(Wa);sc("cOver",e),Fe?(H.report(e),k("cOverScore").textContent=`${Wa.filter(Boolean).length} / ${Qi}`,re(k("cOverSub"))):(k("cOverScore").textContent=`Total ${zl} points`,k("cOverSub").textContent=`${va} pays affrontés`),k("cOver").classList.add("show")}function Eb(){Fe=H.active,Wa=[],Tr=!1,Vl=Fe?_t:3,zl=0,va=0,Mo=!1,c0=0,k("cOver").classList.remove("show"),k("cPlay").classList.toggle("cdefi",Fe),k("cTotalWrap").style.display=Fe?"none":"",_i();const e=k("canswer");e.value="",e.disabled=!1,k("cgo").disabled=!1,re(k("cmask")),p7(),Sd(Lb(),0),xp(),EM.start(Fe)}function v7(){return Promise.all([a7(),TP()]).then(([e,t])=>{mo.length||(mo=e,gp=KK(e),d7=t)})}function M7(){if(k("cIntro").classList.remove("show"),k("cPlay").style.display="",k("cTotalWrap").style.display="",mo.length){Eb();return}const e=++kb;Fe=H.active,Wa=[],un=null,Mo=!1,Tr=!1,dn=!0,v7().then(()=>{e===kb&&!Tr&&!Mo&&Eb()},()=>{})}function TZ(){k("cPlay").style.display="none",k("cTotalWrap").style.display="none",k("cIntro").classList.add("show")}function DZ(){dn=!0,Tr=!0,kb++,_i(),qm(k("csug"),!0),Dd.oublier(),Bd.oublier(),EM.stop(),h7(),k("cOver").classList.remove("show"),k("cresult").classList.remove("show")}let GA=!1;function BZ(){if(GA)return;GA=!0;const e=k("canswer");e.addEventListener("input",MZ),RP(k("cClavier"),e),e.addEventListener("keydown",t=>{const n=t.key==="Enter"||t.key==="Go"||t.key==="Done",o=k("csug").classList.contains("show");if(o&&(t.key==="ArrowDown"||t.key==="ArrowUp")){t.preventDefault(),t.stopPropagation(),Ro+=t.key==="ArrowDown"?1:-1,Ro<0&&(Ro=Kr.length-1),Ro>=Kr.length&&(Ro=0),e.value=Kr[Ro].fr,g7();return}if(t.key==="Escape"){_i(),t.stopPropagation();return}if(n&&(t.preventDefault(),t.stopPropagation(),!(!Fe||Tr||dn))){if(o&&Ro>=0){const r=Kr[Ro];e.value=r.fr,Qu(r.fr);return}Qu(e.value)}},!0),k("csug").addEventListener("click",t=>{const n=t.target?.closest("div");if(!n)return;const o=Kr[Number(n.dataset.i)];o&&(e.value=o.fr,Qu(o.fr))}),k("cgo").addEventListener("click",()=>{Fe&&Qu(e.value)}),k("cmoreBtn").addEventListener("click",()=>{dn||x7()}),k("cnextBtn").addEventListener("click",()=>{Mo?jm():xp()}),lc("cOverAgain",Eb),k("cGoBtn").addEventListener("click",M7),rr(t=>t.key!=="Enter"?!1:k("cOver").classList.contains("show")?(t.preventDefault(),k("cOverAgain").click(),!0):!Fe||Tr||dn||t.target===e?!1:(t.preventDefault(),t.stopPropagation(),e.focus(),Qu(e.value),!0),{section:"carte",allowWhileTyping:!0})}function RZ(){if(!(!Fe||Mo)){if(!un){Mo=!0,jm();return}dn||PM(!1)}}function FZ(){!Fe||Mo||!un||dn||PM(!0)}const $Z={key:"carte",section:"carte",hudSelector:".g-hud",againButtonId:"cOverAgain",open:TZ,stop:DZ,begin:M7,passer:RZ,reussir:FZ},j0=[{name:"Rouge",jeton:"--arcane-rouge"},{name:"Bleu",jeton:"--arcane-bleu"},{name:"Vert",jeton:"--arcane-vert"},{name:"Jaune",jeton:"--arcane-jaune"},{name:"Violet",jeton:"--arcane-violet"},{name:"Orange",jeton:"--arcane-orange"},{name:"Rose",jeton:"--arcane-rose"}],w7=e=>`var(${e.jeton})`,A7=[{len:3,colors:4,repeats:!1,tries:5},{len:4,colors:5,repeats:!1,tries:6},{len:4,colors:6,repeats:!1,tries:6},{len:5,colors:6,repeats:!1,tries:7},{len:6,colors:7,repeats:!1,tries:9}];A7.map(e=>e.tries);const C7=[{len:3,colors:5,repeats:!1,tries:6},{len:4,colors:5,repeats:!1,tries:7},{len:4,colors:6,repeats:!1,tries:7},{len:5,colors:6,repeats:!1,tries:8},{len:5,colors:7,repeats:!1,tries:9}],IZ=75e3;let l0=0,Mp=0,wp=0,It=3,Oi=5,Da=6,Sb=!1,Ap=[],Go=[],Hn=[],In=!1,Jl=0,Gm=!1,Dn=0,Cp=3,vs=!1,$t=!1,Ba=!1;const zA=e=>$e()*e|0,zm=Pd({fillId:"ktimeFill",duration:IZ,onExpire:()=>{!$t||vs||(In=!0,Ba=!1,vs=!0,ac(Xo("#code .g-hud")),TM(),BM())}});function TM(){const e=D("kRemain");if(!e)return;if(!$t){e.style.display="none",e.textContent="";return}const t=ec(vs?[Ba]:[],1);e.textContent=tc(t),e.style.display="",H.showDiamonds(t)}function Pb(){k("kHudTotal").textContent=String(Jl),k("ktotal").textContent=String(Jl);const e=D("kHudTotalWrap"),t=D("kLives");if($t){e&&(e.style.display="none"),t&&(t.style.display="none");return}e&&(e.style.display=""),t&&(t.style.display=""),Es("kLives",Cp,3)}function qZ(){if(Sb)return Array.from({length:It},()=>zA(Oi));const e=Array.from({length:Oi},(t,n)=>n);for(let t=e.length-1;t>0;t--){const n=zA(t+1),o=e[t];e[t]=e[n],e[n]=o}return e.slice(0,It)}function _Z(e){let t=0;const n=new Array(j0.length).fill(0),o=new Array(j0.length).fill(0);for(let s=0;s<It;s++)e[s]===Ap[s]?t++:(n[Ap[s]]++,o[e[s]]++);let r=0;for(let s=0;s<j0.length;s++)r+=Math.min(n[s],o[s]);return{ex:t,co:r}}function $f(e,t){const n=document.createElement("div");if(n.className=t?`k-peg ${t}`:"k-peg",e!=null&&e>=0){const o=j0[e];n.style.backgroundColor=w7(o),n.setAttribute("aria-label",o.name)}return n}function OZ(e,t){const n=document.createElement("div");n.className="k-fb";const o=[];for(let r=0;r<e;r++)o.push("ex");for(let r=0;r<t;r++)o.push("co");for(;o.length<It;)o.push("");for(const r of o){const s=document.createElement("i");r&&(s.className=r),n.appendChild(s)}return n.setAttribute("aria-label",`${e} bien placé, ${t} mal placé`),n}function UZ(){return It<=3?38:It===4?36:It===5?34:30}function NZ(){return It<=4?10:9}function VA(e){for(let t=0;t<It;t++){const n=Hn[t],o=n!=null?$f(n):$f(-1,"slot");t===Dn&&o.classList.add("sel"),o.addEventListener("click",()=>{In||(Dn=t,Rd())}),e.appendChild(o)}}function Rd(){const e=k("kboard");re(e),$t?(e.style.setProperty("--kpeg",`${UZ()}px`),e.style.setProperty("--kgap",`${NZ()}px`)):(e.style.removeProperty("--kpeg"),e.style.removeProperty("--kgap"));const t=k("kPlayArea");t.style.setProperty("--k-rangs",String(Da)),t.style.setProperty("--k-long",String(It)),t.style.setProperty("--k-couleurs",String(Oi));for(let o=0;o<Da;o++){const r=document.createElement("div");r.className="k-row";const s=document.createElement("div");s.className="k-num",s.textContent=String(o+1),r.appendChild(s);const i=document.createElement("div");if(i.className="k-pegs",o<Go.length){const a=Go[o];r.classList.add("done");for(const c of a.g)i.appendChild($f(c));r.appendChild(i),r.appendChild(OZ(a.fb.ex,a.fb.co))}else if(o===Go.length&&!In)r.classList.add("active"),VA(i),r.appendChild(i);else{for(let a=0;a<It;a++)i.appendChild($f(-1,"empty"));r.appendChild(i)}e.appendChild(r)}const n=k("kcur");if(re(n),!In&&Go.length<Da){const o=document.createElement("div");o.className="k-pegs",VA(o),n.appendChild(o)}k("kokBtn").disabled=In||Hn.includes(null)||Hn.length!==It}function QZ(){const e=k("kpalette");re(e);for(let t=0;t<Oi;t++){const n=j0[t],o=document.createElement("button");o.type="button",o.className="k-sw",o.style.backgroundColor=w7(n),o.title=n.name,o.setAttribute("aria-label",n.name),o.addEventListener("click",()=>k7(t)),e.appendChild(o)}}function JA(){for(let e=0;e<It;e++)if(Hn[e]==null)return e;return-1}function k7(e){if(In||e>=Oi||((Dn<0||Dn>=It)&&(Dn=JA()),Dn<0))return;Hn[Dn]=e;const t=JA();t>=0&&(Dn=t),Rd()}function WA(){if(!In){if(Hn[Dn]!=null)Hn[Dn]=null;else for(let e=Dn-1;e>=0;e--)if(Hn[e]!=null){Hn[e]=null,Dn=e;break}Rd()}}function HA(){if(In||Hn.includes(null))return;const e=Hn.map(o=>o),t=_Z(e);Go.push({g:e,fb:t});const n=t.ex===It;Hn=new Array(It).fill(null),Dn=0,(n||Go.length>=Da)&&DM(n),Rd()}function L7(){const e=$t?A7[Math.min(4,Math.max(0,H.level-1))]:C7[Mp];It=e.len,Oi=e.colors,Da=e.tries,Sb=e.repeats,!$t&&wp>0&&(Da=Math.max(7,Da-wp)),Ap=qZ(),Go=[],Hn=new Array(It).fill(null),Dn=0,In=!1,k("kresult").classList.remove("show"),k("kplay").style.display="",k("knextBtn").textContent="Suivant";const t=k("kbanner");if(re(t),!$t){const n=document.createElement("b");n.textContent=String(It);const o=document.createElement("b");o.textContent=String(Oi),t.append(n," cases · ",o,Sb?" couleurs · répétitions":" couleurs · sans répétition")}QZ(),Rd(),zm.start($t)}function DM(e){zm.stop(),In=!0,H.signaler(e?"manche-gagnee":"manche-ratee",null,_t),e&&Mt.mesurer("code",Go.length),$t||(k("kplay").style.display="none");let t=e?Math.max(100,1e3-(Go.length-1)*120):0;e?(l0++,t*=$t?1:Ji(l0)):l0=0,Jl+=t,Pb();const n=Xo("#code .g-hud");if(e?cc({scoreEl:k("kHudTotal"),scoreValue:Jl,gain:t,host:n,combo:$t?0:l0,perfect:!0}):ac(n),$t){Ba=e,vs=!0,TM(),BM();return}k("kverdict").textContent=e?`résolu en ${Go.length} essai${Go.length>1?"s":""}`:"perdu";const o=k("kcodeReveal");re(o);for(const s of Ap)o.appendChild($f(s));const r=k("kgain");r.textContent=e?`+ ${t} points`:"le code est révélé",r.className=e?"pts win":"pts",e||(Cp--,Pb()),e&&(Mp<C7.length-1?Mp++:wp++),Cp<=0&&(vs=!0,k("knextBtn").textContent="Voir le score"),k("kresult").classList.add("show")}function BM(){zm.stop(),$t||k("kresult").classList.remove("show"),sc("kOver",Ba),$t?(H.report(Ba),k("kOverScore").textContent=`${Ba?1:0} / 1`,k("kOverSub").textContent=""):(k("kOverScore").textContent=`Total ${Jl} points`,k("kOverSub").textContent=""),k("kOver").classList.add("show")}function E7(){$t=H.active,Ba=!1,Mp=0,wp=0,Jl=0,Cp=3,vs=!1,Gm=!0,l0=0,k("kPlayArea").classList.toggle("kdefi",$t),k("kOver").classList.remove("show"),Sd(Xo("#code .g-hud"),0),TM(),Pb(),L7()}function S7(){k("kIntro").classList.remove("show"),k("kPlayArea").style.display="",E7(),k("kTotalWrap").style.display=$t?"none":""}function jZ(){Gm=!1;const e=k("kPlayArea");e.style.display="none",k("kTotalWrap").style.display="none",k("kIntro").classList.add("show")}function GZ(){Gm=!1,In=!0,zm.stop(),k("kOver").classList.remove("show"),k("kresult").classList.remove("show")}let YA=!1;function zZ(){YA||(YA=!0,k("keraseBtn").addEventListener("click",WA),k("kokBtn").addEventListener("click",HA),k("knextBtn").addEventListener("click",()=>{vs?BM():L7()}),lc("kOverAgain",E7),k("kGoBtn").addEventListener("click",S7),rr(e=>!Gm||In?!1:e.key>="1"&&e.key<="9"&&Number(e.key)<=Oi?(k7(Number(e.key)-1),!0):e.key==="Backspace"?(e.preventDefault(),WA(),!0):e.key==="Enter"?(HA(),!0):!1,{section:"code"}))}function VZ(){!$t||In||vs||DM(!1)}function JZ(){!$t||In||vs||DM(!0)}const WZ={key:"code",section:"code",hudSelector:".g-hud",againButtonId:"kOverAgain",open:jZ,stop:GZ,begin:S7,passer:VZ,reussir:JZ},HZ=["+","−","×","÷"],YZ=3,og=["calcul","voles","symboles"],RM=[{addMax:20,termeMin:3,tableMin:2,tableMax:6,multMin:3,multMax:10,answer:8e3,trous:1,answerVoles:14e3,symboles:2,valMin:2,valMax:9,answerSymboles:18e3},{addMax:50,termeMin:6,tableMin:3,tableMax:10,multMin:3,multMax:10,answer:7500,trous:1,answerVoles:14e3,symboles:3,valMin:2,valMax:9,answerSymboles:2e4},{addMax:100,termeMin:12,tableMin:4,tableMax:12,multMin:4,multMax:10,answer:7e3,trous:2,answerVoles:18e3,symboles:3,valMin:3,valMax:12,answerSymboles:22e3},{addMax:200,termeMin:25,tableMin:6,tableMax:20,multMin:3,multMax:9,answer:7e3,trous:2,answerVoles:2e4,symboles:4,valMin:3,valMax:12,answerSymboles:26e3},{addMax:500,termeMin:60,tableMin:11,tableMax:30,multMin:3,multMax:9,answer:6500,trous:3,answerVoles:24e3,symboles:4,valMin:4,valMax:15,answerSymboles:28e3}],XZ=RM.length;function Vm(e){return RM[P7(e)-1]}function P7(e){return Math.min(XZ,Math.max(1,Math.floor(e)||1))}function KZ(e,t="calcul"){const n=Vm(e);return t==="voles"?n.answerVoles:t==="symboles"?n.answerSymboles:n.answer}function ZZ(e){return Math.max(e.addMax,e.tableMax*e.multMax,e.multMax)}const T7=Math.max(...RM.map(e=>String(ZZ(e)).length));function qs(e,t){return Po(Math.min(e,t),Math.max(e,t))}function Tb(e,t){const n=Vm(e),o=Math.min(n.termeMin,Math.floor(n.addMax/2));switch(t){case"+":{const r=qs(o,n.addMax-o),s=qs(o,n.addMax-r);return{level:e,a:r,op:t,b:s,answer:r+s}}case"−":{const r=qs(Math.min(2*o,n.addMax),n.addMax),s=qs(o,r-o);return{level:e,a:r,op:t,b:s,answer:r-s}}case"×":{const r=qs(n.tableMin,n.tableMax),s=qs(n.multMin,n.multMax);return Po(0,1)?{level:e,a:r,op:t,b:s,answer:r*s}:{level:e,a:s,op:t,b:r,answer:r*s}}case"÷":{const r=qs(n.tableMin,n.tableMax),s=qs(n.multMin,n.multMax);return{level:e,a:r*s,op:t,b:r,answer:s}}}}function D7(){let e=[];return()=>(e.length===0&&(e=Jt(HZ)),e.pop())}function eee(e){return`${e.a} ${e.op} ${e.b}`}const tee=400,nee=200;function B7(e,t,n){switch(t){case"+":return e+n;case"−":return e-n;case"×":return e*n;case"÷":return n!==0&&e%n===0?e/n:Number.NaN}}const rg=e=>String(e).split("").map(Number);function oee(e,t,n){let o=0;const r=n.length;for(let s=0;s<10**r;s++){const i=e.map(h=>h.slice());let a=s,c=!0;for(let h=r-1;h>=0;h--){const[p,m]=n[h],g=a%10;a=Math.floor(a/10);const y=i[p];if(m===0&&g===0&&y.length>1){c=!1;break}y[m]=g}if(!c)continue;const[u,f,d]=i.map(h=>Number(h.join("")));if(B7(u,t,f)===d&&++o>1)return o}return o}function XA(e,t){const n=t.map((o,r)=>[e,r]);return Jt(n).slice(0,Math.max(1,t.length-1))}function KA(e,t){const n=[rg(e.a),rg(e.b),rg(e.answer)],o=[XA(0,n[0]),XA(1,n[1])],r=Jt([0,1]),s=[];for(let a=0;s.length<t&&a<3;a++)for(const c of r){const u=o[c]?.[a];s.length<t&&u&&s.push(u)}if(s.length<t||(s.sort((a,c)=>a[0]-c[0]||a[1]-c[1]),oee(n,e.op,s)!==1))return null;const i=s.map(([a,c])=>n[a]?.[c]).join("");return{calcul:e,chiffres:n,trous:s,reponse:i}}function ree(e,t){const n=Vm(e).trous;for(let o=0;o<tee;o++){const r=o<nee?n:Po(1,n),s=KA(Tb(e,t),r);if(s)return s}for(;;){const o=KA(Tb(e,t),1);if(o)return o}}function see(e){const[t,n,o]=e.chiffres.map((r,s)=>r.map((i,a)=>e.trous.some(([c,u])=>c===s&&u===a)?"▢":String(i)).join(""));return`${t} ${e.calcul.op} ${n} = ${o}`}const R7=["rond","triangle","carre","etoile"],ZA=["+","−","×"],e6=999,iee=400;function t6(e,t){let n=t[e.symboles[0]];return e.ops.forEach((o,r)=>{n=B7(n,o,t[e.symboles[r+1]])}),n}function aee(e,t,n){const o=Array.from({length:e},()=>Po(t,n));if(new Set(o).size<e&&n-t+1>=e)return null;const r=o[0],i=[[{symboles:[0,0],ops:["+"],resultat:2*r},{symboles:[0,0,0],ops:["+","+"],resultat:3*r},{symboles:[0,0],ops:["×"],resultat:r*r}][Po(0,2)]];for(let b=1;b<e;b++){const M=Po(0,b-1),x=ZA[Po(0,2)],A=Po(0,1)?[b,M]:[M,b],w=t6({symboles:A,ops:[x]},o);if(!(w>=1)||w>e6)return null;i.push({symboles:A,ops:[x],resultat:w})}const a=(b,M,x)=>i.some(A=>A.symboles.length===2&&A.symboles.includes(b)&&A.symboles.includes(M)&&(!x||A.ops[0]===x)),c=[];for(let b=0;b<e;b++)for(let M=b+1;M<e;M++)(e===2||!a(b,M))&&c.push([b,M]);const u=c.filter(b=>b.includes(e-1)),f=u.length?u:c;if(!f.length)return null;const[d,h]=f[Po(0,f.length-1)],p=ZA.filter(b=>!a(d,h,b)),m=p[Po(0,p.length-1)],g={symboles:Po(0,1)?[d,h]:[h,d],ops:[m]},y=t6(g,o);return!(y>=0)||y>e6?null:{valeurs:o,formes:Jt(R7).slice(0,e),indices:i,question:g,reponse:y}}function cee(e){const t=Vm(e),n=Math.min(t.valMin,t.valMax),o=Math.max(t.valMin,t.valMax);for(let r=Math.min(t.symboles,R7.length);r>=2;r--)for(let s=0;s<iee;s++){const i=aee(r,n,o);if(i)return i}throw new Error(`Abaque : aucun symbole au niveau ${e}`)}const lee={rond:"rond",triangle:"triangle",carre:"carré",etoile:"étoile"};function uee(e){const t=o=>o.symboles.map((r,s)=>lee[e.formes[r]]+(s<o.ops.length?` ${o.ops[s]}`:"")).join(" ");return[...e.indices.map(o=>`${t(o)} = ${o.resultat}`),`${t(e.question)} = ?`].join(" ; ")}function fee(e,t,n){switch(e){case"calcul":{const o=Tb(t,n());return{epreuve:e,calcul:o,reponse:String(o.answer)}}case"voles":{const o=ree(t,n());return{epreuve:e,voles:o,reponse:o.reponse}}case"symboles":{const o=cee(t);return{epreuve:e,symboles:o,reponse:String(o.reponse)}}}}function dee(e,t){return e.epreuve==="voles"?e.voles.trous.length:t}function FM(e,t){return e.epreuve==="voles"?t.length===e.voles.trous.length:t!==""}function hee(e,t){return e.epreuve==="voles"?t===e.reponse:t!==""&&Number(t)===Number(e.reponse)}function pee(e){switch(e.epreuve){case"calcul":return eee(e.calcul);case"voles":return see(e.voles);case"symboles":return uee(e.symboles)}}const mee=" ";function kr(e,t){const n=document.createElement("span");return t&&(n.className=t),n.textContent=e,n}function If(e,t,n=!1){const o=kr(e||mee,"co-trou");return n&&o.classList.add("large"),t!=="attente"&&o.classList.add(t),o}function F7(e,t,n){const o=n?If(e.reponse,n,!0):If(t,t?"plein":"ici",!0);return o.style.setProperty("--co-place",String($7)),o}const $7=T7,ju="http://www.w3.org/2000/svg";function I7(e){const t=document.createElementNS(ju,"svg");t.setAttribute("viewBox","0 0 20 20"),t.setAttribute("class","co-forme"),t.setAttribute("aria-hidden","true");let n;if(e==="rond")n=document.createElementNS(ju,"circle"),n.setAttribute("cx","10"),n.setAttribute("cy","10"),n.setAttribute("r","8.5");else if(e==="carre")n=document.createElementNS(ju,"rect"),n.setAttribute("x","2.5"),n.setAttribute("y","2.5"),n.setAttribute("width","15"),n.setAttribute("height","15"),n.setAttribute("rx","1.5");else if(e==="triangle")n=document.createElementNS(ju,"polygon"),n.setAttribute("points","10,1.5 19,18 1,18");else{n=document.createElementNS(ju,"polygon");const o=[];for(let r=0;r<10;r++){const s=r%2?4.2:9.6,i=-Math.PI/2+r*Math.PI/5;o.push(`${(10+s*Math.cos(i)).toFixed(2)},${(10.8+s*Math.sin(i)).toFixed(2)}`)}n.setAttribute("points",o.join(" "))}return t.appendChild(n),t}function q7(e){const t=kr("","co-calcul");return t.style.setProperty("--co-n",String(e)),t}function gee(e,t,n){const o=e.chiffres.reduce((s,i)=>s+i.length,0),r=q7(o+6);return e.chiffres.forEach((s,i)=>{s.forEach((a,c)=>{const u=e.trous.findIndex(([f,d])=>f===i&&d===c);if(u<0)r.append(String(a));else if(n)r.append(If(String(a),n));else{const f=t[u];r.append(If(f??"",f!==void 0?"plein":u===t.length?"ici":"attente"))}}),i===0&&r.append(kr(` ${e.calcul.op} `,"co-op")),i===1&&r.append(kr(" = ","co-op"))}),r}function n6(e,t){const n=document.createElement("span");return n.className="co-groupe",t.symboles.forEach((o,r)=>{n.append(I7(e.formes[o]));const s=t.ops[r];s&&n.append(kr(s,"co-op"))}),n}function yee(e,t,n){const o=e.symboles,r=document.createElement("div");r.className="co-systeme",r.classList.toggle("dense",o.indices.length>3);for(const a of o.indices)r.append(n6(o,a),kr("=","co-op"),kr(String(a.resultat),"co-nombre"));const s=document.createElement("span");s.className="co-nombre",s.append(F7(e,t,n)),r.append(n6(o,o.question),kr("=","co-op"),s);const i=document.createElement("div");return i.className="co-valeurs",i.classList.toggle("show",n!==null),o.formes.forEach((a,c)=>{const u=document.createElement("span");u.append(I7(a),` = ${o.valeurs[c]}`),i.append(u)}),r.append(i),r}function bee(e,t,n,o){switch(re(e),t.epreuve){case"calcul":{const r=t.calcul,s=q7(`${r.a}${r.b}`.length+6+$7);s.append(String(r.a),kr(` ${r.op} `,"co-op"),String(r.b),kr(" = ","co-op"),F7(t,n,o)),e.appendChild(s);return}case"voles":e.appendChild(gee(t.voles,n,o));return;case"symboles":e.appendChild(yee(t,n,o))}}function xee(e,t,n){if(re(e),t?.epreuve!=="voles"){e.textContent=n;return}t.voles.trous.forEach((o,r)=>{const s=n[r];e.append(If(s??"",s!==void 0?"plein":r===n.length?"ici":"attente"))})}const vee=120,o6=700,Mee=75e3;let u0=0,zt=!1,Ha=1,Jm=0,qf=3,Ut=!1,Ya=[],Db=0,rt=null,nr=!1,Wm=null,Bb=0,_7=D7(),xr="",Rb=0,$M=0;const kp=new Set;function Hm(e,t){const n=setTimeout(()=>{kp.delete(n),e()},t);return kp.add(n),n}function Fd(){for(const e of kp)clearTimeout(e);kp.clear(),Ci=null,f0=null}const Ym=Pd({duration:Mee,onExpire:()=>{zt&&$d(!1)}});function _f(){return k("co_frame")}function O7(){_f().classList.remove("on")}function IM(){if(!rt)return;const e=_f();bee(e,rt,xr,Wm),e.setAttribute("aria-label",pee(rt)),e.classList.add("on")}function U7(){const t=D("co_barFill")?.parentElement;t&&(t.style.visibility="hidden")}function N7(e,t,n=1){const o=D("co_barFill");if(!o)return;const r=o.parentElement;r&&(r.style.visibility=""),o.classList.toggle("commit",t),o.style.transition="none",o.style.width=`${100*n}%`,o.offsetWidth,o.style.transition=`width ${e}ms linear`,o.style.width="0%"}let Ci=null,f0=null,Q7=0,j7=0,qM=0;function G7(e,t=e){Ut||(N7(e,!1,t>0?e/t:1),Ci&&clearTimeout(Ci),Q7=t,j7=Date.now()+e,Ci=Hm(()=>{zt&&$d(!1)},e))}function wee(){Ci&&(clearTimeout(Ci),qM=Math.max(0,j7-Date.now())),Ci=null}const Aee=["1","2","3","4","5","6","7","8","9","⌫","0","⏎"];function Cee(){k("co_pad").classList.remove("hidden"),k("co_entry").classList.remove("hidden");const e=k("co_keys");re(e);for(const t of Aee){const n=document.createElement("button");n.type="button",n.className=t==="⌫"||t==="⏎"?"co-key soft":"co-key",n.textContent=t,n.setAttribute("aria-label",t==="⌫"?"effacer":t==="⏎"?"valider":t),n.addEventListener("click",()=>Fb(t)),e.appendChild(n)}Lp("")}function Lp(e){xr=e,xee(k("co_entry"),zt?rt:null,e),rt&&_f().classList.contains("on")&&IM()}function Fb(e){if(!(!zt||nr||!rt)){if($M=performance.now(),e==="⏎"){FM(rt,xr)&&_M();return}if(e==="⌫")Lp(xr.slice(0,-1));else if(xr.length<dee(rt,T7))Lp(xr+e);else return;kee()}}function kee(){if(f0&&clearTimeout(f0),f0=null,!rt||!FM(rt,xr)){!Ci&&!Ut&&zt&&!nr&&G7(Math.max(qM,1),Q7);return}wee(),N7(o6,!0),f0=Hm(_M,o6)}function _M(){!zt||nr||!rt||$d(hee(rt,xr))}function OM(e){k("co_ask").textContent=e}function Lee(){const e=D("co_remain");if(!e)return;if(!Ut){e.style.display="none";return}const t=ec(Ya);e.textContent=tc(t),e.style.display="",H.showDiamonds(t)}function UM(){Es("co_lives",qf,Ut?_t:3),Lee()}function z7(){if(!zt)return;Fd();const e=og[Ut?Math.min(Ya.length,og.length-1):Bb%og.length];Bb++;const t=fee(e??"calcul",Ha,_7);rt=null,nr=!1,Wm=null,O7(),OM(""),k("co_entry").classList.remove("right","wrong"),k("co_entry").classList.add("hidden"),k("co_pad").classList.add("hidden"),Ut||U7(),Hm(()=>Eee(t),vee)}function Eee(e){zt&&(rt=e,Rb=performance.now(),$M=Rb,qM=0,Cee(),IM(),G7(KZ(Ha,e.epreuve)))}function See(e){const t=k("co_entry");t.classList.toggle("right",e),t.classList.toggle("wrong",!e),!e&&rt&&(t.textContent=`${xr||"—"} → ${rt.reponse}`)}function $d(e){if(!(!zt||nr)){nr=!0,Fd(),U7(),H.signaler(e?"manche-gagnee":"manche-ratee"),e&&Mt.mesurer("compte",Math.round($M-Rb)),rt&&(Wm=e?"juste":"faux",See(e),IM());for(const t of eo("#co_keys .co-key"))t.style.pointerEvents="none";if(OM(""),e){u0++;const t=Ha*(Ut?1:Ji(u0));Jm+=t,Ut||Db++,cc({gain:t,anchor:k("co_stage"),combo:u0,perfect:!0})}else u0=0,qf--;Ut&&Ya.push(e),UM(),Ut||(Ha=P7(1+Math.floor(Db/YZ))),Hm(()=>{if(!zt)return;(Ut?ls(Ya)||H.ecoule:qf<=0)?Pee():z7()},e?$l:ys)}}function Pee(){zt=!1,Ym.stop(),Fd(),Ut||k("co_zone").classList.remove("show");const e=Ut&&!H.ecoule&&lu(Ya);sc("co_result",e),Ut?(H.report(e),k("co_finalScore").textContent=`${Ya.filter(Boolean).length} / ${Qi}`,k("co_finalLevel").textContent=""):(k("co_finalScore").textContent=`Score ${Jm}`,k("co_finalLevel").textContent=`Niveau ${Ha}`),k("co_result").classList.add("show")}function V7(){O7(),re(_f()),_f().removeAttribute("aria-label"),OM(""),Lp(""),k("co_pad").classList.add("hidden"),k("co_entry").classList.add("hidden"),k("co_entry").classList.remove("right","wrong"),re(k("co_keys"))}function $b(){Ut=H.active,Ya=[],Db=0,Ha=Ut?H.level:1,Jm=0,qf=Ut?_t:3,zt=!0,u0=0,rt=null,nr=!1,Wm=null,Bb=0,_7=D7(),V7(),k("co_intro").classList.remove("show"),k("co_play").style.display="",k("co_result").classList.remove("show"),k("co_zone").classList.add("show"),UM(),Ym.start(Ut),z7()}function Tee(){zt=!1,Ym.stop(),Fd(),k("co_play").style.display="none",k("co_intro").classList.add("show"),k("co_zone").classList.remove("show"),k("co_result").classList.remove("show"),V7(),Ha=1,Jm=0,qf=3,UM()}function Dee(){zt=!1,Ym.stop(),Fd(),k("co_result").classList.remove("show")}let r6=!1;function Bee(){r6||(r6=!0,k("co_goBtn").addEventListener("click",$b),lc("co_againBtn",$b),rr(e=>e.key==="Enter"||e.code==="NumpadEnter"?k("co_result").classList.contains("show")?(e.preventDefault(),k("co_againBtn").click(),!0):k("co_intro").classList.contains("show")?(e.preventDefault(),k("co_goBtn").click(),!0):zt&&!nr&&rt&&FM(rt,xr)?(e.preventDefault(),_M(),!0):!1:!zt||nr||!rt?!1:e.key==="Backspace"?(e.preventDefault(),Fb("⌫"),!0):e.key.length===1&&e.key>="0"&&e.key<="9"?(e.preventDefault(),Fb(e.key),!0):!1,{section:"compte"}))}function Ree(){!zt||nr||!rt||$d(!1)}function Fee(){!zt||nr||!rt||$d(!0)}const $ee={key:"compte",section:"compte",hudSelector:".co-hud",againButtonId:"co_againBtn",open:Tee,stop:Dee,begin:$b,passer:Ree,reussir:Fee},Iee=""+new URL("and-p3RFIWQS.svg",import.meta.url).href,qee=""+new URL("aql-CTZjFbRS.svg",import.meta.url).href,_ee=""+new URL("aur-DGMyxgQ-.svg",import.meta.url).href,Oee=""+new URL("boo-BB2mtMGZ.svg",import.meta.url).href,Uee="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20240%20300'%20width='240'%20height='300'%3e%3cdefs%3e%3cradialGradient%20id='lavis'%3e%3cstop%20offset='0'%20stop-color='%2316160f'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%2316160f'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3c/defs%3e%3cg%20stroke='%2316160f'%20stroke-width='1'%20stroke-linecap='round'%20opacity='0.6'%3e%3cline%20x1='38.6'%20y1='102.8'%20x2='70.4'%20y2='146.6'/%3e%3cline%20x1='79.4'%20y1='150.7'%20x2='116.3'%20y2='147.1'/%3e%3cline%20x1='125.2'%20y1='151.8'%20x2='150.4'%20y2='196.3'/%3e%3cline%20x1='157.9'%20y1='197.7'%20x2='200.0'%20y2='162.7'/%3e%3c/g%3e%3cg%20fill='%2316160f'%3e%3cpath%20d='M207.28,158.91%20Q207.28,158.91%20206.99,159.83%20Q206.71,160.74%20205.85,161.18%20Q205.00,161.61%20204.10,161.41%20Q203.20,161.20%20202.58,160.52%20Q201.97,159.84%20201.93,158.90%20Q201.89,157.95%20202.51,157.23%20Q203.14,156.51%20204.07,156.33%20Q205.01,156.14%20205.77,156.68%20Q206.53,157.23%20206.90,158.07Z'%20opacity='1.0'/%3e%3cpath%20d='M159.68,114.36%20Q159.68,114.36%20159.50,114.88%20Q159.32,115.41%20158.84,115.70%20Q158.36,115.99%20157.80,115.90%20Q157.24,115.81%20156.88,115.36%20Q156.52,114.92%20156.51,114.35%20Q156.50,113.78%20156.87,113.35%20Q157.25,112.92%20157.80,112.82%20Q158.36,112.71%20158.83,113.02%20Q159.30,113.33%20159.49,113.84Z'%20opacity='0.55'/%3e%3cpath%20d='M165.19,236.69%20Q165.19,236.69%20164.95,237.31%20Q164.72,237.94%20164.13,238.20%20Q163.55,238.46%20162.90,238.43%20Q162.25,238.40%20161.85,237.87%20Q161.45,237.35%20161.45,236.70%20Q161.46,236.05%20161.89,235.58%20Q162.33,235.11%20162.95,234.95%20Q163.58,234.78%20164.10,235.15%20Q164.63,235.53%20164.91,236.11Z'%20opacity='0.55'/%3e%3cpath%20d='M156.00,201.50%20Q156.00,201.50%20155.75,202.39%20Q155.49,203.28%20154.67,203.76%20Q153.85,204.25%20152.90,204.09%20Q151.95,203.94%20151.32,203.21%20Q150.69,202.47%20150.70,201.50%20Q150.71,200.53%20151.38,199.88%20Q152.06,199.23%20152.94,199.04%20Q153.83,198.84%20154.68,199.26%20Q155.53,199.68%20155.77,200.59Z'%20opacity='1.0'/%3e%3cpath%20d='M138.54,185.22%20Q138.54,185.22%20138.37,185.89%20Q138.20,186.57%20137.56,186.87%20Q136.93,187.16%20136.24,187.08%20Q135.55,187.00%20135.14,186.45%20Q134.72,185.90%20134.65,185.19%20Q134.59,184.49%20135.10,184.01%20Q135.61,183.54%20136.28,183.37%20Q136.94,183.20%20137.56,183.54%20Q138.17,183.88%20138.36,184.55Z'%20opacity='0.55'/%3e%3cpath%20d='M125.17,146.55%20Q125.17,146.55%20124.83,147.49%20Q124.50,148.43%20123.63,148.91%20Q122.76,149.39%20121.80,149.19%20Q120.85,148.99%20120.19,148.26%20Q119.54,147.54%20119.60,146.57%20Q119.65,145.60%20120.22,144.80%20Q120.79,144.01%20121.77,143.88%20Q122.75,143.75%20123.57,144.25%20Q124.39,144.76%20124.78,145.66Z'%20opacity='1.0'/%3e%3cpath%20d='M97.27,221.42%20Q97.27,221.42%2097.10,221.91%20Q96.93,222.40%2096.49,222.68%20Q96.04,222.95%2095.55,222.81%20Q95.06,222.66%2094.72,222.29%20Q94.39,221.92%2094.38,221.42%20Q94.36,220.91%2094.71,220.55%20Q95.05,220.19%2095.55,220.03%20Q96.04,219.88%2096.47,220.18%20Q96.90,220.47%2097.08,220.95Z'%20opacity='0.55'/%3e%3cpath%20d='M76.13,151.20%20Q76.13,151.20%2075.88,151.99%20Q75.63,152.79%2074.91,153.26%20Q74.18,153.73%2073.35,153.52%20Q72.52,153.31%2071.91,152.69%20Q71.31,152.08%2071.34,151.21%20Q71.37,150.34%2071.94,149.70%20Q72.50,149.06%2073.34,148.85%20Q74.19,148.63%2074.96,149.08%20Q75.73,149.53%2075.93,150.36Z'%20opacity='1.0'/%3e%3cpath%20d='M24.83,276.17%20Q24.83,276.17%2024.61,276.69%20Q24.39,277.22%2023.90,277.49%20Q23.42,277.76%2022.86,277.69%20Q22.30,277.62%2021.92,277.18%20Q21.54,276.75%2021.52,276.16%20Q21.51,275.57%2021.89,275.13%20Q22.28,274.69%2022.86,274.56%20Q23.44,274.44%2023.92,274.77%20Q24.40,275.11%2024.61,275.64Z'%20opacity='0.55'/%3e%3cpath%20d='M37.65,98.50%20Q37.65,98.50%2037.37,99.18%20Q37.10,99.86%2036.48,100.25%20Q35.85,100.63%2035.17,100.43%20Q34.48,100.23%2034.02,99.72%20Q33.55,99.20%2033.49,98.48%20Q33.43,97.75%2033.94,97.23%20Q34.44,96.71%2035.14,96.61%20Q35.83,96.52%2036.48,96.82%20Q37.12,97.12%2037.39,97.81Z'%20opacity='1.0'/%3e%3c/g%3e%3c/svg%3e",Nee=""+new URL("cep-CP5yTxOM.svg",import.meta.url).href,Qee=""+new URL("cma-SgeZsUSa.svg",import.meta.url).href,jee=""+new URL("crb-DKiiCnre.svg",import.meta.url).href,Gee=""+new URL("cru-DY9Gb136.svg",import.meta.url).href,zee="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20240%20300'%20width='240'%20height='300'%3e%3cdefs%3e%3cradialGradient%20id='lavis'%3e%3cstop%20offset='0'%20stop-color='%2316160f'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%2316160f'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3c/defs%3e%3cg%20stroke='%2316160f'%20stroke-width='1'%20stroke-linecap='round'%20opacity='0.6'%3e%3c/g%3e%3cg%20fill='%2316160f'%3e%3cpath%20d='M161.80,205.41%20Q161.80,205.41%20161.60,205.97%20Q161.40,206.53%20160.88,206.80%20Q160.36,207.08%20159.77,207.01%20Q159.18,206.93%20158.84,206.45%20Q158.50,205.97%20158.52,205.41%20Q158.55,204.85%20158.90,204.43%20Q159.25,204.00%20159.81,203.83%20Q160.37,203.67%20160.89,203.97%20Q161.41,204.27%20161.61,204.84Z'%20opacity='1.0'/%3e%3cpath%20d='M157.54,176.85%20Q157.54,176.85%20157.19,177.55%20Q156.84,178.25%20156.21,178.70%20Q155.58,179.15%20154.82,178.95%20Q154.07,178.76%20153.52,178.21%20Q152.96,177.65%20153.00,176.86%20Q153.04,176.07%20153.54,175.48%20Q154.04,174.88%20154.81,174.71%20Q155.58,174.53%20156.22,174.98%20Q156.86,175.43%20157.20,176.14Z'%20opacity='1.0'/%3e%3cpath%20d='M140.38,108.23%20Q140.38,108.23%20140.03,109.03%20Q139.67,109.84%20138.93,110.26%20Q138.19,110.68%20137.34,110.55%20Q136.49,110.41%20135.91,109.76%20Q135.33,109.11%20135.29,108.22%20Q135.26,107.32%20135.86,106.65%20Q136.45,105.98%20137.32,105.89%20Q138.18,105.81%20138.95,106.19%20Q139.73,106.57%20140.06,107.40Z'%20opacity='1.0'/%3e%3cpath%20d='M94.60,94.59%20Q94.60,94.59%2094.32,95.35%20Q94.04,96.11%2093.34,96.49%20Q92.64,96.87%2091.84,96.78%20Q91.03,96.68%2090.59,96.02%20Q90.14,95.36%2090.11,94.58%20Q90.09,93.81%2090.57,93.17%20Q91.05,92.53%2091.85,92.39%20Q92.65,92.24%2093.31,92.70%20Q93.96,93.15%2094.28,93.87Z'%20opacity='1.0'/%3e%3cpath%20d='M86.47,90.37%20Q86.47,90.37%2086.33,90.88%20Q86.20,91.39%2085.72,91.63%20Q85.24,91.87%2084.71,91.81%20Q84.18,91.74%2083.83,91.33%20Q83.48,90.91%2083.50,90.37%20Q83.51,89.84%2083.85,89.42%20Q84.19,89.01%2084.72,88.95%20Q85.24,88.88%2085.67,89.15%20Q86.10,89.42%2086.29,89.90Z'%20opacity='0.32'/%3e%3cpath%20d='M82.51,187.87%20Q82.51,187.87%2082.18,188.67%20Q81.84,189.47%2081.10,189.86%20Q80.36,190.25%2079.54,190.11%20Q78.73,189.96%2078.19,189.33%20Q77.65,188.70%2077.59,187.84%20Q77.53,186.99%2078.12,186.36%20Q78.71,185.74%2079.54,185.55%20Q80.38,185.36%2081.11,185.81%20Q81.84,186.27%2082.18,187.07Z'%20opacity='1.0'/%3e%3c/g%3e%3c/svg%3e",Vee=""+new URL("cyg-ByKORlFA.svg",import.meta.url).href,Jee="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20240%20300'%20width='240'%20height='300'%3e%3cdefs%3e%3cradialGradient%20id='lavis'%3e%3cstop%20offset='0'%20stop-color='%2316160f'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%2316160f'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3c/defs%3e%3cg%20stroke='%2316160f'%20stroke-width='1'%20stroke-linecap='round'%20opacity='0.6'%3e%3c/g%3e%3cg%20fill='%2316160f'%3e%3cpath%20d='M152.10,194.96%20Q152.10,194.96%20151.91,195.52%20Q151.72,196.08%20151.20,196.36%20Q150.68,196.63%20150.12,196.53%20Q149.55,196.42%20149.21,195.97%20Q148.88,195.51%20148.81,194.94%20Q148.73,194.36%20149.15,193.95%20Q149.57,193.54%20150.12,193.43%20Q150.68,193.33%20151.15,193.63%20Q151.62,193.93%20151.86,194.45Z'%20opacity='1.0'/%3e%3cpath%20d='M141.80,132.14%20Q141.80,132.14%20141.64,132.55%20Q141.48,132.96%20141.10,133.20%20Q140.73,133.45%20140.27,133.38%20Q139.82,133.30%20139.54,132.95%20Q139.25,132.59%20139.23,132.13%20Q139.22,131.67%20139.54,131.36%20Q139.86,131.04%20140.29,130.95%20Q140.72,130.86%20141.10,131.08%20Q141.48,131.31%20141.64,131.72Z'%20opacity='0.32'/%3e%3cpath%20d='M132.33,133.65%20Q132.33,133.65%20132.10,134.26%20Q131.87,134.88%20131.30,135.19%20Q130.73,135.50%20130.07,135.44%20Q129.40,135.38%20129.04,134.83%20Q128.67,134.28%20128.63,133.63%20Q128.60,132.99%20129.00,132.46%20Q129.41,131.93%20130.08,131.81%20Q130.75,131.69%20131.29,132.07%20Q131.83,132.45%20132.08,133.05Z'%20opacity='1.0'/%3e%3cpath%20d='M127.09,10.05%20Q127.09,10.05%20126.95,10.45%20Q126.81,10.85%20126.44,11.03%20Q126.07,11.21%20125.66,11.15%20Q125.26,11.09%20124.97,10.78%20Q124.69,10.48%20124.69,10.05%20Q124.70,9.63%20124.98,9.32%20Q125.27,9.02%20125.66,8.96%20Q126.06,8.90%20126.43,9.09%20Q126.79,9.27%20126.94,9.66Z'%20opacity='0.32'/%3e%3cpath%20d='M122.77,109.12%20Q122.77,109.12%20122.55,109.69%20Q122.34,110.25%20121.82,110.58%20Q121.30,110.91%20120.68,110.82%20Q120.06,110.73%20119.62,110.25%20Q119.18,109.78%20119.26,109.15%20Q119.33,108.52%20119.69,108.00%20Q120.05,107.49%20120.67,107.42%20Q121.30,107.36%20121.86,107.64%20Q122.41,107.93%20122.59,108.52Z'%20opacity='1.0'/%3e%3cpath%20d='M105.30,124.69%20Q105.30,124.69%20105.11,125.16%20Q104.92,125.62%20104.49,125.87%20Q104.06,126.11%20103.57,126.02%20Q103.09,125.94%20102.78,125.55%20Q102.48,125.17%20102.46,124.68%20Q102.45,124.19%20102.78,123.85%20Q103.12,123.50%20103.59,123.36%20Q104.07,123.21%20104.48,123.49%20Q104.90,123.77%20105.10,124.23Z'%20opacity='1.0'/%3e%3cpath%20d='M90.66,105.04%20Q90.66,105.04%2090.51,105.36%20Q90.37,105.67%2090.08,105.86%20Q89.79,106.05%2089.45,105.97%20Q89.11,105.90%2088.90,105.64%20Q88.68,105.38%2088.66,105.03%20Q88.63,104.68%2088.87,104.42%20Q89.10,104.16%2089.45,104.08%20Q89.79,104.00%2090.08,104.20%20Q90.37,104.40%2090.51,104.72Z'%20opacity='1.0'/%3e%3cpath%20d='M91.05,105.03%20Q91.05,105.03%2090.88,105.52%20Q90.71,106.00%2090.27,106.24%20Q89.82,106.48%2089.31,106.42%20Q88.80,106.35%2088.43,105.96%20Q88.06,105.58%2088.07,105.03%20Q88.07,104.49%2088.45,104.13%20Q88.83,103.76%2089.33,103.62%20Q89.84,103.47%2090.31,103.74%20Q90.78,104.01%2090.91,104.52Z'%20opacity='0.32'/%3e%3c/g%3e%3c/svg%3e",Wee=""+new URL("dra-LZKdBb7j.svg",import.meta.url).href,Hee=""+new URL("gem-zopQtAPN.svg",import.meta.url).href,Yee=""+new URL("her-BLqlKIsF.svg",import.meta.url).href,Xee=""+new URL("leo-DmMAJgJm.svg",import.meta.url).href,Kee="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20240%20300'%20width='240'%20height='300'%3e%3cdefs%3e%3cradialGradient%20id='lavis'%3e%3cstop%20offset='0'%20stop-color='%2316160f'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%2316160f'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3c/defs%3e%3ccircle%20cx='150.1'%20cy='114.3'%20r='13.1'%20fill='url(%23lavis)'/%3e%3cg%20stroke='%2316160f'%20stroke-width='1'%20stroke-linecap='round'%20opacity='0.6'%3e%3cline%20x1='129.8'%20y1='125.9'%20x2='130.4'%20y2='108.1'/%3e%3cline%20x1='134.5'%20y1='105.7'%20x2='143.8'%20y2='110.8'/%3e%3cline%20x1='144.4'%20y1='118.9'%20x2='133.4'%20y2='127.7'/%3e%3cline%20x1='125.3'%20y1='132.2'%20x2='108.0'%20y2='138.4'/%3e%3cline%20x1='102.4'%20y1='144.6'%20x2='91.1'%20y2='191.3'/%3e%3cline%20x1='94.9'%20y1='194.7'%20x2='110.2'%20y2='189.5'/%3e%3cline%20x1='116.4'%20y1='182.8'%20x2='128.5'%20y2='135.2'/%3e%3c/g%3e%3cg%20fill='%2316160f'%3e%3cpath%20d='M199.32,148.72%20Q199.32,148.72%20199.13,149.20%20Q198.94,149.68%20198.50,149.95%20Q198.06,150.22%20197.55,150.12%20Q197.05,150.01%20196.69,149.63%20Q196.33,149.25%20196.34,148.72%20Q196.35,148.19%20196.69,147.79%20Q197.02,147.38%20197.54,147.28%20Q198.06,147.19%20198.52,147.45%20Q198.98,147.72%20199.15,148.22Z'%20opacity='0.55'/%3e%3cpath%20d='M154.34,114.35%20Q154.34,114.35%20153.83,115.68%20Q153.31,117.01%20152.09,117.74%20Q150.87,118.48%20149.50,118.16%20Q148.13,117.85%20147.13,116.83%20Q146.13,115.81%20146.32,114.42%20Q146.50,113.02%20147.33,111.96%20Q148.16,110.90%20149.49,110.71%20Q150.82,110.53%20152.00,111.16%20Q153.19,111.80%20153.76,113.07Z'%20opacity='1.0'/%3e%3cpath%20d='M131.92,102.75%20Q131.92,102.75%20131.76,103.16%20Q131.59,103.58%20131.22,103.83%20Q130.84,104.08%20130.42,103.95%20Q129.99,103.82%20129.69,103.50%20Q129.40,103.19%20129.40,102.75%20Q129.39,102.31%20129.69,101.99%20Q129.99,101.67%20130.41,101.55%20Q130.84,101.42%20131.23,101.66%20Q131.62,101.89%20131.77,102.32Z'%20opacity='0.55'/%3e%3cpath%20d='M131.81,103.52%20Q131.81,103.52%20131.70,103.98%20Q131.59,104.43%20131.17,104.66%20Q130.75,104.89%20130.30,104.77%20Q129.86,104.64%20129.54,104.32%20Q129.22,103.99%20129.25,103.53%20Q129.27,103.07%20129.55,102.71%20Q129.83,102.35%20130.29,102.25%20Q130.75,102.14%20131.15,102.40%20Q131.54,102.66%20131.68,103.09Z'%20opacity='1.0'/%3e%3cpath%20d='M131.15,130.60%20Q131.15,130.60%20131.01,131.10%20Q130.87,131.60%20130.39,131.81%20Q129.92,132.02%20129.43,131.95%20Q128.94,131.87%20128.60,131.50%20Q128.25,131.12%20128.29,130.62%20Q128.33,130.11%20128.62,129.69%20Q128.90,129.27%20129.42,129.20%20Q129.93,129.12%20130.38,129.38%20Q130.83,129.63%20130.99,130.12Z'%20opacity='1.0'/%3e%3cpath%20d='M117.03,187.80%20Q117.03,187.80%20116.85,188.45%20Q116.66,189.10%20116.06,189.41%20Q115.45,189.72%20114.78,189.63%20Q114.10,189.54%20113.64,189.02%20Q113.17,188.50%20113.22,187.81%20Q113.26,187.12%20113.68,186.58%20Q114.10,186.04%20114.78,185.92%20Q115.46,185.80%20116.03,186.18%20Q116.60,186.55%20116.81,187.17Z'%20opacity='1.0'/%3e%3cpath%20d='M105.13,139.96%20Q105.13,139.96%20104.91,140.45%20Q104.69,140.94%20104.25,141.24%20Q103.81,141.53%20103.27,141.43%20Q102.74,141.32%20102.43,140.90%20Q102.12,140.48%20102.06,139.95%20Q102.01,139.41%20102.39,139.03%20Q102.77,138.64%20103.28,138.56%20Q103.79,138.49%20104.29,138.70%20Q104.78,138.91%20104.96,139.44Z'%20opacity='1.0'/%3e%3cpath%20d='M105.01,44.48%20Q105.01,44.48%20104.80,45.03%20Q104.59,45.58%20104.08,45.87%20Q103.57,46.15%20102.99,46.06%20Q102.41,45.97%20102.06,45.51%20Q101.70,45.05%20101.72,44.48%20Q101.73,43.92%20102.09,43.48%20Q102.44,43.05%20103.00,42.94%20Q103.56,42.82%20104.06,43.12%20Q104.55,43.41%20104.78,43.94Z'%20opacity='0.55'/%3e%3cpath%20d='M92.10,196.48%20Q92.10,196.48%2091.83,197.20%20Q91.57,197.92%2090.90,198.27%20Q90.23,198.61%2089.48,198.51%20Q88.74,198.41%2088.32,197.80%20Q87.90,197.19%2087.83,196.45%20Q87.76,195.71%2088.29,195.21%20Q88.83,194.70%2089.52,194.57%20Q90.21,194.45%2090.90,194.74%20Q91.58,195.03%2091.84,195.75Z'%20opacity='1.0'/%3e%3cpath%20d='M55.11,107.34%20Q55.11,107.34%2054.93,107.81%20Q54.76,108.28%2054.33,108.55%20Q53.90,108.81%2053.41,108.70%20Q52.92,108.59%2052.63,108.21%20Q52.33,107.82%2052.32,107.34%20Q52.31,106.86%2052.63,106.51%20Q52.96,106.16%2053.43,106.02%20Q53.90,105.88%2054.34,106.14%20Q54.78,106.39%2054.94,106.87Z'%20opacity='0.55'/%3e%3cpath%20d='M47.30,120.50%20Q47.30,120.50%2047.09,120.98%20Q46.89,121.46%2046.44,121.69%20Q45.99,121.92%2045.50,121.83%20Q45.02,121.74%2044.66,121.38%20Q44.31,121.02%2044.33,120.50%20Q44.35,119.99%2044.68,119.61%20Q45.00,119.23%2045.51,119.09%20Q46.01,118.96%2046.45,119.25%20Q46.89,119.53%2047.09,120.01Z'%20opacity='0.55'/%3e%3c/g%3e%3c/svg%3e",Zee=""+new URL("ori-rvMasorS.svg",import.meta.url).href,ete=""+new URL("peg-igrm_bNF.svg",import.meta.url).href,tte=""+new URL("per-C3XGuirF.svg",import.meta.url).href,nte=""+new URL("sco-BktlK3CB.svg",import.meta.url).href,ote=""+new URL("sgr-DvTFKHQh.svg",import.meta.url).href,rte=""+new URL("tau-DXkeZqsR.svg",import.meta.url).href,ste=""+new URL("uma-CazFfclM.svg",import.meta.url).href,ite="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20240%20300'%20width='240'%20height='300'%3e%3cdefs%3e%3cradialGradient%20id='lavis'%3e%3cstop%20offset='0'%20stop-color='%2316160f'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%2316160f'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3c/defs%3e%3cg%20stroke='%2316160f'%20stroke-width='1'%20stroke-linecap='round'%20opacity='0.6'%3e%3cline%20x1='109.1'%20y1='200.9'%20x2='91.9'%20y2='222.0'/%3e%3cline%20x1='92.6'%20y1='228.0'%20x2='142.1'%20y2='266.6'/%3e%3cline%20x1='148.9'%20y1='265.1'%20x2='162.1'%20y2='237.9'/%3e%3cline%20x1='159.7'%20y1='229.0'%20x2='116.0'%20y2='199.9'/%3e%3cline%20x1='109.5'%20y1='193.3'%20x2='79.2'%20y2='146.9'/%3e%3cline%20x1='76.5'%20y1='138.1'%20x2='75.4'%20y2='86.5'/%3e%3cline%20x1='76.2'%20y1='77.2'%20x2='84.2'%20y2='36.0'/%3e%3c/g%3e%3cg%20fill='%2316160f'%3e%3cpath%20d='M88.30,30.00%20Q88.30,30.00%2087.96,30.95%20Q87.61,31.89%2086.73,32.33%20Q85.85,32.77%2084.84,32.71%20Q83.83,32.65%2083.18,31.84%20Q82.52,31.03%2082.58,30.02%20Q82.64,29.01%2083.24,28.18%20Q83.83,27.35%2084.86,27.17%20Q85.89,26.98%2086.80,27.51%20Q87.70,28.04%2088.00,29.02Z'%20opacity='1.0'/%3e%3cpath%20d='M205.43,18.52%20Q205.43,18.52%20205.20,18.99%20Q204.96,19.45%20204.54,19.75%20Q204.12,20.05%20203.61,19.94%20Q203.09,19.82%20202.78,19.42%20Q202.47,19.02%20202.45,18.51%20Q202.44,18.00%20202.77,17.62%20Q203.11,17.24%20203.61,17.14%20Q204.11,17.05%20204.59,17.27%20Q205.08,17.49%20205.26,18.00Z'%20opacity='0.55'/%3e%3cpath%20d='M176.09,206.04%20Q176.09,206.04%20175.92,206.52%20Q175.75,207.01%20175.30,207.28%20Q174.86,207.55%20174.35,207.45%20Q173.84,207.34%20173.46,206.97%20Q173.08,206.59%20173.08,206.04%20Q173.07,205.49%20173.43,205.07%20Q173.79,204.65%20174.33,204.59%20Q174.86,204.52%20175.30,204.80%20Q175.73,205.08%20175.91,205.56Z'%20opacity='0.55'/%3e%3cpath%20d='M167.48,232.40%20Q167.48,232.40%20167.26,233.36%20Q167.03,234.32%20166.14,234.81%20Q165.26,235.30%20164.27,235.11%20Q163.29,234.92%20162.62,234.17%20Q161.95,233.42%20161.95,232.41%20Q161.96,231.39%20162.66,230.70%20Q163.36,230.01%20164.30,229.84%20Q165.23,229.67%20166.06,230.13%20Q166.90,230.60%20167.19,231.50Z'%20opacity='1.0'/%3e%3cpath%20d='M148.67,270.00%20Q148.67,270.00%20148.44,270.74%20Q148.22,271.49%20147.54,271.93%20Q146.86,272.36%20146.08,272.17%20Q145.30,271.98%20144.81,271.38%20Q144.32,270.77%20144.28,269.99%20Q144.25,269.20%20144.75,268.56%20Q145.24,267.92%20146.05,267.79%20Q146.86,267.66%20147.57,268.06%20Q148.29,268.46%20148.48,269.23Z'%20opacity='1.0'/%3e%3cpath%20d='M113.66,197.24%20Q113.66,197.24%20113.46,197.72%20Q113.25,198.21%20112.81,198.51%20Q112.37,198.80%20111.86,198.66%20Q111.35,198.52%20111.02,198.14%20Q110.68,197.75%20110.67,197.23%20Q110.66,196.71%20110.99,196.31%20Q111.33,195.90%20111.84,195.84%20Q112.35,195.78%20112.80,196.02%20Q113.25,196.27%20113.45,196.75Z'%20opacity='1.0'/%3e%3cpath%20d='M90.27,225.32%20Q90.27,225.32%2090.15,225.69%20Q90.03,226.05%2089.68,226.22%20Q89.34,226.38%2088.97,226.33%20Q88.60,226.28%2088.33,226.00%20Q88.06,225.72%2088.06,225.32%20Q88.06,224.92%2088.33,224.63%20Q88.59,224.35%2088.97,224.25%20Q89.35,224.16%2089.71,224.36%20Q90.06,224.56%2090.16,224.94Z'%20opacity='1.0'/%3e%3cpath%20d='M78.21,142.92%20Q78.21,142.92%2078.04,143.44%20Q77.87,143.97%2077.37,144.18%20Q76.87,144.40%2076.35,144.32%20Q75.84,144.25%2075.46,143.86%20Q75.09,143.47%2075.10,142.92%20Q75.11,142.37%2075.47,141.97%20Q75.83,141.57%2076.36,141.45%20Q76.89,141.32%2077.35,141.62%20Q77.81,141.91%2078.01,142.41Z'%20opacity='1.0'/%3e%3cpath%20d='M76.77,81.85%20Q76.77,81.85%2076.57,82.32%20Q76.37,82.79%2075.94,83.06%20Q75.52,83.33%2075.01,83.24%20Q74.51,83.15%2074.15,82.77%20Q73.80,82.38%2073.86,81.87%20Q73.91,81.37%2074.20,80.94%20Q74.49,80.52%2075.01,80.42%20Q75.53,80.31%2075.98,80.59%20Q76.44,80.86%2076.60,81.36Z'%20opacity='1.0'/%3e%3c/g%3e%3c/svg%3e",ate=""+new URL("aboussimbel-Cjs2nTzo.webp",import.meta.url).href,cte=""+new URL("alhambra-DKlWFD4W.webp",import.meta.url).href,lte=""+new URL("angkor-B1l-VI5J.webp",import.meta.url).href,ute=""+new URL("arc-BLNfLRON.webp",import.meta.url).href,fte=""+new URL("basile-Dyhn1CA_.webp",import.meta.url).href,dte=""+new URL("bigben-B9I549qq.webp",import.meta.url).href,hte=""+new URL("borobudur-BQYN-CC3.webp",import.meta.url).href,pte=""+new URL("brandebourg-C8uMcvi9.webp",import.meta.url).href,mte=""+new URL("carcassonne-DJ6uj4hQ.webp",import.meta.url).href,gte=""+new URL("chambord-Be6UBpMn.webp",import.meta.url).href,yte=""+new URL("chichen-Cit-ShW_.webp",import.meta.url).href,bte=""+new URL("citeinterdite-DDccBYJe.webp",import.meta.url).href,xte=""+new URL("colisee-Cj0ywylR.webp",import.meta.url).href,vte=""+new URL("djenne-C2SPUozS.webp",import.meta.url).href,Mte=""+new URL("eiffel-ptAevI2J.webp",import.meta.url).href,wte=""+new URL("gizeh-Ga-9tKHc.webp",import.meta.url).href,Ate=""+new URL("goldengate-CihkQTrD.webp",import.meta.url).href,Cte=""+new URL("himeji-DBnuCdeN.webp",import.meta.url).href,kte=""+new URL("liberte-B9K4n_dE.webp",import.meta.url).href,Lte=""+new URL("machupicchu-Bba6Msvj.webp",import.meta.url).href,Ete=""+new URL("moais-BSkKNjwm.webp",import.meta.url).href,Ste=""+new URL("msm-Div1tLdA.webp",import.meta.url).href,Pte=""+new URL("muraille-BzUBHmJs.webp",import.meta.url).href,Tte=""+new URL("neuschwanstein-Cu3hpKnM.webp",import.meta.url).href,Dte=""+new URL("notredame-D2-2wKhj.webp",import.meta.url).href,Bte=""+new URL("pantheon-DSOC_K8G.webp",import.meta.url).href,Rte=""+new URL("parthenon-Dv0m1V22.webp",import.meta.url).href,Fte=""+new URL("persepolis-C7rh2V7n.webp",import.meta.url).href,$te=""+new URL("petra-CFzRsHEU.webp",import.meta.url).href,Ite=""+new URL("pise-BUIyD4M8.webp",import.meta.url).href,qte=""+new URL("pontcharles-BSOAej-Z.webp",import.meta.url).href,_te=""+new URL("pontdugard-D2oLi5_T.webp",import.meta.url).href,Ote=""+new URL("potala-CvPwwRvy.webp",import.meta.url).href,Ute=""+new URL("sagrada-CbwPLxke.webp",import.meta.url).href,Nte=""+new URL("saintesophie-uKbXxWz2.webp",import.meta.url).href,Qte=""+new URL("shwedagon-GG2252Am.webp",import.meta.url).href,jte=""+new URL("stonehenge-Dl1GUpws.webp",import.meta.url).href,Gte=""+new URL("tajmahal-UArdbMLx.webp",import.meta.url).href,zte=""+new URL("templeduciel-BeD-EbWB.webp",import.meta.url).href,Vte=""+new URL("towerbridge-6-AfrxCJ.webp",import.meta.url).href,Jte=""+new URL("bach-BiERkv5b.webp",import.meta.url).href,Wte=""+new URL("balzac-jWhpUnQs.webp",import.meta.url).href,Hte=""+new URL("baudelaire-WbH9zdbb.webp",import.meta.url).href,Yte=""+new URL("beethoven-CldrHB_O.webp",import.meta.url).href,Xte=""+new URL("berlioz-CTVO4Gc6.webp",import.meta.url).href,Kte=""+new URL("bernhardt-B1CbyFEV.webp",import.meta.url).href,Zte=""+new URL("catherine2-DgOlQPzo.webp",import.meta.url).href,ene=""+new URL("chopin-CHGmOpj5.webp",import.meta.url).href,tne=""+new URL("curie-CqbfzyFn.webp",import.meta.url).href,nne=""+new URL("darwin-BHDgyJ1b.webp",import.meta.url).href,one=""+new URL("dumas-CMMQpfDs.webp",import.meta.url).href,rne=""+new URL("eiffel-BhkitgDO.webp",import.meta.url).href,sne=""+new URL("einstein-_klfukWw.webp",import.meta.url).href,ine=""+new URL("elisabeth1-B9-qQ75z.webp",import.meta.url).href,ane=""+new URL("freud-C11UYzIT.webp",import.meta.url).href,cne=""+new URL("galilee-dv5Prsq7.webp",import.meta.url).href,lne=""+new URL("hugo-YLY7wexV.webp",import.meta.url).href,une=""+new URL("lavoisier-BOH7hRDh.webp",import.meta.url).href,fne=""+new URL("lincoln-Cx_2RW-y.webp",import.meta.url).href,dne=""+new URL("liszt-CuJRzHGm.webp",import.meta.url).href,hne=""+new URL("louis14-DvazXuSf.webp",import.meta.url).href,pne=""+new URL("lovelace-SWNihFmS.webp",import.meta.url).href,mne=""+new URL("marie-antoinette-BGHzFSQL.webp",import.meta.url).href,gne=""+new URL("marx-D6t7VABQ.webp",import.meta.url).href,yne=""+new URL("mendeleiev-C8lU-BMD.webp",import.meta.url).href,bne=""+new URL("mozart-BzfDD6LT.webp",import.meta.url).href,xne=""+new URL("napoleon-B14sxytP.webp",import.meta.url).href,vne=""+new URL("newton-xZbeo0FV.webp",import.meta.url).href,Mne=""+new URL("nightingale-QXoxiRF_.webp",import.meta.url).href,wne=""+new URL("pasteur-Cr3K2WAI.webp",import.meta.url).href,Ane=""+new URL("rembrandt-aFDTmOkx.webp",import.meta.url).href,Cne=""+new URL("rousseau-BrqemSZ-.webp",import.meta.url).href,kne=""+new URL("sand-B3KsF6Zz.webp",import.meta.url).href,Lne=""+new URL("shakespeare-B8Bu8lOa.webp",import.meta.url).href,Ene=""+new URL("sissi-CikQOGvU.webp",import.meta.url).href,Sne=""+new URL("tesla-D_6N9xZf.webp",import.meta.url).href,Pne=""+new URL("tolstoi-D7KRyTJc.webp",import.meta.url).href,Tne=""+new URL("van-gogh-bS-yN5xk.webp",import.meta.url).href,Dne=""+new URL("verne-DQJthu2o.webp",import.meta.url).href,Bne=""+new URL("voltaire-DoXFVott.webp",import.meta.url).href,Rne=Object.assign({"../assets/constellations/and.svg":Iee,"../assets/constellations/aql.svg":qee,"../assets/constellations/aur.svg":_ee,"../assets/constellations/boo.svg":Oee,"../assets/constellations/cas.svg":Uee,"../assets/constellations/cep.svg":Nee,"../assets/constellations/cma.svg":Qee,"../assets/constellations/crb.svg":jee,"../assets/constellations/cru.svg":Gee,"../assets/constellations/crv.svg":zee,"../assets/constellations/cyg.svg":Vee,"../assets/constellations/del.svg":Jee,"../assets/constellations/dra.svg":Wee,"../assets/constellations/gem.svg":Hee,"../assets/constellations/her.svg":Yee,"../assets/constellations/leo.svg":Xee,"../assets/constellations/lyr.svg":Kee,"../assets/constellations/ori.svg":Zee,"../assets/constellations/peg.svg":ete,"../assets/constellations/per.svg":tte,"../assets/constellations/sco.svg":nte,"../assets/constellations/sgr.svg":ote,"../assets/constellations/tau.svg":rte,"../assets/constellations/uma.svg":ste,"../assets/constellations/umi.svg":ite,"../assets/monuments/aboussimbel.webp":ate,"../assets/monuments/alhambra.webp":cte,"../assets/monuments/angkor.webp":lte,"../assets/monuments/arc.webp":ute,"../assets/monuments/basile.webp":fte,"../assets/monuments/bigben.webp":dte,"../assets/monuments/borobudur.webp":hte,"../assets/monuments/brandebourg.webp":pte,"../assets/monuments/carcassonne.webp":mte,"../assets/monuments/chambord.webp":gte,"../assets/monuments/chichen.webp":yte,"../assets/monuments/citeinterdite.webp":bte,"../assets/monuments/colisee.webp":xte,"../assets/monuments/djenne.webp":vte,"../assets/monuments/eiffel.webp":Mte,"../assets/monuments/gizeh.webp":wte,"../assets/monuments/goldengate.webp":Ate,"../assets/monuments/himeji.webp":Cte,"../assets/monuments/liberte.webp":kte,"../assets/monuments/machupicchu.webp":Lte,"../assets/monuments/moais.webp":Ete,"../assets/monuments/msm.webp":Ste,"../assets/monuments/muraille.webp":Pte,"../assets/monuments/neuschwanstein.webp":Tte,"../assets/monuments/notredame.webp":Dte,"../assets/monuments/pantheon.webp":Bte,"../assets/monuments/parthenon.webp":Rte,"../assets/monuments/persepolis.webp":Fte,"../assets/monuments/petra.webp":$te,"../assets/monuments/pise.webp":Ite,"../assets/monuments/pontcharles.webp":qte,"../assets/monuments/pontdugard.webp":_te,"../assets/monuments/potala.webp":Ote,"../assets/monuments/sagrada.webp":Ute,"../assets/monuments/saintesophie.webp":Nte,"../assets/monuments/shwedagon.webp":Qte,"../assets/monuments/stonehenge.webp":jte,"../assets/monuments/tajmahal.webp":Gte,"../assets/monuments/templeduciel.webp":zte,"../assets/monuments/towerbridge.webp":Vte,"../assets/portraits/bach.webp":Jte,"../assets/portraits/balzac.webp":Wte,"../assets/portraits/baudelaire.webp":Hte,"../assets/portraits/beethoven.webp":Yte,"../assets/portraits/berlioz.webp":Xte,"../assets/portraits/bernhardt.webp":Kte,"../assets/portraits/catherine2.webp":Zte,"../assets/portraits/chopin.webp":ene,"../assets/portraits/curie.webp":tne,"../assets/portraits/darwin.webp":nne,"../assets/portraits/dumas.webp":one,"../assets/portraits/eiffel.webp":rne,"../assets/portraits/einstein.webp":sne,"../assets/portraits/elisabeth1.webp":ine,"../assets/portraits/freud.webp":ane,"../assets/portraits/galilee.webp":cne,"../assets/portraits/hugo.webp":lne,"../assets/portraits/lavoisier.webp":une,"../assets/portraits/lincoln.webp":fne,"../assets/portraits/liszt.webp":dne,"../assets/portraits/louis14.webp":hne,"../assets/portraits/lovelace.webp":pne,"../assets/portraits/marie-antoinette.webp":mne,"../assets/portraits/marx.webp":gne,"../assets/portraits/mendeleiev.webp":yne,"../assets/portraits/mozart.webp":bne,"../assets/portraits/napoleon.webp":xne,"../assets/portraits/newton.webp":vne,"../assets/portraits/nightingale.webp":Mne,"../assets/portraits/pasteur.webp":wne,"../assets/portraits/rembrandt.webp":Ane,"../assets/portraits/rousseau.webp":Cne,"../assets/portraits/sand.webp":kne,"../assets/portraits/shakespeare.webp":Lne,"../assets/portraits/sissi.webp":Ene,"../assets/portraits/tesla.webp":Sne,"../assets/portraits/tolstoi.webp":Pne,"../assets/portraits/van-gogh.webp":Tne,"../assets/portraits/verne.webp":Dne,"../assets/portraits/voltaire.webp":Bne}),Fne={portraits:{prefixe:"por-",dossier:"portraits"},monuments:{prefixe:"mon-",dossier:"monuments"},constellations:{prefixe:"cst-",dossier:"constellations"}},$ne=(()=>{const e={};for(const[t,n]of Object.entries(Rne)){const o=/assets\/([^/]+)\/([^/]+)\.(webp|svg)$/.exec(t);o&&(e[`${o[1]}/${o[2]}`]={src:n,cadre:o[3]==="webp"})}return e})();function Ine(e){const t=Fne[e.famille];return t?`${t.dossier}/${e.id.slice(t.prefixe.length)}`:null}function qne(e){const t=Ine(e);return t?$ne[t]??null:null}function _ne(e){return e==="monuments"?"Monument à reconnaître":e==="constellations"?"Constellation à reconnaître":"Portrait à reconnaître"}const J7=[{id:"sav-portee",famille:"savoirs",domaine:"Musique",niveau:1,question:"Combien de lignes compte la portée de la notation musicale moderne ?",bonne:"Cinq",fausses:["Quatre","Six","Sept"],explication:"La portée moderne a cinq lignes. Le chant grégorien, lui, s'écrit encore sur une portée de quatre."},{id:"sav-bechamel",famille:"savoirs",domaine:"Gastronomie",niveau:1,question:"Quelle sauce se prépare avec du lait lié par un roux blanc ?",bonne:"La béchamel",fausses:["Le velouté","La sauce espagnole","La hollandaise"],explication:"La béchamel est un roux blanc mouillé au lait. Le velouté se mouille d'un fond blanc, l'espagnole d'un fond brun."},{id:"sav-esperluette",famille:"savoirs",domaine:"Langue",niveau:2,question:"Quel signe appelle-t-on « esperluette » ?",bonne:"&",fausses:["@","§","#"],explication:"L'esperluette & se lit « et » ; on l'appelle aussi perluète ou « et commercial »."},{id:"sav-perihelie",famille:"savoirs",domaine:"Astronomie",niveau:3,question:"Comment appelle-t-on le point de l'orbite d'une planète le plus proche du Soleil ?",bonne:"Le périhélie",fausses:["L'aphélie","Le périgée","L'apogée"],explication:"Au périhélie, la planète est au plus près du Soleil, à l'aphélie au plus loin. Périgée et apogée se disent d'une orbite autour de la Terre."},{id:"sav-cogito",famille:"savoirs",domaine:"Philosophie",niveau:4,question:"Dans quel ouvrage, paru en 1637, Descartes écrit-il « Je pense, donc je suis » ?",bonne:"Discours de la méthode",fausses:["Méditations métaphysiques","Principes de la philosophie","Les Passions de l'âme"],explication:"La formule paraît en 1637 dans le Discours de la méthode, écrit en français ; les Méditations (1641) et les Principes (1644) viennent après."},{id:"sav-quinte",famille:"savoirs",domaine:"Musique",niveau:5,question:"Combien de demi-tons compte une quinte juste ?",bonne:"Sept",fausses:["Cinq","Six","Huit"],explication:"De do à sol, une quinte juste, on compte sept demi-tons ; la quarte juste en compte cinq."},{id:"nat-araignee",famille:"nature",domaine:"Zoologie",niveau:1,question:"Combien de pattes compte une araignée ?",bonne:"Huit",fausses:["Six","Dix","Douze"],explication:"L'araignée est un arachnide : elle a huit pattes, soit quatre paires. Les insectes n'en ont que six."},{id:"nat-cumulonimbus",famille:"nature",domaine:"Météorologie",niveau:2,question:"Quel nuage, souvent coiffé d'une enclume, donne les orages ?",bonne:"Le cumulonimbus",fausses:["Le cirrus","Le stratus","L'altocumulus"],explication:"Le cumulonimbus s'élève parfois jusqu'au sommet de la troposphère, où il s'étale en enclume ; c'est le nuage d'orage."},{id:"nat-levraut",famille:"nature",domaine:"Zoologie",niveau:2,question:"Comment appelle-t-on le petit du lièvre ?",bonne:"Le levraut",fausses:["Le lapereau","Le marcassin","L'ourson"],explication:"Le levraut est le petit du lièvre ; le lapereau celui du lapin, le marcassin celui du sanglier."},{id:"nat-granite",famille:"nature",domaine:"Géologie",niveau:3,question:"Laquelle de ces roches naît du refroidissement lent d'un magma en profondeur ?",bonne:"Le granite",fausses:["Le basalte","Le calcaire","Le marbre"],explication:"Le granite, roche plutonique, cristallise lentement en profondeur, d'où ses gros cristaux ; le basalte se fige vite en surface."},{id:"nat-akenes",famille:"nature",domaine:"Botanique",niveau:4,question:"Botaniquement, que sont les petits grains à la surface d'une fraise ?",bonne:"Des akènes",fausses:["Des sépales","Des étamines","Des stomates"],explication:"Chaque grain est un akène, le vrai fruit, qui renferme une graine ; la chair rouge est le réceptacle de la fleur, gonflé."},{id:"nat-champignons",famille:"nature",domaine:"Biologie",niveau:5,question:"Dans l'arbre du vivant, de quel groupe les vrais champignons sont-ils le plus proches ?",bonne:"Les animaux",fausses:["Les plantes","Les bactéries","Les algues vertes"],explication:"Les vrais champignons (eumycètes) sont, comme les animaux, des opisthocontes : ils sont plus proches des animaux que des plantes."},{id:"art-carats",famille:"arts",domaine:"Orfèvrerie",niveau:1,question:"Combien de carats titre l'or pur ?",bonne:"24",fausses:["18","22","32"],explication:"L'or pur fait 24 carats ; l'or à 18 carats en contient 18 parts sur 24, soit 750 millièmes."},{id:"art-kaolin",famille:"arts",domaine:"Céramique",niveau:2,question:"Quelle argile blanche est la base de la porcelaine dure ?",bonne:"Le kaolin",fausses:["La bentonite","La terre de Sienne","La marne"],explication:"Le kaolin, argile très blanche, forme le corps de la porcelaine dure, avec le feldspath (fondant) et le quartz."},{id:"art-empattements",famille:"arts",domaine:"Typographie",niveau:2,question:"En typographie, comment appelle-t-on les petits traits qui terminent les lettres de certaines polices ?",bonne:"Les empattements",fausses:["Les ligatures","Les approches","Les crénages"],explication:"Les empattements sont les petits traits qui terminent les lettres ; une police qui n'en a pas est dite « sans empattement »."},{id:"art-ame",famille:"arts",domaine:"Lutherie",niveau:3,question:"Quelle petite tige de bois, coincée dans le violon, relie la table au fond ?",bonne:"L'âme",fausses:["Le chevalet","La barre","Le sillet"],explication:"L'âme, tenue sans colle entre la table et le fond, transmet les vibrations ; la barre, collée sous la table, la renforce."},{id:"art-epicea",famille:"arts",domaine:"Lutherie",niveau:4,question:"Quel bois sert traditionnellement à la table d'harmonie du violon ?",bonne:"L'épicéa",fausses:["L'érable","L'ébène","Le buis"],explication:"La table est en épicéa ; le fond, les éclisses et le manche sont en érable, la touche en ébène."},{id:"art-nerfs",famille:"arts",domaine:"Reliure",niveau:5,question:"En reliure, comment appelle-t-on les cordelettes de couture qui forment des reliefs en travers du dos d'un livre ?",bonne:"Les nerfs",fausses:["Les tranchefiles","Les coiffes","Les mors"],explication:"Les nerfs sont les cordelettes ou lanières sur lesquelles on coud les cahiers ; ils saillent au dos. Les tranchefiles bordent le dos en tête et en queue."},{id:"met-tribord",famille:"metiers",domaine:"Marine",niveau:1,question:"Sur un navire, comment appelle-t-on le côté droit quand on regarde vers l'avant ?",bonne:"Tribord",fausses:["Bâbord","La poupe","La proue"],explication:"Tribord est à droite en regardant vers l'avant, bâbord à gauche. La proue est l'avant du navire, la poupe l'arrière."},{id:"met-parer",famille:"metiers",domaine:"Boucherie",niveau:2,question:"En boucherie, que fait-on quand on « pare » une pièce de viande ?",bonne:"On ôte nerfs et graisse",fausses:["On l'entoure de lard","On la pique de lardons","On la ficelle"],explication:"Parer, c'est ôter nerfs, graisse et peau en trop. L'entourer de lard, c'est la barder ; la piquer de lardons, la larder."},{id:"met-marcottage",famille:"metiers",domaine:"Jardinage",niveau:3,question:"Quelle technique fait s'enraciner une tige encore attachée à la plante mère ?",bonne:"Le marcottage",fausses:["Le bouturage","Le greffage","Le semis"],explication:"La marcotte n'est détachée qu'une fois enracinée ; la bouture, elle, est détachée avant de s'enraciner."},{id:"met-echappement",famille:"metiers",domaine:"Horlogerie",niveau:3,question:"Dans une montre mécanique, quel organe libère l'énergie du ressort par petites impulsions régulières ?",bonne:"L'échappement",fausses:["Le barillet","Le remontoir","La masse oscillante"],explication:"L'échappement libère le rouage pas à pas, au rythme du balancier ; le barillet, lui, contient le ressort."},{id:"met-mortaise",famille:"metiers",domaine:"Menuiserie",niveau:2,question:"Dans un assemblage à tenon et mortaise, quelle est la partie creusée ?",bonne:"La mortaise",fausses:["Le tenon","L'épaulement","L'arasement"],explication:"La mortaise est la cavité qui reçoit le tenon, la partie saillante de l'autre pièce."},{id:"met-panneresse",famille:"metiers",domaine:"Maçonnerie",niveau:4,question:"Dans un mur, comment appelle-t-on une pierre posée en long, qui montre sa longueur en façade ?",bonne:"Une panneresse",fausses:["Une boutisse","Un claveau","Une clé de voûte"],explication:"La panneresse montre sa longueur en façade ; la boutisse, posée en travers du mur, n'en montre que le bout."},{id:"met-tourbillon",famille:"metiers",domaine:"Horlogerie",niveau:5,question:"Quel dispositif horloger fait tourner échappement et balancier dans une cage pour compenser la pesanteur ?",bonne:"Le tourbillon",fausses:["Le quantième perpétuel","La répétition minutes","Le chronographe"],explication:"Breveté par Breguet en 1801, le tourbillon fait tourner échappement et balancier dans une cage, pour moyenner les écarts dus à la pesanteur."},{id:"reg-cavalier",famille:"regles",domaine:"Échecs",niveau:1,question:"Aux échecs, quelle pièce se déplace en L ?",bonne:"Le cavalier",fausses:["Le fou","La tour","La dame"],explication:"Le cavalier va de deux cases dans un sens puis d'une de côté ; il peut passer par-dessus les autres pièces."},{id:"reg-newton",famille:"regles",domaine:"Unités",niveau:2,question:"Quelle unité du Système international mesure une force ?",bonne:"Le newton",fausses:["Le joule","Le pascal","Le watt"],explication:"Le newton mesure une force ; le joule une énergie, le pascal une pression, le watt une puissance."},{id:"reg-gueules",famille:"regles",domaine:"Héraldique",niveau:3,question:"En héraldique, quelle couleur désigne le mot « gueules » ?",bonne:"Le rouge",fausses:["Le bleu","Le vert","Le noir"],explication:"Gueules est le rouge du blason ; l'azur est le bleu, le sinople le vert, le sable le noir."},{id:"reg-bissextile",famille:"regles",domaine:"Calendrier",niveau:3,question:"Dans le calendrier grégorien, une année séculaire comme 1900 n'est bissextile que si elle est divisible par…",bonne:"400",fausses:["100","200","300"],explication:"1900 n'était pas bissextile, 2000 l'était : une année séculaire ne l'est que si elle est divisible par 400."},{id:"reg-unites",famille:"regles",domaine:"Unités",niveau:4,question:"Combien d'unités de base compte le Système international d'unités ?",bonne:"Sept",fausses:["Cinq","Six","Neuf"],explication:"Mètre, kilogramme, seconde, ampère, kelvin, mole et candela : toutes les autres unités en dérivent."},{id:"reg-contrariete",famille:"regles",domaine:"Héraldique",niveau:5,question:"Sur un champ d'azur, quel émail la règle du blason interdit-elle pour une pièce ?",bonne:"Gueules",fausses:["Or","Argent","Hermine"],explication:"Pas de couleur sur couleur ni de métal sur métal : azur et gueules sont des couleurs ; or et argent, des métaux ; l'hermine, une fourrure."},{id:"sav-mercure",famille:"savoirs",domaine:"Astronomie",niveau:1,question:"Quelle planète est la plus proche du Soleil ?",bonne:"Mercure",fausses:["Vénus","Mars","La Terre"],explication:"Mercure est la première planète du Système solaire en partant du Soleil ; viennent ensuite Vénus, la Terre et Mars."},{id:"sav-alphabet",famille:"savoirs",domaine:"Langue",niveau:1,question:"Combien de lettres compte l'alphabet français ?",bonne:"26",fausses:["24","25","28"],explication:"L'alphabet français compte vingt-six lettres, de A à Z ; les lettres accentuées n'en font pas de nouvelles."},{id:"sav-colomb",famille:"savoirs",domaine:"Histoire",niveau:1,question:"En quelle année Christophe Colomb atteint-il l'Amérique pour la première fois ?",bonne:"1492",fausses:["1453","1515","1789"],explication:"Parti d'Espagne en août 1492, Christophe Colomb aborde une île des Bahamas le 12 octobre 1492."},{id:"sav-eiffel",famille:"savoirs",domaine:"Histoire",niveau:1,question:"Quel monument parisien a été construit pour l'Exposition universelle de 1889 ?",bonne:"La tour Eiffel",fausses:["L'Arc de triomphe","Le Sacré-Cœur","Le Panthéon"],explication:"La tour Eiffel a été élevée pour l'Exposition universelle de 1889, qui célébrait le centenaire de la Révolution."},{id:"sav-hexagone",famille:"savoirs",domaine:"Géométrie",niveau:1,question:"Combien de côtés compte un hexagone ?",bonne:"Six",fausses:["Cinq","Sept","Huit"],explication:"Un hexagone a six côtés et six angles ; le mot vient du grec hexagônos, « à six angles »."},{id:"nat-pacifique",famille:"nature",domaine:"Géographie",niveau:1,question:"Quel est le plus grand océan du monde ?",bonne:"L'océan Pacifique",fausses:["L'océan Atlantique","L'océan Indien","L'océan Arctique"],explication:"Le Pacifique est le plus vaste des océans : il couvre à lui seul près du tiers de la surface de la Terre."},{id:"nat-dauphin",famille:"nature",domaine:"Zoologie",niveau:1,question:"Lequel de ces animaux marins est un mammifère ?",bonne:"Le dauphin",fausses:["Le requin","Le saumon","La tortue de mer"],explication:"Le dauphin respire de l'air par des poumons et allaite ses petits : c'est un mammifère, comme la baleine."},{id:"nat-photosynthese",famille:"nature",domaine:"Botanique",niveau:1,question:"Quel gaz les plantes absorbent-elles pour faire la photosynthèse ?",bonne:"Le dioxyde de carbone",fausses:["L'oxygène","L'azote","L'hélium"],explication:"À la lumière, les plantes vertes absorbent le dioxyde de carbone de l'air et rejettent de l'oxygène."},{id:"nat-dents",famille:"nature",domaine:"Corps humain",niveau:1,question:"Combien de dents compte la dentition complète d'un adulte, dents de sagesse comprises ?",bonne:"32",fausses:["28","30","36"],explication:"L'adulte a trente-deux dents définitives, dont les quatre dents de sagesse ; l'enfant a vingt dents de lait."},{id:"nat-loire",famille:"nature",domaine:"Géographie",niveau:1,question:"Quel est le plus long fleuve de France ?",bonne:"La Loire",fausses:["La Seine","Le Rhône","La Garonne"],explication:"Avec environ 1 000 km, la Loire est le plus long fleuve de France ; elle se jette dans l'Atlantique."},{id:"art-joconde",famille:"arts",domaine:"Peinture",niveau:1,question:"Qui a peint La Joconde ?",bonne:"Léonard de Vinci",fausses:["Michel-Ange","Raphaël","Botticelli"],explication:"La Joconde est l'œuvre de Léonard de Vinci, au début du XVIe siècle ; elle est au musée du Louvre."},{id:"art-guitare",famille:"arts",domaine:"Musique",niveau:1,question:"Combien de cordes compte une guitare classique ?",bonne:"Six",fausses:["Quatre","Cinq","Sept"],explication:"La guitare classique a six cordes, aujourd'hui en nylon."},{id:"art-miserables",famille:"arts",domaine:"Littérature",niveau:1,question:"Qui a écrit Les Misérables ?",bonne:"Victor Hugo",fausses:["Émile Zola","Alexandre Dumas","Honoré de Balzac"],explication:"Les Misérables, roman de Victor Hugo, paraît en 1862 ; on y suit Jean Valjean, Cosette et Gavroche."},{id:"art-penseur",famille:"arts",domaine:"Sculpture",niveau:1,question:"Quel sculpteur a créé Le Penseur ?",bonne:"Auguste Rodin",fausses:["Camille Claudel","Aristide Maillol","Auguste Bartholdi"],explication:"Le Penseur est d'Auguste Rodin ; il a d'abord été conçu pour La Porte de l'Enfer."},{id:"art-beethoven",famille:"arts",domaine:"Musique",niveau:1,question:"Quel compositeur a écrit la musique de l'hymne européen ?",bonne:"Ludwig van Beethoven",fausses:["Wolfgang Amadeus Mozart","Jean-Sébastien Bach","Frédéric Chopin"],explication:"L'hymne européen reprend le prélude de l'« Ode à la joie », quatrième mouvement de la Neuvième Symphonie de Beethoven."},{id:"reg-football",famille:"regles",domaine:"Football",niveau:1,question:"Au football, combien de joueurs chaque équipe compte-t-elle au plus sur le terrain ?",bonne:"Onze",fausses:["Neuf","Dix","Douze"],explication:"Chaque équipe aligne au plus onze joueurs, dont un gardien de but."},{id:"reg-stop",famille:"regles",domaine:"Code de la route",niveau:1,question:"En France, quelle forme a le panneau « Stop » ?",bonne:"Un octogone",fausses:["Un triangle","Un cercle","Un losange"],explication:"Le panneau « Stop » est un octogone rouge portant le mot STOP en blanc : il impose l'arrêt."},{id:"reg-echiquier",famille:"regles",domaine:"Échecs",niveau:1,question:"Combien de cases compte un échiquier ?",bonne:"64",fausses:["49","81","100"],explication:"L'échiquier a huit rangées de huit cases, soit soixante-quatre cases, claires et foncées en alternance."},{id:"reg-kilogramme",famille:"regles",domaine:"Unités",niveau:1,question:"Combien de grammes compte un kilogramme ?",bonne:"1 000",fausses:["100","500","10 000"],explication:"Le préfixe kilo- multiplie par mille : un kilogramme vaut mille grammes."},{id:"reg-essai",famille:"regles",domaine:"Rugby",niveau:1,question:"Au rugby à XV, combien de points rapporte un essai ?",bonne:"Cinq",fausses:["Trois","Quatre","Six"],explication:"Un essai vaut cinq points, et la transformation qui peut le suivre en ajoute deux."},{id:"sav-or-2",famille:"savoirs",domaine:"Chimie",niveau:2,question:"Quel est le symbole chimique de l'or ?",bonne:"Au",fausses:["Or","Ag","Go"],explication:"Le symbole de l'or, Au, vient de son nom latin, aurum ; Ag est celui de l'argent."},{id:"sav-palindrome-2",famille:"savoirs",domaine:"Langue",niveau:2,question:"Comment appelle-t-on un mot qui se lit de la même façon dans les deux sens, comme « radar » ?",bonne:"Un palindrome",fausses:["Une anagramme","Un homonyme","Un oxymore"],explication:"Un palindrome se lit pareil de gauche à droite et de droite à gauche ; une anagramme, elle, mélange les lettres d'un autre mot."},{id:"sav-roi-soleil-2",famille:"savoirs",domaine:"Histoire",niveau:2,question:"Quel roi de France fut surnommé le Roi-Soleil ?",bonne:"Louis XIV",fausses:["Louis XIII","Louis XV","Henri IV"],explication:"Louis XIV, roi de France de 1643 à 1715, avait choisi le soleil pour emblème."},{id:"sav-pi-2",famille:"savoirs",domaine:"Mathématiques",niveau:2,question:"Quelle lettre grecque désigne le rapport de la circonférence d'un cercle à son diamètre ?",bonne:"π (pi)",fausses:["φ (phi)","Σ (sigma)","Ω (oméga)"],explication:"Le nombre π, environ 3,14, est le rapport constant de la circonférence d'un cercle à son diamètre."},{id:"sav-jupiter-2",famille:"savoirs",domaine:"Astronomie",niveau:2,question:"Quelle est la plus grande planète du Système solaire ?",bonne:"Jupiter",fausses:["Saturne","Neptune","Uranus"],explication:"Jupiter, géante gazeuse, est la plus grande et la plus massive des planètes du Système solaire."},{id:"nat-chrysalide-2",famille:"nature",domaine:"Zoologie",niveau:2,question:"Entre la chenille et l'adulte, comment appelle-t-on le stade immobile du papillon ?",bonne:"La chrysalide",fausses:["Le têtard","L'imago","L'asticot"],explication:"La chrysalide est la nymphe du papillon : la chenille s'y transforme en adulte, qu'on appelle l'imago."},{id:"nat-coeur-2",famille:"nature",domaine:"Corps humain",niveau:2,question:"Combien de cavités compte le cœur humain ?",bonne:"Quatre",fausses:["Deux","Trois","Six"],explication:"Le cœur compte deux oreillettes, en haut, et deux ventricules, en bas."},{id:"nat-chlorophylle-2",famille:"nature",domaine:"Botanique",niveau:2,question:"Quel pigment donne leur couleur verte aux feuilles des plantes ?",bonne:"La chlorophylle",fausses:["Le carotène","La mélanine","L'hémoglobine"],explication:"La chlorophylle, pigment vert des plantes, capte la lumière nécessaire à la photosynthèse."},{id:"nat-stalactite-2",famille:"nature",domaine:"Géologie",niveau:2,question:"Dans une grotte, comment appelle-t-on la concrétion qui pend du plafond ?",bonne:"La stalactite",fausses:["La stalagmite","La moraine","Le menhir"],explication:"La stalactite descend de la voûte ; la stalagmite, elle, s'élève du sol."},{id:"nat-ornithorynque-2",famille:"nature",domaine:"Zoologie",niveau:2,question:"Lequel de ces mammifères pond des œufs ?",bonne:"L'ornithorynque",fausses:["Le kangourou","Le koala","Le tatou"],explication:"L'ornithorynque est un monotrème : un mammifère qui pond des œufs, puis allaite ses petits."},{id:"art-corbeau-2",famille:"arts",domaine:"Littérature",niveau:2,question:"Qui a écrit le vers « Maître Corbeau, sur un arbre perché » ?",bonne:"Jean de La Fontaine",fausses:["Charles Perrault","Molière","Pierre Corneille"],explication:"Ce vers ouvre « Le Corbeau et le Renard », la deuxième fable du premier livre des Fables de La Fontaine (1668)."},{id:"art-monet-2",famille:"arts",domaine:"Peinture",niveau:2,question:"Quel peintre a signé Impression, soleil levant, le tableau qui a donné son nom à l'impressionnisme ?",bonne:"Claude Monet",fausses:["Édouard Manet","Paul Cézanne","Edgar Degas"],explication:"Exposé en 1874, le tableau de Claude Monet inspira au critique Louis Leroy, par moquerie, le nom du mouvement."},{id:"art-saxophone-2",famille:"arts",domaine:"Musique",niveau:2,question:"Lequel de ces instruments, pourtant en métal, est classé parmi les bois ?",bonne:"Le saxophone",fausses:["La trompette","Le trombone","Le tuba"],explication:"Le saxophone, inventé par Adolphe Sax, produit le son par une anche, comme la clarinette : c'est un bois."},{id:"art-gothique-2",famille:"arts",domaine:"Architecture",niveau:2,question:"De quel style architectural relève la cathédrale Notre-Dame de Paris ?",bonne:"Gothique",fausses:["Roman","Baroque","Classique"],explication:"Bâtie sur l'île de la Cité, Notre-Dame de Paris est un chef-d'œuvre de l'art gothique."},{id:"reg-tennis-2",famille:"regles",domaine:"Sport",niveau:2,question:"Au tennis, dans un jeu, on compte les points 15, 30, puis…",bonne:"40",fausses:["35","45","50"],explication:"Dans un jeu, le premier point vaut 15, le deuxième 30 et le troisième 40."},{id:"reg-romain-2",famille:"regles",domaine:"Numération",niveau:2,question:"En chiffres romains, que vaut la lettre M ?",bonne:"1 000",fausses:["100","500","5 000"],explication:"En numération romaine, M vaut mille, D cinq cents et C cent."},{id:"reg-octet-2",famille:"regles",domaine:"Informatique",niveau:2,question:"Combien de bits compte un octet ?",bonne:"Huit",fausses:["Quatre","Dix","Seize"],explication:"Un octet est un groupe de huit bits."},{id:"reg-sos-2",famille:"regles",domaine:"Signaux",niveau:2,question:"En morse, quel signal de détresse s'écrit trois points, trois traits, trois points ?",bonne:"SOS",fausses:["Mayday","CQD","Pan-pan"],explication:"En morse, S s'écrit trois points et O trois traits ; SOS s'émet d'un seul tenant : ··· – – – ···."},{id:"sav-nantes-3",famille:"savoirs",domaine:"Histoire",niveau:3,question:"Quel roi de France a signé l'édit de Nantes en 1598 ?",bonne:"Henri IV",fausses:["Henri III","Louis XIII","Louis XIV"],explication:"Par l'édit de Nantes, Henri IV accorde aux protestants la liberté de culte, sous conditions. Louis XIV le révoque en 1685."},{id:"sav-potassium-3",famille:"savoirs",domaine:"Chimie",niveau:3,question:"Quel élément chimique a pour symbole K ?",bonne:"Le potassium",fausses:["Le krypton","Le calcium","Le phosphore"],explication:"Le symbole K vient de kalium, nom latin du potassium. Le krypton s'écrit Kr, le calcium Ca, le phosphore P."},{id:"sav-hyperbole-3",famille:"savoirs",domaine:"Langue",niveau:3,question:"Quelle figure de style exagère pour frapper l'esprit, comme « mourir de rire » ?",bonne:"L'hyperbole",fausses:["La litote","L'euphémisme","La métonymie"],explication:"L'hyperbole grossit l'expression. La litote et l'euphémisme, au contraire, disent moins pour suggérer davantage ou adoucir."},{id:"sav-hypotenuse-3",famille:"savoirs",domaine:"Géométrie",niveau:3,question:"Dans un triangle rectangle, comment appelle-t-on le côté opposé à l'angle droit ?",bonne:"L'hypoténuse",fausses:["La médiane","La bissectrice","La hauteur"],explication:"L'hypoténuse est le côté opposé à l'angle droit ; c'est le plus long des trois côtés."},{id:"sav-titan-3",famille:"savoirs",domaine:"Astronomie",niveau:3,question:"Autour de quelle planète tourne Titan ?",bonne:"Saturne",fausses:["Jupiter","Uranus","Neptune"],explication:"Titan est le plus grand satellite de Saturne. Ganymède est celui de Jupiter, Triton celui de Neptune."},{id:"nat-bile-3",famille:"nature",domaine:"Corps humain",niveau:3,question:"Quel organe produit la bile ?",bonne:"Le foie",fausses:["La vésicule biliaire","Le pancréas","L'estomac"],explication:"La bile est fabriquée par le foie ; la vésicule biliaire la stocke entre les repas."},{id:"nat-pieuvre-3",famille:"nature",domaine:"Zoologie",niveau:3,question:"Combien de cœurs possède une pieuvre ?",bonne:"Trois",fausses:["Un","Deux","Huit"],explication:"La pieuvre a trois cœurs : deux poussent le sang dans les branchies, le troisième l'envoie dans le reste du corps."},{id:"nat-etamine-3",famille:"nature",domaine:"Botanique",niveau:3,question:"Quelle partie de la fleur produit le pollen ?",bonne:"L'étamine",fausses:["Le pistil","Le sépale","Le pétale"],explication:"Le pollen se forme dans l'anthère, au sommet de l'étamine, l'organe mâle de la fleur. Le pistil en est l'organe femelle."},{id:"nat-ozone-3",famille:"nature",domaine:"Météorologie",niveau:3,question:"Dans quelle couche de l'atmosphère se trouve l'essentiel de l'ozone ?",bonne:"La stratosphère",fausses:["La troposphère","La mésosphère","La thermosphère"],explication:"Environ 90 % de l'ozone atmosphérique se trouve dans la stratosphère : c'est la couche d'ozone."},{id:"nat-salamandre-3",famille:"nature",domaine:"Zoologie",niveau:3,question:"Lequel de ces animaux est un amphibien ?",bonne:"La salamandre",fausses:["L'orvet","Le gecko","Le lézard vert"],explication:"La salamandre est un amphibien. L'orvet, malgré son allure de serpent, est un lézard sans pattes."},{id:"art-baudelaire-3",famille:"arts",domaine:"Littérature",niveau:3,question:"Quel poète a écrit Les Fleurs du mal ?",bonne:"Charles Baudelaire",fausses:["Paul Verlaine","Arthur Rimbaud","Stéphane Mallarmé"],explication:"Les Fleurs du mal paraissent en 1857 et valent à Baudelaire une condamnation pour outrage à la morale publique."},{id:"art-meduse-3",famille:"arts",domaine:"Peinture",niveau:3,question:"Quel peintre a réalisé Le Radeau de La Méduse ?",bonne:"Théodore Géricault",fausses:["Eugène Delacroix","Jacques-Louis David","Gustave Courbet"],explication:"Exposé au Salon de 1819, le tableau de Géricault montre les naufragés de la frégate La Méduse. Il est au Louvre."},{id:"art-sacre-3",famille:"arts",domaine:"Musique",niveau:3,question:"Quel compositeur a écrit Le Sacre du printemps, créé à Paris en 1913 ?",bonne:"Igor Stravinsky",fausses:["Claude Debussy","Maurice Ravel","Sergueï Prokofiev"],explication:"Créé au théâtre des Champs-Élysées le 29 mai 1913, le ballet de Stravinsky fait scandale le soir de sa première."},{id:"art-transept-3",famille:"arts",domaine:"Architecture",niveau:3,question:"Dans une église, comment appelle-t-on le vaisseau transversal qui forme les bras de la croix ?",bonne:"Le transept",fausses:["L'abside","Le chœur","Le narthex"],explication:"Le transept sépare la nef du chœur et donne à l'église son plan en croix."},{id:"art-unites-3",famille:"arts",domaine:"Théâtre",niveau:3,question:"Quelle règle du théâtre classique veut une seule action, en un seul lieu, en une seule journée ?",bonne:"La règle des trois unités",fausses:["La bienséance","La vraisemblance","La catharsis"],explication:"Unité d'action, de lieu et de temps : Boileau la résume par « Qu'en un lieu, qu'en un jour, un seul fait accompli »."},{id:"reg-birdie-3",famille:"regles",domaine:"Golf",niveau:3,question:"Au golf, comment appelle-t-on un trou joué en un coup de moins que le par ?",bonne:"Un birdie",fausses:["Un bogey","Un eagle","Un albatros"],explication:"Un birdie, c'est un coup sous le par ; un eagle, deux ; un albatros, trois. Un bogey est un coup au-dessus."},{id:"reg-mega-3",famille:"regles",domaine:"Unités",niveau:3,question:"Quel préfixe du Système international multiplie une unité par un million ?",bonne:"Méga",fausses:["Giga","Kilo","Téra"],explication:"Méga (M) vaut 10⁶. Kilo vaut mille, giga un milliard, téra mille milliards."},{id:"reg-dames-3",famille:"regles",domaine:"Jeux",niveau:3,question:"Aux dames internationales, combien de cases compte le damier ?",bonne:"100",fausses:["81","96","121"],explication:"Le damier international compte cent cases, cinquante claires et cinquante foncées ; chaque joueur y a vingt pions."},{id:"reg-roque-3",famille:"regles",domaine:"Échecs",niveau:3,question:"Aux échecs, quel coup déplace à la fois le roi et une tour ?",bonne:"Le roque",fausses:["Le pat","La prise en passant","La promotion"],explication:"Au roque, le roi se déplace de deux cases vers une tour, puis cette tour passe de l'autre côté du roi."},{id:"sav-villers-cotterets-4",famille:"savoirs",domaine:"Histoire",niveau:4,question:"Quelle ordonnance de François Ier, en 1539, impose le français dans les actes de justice et les actes notariés ?",bonne:"L'ordonnance de Villers-Cotterêts",fausses:["L'édit de Nantes","L'édit de Fontainebleau","Le concordat de Bologne"],explication:"Promulguée par François Ier en 1539, l'ordonnance de Villers-Cotterêts impose l'usage du français dans les actes judiciaires et notariés."},{id:"sav-westphalie-4",famille:"savoirs",domaine:"Histoire",niveau:4,question:"Quels traités, signés en 1648, mettent fin à la guerre de Trente Ans ?",bonne:"Les traités de Westphalie",fausses:["Le traité d'Utrecht","Le traité de Ryswick","Le traité de Vervins"],explication:"Les traités de Westphalie, conclus à Münster et à Osnabrück en 1648, mettent fin, dans l'espace germanique, à la guerre de Trente Ans, commencée en 1618."},{id:"sav-kepler-4",famille:"savoirs",domaine:"Astronomie",niveau:4,question:"Quel astronome a énoncé les trois lois du mouvement des planètes autour du Soleil ?",bonne:"Johannes Kepler",fausses:["Galilée","Nicolas Copernic","Tycho Brahe"],explication:"Kepler a tiré ses trois lois des observations de Tycho Brahe : les planètes décrivent des ellipses dont le Soleil occupe un foyer."},{id:"sav-tungstene-4",famille:"savoirs",domaine:"Chimie",niveau:4,question:"Quel est le symbole chimique du tungstène ?",bonne:"W",fausses:["Ti","Ta","Tg"],explication:"Le tungstène a pour symbole W, de son autre nom, wolfram. Ti est le symbole du titane, Ta celui du tantale."},{id:"sav-fortiori-4",famille:"savoirs",domaine:"Langue",niveau:4,question:"Que signifie la locution latine « a fortiori » ?",bonne:"À plus forte raison",fausses:["Après coup","Avant toute expérience","Par la force"],explication:"« A fortiori » veut dire « à plus forte raison ». « Après coup » se dit « a posteriori »."},{id:"sav-icosaedre-4",famille:"savoirs",domaine:"Mathématiques",niveau:4,question:"Combien de faces compte un icosaèdre ?",bonne:"20",fausses:["8","12","24"],explication:"Un icosaèdre est un polyèdre à vingt faces ; l'icosaèdre régulier a vingt faces triangulaires."},{id:"nat-hypophyse-4",famille:"nature",domaine:"Anatomie",niveau:4,question:"Quelle petite glande, logée à la base du cerveau, commande de nombreuses autres glandes endocrines ?",bonne:"L'hypophyse",fausses:["La thyroïde","L'épiphyse","La glande surrénale"],explication:"L'hypophyse règle par ses hormones l'activité de la thyroïde, de la corticosurrénale et des glandes sexuelles."},{id:"nat-talc-4",famille:"nature",domaine:"Minéralogie",niveau:4,question:"Quel minéral, le plus tendre, occupe le premier rang de l'échelle de dureté de Mohs ?",bonne:"Le talc",fausses:["Le gypse","La calcite","Le quartz"],explication:"L'échelle de Mohs va du talc (1) au diamant (10) ; le gypse est 2, la calcite 3, le quartz 7."},{id:"nat-ovaire-4",famille:"nature",domaine:"Botanique",niveau:4,question:"Au sens botanique, quelle partie de la fleur devient le fruit après la fécondation ?",bonne:"L'ovaire",fausses:["Le stigmate","Le sépale","Le pétale"],explication:"Après la fécondation, l'ovaire se transforme en fruit et les ovules qu'il contient en graines."},{id:"nat-caillette-4",famille:"nature",domaine:"Zoologie",niveau:4,question:"Chez les ruminants, quelle poche de l'estomac sécrète le suc gastrique ?",bonne:"La caillette",fausses:["La panse","Le bonnet","Le feuillet"],explication:"L'estomac des ruminants a quatre poches ; la caillette, la dernière, est l'estomac proprement dit : elle sécrète le suc gastrique."},{id:"nat-faine-4",famille:"nature",domaine:"Botanique",niveau:4,question:"Quel arbre donne les faines ?",bonne:"Le hêtre",fausses:["Le châtaignier","Le charme","Le noisetier"],explication:"La faine est le fruit du hêtre."},{id:"art-stendhal-4",famille:"arts",domaine:"Littérature",niveau:4,question:"Quel était le vrai nom de l'écrivain Stendhal ?",bonne:"Henri Beyle",fausses:["François-Marie Arouet","Aurore Dupin","Jean-Baptiste Poquelin"],explication:"Stendhal est le pseudonyme d'Henri Beyle. Arouet est Voltaire, Aurore Dupin George Sand, Poquelin Molière."},{id:"art-harpagon-4",famille:"arts",domaine:"Théâtre",niveau:4,question:"Dans quelle comédie de Molière Harpagon est-il le personnage principal ?",bonne:"L'Avare",fausses:["Le Misanthrope","Tartuffe","Le Bourgeois gentilhomme"],explication:"Harpagon est l'avare de la comédie de Molière, créée en 1668."},{id:"art-carmen-4",famille:"arts",domaine:"Musique",niveau:4,question:"Quel compositeur a écrit l'opéra Carmen ?",bonne:"Georges Bizet",fausses:["Charles Gounod","Jules Massenet","Giuseppe Verdi"],explication:"Carmen, opéra de Georges Bizet, a été créé à l'Opéra-Comique en 1875."},{id:"art-pei-4",famille:"arts",domaine:"Architecture",niveau:4,question:"Quel architecte a conçu la pyramide du Louvre ?",bonne:"Ieoh Ming Pei",fausses:["Jean Nouvel","Renzo Piano","Frank Gehry"],explication:"La pyramide du Louvre, inaugurée en 1989, est l'œuvre de l'architecte Ieoh Ming Pei."},{id:"art-fresque-4",famille:"arts",domaine:"Peinture",niveau:4,question:"Quelle technique de peinture murale se pratique sur un enduit encore frais ?",bonne:"La fresque",fausses:["La détrempe","La gouache","L'encaustique"],explication:"La fresque se peint sur un enduit frais : les pigments, délayés à l'eau, font corps avec lui en séchant."},{id:"reg-penalty-4",famille:"regles",domaine:"Football",niveau:4,question:"Au football à onze, à quelle distance du but se trouve le point de réparation ?",bonne:"11 mètres",fausses:["12 mètres","13 mètres","16 mètres"],explication:"Le point de réparation est à 11 mètres du milieu de la ligne de but, à égale distance des poteaux."},{id:"reg-en-passant-4",famille:"regles",domaine:"Échecs",niveau:4,question:"Aux échecs, qui seul peut être pris « en passant » ?",bonne:"Le pion",fausses:["Le cavalier","Le fou","La tour"],explication:"Seul un pion qui vient d'avancer de deux cases peut être pris en passant, par un pion adverse voisin, au coup suivant seulement, comme s'il n'avait avancé que d'une case."},{id:"reg-participe-4",famille:"regles",domaine:"Grammaire",niveau:4,question:"Avec l'auxiliaire « avoir », avec quoi le participe passé s'accorde-t-il ?",bonne:"Le complément d'objet direct placé avant",fausses:["Le sujet","Le complément d'objet direct placé après","Le complément d'objet indirect"],explication:"Avec « avoir », le participe passé s'accorde avec le complément d'objet direct quand celui-ci le précède : « les fleurs que j'ai cueillies »."},{id:"reg-mille-marin-4",famille:"regles",domaine:"Mesures",niveau:4,question:"Combien de mètres mesure un mille marin ?",bonne:"1 852",fausses:["1 500","1 609","2 000"],explication:"Le mille marin vaut 1 852 mètres ; un nœud, c'est un mille marin par heure."},{id:"reg-volley-4",famille:"regles",domaine:"Volley-ball",niveau:4,question:"Au volley-ball en salle, combien de touches une équipe a-t-elle au plus pour renvoyer le ballon, contre non compté ?",bonne:"Trois",fausses:["Deux","Quatre","Cinq"],explication:"Chaque équipe dispose de trois touches pour renvoyer le ballon, en plus du contact du contre."},{id:"sav-hapax-5",famille:"savoirs",domaine:"Langue",niveau:5,question:"Comment appelle-t-on un mot ou un emploi qui n'apparaît qu'une seule fois dans un corpus ?",bonne:"Un hapax",fausses:["Un néologisme","Un archaïsme","Un barbarisme"],explication:"Un hapax est un mot ou une forme dont on ne connaît qu'une seule occurrence dans un corpus donné."},{id:"sav-bouvines-5",famille:"savoirs",domaine:"Histoire",niveau:5,question:"En quelle année Philippe Auguste remporte-t-il la bataille de Bouvines ?",bonne:"1214",fausses:["1187","1302","1356"],explication:"Le 27 juillet 1214, à Bouvines, Philippe Auguste bat l'empereur Otton IV et ses alliés."},{id:"sav-verdun-5",famille:"savoirs",domaine:"Histoire",niveau:5,question:"Quel traité, en 843, partage l'empire carolingien entre les trois petits-fils de Charlemagne ?",bonne:"Le traité de Verdun",fausses:["Le traité de Troyes","Le traité d'Aix-la-Chapelle","Le traité de Saint-Clair-sur-Epte"],explication:"En 843, le traité de Verdun partage l'empire entre Lothaire, Louis le Germanique et Charles le Chauve."},{id:"sav-litote-5",famille:"savoirs",domaine:"Langue",niveau:5,question:"Quelle figure dit moins pour faire entendre plus, comme « Va, je ne te hais point » ?",bonne:"La litote",fausses:["L'hyperbole","L'anaphore","La métonymie"],explication:"La litote atténue l'expression pour en dire davantage : dans Le Cid, Chimène fait ainsi entendre à Rodrigue qu'elle l'aime."},{id:"sav-euclide-5",famille:"savoirs",domaine:"Mathématiques",niveau:5,question:"Quel mathématicien grec a donné son nom à l'algorithme qui calcule le plus grand commun diviseur de deux nombres ?",bonne:"Euclide",fausses:["Pythagore","Archimède","Thalès"],explication:"L'algorithme d'Euclide permet de trouver le plus grand commun diviseur (PGCD) de deux nombres entiers."},{id:"sav-avogadro-5",famille:"savoirs",domaine:"Physique",niveau:5,question:"Le nombre d'entités élémentaires contenues dans une mole porte le nom de quel savant ?",bonne:"Avogadro",fausses:["Boltzmann","Faraday","Planck"],explication:"Une mole contient exactement 6,022 140 76 × 10²³ entités élémentaires : c'est le nombre d'Avogadro."},{id:"nat-dioique-5",famille:"nature",domaine:"Botanique",niveau:5,question:"Comment dit-on d'une espèce végétale dont les fleurs mâles et les fleurs femelles poussent sur des pieds différents ?",bonne:"Dioïque",fausses:["Monoïque","Hermaphrodite","Épiphyte"],explication:"Une espèce dioïque porte ses fleurs mâles et ses fleurs femelles sur des pieds distincts ; chez une espèce monoïque, elles sont sur le même pied."},{id:"nat-marbre-5",famille:"nature",domaine:"Géologie",niveau:5,question:"Quelle roche métamorphique naît de la transformation d'un calcaire ?",bonne:"Le marbre",fausses:["L'ardoise","Le gneiss","Le quartzite"],explication:"Le marbre est un calcaire (ou une dolomie) transformé par le métamorphisme ; le quartzite, lui, résulte du métamorphisme des grès."},{id:"nat-holometabole-5",famille:"nature",domaine:"Entomologie",niveau:5,question:"Comment dit-on d'un insecte à métamorphose complète, comme le papillon ?",bonne:"Holométabole",fausses:["Hémimétabole","Amétabole","Ovovivipare"],explication:"Chez l'insecte holométabole, la métamorphose est complète : œuf, larve, nymphe, adulte, et l'adulte est tout différent de la larve."},{id:"nat-moho-5",famille:"nature",domaine:"Géologie",niveau:5,question:"Comment appelle-t-on la limite entre la croûte terrestre et le manteau ?",bonne:"La discontinuité de Mohorovičić",fausses:["La discontinuité de Gutenberg","La discontinuité de Lehmann","La zone de Benioff"],explication:"La discontinuité de Mohorovičić, ou Moho, sépare la croûte du manteau ; celle de Gutenberg sépare le manteau du noyau."},{id:"nat-hematie-5",famille:"nature",domaine:"Biologie",niveau:5,question:"Chez l'être humain, lesquelles de ces cellules du sang n'ont plus de noyau une fois mûres ?",bonne:"Les globules rouges",fausses:["Les lymphocytes","Les monocytes","Les granulocytes"],explication:"Les globules rouges, ou hématies, perdent leur noyau en mûrissant ; les globules blancs (lymphocytes, monocytes, granulocytes) en ont un."},{id:"art-outremer-5",famille:"arts",domaine:"Peinture",niveau:5,question:"Quel pigment bleu les peintres anciens tiraient-ils du lapis-lazuli ?",bonne:"L'outremer",fausses:["Le bleu de Prusse","Le smalt","Le bleu de cobalt"],explication:"L'outremer naturel est extrait du lapis-lazuli ; le smalt est un verre coloré au cobalt, le bleu de Prusse un pigment de synthèse."},{id:"art-tragiques-5",famille:"arts",domaine:"Littérature",niveau:5,question:"Quel poète a écrit Les Tragiques, épopée des guerres de Religion ?",bonne:"Agrippa d'Aubigné",fausses:["Pierre de Ronsard","Joachim du Bellay","François de Malherbe"],explication:"Agrippa d'Aubigné, protestant, compose Les Tragiques sur les guerres de Religion ; l'œuvre paraît en 1616."},{id:"art-carpeaux-5",famille:"arts",domaine:"Sculpture",niveau:5,question:"Quel sculpteur a réalisé La Danse pour la façade de l'Opéra Garnier ?",bonne:"Jean-Baptiste Carpeaux",fausses:["Auguste Rodin","François Rude","Auguste Bartholdi"],explication:"Carpeaux sculpte La Danse pour la façade de l'Opéra de Charles Garnier ; l'original est aujourd'hui au musée d'Orsay."},{id:"art-corinthien-5",famille:"arts",domaine:"Architecture",niveau:5,question:"Quel ordre d'architecture antique se reconnaît à son chapiteau orné de feuilles d'acanthe ?",bonne:"Le corinthien",fausses:["Le dorique","L'ionique","Le toscan"],explication:"Le chapiteau corinthien est orné de feuilles d'acanthe ; celui du dorique est nu."},{id:"art-developpement-5",famille:"arts",domaine:"Musique",niveau:5,question:"Dans la forme sonate classique, comment appelle-t-on la partie centrale où les thèmes exposés sont travaillés et transformés ?",bonne:"Le développement",fausses:["L'exposition","La réexposition","La coda"],explication:"La forme sonate enchaîne l'exposition des thèmes, leur développement, puis la réexposition."},{id:"reg-cinquante-5",famille:"regles",domaine:"Échecs",niveau:5,question:"Aux échecs, après combien de coups de chaque camp sans prise ni mouvement de pion un joueur peut-il réclamer la nulle ?",bonne:"50",fausses:["25","30","40"],explication:"Selon les règles de la FIDE, la nulle peut être réclamée quand les cinquante derniers coups de chaque joueur se sont joués sans prise ni mouvement de pion."},{id:"reg-kilo-5",famille:"regles",domaine:"Radiocommunications",niveau:5,question:"Dans l'alphabet d'épellation radio international (OTAN, OACI), quel mot désigne la lettre K ?",bonne:"Kilo",fausses:["King","Kappa","Kansas"],explication:"L'alphabet d'épellation de l'OACI et de l'OTAN épelle K « Kilo », comme A « Alfa » et B « Bravo »."},{id:"reg-chelem-5",famille:"regles",domaine:"Bridge",niveau:5,question:"Au bridge, combien de levées un camp doit-il réaliser pour un petit chelem ?",bonne:"12",fausses:["10","11","13"],explication:"Le petit chelem, c'est douze levées sur treize ; le grand chelem, les treize."},{id:"reg-tarot-5",famille:"regles",domaine:"Jeux de cartes",niveau:5,question:"Combien de cartes compte le jeu de tarot français ?",bonne:"78",fausses:["52","54","64"],explication:"Le tarot français se joue avec 78 cartes, dont 21 atouts et l'Excuse."},{id:"reg-oeil-5",famille:"regles",domaine:"Orthographe",niveau:5,question:"Quel est le pluriel de « œil-de-bœuf », la petite fenêtre ronde ?",bonne:"Des œils-de-bœuf",fausses:["Des yeux-de-bœuf","Des œils-de-bœufs","Des yeux-de-bœufs"],explication:"Dans les noms composés comme œil-de-bœuf, le pluriel d'œil est « œils » : des œils-de-bœuf."},{id:"sav-diese-m1",famille:"savoirs",domaine:"Musique",niveau:1,question:"Quel signe, placé devant une note, a pour rôle de la hausser d'un demi-ton ?",bonne:"Le dièse",fausses:["Le bémol","Le bécarre","Le point d'orgue"],explication:"Le dièse hausse la note d'un demi-ton, le bémol l'abaisse d'un demi-ton, le bécarre annule l'un ou l'autre."},{id:"art-vivaldi-m1",famille:"arts",domaine:"Musique",niveau:1,question:"Quel compositeur a écrit Les Quatre Saisons ?",bonne:"Antonio Vivaldi",fausses:["Jean-Sébastien Bach","Georg Friedrich Haendel","Wolfgang Amadeus Mozart"],explication:"Les Quatre Saisons sont des concertos d'Antonio Vivaldi."},{id:"sav-ronde-m2",famille:"savoirs",domaine:"Musique",niveau:2,question:"Dans la notation musicale, combien de noires vaut une ronde ?",bonne:"Quatre",fausses:["Deux","Trois","Huit"],explication:"Une ronde vaut deux blanches, soit quatre noires."},{id:"art-flute-m2",famille:"arts",domaine:"Musique",niveau:2,question:"Quel compositeur a écrit l'opéra La Flûte enchantée ?",bonne:"Wolfgang Amadeus Mozart",fausses:["Joseph Haydn","Ludwig van Beethoven","Franz Schubert"],explication:"La Flûte enchantée, opéra en allemand de Mozart, a été créée à Vienne en 1791."},{id:"sav-crescendo-m3",famille:"savoirs",domaine:"Musique",niveau:3,question:"Quel terme italien demande de jouer de plus en plus fort ?",bonne:"Crescendo",fausses:["Decrescendo","Staccato","Legato"],explication:"Crescendo demande d'augmenter progressivement l'intensité ; decrescendo, de la diminuer."},{id:"art-bolero-m3",famille:"arts",domaine:"Musique",niveau:3,question:"Quel compositeur a écrit le Boléro, créé à l'Opéra de Paris en 1928 ?",bonne:"Maurice Ravel",fausses:["Claude Debussy","Erik Satie","Paul Dukas"],explication:"Le Boléro de Ravel, commandé par Ida Rubinstein, a été créé en ballet à l'Opéra de Paris en 1928."},{id:"sav-chromatique-m4",famille:"savoirs",domaine:"Musique",niveau:4,question:"Comment appelle-t-on la gamme qui procède uniquement par demi-tons ?",bonne:"La gamme chromatique",fausses:["La gamme diatonique","La gamme par tons","La gamme pentatonique"],explication:"La gamme chromatique compte douze demi-tons ; la gamme diatonique mêle tons et demi-tons."},{id:"art-cygne-m4",famille:"arts",domaine:"Musique",niveau:4,question:"Dans Le Carnaval des animaux de Saint-Saëns, quel instrument chante Le Cygne ?",bonne:"Le violoncelle",fausses:["Le violon","La flûte","La clarinette"],explication:"Le Cygne est une page pour violoncelle, accompagné à l'origine par deux pianos."},{id:"sav-dominante-m5",famille:"savoirs",domaine:"Musique",niveau:5,question:"Comment appelle-t-on le cinquième degré de la gamme diatonique ?",bonne:"La dominante",fausses:["La sous-dominante","La médiante","La sensible"],explication:"En do majeur, la dominante est le sol ; la médiante est le troisième degré, la sous-dominante le quatrième."},{id:"art-rameau-m5",famille:"arts",domaine:"Musique",niveau:5,question:"Quel compositeur a écrit Les Indes galantes, créées à Paris en 1735 ?",bonne:"Jean-Philippe Rameau",fausses:["Jean-Baptiste Lully","François Couperin","Marc-Antoine Charpentier"],explication:"Les Indes galantes, opéra-ballet de Rameau sur un livret de Fuzelier, ont été créées à l'Académie royale de musique en 1735."},{id:"por-napoleon",famille:"portraits",domaine:"Histoire",niveau:1,question:"Qui est-ce ?",bonne:"Napoléon Bonaparte",fausses:["Talleyrand","Louis XVIII","Le maréchal Ney"],explication:"Peint par Jacques-Louis David, 1812."},{id:"por-einstein",famille:"portraits",domaine:"Sciences",niveau:1,question:"Qui est-ce ?",bonne:"Albert Einstein",fausses:["Max Planck","Niels Bohr","Sigmund Freud"],explication:"Photographié par Underwood & Underwood, 1921."},{id:"por-hugo",famille:"portraits",domaine:"Littérature",niveau:1,question:"Qui est-ce ?",bonne:"Victor Hugo",fausses:["Jules Verne","Émile Zola","Alexandre Dumas"],explication:"Photographié par Étienne Carjat, 1876."},{id:"por-mozart",famille:"portraits",domaine:"Musique",niveau:1,question:"Qui est-ce ?",bonne:"Wolfgang Amadeus Mozart",fausses:["Joseph Haydn","Antonio Salieri","Franz Schubert"],explication:"Peint après sa mort par Barbara Krafft, 1819."},{id:"por-louis14",famille:"portraits",domaine:"Histoire",niveau:1,question:"Qui est-ce ?",bonne:"Louis XIV",fausses:["Louis XIII","Louis XV","Henri IV"],explication:"Peint par Hyacinthe Rigaud et son atelier, 1702."},{id:"por-curie",famille:"portraits",domaine:"Sciences",niveau:1,question:"Qui est-ce ?",bonne:"Marie Curie",fausses:["Ada Lovelace","Florence Nightingale","Lise Meitner"],explication:"Portrait de la Fondation Nobel, prix de chimie 1911."},{id:"por-beethoven",famille:"portraits",domaine:"Musique",niveau:1,question:"Qui est-ce ?",bonne:"Ludwig van Beethoven",fausses:["Franz Schubert","Johannes Brahms","Frédéric Chopin"],explication:"Peint par Joseph Karl Stieler, 1820."},{id:"por-pasteur",famille:"portraits",domaine:"Sciences",niveau:1,question:"Qui est-ce ?",bonne:"Louis Pasteur",fausses:["Claude Bernard","Robert Koch","Joseph Lister"],explication:"Photographié par l'atelier Nadar."},{id:"por-lincoln",famille:"portraits",domaine:"Histoire",niveau:2,question:"Qui est-ce ?",bonne:"Abraham Lincoln",fausses:["George Washington","Ulysses S. Grant","Thomas Jefferson"],explication:"Photographié par Alexander Gardner, 1863."},{id:"por-bach",famille:"portraits",domaine:"Musique",niveau:2,question:"Qui est-ce ?",bonne:"Jean-Sébastien Bach",fausses:["Georg F. Haendel","Antonio Vivaldi","Joseph Haydn"],explication:"Peint par Elias Gottlob Haussmann, vers 1746-1748."},{id:"por-darwin",famille:"portraits",domaine:"Sciences",niveau:2,question:"Qui est-ce ?",bonne:"Charles Darwin",fausses:["Louis Pasteur","Gregor Mendel","Alfred R. Wallace"],explication:"Photographié par Herbert Rose Barraud, 1881."},{id:"por-shakespeare",famille:"portraits",domaine:"Littérature",niveau:2,question:"Qui est-ce ?",bonne:"William Shakespeare",fausses:["Molière","Miguel de Cervantes","Christopher Marlowe"],explication:"Gravé par Martin Droeshout, 1623."},{id:"por-freud",famille:"portraits",domaine:"Sciences",niveau:2,question:"Qui est-ce ?",bonne:"Sigmund Freud",fausses:["Carl Gustav Jung","Alfred Adler","Jean-Martin Charcot"],explication:"Photographié par Max Halberstadt, vers 1921."},{id:"por-van-gogh",famille:"portraits",domaine:"Peinture",niveau:2,question:"Qui est-ce ?",bonne:"Vincent van Gogh",fausses:["Paul Gauguin","Paul Cézanne","Claude Monet"],explication:"Autoportrait, 1889."},{id:"por-marx",famille:"portraits",domaine:"Philosophie",niveau:2,question:"Qui est-ce ?",bonne:"Karl Marx",fausses:["Friedrich Engels","Mikhaïl Bakounine","Pierre-Joseph Proudhon"],explication:"Photographié par John Mayall, 1875."},{id:"por-sissi",famille:"portraits",domaine:"Histoire",niveau:2,question:"Qui est-ce ?",bonne:"Sissi",fausses:["L'impératrice Eugénie","La reine Victoria","Charlotte de Belgique"],explication:"Peinte par Franz Xaver Winterhalter, 1865."},{id:"por-elisabeth1",famille:"portraits",domaine:"Histoire",niveau:3,question:"Qui est-ce ?",bonne:"Élisabeth Ire",fausses:["Marie Stuart","Catherine de Médicis","Marie Tudor"],explication:"Peinte par un artiste inconnu (portrait Darnley), vers 1575."},{id:"por-marie-antoinette",famille:"portraits",domaine:"Histoire",niveau:3,question:"Qui est-ce ?",bonne:"Marie-Antoinette",fausses:["Joséphine de Beauharnais","Madame de Pompadour","Madame du Barry"],explication:"Peinte par Élisabeth Vigée Le Brun, 1783."},{id:"por-newton",famille:"portraits",domaine:"Sciences",niveau:3,question:"Qui est-ce ?",bonne:"Isaac Newton",fausses:["Galilée","Johannes Kepler","Gottfried Leibniz"],explication:"Peint par Godfrey Kneller, 1689."},{id:"por-chopin",famille:"portraits",domaine:"Musique",niveau:3,question:"Qui est-ce ?",bonne:"Frédéric Chopin",fausses:["Franz Liszt","Robert Schumann","Felix Mendelssohn"],explication:"Photographié par Louis-Auguste Bisson, vers 1849."},{id:"por-sand",famille:"portraits",domaine:"Littérature",niveau:3,question:"Qui est-ce ?",bonne:"George Sand",fausses:["Madame de Staël","Marie d'Agoult","Juliette Drouet"],explication:"Peinte par Auguste Charpentier, vers 1838."},{id:"por-baudelaire",famille:"portraits",domaine:"Littérature",niveau:3,question:"Qui est-ce ?",bonne:"Charles Baudelaire",fausses:["Paul Verlaine","Gérard de Nerval","Arthur Rimbaud"],explication:"Photographié par Étienne Carjat, vers 1862."},{id:"por-verne",famille:"portraits",domaine:"Littérature",niveau:3,question:"Qui est-ce ?",bonne:"Jules Verne",fausses:["H. G. Wells","Alexandre Dumas","Émile Zola"],explication:"Photographié par Félix Nadar."},{id:"por-balzac",famille:"portraits",domaine:"Littérature",niveau:3,question:"Qui est-ce ?",bonne:"Honoré de Balzac",fausses:["Gustave Flaubert","Stendhal","Victor Hugo"],explication:"Daguerréotype de Louis-Auguste Bisson, 1842."},{id:"por-voltaire",famille:"portraits",domaine:"Philosophie",niveau:4,question:"Qui est-ce ?",bonne:"Voltaire",fausses:["Jean-Jacques Rousseau","Denis Diderot","Montesquieu"],explication:"Peint par Nicolas de Largillierre, entre 1718 et 1724."},{id:"por-tolstoi",famille:"portraits",domaine:"Littérature",niveau:4,question:"Qui est-ce ?",bonne:"Léon Tolstoï",fausses:["Fiodor Dostoïevski","Ivan Tourgueniev","Anton Tchekhov"],explication:"Peint par Ivan Kramskoï, 1873."},{id:"por-galilee",famille:"portraits",domaine:"Sciences",niveau:4,question:"Qui est-ce ?",bonne:"Galilée",fausses:["Nicolas Copernic","Johannes Kepler","Tycho Brahe"],explication:"Attribué à Justus Sustermans, vers 1640."},{id:"por-tesla",famille:"portraits",domaine:"Sciences",niveau:4,question:"Qui est-ce ?",bonne:"Nikola Tesla",fausses:["Thomas Edison","Guglielmo Marconi","Alexander Graham Bell"],explication:"Photographié par Napoleon Sarony, vers 1890."},{id:"por-liszt",famille:"portraits",domaine:"Musique",niveau:4,question:"Qui est-ce ?",bonne:"Franz Liszt",fausses:["Niccolò Paganini","Hector Berlioz","Richard Wagner"],explication:"Photographié par l'atelier Nadar, 1886."},{id:"por-eiffel",famille:"portraits",domaine:"Ingénierie",niveau:4,question:"Qui est-ce ?",bonne:"Gustave Eiffel",fausses:["Ferdinand de Lesseps","Le baron Haussmann","Fulgence Bienvenüe"],explication:"Photographié par l'atelier Nadar, 1888."},{id:"por-dumas",famille:"portraits",domaine:"Littérature",niveau:4,question:"Qui est-ce ?",bonne:"Alexandre Dumas",fausses:["Eugène Sue","Théophile Gautier","Honoré de Balzac"],explication:"Photographié par Nadar, 1855."},{id:"por-rembrandt",famille:"portraits",domaine:"Peinture",niveau:4,question:"Qui est-ce ?",bonne:"Rembrandt",fausses:["Johannes Vermeer","Pierre Paul Rubens","Frans Hals"],explication:"Autoportrait, 1659."},{id:"por-nightingale",famille:"portraits",domaine:"Histoire",niveau:5,question:"Qui est-ce ?",bonne:"Florence Nightingale",fausses:["Clara Barton","Mary Seacole","Ada Lovelace"],explication:"Photographiée par Henry Hering."},{id:"por-catherine2",famille:"portraits",domaine:"Histoire",niveau:5,question:"Qui est-ce ?",bonne:"Catherine II",fausses:["Marie-Thérèse d'Autriche","Élisabeth de Russie","Marie-Antoinette"],explication:"Peinte d'après Alexandre Roslin, années 1780."},{id:"por-lovelace",famille:"portraits",domaine:"Sciences",niveau:5,question:"Qui est-ce ?",bonne:"Ada Lovelace",fausses:["Mary Shelley","Mary Somerville","Florence Nightingale"],explication:"Aquarelle attribuée à Alfred Edward Chalon, vers 1840."},{id:"por-bernhardt",famille:"portraits",domaine:"Théâtre",niveau:5,question:"Qui est-ce ?",bonne:"Sarah Bernhardt",fausses:["Réjane","Eleonora Duse","Rachel Félix"],explication:"Photographiée par Nadar, vers 1864."},{id:"por-mendeleiev",famille:"portraits",domaine:"Sciences",niveau:5,question:"Qui est-ce ?",bonne:"Dmitri Mendeleïev",fausses:["Alexandre Boutlerov","Ivan Pavlov","Lothar Meyer"],explication:"Peint à l'aquarelle par Ilia Répine, 1885."},{id:"por-lavoisier",famille:"portraits",domaine:"Sciences",niveau:5,question:"Qui est-ce ?",bonne:"Antoine Lavoisier",fausses:["Joseph Priestley","Claude Berthollet","Henry Cavendish"],explication:"Peint par Jacques-Louis David, avec son épouse, 1788."},{id:"por-rousseau",famille:"portraits",domaine:"Philosophie",niveau:5,question:"Qui est-ce ?",bonne:"Jean-Jacques Rousseau",fausses:["Denis Diderot","Voltaire","Jean d'Alembert"],explication:"Pastel de Maurice Quentin de La Tour, réplique de son portrait du Salon de 1753."},{id:"por-berlioz",famille:"portraits",domaine:"Musique",niveau:5,question:"Qui est-ce ?",bonne:"Hector Berlioz",fausses:["Charles Gounod","Georges Bizet","Camille Saint-Saëns"],explication:"Photographié par Pierre Petit, 1863."},{id:"cst-ori",famille:"constellations",domaine:"Astronomie",niveau:1,question:"Quelle est cette constellation ?",bonne:"Orion",fausses:["La Grande Ourse","Cassiopée","Le Scorpion"],explication:"Le Chasseur : ses trois étoiles alignées forment le Baudrier."},{id:"cst-uma",famille:"constellations",domaine:"Astronomie",niveau:1,question:"Quelle est cette constellation ?",bonne:"La Grande Ourse",fausses:["La Petite Ourse","Orion","Cassiopée"],explication:"Sept de ses étoiles forment la Grande Casserole, aussi appelée le Grand Chariot."},{id:"cst-cas",famille:"constellations",domaine:"Astronomie",niveau:1,question:"Quelle est cette constellation ?",bonne:"Cassiopée",fausses:["Orion","La Grande Ourse","Le Lion"],explication:"Ses cinq étoiles principales dessinent un W."},{id:"cst-cru",famille:"constellations",domaine:"Astronomie",niveau:1,question:"Quelle est cette constellation ?",bonne:"La Croix du Sud",fausses:["Orion","Cassiopée","Le Scorpion"],explication:"La plus petite des 88 constellations ; c'est une constellation du ciel austral."},{id:"cst-sco",famille:"constellations",domaine:"Astronomie",niveau:1,question:"Quelle est cette constellation ?",bonne:"Le Scorpion",fausses:["Le Sagittaire","Le Lion","Orion"],explication:"Son étoile la plus brillante est Antarès, une supergéante rouge."},{id:"cst-umi",famille:"constellations",domaine:"Astronomie",niveau:2,question:"Quelle est cette constellation ?",bonne:"La Petite Ourse",fausses:["La Grande Ourse","Le Dragon","Cassiopée"],explication:"Le bout de sa queue est l'étoile Polaire."},{id:"cst-cyg",famille:"constellations",domaine:"Astronomie",niveau:2,question:"Quelle est cette constellation ?",bonne:"Le Cygne",fausses:["La Croix du Sud","L'Aigle","La Lyre"],explication:"Son étoile la plus brillante, Deneb, est l'un des trois sommets du Triangle d'été."},{id:"cst-leo",famille:"constellations",domaine:"Astronomie",niveau:2,question:"Quelle est cette constellation ?",bonne:"Le Lion",fausses:["La Vierge","Le Cancer","Le Taureau"],explication:"Son étoile la plus brillante est Régulus."},{id:"cst-tau",famille:"constellations",domaine:"Astronomie",niveau:2,question:"Quelle est cette constellation ?",bonne:"Le Taureau",fausses:["Le Bélier","Orion","Les Gémeaux"],explication:"Son étoile la plus brillante est Aldébaran ; l'amas des Pléiades est dans ses limites."},{id:"cst-gem",famille:"constellations",domaine:"Astronomie",niveau:2,question:"Quelle est cette constellation ?",bonne:"Les Gémeaux",fausses:["Le Cancer","Le Taureau","Le Cocher"],explication:"Ses deux étoiles les plus brillantes portent le nom des jumeaux de la mythologie, Castor et Pollux."},{id:"cst-peg",famille:"constellations",domaine:"Astronomie",niveau:3,question:"Quelle est cette constellation ?",bonne:"Pégase",fausses:["Andromède","Le Verseau","Céphée"],explication:"Trois de ses étoiles et une d'Andromède forment le Grand Carré."},{id:"cst-sgr",famille:"constellations",domaine:"Astronomie",niveau:3,question:"Quelle est cette constellation ?",bonne:"Le Sagittaire",fausses:["Le Scorpion","Le Capricorne","Le Verseau"],explication:"Le centre de notre galaxie se trouve dans sa direction."},{id:"cst-lyr",famille:"constellations",domaine:"Astronomie",niveau:3,question:"Quelle est cette constellation ?",bonne:"La Lyre",fausses:["L'Aigle","Le Cygne","Hercule"],explication:"Son étoile la plus brillante est Véga."},{id:"cst-aql",famille:"constellations",domaine:"Astronomie",niveau:3,question:"Quelle est cette constellation ?",bonne:"L'Aigle",fausses:["Le Cygne","La Lyre","Le Dauphin"],explication:"Son étoile la plus brillante est Altaïr."},{id:"cst-and",famille:"constellations",domaine:"Astronomie",niveau:3,question:"Quelle est cette constellation ?",bonne:"Andromède",fausses:["Pégase","Persée","Cassiopée"],explication:"Elle abrite la galaxie d'Andromède, la galaxie géante la plus proche de la nôtre."},{id:"cst-per",famille:"constellations",domaine:"Astronomie",niveau:4,question:"Quelle est cette constellation ?",bonne:"Persée",fausses:["Andromède","Le Cocher","Cassiopée"],explication:"Les étoiles filantes des Perséides semblent venir de sa direction."},{id:"cst-boo",famille:"constellations",domaine:"Astronomie",niveau:4,question:"Quelle est cette constellation ?",bonne:"Le Bouvier",fausses:["La Couronne boréale","Hercule","La Vierge"],explication:"Son étoile la plus brillante est Arcturus."},{id:"cst-aur",famille:"constellations",domaine:"Astronomie",niveau:4,question:"Quelle est cette constellation ?",bonne:"Le Cocher",fausses:["Persée","Les Gémeaux","Le Taureau"],explication:"Son étoile la plus brillante est Capella."},{id:"cst-dra",famille:"constellations",domaine:"Astronomie",niveau:4,question:"Quelle est cette constellation ?",bonne:"Le Dragon",fausses:["La Petite Ourse","Céphée","Le Serpent"],explication:"Il serpente entre la Grande Ourse et la Petite Ourse."},{id:"cst-her",famille:"constellations",domaine:"Astronomie",niveau:4,question:"Quelle est cette constellation ?",bonne:"Hercule",fausses:["Le Bouvier","Ophiuchus","La Lyre"],explication:"Elle abrite l'amas globulaire M13."},{id:"cst-cep",famille:"constellations",domaine:"Astronomie",niveau:5,question:"Quelle est cette constellation ?",bonne:"Céphée",fausses:["Cassiopée","Le Dragon","La Girafe"],explication:"Elle a donné leur nom aux céphéides, des étoiles variables, d'après Delta Cephei."},{id:"cst-crb",famille:"constellations",domaine:"Astronomie",niveau:5,question:"Quelle est cette constellation ?",bonne:"La Couronne boréale",fausses:["La Couronne australe","Le Dauphin","La Flèche"],explication:"Ses étoiles principales dessinent un arc de cercle."},{id:"cst-del",famille:"constellations",domaine:"Astronomie",niveau:5,question:"Quelle est cette constellation ?",bonne:"Le Dauphin",fausses:["La Flèche","Le Petit Cheval","L'Aigle"],explication:"Une petite constellation boréale, au sud du Cygne."},{id:"cst-cma",famille:"constellations",domaine:"Astronomie",niveau:5,question:"Quelle est cette constellation ?",bonne:"Le Grand Chien",fausses:["Le Petit Chien","Orion","La Licorne"],explication:"Son étoile la plus brillante, Sirius, est la plus brillante du ciel nocturne."},{id:"cst-crv",famille:"constellations",domaine:"Astronomie",niveau:5,question:"Quelle est cette constellation ?",bonne:"Le Corbeau",fausses:["La Coupe","La Vierge","L'Hydre"],explication:"Ses quatre étoiles principales dessinent un quadrilatère, au sud de la Vierge."},{id:"mon-eiffel",famille:"monuments",domaine:"Monuments",niveau:1,question:"Quel est ce monument ?",bonne:"La tour Eiffel",fausses:["La tour de Pise","Big Ben","L'Empire State Building"],explication:"À Paris, élevée pour l'Exposition universelle de 1889."},{id:"mon-liberte",famille:"monuments",domaine:"Monuments",niveau:1,question:"Quel est ce monument ?",bonne:"La statue de la Liberté",fausses:["Le Christ Rédempteur","La Petite Sirène","Le Manneken-Pis"],explication:"À New York, offerte par la France aux États-Unis et inaugurée en 1886."},{id:"mon-colisee",famille:"monuments",domaine:"Monuments",niveau:1,question:"Quel est ce monument ?",bonne:"Le Colisée",fausses:["Le Parthénon","Les arènes de Nîmes","Le Panthéon de Rome"],explication:"Le plus grand amphithéâtre de la Rome antique, inauguré en 80."},{id:"mon-gizeh",famille:"monuments",domaine:"Monuments",niveau:1,question:"Quel est ce monument ?",bonne:"Les pyramides de Gizeh",fausses:["Chichén Itzá","La pyramide du Louvre","Les temples d'Abou Simbel"],explication:"La grande pyramide, celle de Khéops, est la seule des Sept Merveilles du monde antique encore debout."},{id:"mon-tajmahal",famille:"monuments",domaine:"Monuments",niveau:1,question:"Quel est ce monument ?",bonne:"Le Taj Mahal",fausses:["La mosquée Bleue d'Istanbul","L'Alhambra","Le palais du Potala"],explication:"À Agra, mausolée de marbre blanc élevé par l'empereur Shah Jahan pour son épouse."},{id:"mon-pise",famille:"monuments",domaine:"Monuments",niveau:1,question:"Quel est ce monument ?",bonne:"La tour de Pise",fausses:["Big Ben","La tour Eiffel","Le campanile de Saint-Marc"],explication:"Le clocher de la cathédrale de Pise, penché depuis sa construction."},{id:"mon-bigben",famille:"monuments",domaine:"Monuments",niveau:1,question:"Quel est ce monument ?",bonne:"Big Ben",fausses:["La tour de Pise","La tour de Londres","Le campanile de Saint-Marc"],explication:"La tour de l'horloge du palais de Westminster, à Londres ; Big Ben est le nom de sa grande cloche."},{id:"mon-arc",famille:"monuments",domaine:"Monuments",niveau:1,question:"Quel est ce monument ?",bonne:"L'Arc de triomphe",fausses:["La porte de Brandebourg","L'arc de Constantin","La Grande Arche de la Défense"],explication:"À Paris, place Charles-de-Gaulle ; la tombe du Soldat inconnu est sous sa voûte."},{id:"mon-sagrada",famille:"monuments",domaine:"Monuments",niveau:2,question:"Quel est ce monument ?",bonne:"La Sagrada Família",fausses:["La cathédrale de Cologne","Notre-Dame de Paris","La cathédrale de Milan"],explication:"À Barcelone, basilique d'Antoni Gaudí ; le chantier commence en 1882 et Gaudí le dirige dès 1883."},{id:"mon-msm",famille:"monuments",domaine:"Monuments",niveau:2,question:"Quel est ce monument ?",bonne:"Le Mont-Saint-Michel",fausses:["La cité de Carcassonne","Rocamadour","Le château de Chambord"],explication:"Une abbaye sur un îlot rocheux, à la limite de la Normandie et de la Bretagne."},{id:"mon-muraille",famille:"monuments",domaine:"Monuments",niveau:2,question:"Quel est ce monument ?",bonne:"La Grande Muraille",fausses:["Le mur d'Hadrien","La Cité interdite","Le Machu Picchu"],explication:"En Chine ; une suite de murailles bâties au fil des siècles pour défendre le nord de l'empire."},{id:"mon-parthenon",famille:"monuments",domaine:"Monuments",niveau:2,question:"Quel est ce monument ?",bonne:"Le Parthénon",fausses:["Le Panthéon de Rome","La Maison carrée de Nîmes","Le Colisée"],explication:"Le temple d'Athéna sur l'Acropole d'Athènes, au Ve siècle avant notre ère."},{id:"mon-machupicchu",famille:"monuments",domaine:"Monuments",niveau:2,question:"Quel est ce monument ?",bonne:"Le Machu Picchu",fausses:["Petra","Angkor Vat","Chichén Itzá"],explication:"Une cité inca dans les Andes, au Pérou."},{id:"mon-notredame",famille:"monuments",domaine:"Monuments",niveau:2,question:"Quel est ce monument ?",bonne:"Notre-Dame de Paris",fausses:["Le Sacré-Cœur","La cathédrale de Chartres","La Sainte-Chapelle"],explication:"Cathédrale gothique sur l'île de la Cité, à Paris."},{id:"mon-goldengate",famille:"monuments",domaine:"Monuments",niveau:2,question:"Quel est ce monument ?",bonne:"Le pont du Golden Gate",fausses:["Le pont de Brooklyn","Tower Bridge","Le pont du port de Sydney"],explication:"À San Francisco, pont suspendu ouvert en 1937."},{id:"mon-towerbridge",famille:"monuments",domaine:"Monuments",niveau:2,question:"Quel est ce monument ?",bonne:"Tower Bridge",fausses:["Le pont de Brooklyn","Le pont Charles","Le pont du Golden Gate"],explication:"À Londres, pont basculant sur la Tamise, ouvert en 1894."},{id:"mon-stonehenge",famille:"monuments",domaine:"Monuments",niveau:3,question:"Quel est ce monument ?",bonne:"Stonehenge",fausses:["Les alignements de Carnac","Newgrange","Les moaïs de l'île de Pâques"],explication:"Un cercle de pierres dressées de la préhistoire, dans le sud de l'Angleterre."},{id:"mon-basile",famille:"monuments",domaine:"Monuments",niveau:3,question:"Quel est ce monument ?",bonne:"La cathédrale Saint-Basile",fausses:["La cathédrale du Christ-Sauveur","Sainte-Sophie","Le palais d'Hiver"],explication:"À Moscou, sur la place Rouge, achevée au XVIe siècle sous Ivan le Terrible."},{id:"mon-alhambra",famille:"monuments",domaine:"Monuments",niveau:3,question:"Quel est ce monument ?",bonne:"L'Alhambra",fausses:["L'Alcazar de Séville","La mosquée de Cordoue","Le palais du Potala"],explication:"À Grenade, palais et forteresse des souverains nasrides."},{id:"mon-angkor",famille:"monuments",domaine:"Monuments",niveau:3,question:"Quel est ce monument ?",bonne:"Angkor Vat",fausses:["Borobudur","Le temple du Ciel","La pagode Shwedagon"],explication:"Au Cambodge, temple khmer élevé au XIIe siècle par Suryavarman II, chef-d'œuvre de l'art d'Angkor."},{id:"mon-petra",famille:"monuments",domaine:"Monuments",niveau:3,question:"Quel est ce monument ?",bonne:"Petra",fausses:["Les temples d'Abou Simbel","Persépolis","Palmyre"],explication:"En Jordanie, cité nabatéenne aux façades taillées dans le grès."},{id:"mon-pantheon",famille:"monuments",domaine:"Monuments",niveau:3,question:"Quel est ce monument ?",bonne:"Le Panthéon de Rome",fausses:["Le Parthénon","Le Colisée","La Maison carrée de Nîmes"],explication:"Un temple romain couvert d'une coupole, percée en son sommet d'un oculus."},{id:"mon-neuschwanstein",famille:"monuments",domaine:"Monuments",niveau:3,question:"Quel est ce monument ?",bonne:"Le château de Neuschwanstein",fausses:["Le château de Chambord","Le château de Pierrefonds","Le château de Hohenzollern"],explication:"En Bavière, bâti pour le roi Louis II ; les travaux commencent en 1868."},{id:"mon-pontdugard",famille:"monuments",domaine:"Monuments",niveau:3,question:"Quel est ce monument ?",bonne:"Le pont du Gard",fausses:["Le viaduc de Millau","Le pont Valentré","Le pont d'Avignon"],explication:"Un pont-aqueduc romain à trois étages, dans le Gard."},{id:"mon-chichen",famille:"monuments",domaine:"Monuments",niveau:4,question:"Quel est ce monument ?",bonne:"Chichén Itzá",fausses:["Teotihuacan","Tikal","Les pyramides de Gizeh"],explication:"Au Mexique, cité maya ; sa grande pyramide, le temple de Kukulcán, est appelée El Castillo."},{id:"mon-moais",famille:"monuments",domaine:"Monuments",niveau:4,question:"Quel est ce monument ?",bonne:"Les moaïs de l'île de Pâques",fausses:["Les alignements de Carnac","Le Sphinx de Gizeh","Les têtes olmèques"],explication:"Des statues monumentales taillées par les Rapa Nui, sur l'île de Pâques, au Chili."},{id:"mon-saintesophie",famille:"monuments",domaine:"Monuments",niveau:4,question:"Quel est ce monument ?",bonne:"Sainte-Sophie",fausses:["La cathédrale Saint-Basile","Le Taj Mahal","La basilique Saint-Pierre de Rome"],explication:"À Istanbul, basilique byzantine du VIe siècle, devenue mosquée."},{id:"mon-chambord",famille:"monuments",domaine:"Monuments",niveau:4,question:"Quel est ce monument ?",bonne:"Le château de Chambord",fausses:["Le château de Versailles","Le château de Chenonceau","Le château de Fontainebleau"],explication:"Le plus grand des châteaux de la Loire, voulu par François Ier."},{id:"mon-citeinterdite",famille:"monuments",domaine:"Monuments",niveau:4,question:"Quel est ce monument ?",bonne:"La Cité interdite",fausses:["Le temple du Ciel","Le palais du Potala","Le château de Himeji"],explication:"À Pékin, le palais des empereurs de Chine sous les Ming et les Qing."},{id:"mon-brandebourg",famille:"monuments",domaine:"Monuments",niveau:4,question:"Quel est ce monument ?",bonne:"La porte de Brandebourg",fausses:["L'Arc de triomphe","La porte d'Alcalá","L'arc de Constantin"],explication:"À Berlin, porte néoclassique surmontée d'un quadrige."},{id:"mon-aboussimbel",famille:"monuments",domaine:"Monuments",niveau:4,question:"Quel est ce monument ?",bonne:"Les temples d'Abou Simbel",fausses:["Petra","Le temple de Karnak","Les pyramides de Gizeh"],explication:"En Égypte, temples creusés dans la roche sous Ramsès II, découpés et remontés plus haut pour échapper aux eaux du barrage d'Assouan."},{id:"mon-carcassonne",famille:"monuments",domaine:"Monuments",niveau:4,question:"Quel est ce monument ?",bonne:"La cité de Carcassonne",fausses:["Le Mont-Saint-Michel","Les remparts d'Ávila","Le château de Chambord"],explication:"Une cité médiévale fortifiée, dans l'Aude, entourée d'une double enceinte."},{id:"mon-borobudur",famille:"monuments",domaine:"Monuments",niveau:5,question:"Quel est ce monument ?",bonne:"Borobudur",fausses:["Angkor Vat","Prambanan","Bagan"],explication:"Sur l'île de Java, en Indonésie, un grand temple bouddhique."},{id:"mon-persepolis",famille:"monuments",domaine:"Monuments",niveau:5,question:"Quel est ce monument ?",bonne:"Persépolis",fausses:["Palmyre","Pasargades","Petra"],explication:"En Iran, l'une des capitales de l'empire perse achéménide, fondée par Darius Ier."},{id:"mon-djenne",famille:"monuments",domaine:"Monuments",niveau:5,question:"Quel est ce monument ?",bonne:"La grande mosquée de Djenné",fausses:["La grande mosquée de Kairouan","La Koutoubia","La mosquée Hassan-II"],explication:"Au Mali, une grande mosquée bâtie en terre, au cœur de la ville ancienne de Djenné."},{id:"mon-potala",famille:"monuments",domaine:"Monuments",niveau:5,question:"Quel est ce monument ?",bonne:"Le palais du Potala",fausses:["La Cité interdite","Le monastère de Taktsang","Le temple du Ciel"],explication:"À Lhassa, au Tibet, ancienne résidence des dalaï-lamas."},{id:"mon-shwedagon",famille:"monuments",domaine:"Monuments",niveau:5,question:"Quel est ce monument ?",bonne:"La pagode Shwedagon",fausses:["Borobudur","Le Wat Arun","Le temple d'Or d'Amritsar"],explication:"À Rangoun, en Birmanie, un stupa couvert d'or."},{id:"mon-templeduciel",famille:"monuments",domaine:"Monuments",niveau:5,question:"Quel est ce monument ?",bonne:"Le temple du Ciel",fausses:["La Cité interdite","Le palais d'Été","Le Pavillon d'or de Kyoto"],explication:"À Pékin, où l'empereur priait pour de bonnes récoltes."},{id:"mon-himeji",famille:"monuments",domaine:"Monuments",niveau:5,question:"Quel est ce monument ?",bonne:"Le château de Himeji",fausses:["Le Pavillon d'or de Kyoto","La Cité interdite","Le temple du Ciel"],explication:"Au Japon, surnommé le château du Héron blanc."},{id:"mon-pontcharles",famille:"monuments",domaine:"Monuments",niveau:5,question:"Quel est ce monument ?",bonne:"Le pont Charles",fausses:["Le Ponte Vecchio","Le pont des Chaînes","Le pont Neuf de Paris"],explication:"À Prague, pont gothique sur la Vltava, bordé de statues."}];function One(e,t,n=J7){const o=Une(),r=o?n.filter(c=>c.famille===o):n,s=r.filter(c=>c.niveau===e),i=s.length?s:r;if(o)return c1("pansophie",i,c=>c.id);const a=i.filter(c=>c.famille!==t);return c1("pansophie",a.length?a:i,c=>c.id)}function Une(){const e=new URLSearchParams(location.search).get("famille");return J7.find(t=>t.famille===e)?.famille??null}function Nne(e){const t=[e.bonne,...e.fausses];for(let n=t.length-1;n>0;n--){const o=Math.min(n,Math.floor($e()*(n+1)));[t[n],t[o]]=[t[o],t[n]]}return t}const Qne=3,jne=5,Gne=45e3;let Bs=!1,Fn=!1,Wl=1,Id=3,NM=0,d0=0,Hl=[],Ib=0,Yl=null,Xa=!1,qb=null,W7=0;const Ep=new Set;function zne(e,t){const n=setTimeout(()=>{Ep.delete(n),e()},t);Ep.add(n)}function qd(){for(const e of Ep)clearTimeout(e);Ep.clear()}const vu=Pd({duration:Gne,onExpire:()=>{Bs&&!Xa&&_d(null)}});function Vne(){const e=k("pa_remain");if(!Fn){e.style.display="none";return}const t=ec(Hl);e.textContent=tc(t),e.style.display="",H.showDiamonds(t)}function QM(){Es("pa_lives",Id,Fn?_t:3),Vne()}function jM(){return eo("#pa_props .pa-prop")}function H7(e){const t=e?qne(e):null,n=t?.cadre===!0;k("pa_play").classList.toggle("avec-portrait",t!==null),k("pa_portrait").classList.toggle("encadre",n),k("pa_question").classList.toggle("sr-only",n);const o=k("pa_visage");if(!e||!t){o.removeAttribute("src");return}o.src=t.src,o.alt=_ne(e.famille)}function Y7(){if(!Bs)return;qd();const e=One(Wl,qb);Yl=e,qb=e.famille,Xa=!1,k("pa_question").textContent=e.question,H7(e);const t=k("pa_props");re(t),Nne(e).forEach((n,o)=>{const r=document.createElement("button");r.type="button",r.className="pa-prop",r.textContent=n,r.dataset.i=String(o+1),r.addEventListener("click",()=>_d(r)),t.append(r)}),W7=performance.now(),vu.resume()}function _d(e){if(!Bs||Xa||!Yl)return;Xa=!0,vu.pause();const t=Yl,n=e!==null&&e.textContent===t.bonne;let o=null;for(const r of jM())r.disabled=!0,r.textContent===t.bonne?(r.classList.add("juste"),o=r):r===e?r.classList.add("faux"):r.classList.add("eteinte");if(H.signaler(n?"manche-gagnee":"manche-ratee",n?null:o),n&&Mt.mesurer("pansophie",Math.round(performance.now()-W7)),n){d0++;const r=Wl*(Fn?1:Ji(d0));NM+=r,Fn||Ib++,cc({gain:r,anchor:k("pa_lecture"),combo:d0,perfect:!0})}else d0=0,Id--;Fn&&Hl.push(n),QM(),Fn||(Wl=Math.min(jne,1+Math.floor(Ib/Qne))),zne(Jne,n?$l:ys)}function Jne(){if(!Bs||!Xa)return;(Fn?ls(Hl)||H.ecoule:Id<=0)?Wne():Y7()}function Wne(){Bs=!1,vu.stop(),qd();const e=Fn&&!H.ecoule&&lu(Hl);sc("pa_result",e),Fn?(H.report(e),k("pa_finalScore").textContent=`${Hl.filter(Boolean).length} / ${Qi}`,k("pa_finalLevel").textContent=""):(k("pa_finalScore").textContent=`Score ${NM}`,k("pa_finalLevel").textContent=`Niveau ${Wl}`),k("pa_result").classList.add("show")}function X7(){k("pa_question").textContent="",re(k("pa_props")),H7(null)}function _b(){qd(),Fn=H.active,Wl=Fn?H.level:1,Id=Fn?_t:3,NM=0,d0=0,Hl=[],Ib=0,Yl=null,Xa=!1,qb=null,Bs=!0,X7(),k("pa_intro").classList.remove("show"),k("pa_play").style.display="",k("pa_result").classList.remove("show"),QM(),vu.start(Fn),Y7()}function Hne(){Bs=!1,vu.stop(),qd(),k("pa_play").style.display="none",k("pa_intro").classList.add("show"),k("pa_result").classList.remove("show"),X7(),Wl=1,Id=3,Fn=!1,QM()}function Yne(){Bs=!1,vu.stop(),qd(),k("pa_result").classList.remove("show")}function Xne(){_d(null)}function Kne(){if(!Yl)return;const e=jM().find(t=>t.textContent===Yl?.bonne)??null;e&&_d(e)}let s6=!1;function Zne(){s6||(s6=!0,k("pa_goBtn").addEventListener("click",_b),lc("pa_againBtn",_b),rr(e=>{if(e.key==="Enter"||e.code==="NumpadEnter")return k("pa_result").classList.contains("show")?(e.preventDefault(),k("pa_againBtn").click(),!0):k("pa_intro").classList.contains("show")?(e.preventDefault(),k("pa_goBtn").click(),!0):!1;if(!Bs||Xa||!/^[1-4]$/.test(e.key))return!1;const t=jM().find(n=>n.dataset.i===e.key);return t?(e.preventDefault(),_d(t),!0):!1},{section:"pansophie"}))}const eoe={key:"pansophie",section:"pansophie",hudSelector:".pa-hud",againButtonId:"pa_againBtn",open:Hne,stop:Yne,begin:_b,passer:Xne,reussir:Kne},Ce={duree:3200,vitesse:.26,anneaux:3,ecart:205,decroit:.7,amorti:.24,encre:.18,trait:1,affine:.13,traitMin:.7,reflets:.6,filet:2.2,clapotis:{anneaux:2,part:.6,ecart:.8},flex:1.5,tau:140,rais:960,cases:96,contour:192,cadre:{creux:1.5,course:200,battement:280,tenue:380,largeur:14,fin:450,maille:4}},toe=-Math.SQRT1_2,noe=-Math.SQRT1_2,h0=Ce.vitesse*Ce.duree+1;function ooe(e,t,n,o,r){let s=t,i=n,a=o,c=r;const u={x:[s],y:[i],s:[0],ux:[],uy:[],b:[],coups:[],bords:[]};let f=0,d=0;for(let h=0;h<90&&f<h0;h++){let p=1/0,m=1/0;a>1e-9?p=(e.w-s)/a:a<-1e-9&&(p=-s/a),c>1e-9?m=(e.h-i)/c:c<-1e-9&&(m=-i/c);let g=Math.min(p,m),y=!1;const b=s-e.cx,M=i-e.cy,x=b*a+M*c,A=b*b+M*M-e.R*e.R;if(x<0&&A>-.001){const w=x*x-A;if(w>0){const C=-x-Math.sqrt(w);C>1e-6&&C<g&&(g=C,y=!0)}}if(u.ux.push(a),u.uy.push(c),u.b.push(d),f+g>=h0){g=h0-f,u.x.push(s+a*g),u.y.push(i+c*g),u.s.push(h0);break}if(s+=a*g,i+=c*g,f+=g,u.x.push(s),u.y.push(i),u.s.push(f),y){const w=(s-e.cx)/e.R,C=(i-e.cy)/e.R,E=a*w+c*C;a-=2*E*w,c-=2*E*C,u.coups.push({s:f,ang:Math.atan2(C,w),b:d})}else{const w=p<=g+1e-6?a>0?1:3:c>0?2:0;u.bords.push({s:f,x:s,y:i,b:d,cote:w}),p<=g+1e-6&&(a=-a),m<=g+1e-6&&(c=-c)}d++}return u}function K7(e,t=Ce.rais){const n=[];let o=1/0;for(let r=0;r<t;r++){const s=2*Math.PI*r/t,i=ooe(e,e.cx+e.R*Math.cos(s),e.cy+e.R*Math.sin(s),Math.cos(s),Math.sin(s)),a=i.coups[0];a&&a.s<o&&(o=a.s),n.push(i)}return{scene:e,rais:n,retour:o}}function roe(e,t,n){const o=e.s,r=o.length-1;if(t<0||t>o[r])return!1;let s=0;for(;s<r-1&&o[s+1]<=t;)s++;const i=o[s],a=o[s+1]-i,c=a>0?(t-i)/a:0,u=e.x[s],f=e.y[s];return n.x=u+(e.x[s+1]-u)*c,n.y=f+(e.y[s+1]-f)*c,n.ux=e.ux[s],n.uy=e.uy[s],n.b=e.b[s],!0}function Z7(e){return e<0||e>=Ce.duree?0:Math.pow(1-e/Ce.duree,1.6)}function eT(e){const t=Ce.clapotis;return[{delai:0,nb:Ce.anneaux,ecart:Ce.ecart,amp0:1,k0:0},{delai:e.retour/Ce.vitesse,nb:t.anneaux,ecart:Ce.ecart*t.ecart,amp0:t.part*(1-Ce.amorti),k0:2}]}function tT(e,t){const n=Z7(t);if(n<=0)return[];const o=[],r=Ce.vitesse;for(const s of eT(e))if(Number.isFinite(s.delai))for(let i=0;i<s.nb;i++){const a=t-s.delai-i*s.ecart;if(a<0)continue;const c=r*a;if(c>h0)continue;const u=Ce.encre*s.amp0*Math.pow(Ce.decroit,i)*n;if(u<.004)continue;const f=Math.max(Ce.traitMin,Ce.trait*(1-Ce.affine*(i+s.k0)));o.push({d:c,amp:u,w:f})}return o}function soe(e,t,n){const o=e.rais,r=o.length,s=2*Math.PI/r,i=1-Ce.amorti,a=o.map(()=>({x:0,y:0,ux:0,uy:0,b:0})),c=new Uint8Array(r);for(const{d:u,amp:f,w:d}of tT(e,t)){for(let m=0;m<r;m++)c[m]=roe(o[m],u,a[m])?1:0;const h=Math.max(1.5,(e.scene.R+u)*s),p=Math.max(18,h*4);for(let m=0;m<r;m++){const g=(m+1)%r;if(!c[m]||!c[g])continue;const y=a[m],b=a[g],M=Math.hypot(b.x-y.x,b.y-y.y);if(M>p)continue;let x=f*Math.pow(i,Math.min(y.b,b.b));x*=Math.min(1,Math.sqrt(h/Math.max(M,.001)));const A=y.ux*toe+y.uy*noe;if(x*=1-Ce.reflets*.5*A,A>.15){const w=Ce.filet;n(!0,d*.9,Math.min(1,Ce.reflets*A*Math.min(1,f*2.6)),y.x-y.ux*w,y.y-y.uy*w,b.x-b.ux*w,b.y-b.uy*w)}n(!1,d,x,y.x,y.y,b.x,b.y)}}}function ioe(e,t){const n=Ce.cases,o=Ce.tau,r=Ce.vitesse,s=1-Ce.amorti,i=new Float64Array(n),a=e.rais.length/n*.2;let c=!0;for(const{d:f,amp:d}of tT(e,t))for(const h of e.rais)for(const p of h.coups){const m=f-p.s;if(m<0)break;const g=m/r;if(g>3*o)continue;const y=d*Math.pow(s,p.b)*Math.sin(Math.PI*g/o)*Math.exp(-g/o)/a,b=Math.floor((p.ang+Math.PI)/(2*Math.PI)*n)%n;i[b]=i[b]+y,c=!1}if(c)return null;const u=new Float64Array(n);for(let f=0;f<3;f++){for(let d=0;d<n;d++)u[d]=(i[(d+n-1)%n]+2*i[d]+i[(d+1)%n])/4;i.set(u)}for(let f=0;f<n;f++)i[f]=Math.max(-1.5,Math.min(1.5,i[f]/(Ce.encre*.3)))*Ce.flex;return i}function aoe(e,t){if(!e)return 0;const n=e.length,o=((t+Math.PI)/(2*Math.PI)*n+n)%n,r=Math.floor(o)%n,s=(r+1)%n,i=o-Math.floor(o);return e[r]*(1-i)+e[s]*i}function coe(e,t,n){const o=e.w+t,r=e.h+t,s=Math.max(.01,n-t/2),i=o-2*s,a=r-2*s,c=Math.PI*s/2,u=2*i+2*a+4*c,f=Math.round(u/Ce.cadre.maille),d=u/f,h=new Float32Array(f),p=new Float32Array(f),m=new Float32Array(f),g=new Float32Array(f),y=(w,C,E,L,T)=>{h[w]=C-t/2,p[w]=E-t/2,m[w]=L,g[w]=T},b=(w,C,E,L)=>y(w,C+s*Math.cos(L),E+s*Math.sin(L),-Math.cos(L),-Math.sin(L)),M=[i,c,a,c,i,c,a,c];for(let w=0;w<f;w++){let C=w*d,E=0;for(;E<7&&C>=M[E];)C-=M[E++];E===0?y(w,s+C,0,0,1):E===1?b(w,o-s,s,-Math.PI/2+C/s):E===2?y(w,o,s+C,-1,0):E===3?b(w,o-s,r-s,C/s):E===4?y(w,o-s-C,r,0,-1):E===5?b(w,s,r-s,Math.PI/2+C/s):E===6?y(w,0,r-s-C,1,0):b(w,s,s,Math.PI+C/s)}const x=(w,C,E)=>w<s?-c*(s-w)/s:w>C-s?E+c*(w-(C-s))/s:w-s;return{n:f,pas:d,x:h,y:p,nx:m,ny:g,indice:w=>{const C=w.x+t/2,E=w.y+t/2,L=w.cote===0?x(C,o,i):w.cote===1?i+c+x(E,r,a):w.cote===2?i+a+2*c+x(o-C,o,i):2*i+a+3*c+x(r-E,r,a);return(Math.round(L/u*f)%f+f)%f}}}const Gu=1e3/240;function loe(e,t){const n=Ce.cadre,{n:o,pas:r}=t,s=Math.ceil(Ce.duree/Gu),i=new Float32Array((s+1)*o),a=1-Ce.amorti,c=Math.max(.6,n.largeur/2/r),u=Math.ceil(3*c),f=[];for(let w=-u;w<=u;w++)f.push(Math.exp(-w*w/(2*c*c)));for(const w of eT(e))if(Number.isFinite(w.delai))for(let C=0;C<w.nb;C++){const E=w.amp0*Math.pow(Ce.decroit,C),L=w.delai+C*w.ecart;for(const T of e.rais)for(const P of T.bords){const S=L+P.s/Ce.vitesse;if(S>=Ce.duree)break;const $=Math.round(S/Gu)*o,F=t.indice(P),R=E*Z7(S)*Math.pow(a,P.b);for(let I=-u;I<=u;I++){const B=$+(F+I+o)%o;i[B]=i[B]+R*f[I+u]}}}const d=Gu/1e3,h=n.course*n.course,p=2*Math.PI/(n.battement/1e3),m=d/(n.tenue/1e3);let g=new Float32Array(o),y=new Float32Array(o),b=new Float32Array(o);const M=Math.floor(s/2)+1,x=new Float32Array(M*o);let A=1e-9;for(let w=1;w<=s;w++){for(let P=0;P<o;P++){const S=y[P],$=(y[(P+o-1)%o]-2*S+y[(P+1)%o])/(r*r);b[P]=(2*S-g[P]*(1-m)+d*d*(h*$-p*p*S))/(1+m)+i[(w-1)*o+P]*d}const C=Math.min(1,Math.max(0,(Ce.duree-w*Gu)/n.fin)),E=C*C*(3-2*C),L=w%2===0;for(let P=0;P<o;P++){const S=b[P]*E;Math.abs(S)>A&&(A=Math.abs(S)),L&&(x[w/2*o+P]=S)}const T=g;g=y,y=b,b=T}for(let w=0;w<x.length;w++)x[w]=x[w]/A*n.creux;return{n:o,pas:Gu*2,lignes:M,table:x}}function uoe(e,t,n){const o=Math.max(0,Math.min(e.lignes-1,t/e.pas)),r=Math.min(e.lignes-2,Math.floor(o)),s=o-r;for(let i=0;i<e.n;i++)n[i]=e.table[r*e.n+i]*(1-s)+e.table[(r+1)*e.n+i]*s}let G0=0,Yh=!1;function nT(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function GM(){Yh=!1,D("pecho")?.parentElement?.classList.remove("sur-echo")}function oT(){G0&&typeof cancelAnimationFrame=="function"&&cancelAnimationFrame(G0),G0=0;const e=D("pecho");e?.getContext("2d")?.clearRect(0,0,e.width,e.height),D("psquare")?.classList.remove("sur-echo"),GM()}function rT(){const e=D("pecho"),t=D("psquare"),n=e?.parentElement;if(!e||!t||!n)return null;const o=e.getBoundingClientRect(),r=t.getBoundingClientRect();if(!(o.width>0)||!(r.width>0))return null;const s=e.clientWidth||o.width,i=e.clientHeight||o.height,a=s/o.width,c=n.clientWidth?(s-n.clientWidth)/2:0,u=n.clientHeight?(i-n.clientHeight)/2:0,f={w:s-2*c,h:i-2*u,cx:(r.left+r.width/2-o.left)*a-c,cy:(r.top+r.height/2-o.top)*a-u,R:r.width/2*a};return{cv:e,rond:t,cadre:n,boite:o,sq:r,w:s,h:i,k:a,mx:c,my:u,scene:f}}let gh=null;function sT(e,t,n){const o=getComputedStyle(t),r=parseFloat(o.borderTopWidth)||1.5,s=parseFloat(o.borderTopLeftRadius)||10,i=[e.w,e.h,e.cx,e.cy,e.R,r,s].map(Math.round).join("|");if(gh?.cle===i)return gh;const a=coe(e,r,s);return gh={cle:i,contour:a,ondulation:loe(n??K7(e),a)},gh}function foe(){if(nT())return;const e=rT();e&&sT(e.scene,e.cadre)}function doe(){if(oT(),nT())return!1;const e=rT();if(!e)return!1;const{cv:t,rond:n,cadre:o,boite:r,sq:s,w:i,h:a,k:c,mx:u,my:f}=e,d=t.getContext("2d");if(!d)return!1;const h=K7(e.scene),{contour:p,ondulation:m}=sT(e.scene,o,h),g=new Float32Array(p.n),y=getComputedStyle(n),b=y.borderTopColor,M=parseFloat(y.borderTopWidth)||1.5,x=getComputedStyle(o),A=x.borderTopColor,w=parseFloat(x.borderTopWidth)||1.5,C=y.getPropertyValue("--voile-fond").trim()||"rgb(251 251 249)";n.classList.add("sur-echo"),o.classList.add("sur-echo"),Yh=!0;const E=window.devicePixelRatio||1;t.width=Math.round(i*E),t.height=Math.round(a*E);const L=()=>{d.beginPath();for(let F=0;F<p.n;F++){const R=g[F],I=p.x[F]+p.nx[F]*R,B=p.y[F]+p.ny[F]*R;F===0?d.moveTo(I,B):d.lineTo(I,B)}d.closePath()},T=new Map,P=(F,R,I,B,O,U,J)=>{if(I<.004)return;const G=Math.min(1,Math.round(I*48)/48);if(G<=0)return;const Y=`${F?1:0}|${R.toFixed(2)}|${G}`;let X=T.get(Y);X||(X={papier:F,w:R,a:G,pts:[]},T.set(Y,X)),X.pts.push(B,O,U,J)},S=performance.now(),$=()=>{const F=performance.now()-S;if(d.setTransform(E,0,0,E,0,0),d.clearRect(0,0,i,a),F>=Ce.duree){G0=0,n.classList.remove("sur-echo"),GM();return}d.setTransform(E,0,0,E,u*E,f*E),d.save(),Yh&&(uoe(m,F,g),L(),d.clip()),T.clear(),soe(h,F,P),d.lineCap="butt",d.lineJoin="round";for(const Y of T.values()){d.strokeStyle=Y.papier?yn(C,Y.a):yn(b,Y.a),d.lineWidth=Y.w,d.beginPath();const X=Y.pts;let ve=NaN,z=NaN;for(let N=0;N<X.length;N+=4)(X[N]!==ve||X[N+1]!==z)&&d.moveTo(X[N],X[N+1]),ve=X[N+2],z=X[N+3],d.lineTo(ve,z);d.stroke()}d.restore(),Yh&&(L(),d.strokeStyle=yn(A,1),d.lineWidth=w,d.stroke());const R=n.getBoundingClientRect(),I=R.width/s.width||1,B=(R.left+R.width/2-r.left)*c-u,O=(R.top+R.height/2-r.top)*c-f,U=(R.width-M*I)/2*c,J=ioe(h,F),G=Ce.contour;d.beginPath();for(let Y=0;Y<=G;Y++){const X=-Math.PI+2*Math.PI*Y/G,ve=U-aoe(J,X)*I;Y===0?d.moveTo(B+ve*Math.cos(X),O+ve*Math.sin(X)):d.lineTo(B+ve*Math.cos(X),O+ve*Math.sin(X))}d.closePath(),d.strokeStyle=yn(b,1),d.lineWidth=M*I*c,d.stroke(),G0=requestAnimationFrame($)};return $(),!0}const hoe=[[2e3,3200],[3400,5e3],[5200,6800]],i6=[{blind:!1,tol:1250},{blind:!1,tol:1e3},{blind:!0,tol:1e3},{blind:!0,tol:750},{blind:!0,tol:500}];let Sp="A",Ms=0,Lr="idle";function Dr(e){Lr=e,k("pstage").dataset.phase=e}let a6=0,Xl=3,as=0,Nt=!1,p0=1,na=0,Xh=0,Ka=[],Ob=[];const Pp=new Set;function zM(e,t){const n=setTimeout(()=>{Pp.delete(n),e()},t);Pp.add(n)}let Kh=null;function iT(e,t){VM(),Kh=setInterval(e,t)}function VM(){Kh!==null&&(clearInterval(Kh),Kh=null)}function Rs(){for(const e of Pp)clearTimeout(e);Pp.clear(),VM()}function poe(){if(Nt){const e=i6[H.level-1]??i6[0],t=Ob[Math.min(Ob.length-1,as)]??[3e3,5e3];return{blind:e.blind,mul:1,tol:e.tol,lo:t[0],hi:t[1]}}return as<=1?{blind:!1,mul:1,tol:0,lo:1e3,hi:8e3}:as<=3?{blind:!1,mul:.8,tol:0,lo:1e3,hi:8e3}:{blind:!0,mul:.8,tol:0,lo:800,hi:1e4}}function moe(){const e=D("pRemain");if(!e)return;if(!Nt){e.style.display="none",e.textContent="";return}const t=ec(Ka);e.textContent=tc(t),e.style.display="",H.showDiamonds(t)}function JM(){k("pHudRounds").textContent=String(as);const e=D("pHudRoundsWrap");e&&(e.style.display=Nt?"none":""),Es("pLives",Xl,Nt?_t:3),moe()}function aT(){doe()||Fa(k("pwave"),"go")}function goe(){Fa(k("psquare"),"pulse")}function vl(e){return(e/1e3).toFixed(2).replace(".",",")}function WM(){Rs(),Dr("countdown");const e=poe();Sp=e.blind?"B":"A",p0=e.mul,na=e.tol,Ms=e.lo+Math.floor($e()*(e.hi-e.lo+1)),k("pstart").style.display="none",k("pHud").style.display="",k("presult").classList.remove("show"),k("pstage").classList.add("show"),k("psquare").classList.remove("pulse"),k("pinstr").textContent=Nt?"":e.blind?"Prépare-toi · à l'aveugle":"Prépare-toi";let t=3;k("pnum").textContent=String(t),iT(()=>{t--,t>=1?(k("pnum").textContent=String(t),foe()):(VM(),yoe())},Nt?1e3:760)}function yoe(){Dr("target"),k("pinstr").textContent="",k("psquare").classList.remove("pulse"),k("pnum").textContent=Sp==="A"?vl(0):"",aT();const e=Date.now();Sp==="A"&&iT(()=>{const t=Date.now()-e;t<Ms&&(k("pnum").textContent=vl(t))},40),zM(boe,Ms)}function boe(){Rs(),Dr("wait"),Sp==="A"&&(k("pnum").textContent=vl(Ms)),goe(),zM(()=>{k("pnum").textContent="",Dr("ready")},600)}function c6(){if(Lr==="ready")Dr("running"),k("pnum").textContent="",aT(),a6=Date.now();else if(Lr==="running")Dr("result"),HM(Date.now()-a6);else return!1;return!0}function xoe(e,t){const n=k("prows");re(n);const o=document.createElement("div");o.className=`p-verdict ${e?"good":"bad"}`,o.textContent=e?"Réussi":"Manqué";const r=document.createElement("div");r.className="p-gauge";const s=document.createElement("div");s.className="p-gauge-track";for(const a of["p-gauge-band","p-gauge-mid"]){const c=document.createElement("div");c.className=a,s.appendChild(c)}const i=document.createElement("div");i.className=e?"p-gauge-mark":"p-gauge-mark miss",s.appendChild(i),r.append(s),n.append(o,r),i.offsetWidth,requestAnimationFrame(()=>{i.style.left=`${t}%`})}function voe(e,t,n,o){const r=k("prows");re(r);const s=document.createElement("div");s.className=t?`p-verdict ${t}`:"p-verdict",s.textContent=e;const i=o>0?"+":o<0?"−":"",a=o>0?" ↑":o<0?" ↓":"",c=document.createElement("div");c.className="p-detail",c.textContent=`cible ${vl(Ms)} s · toi ${vl(n)} s · écart ${i}${vl(Math.abs(o))} s${a}`,r.append(s,c)}function HM(e){Rs();const t=e-Ms,n=Math.abs(t)/Ms;let o,r="";if(na>0){const i=Math.abs(t);i<=na*.2?(o="Parfait",r="good"):i<=na*.4?(o="Excellent",r="good"):i<=na*.7?o="Bien":i<=na?o="Presque":o="Loin"}else n<=.04*p0?(o="Parfait",r="good"):n<=.08*p0?(o="Excellent",r="good"):n<=.15*p0?o="Bien":n<=.25*p0?o="Presque":o="Loin";as++;const s=o!=="Loin";if(H.signaler(s?"manche-gagnee":"manche-ratee"),s&&Mt.mesurer("parfait",Math.abs(t)),s?(Xh++,cc({scoreEl:k("pHudRounds"),scoreValue:as,host:k("pHud"),combo:Nt?0:Xh,anchor:k("psquare"),perfect:o==="Parfait",tone:"good"})):(Xh=0,Xl--,ac(k("pHud"))),Nt&&Ka.push(s),JM(),Nt){const i=na*2,a=Math.max(1.5,Math.min(98.5,50+t/i*50));xoe(s,a)}else voe(o,r,e,t);if(k("pstage").classList.remove("show"),k("presult").classList.add("show"),k("pinstr").textContent="",Nt){zM(()=>{ls(Ka)?cT():WM()},ys);return}k("pnextBtn").textContent=Xl<=0?"Voir le score":"Suivant"}function cT(){Rs(),GM(),Nt||k("presult").classList.remove("show");const e=Nt&&lu(Ka);sc("pOver",e),Nt?(H.report(e),k("pOverScore").textContent=`${Ka.filter(Boolean).length} / ${Qi}`):k("pOverScore").textContent=`${as} instants saisis`,k("pOver").classList.add("show")}function Moe(){Rs(),Dr("idle"),Xl=3,as=0,Ka=[],JM(),k("pHud").style.display="none",k("pOver").classList.remove("show"),k("pstart").style.display="",k("pstage").classList.remove("show"),k("presult").classList.remove("show"),k("pnum").textContent="",k("pinstr").textContent="",k("psquare").classList.remove("pulse")}function woe(){Rs(),oT(),Dr("idle"),k("pstage").classList.remove("show"),k("presult").classList.remove("show"),k("pOver").classList.remove("show"),k("pHud").style.display="none",k("pstart").style.display="",k("pnum").textContent="",k("pinstr").textContent="",k("parfait").classList.remove("pdefi")}function Ub(){Nt=H.active,Ka=[],Xl=Nt?_t:3,as=0,Xh=0,Ob=Jt(hoe),k("parfait").classList.toggle("pdefi",Nt),JM(),WM()}let l6=!1;function Aoe(){l6||(l6=!0,k("pgoBtn").addEventListener("click",Ub),k("pnextBtn").addEventListener("click",()=>{Xl<=0?cT():WM()}),lc("pOverAgain",()=>{k("pOver").classList.remove("show"),Ub()}),Xo("#parfait .g-cadre").addEventListener("pointerdown",e=>{e.target instanceof Element&&e.target.closest("button")||c6()&&e.preventDefault()}),rr(e=>e.key!=="Enter"&&e.key!==" "&&e.code!=="Space"||Lr!=="ready"&&Lr!=="running"?!1:(e.preventDefault(),c6(),!0),{section:"parfait",allowWhileTyping:!0}),px(()=>{Lr!=="idle"&&Rs()}))}function Coe(){!Nt||Lr==="idle"||Lr==="result"||(Rs(),Dr("result"),HM(Ms*3))}function koe(){!Nt||Lr==="idle"||Lr==="result"||(Rs(),Dr("result"),HM(Ms))}const Loe={key:"parfait",section:"parfait",hudSelector:".g-hud",againButtonId:"pOverAgain",open:Moe,stop:woe,begin:Ub,passer:Coe,reussir:koe},Eoe=.995,Nb=e=>parseFloat(e)||0;function Tp(e,t){for(const n of Array.from(e.children)){const o=getComputedStyle(n);if(o.position==="absolute"||o.position==="fixed")continue;if(o.display==="contents"){Tp(n,t);continue}const r=n.getBoundingClientRect();r.height<=0||(r.top<t.haut&&(t.haut=r.top),r.bottom>t.bas&&(t.bas=r.bottom),n.scrollHeight>n.clientHeight&&Tp(n,t))}return t}function Soe(e){const t=getComputedStyle(e),n=e.getBoundingClientRect().top+Nb(t.borderTopWidth),{bas:o}=Tp(e,{haut:1/0,bas:n});return o>n?o-n+Nb(t.paddingBottom):0}function Poe(e){const t=e.clientHeight;if(t<=0)return 0;const n=e.parentElement;return t+(n?Nb(getComputedStyle(n).paddingBottom):0)}function Toe(e,t){const n=e.getBoundingClientRect(),{haut:o,bas:r}=Tp(e,{haut:1/0,bas:-1/0});if(!(r>o))return n.height/2;const s=(o+r)/2-n.top;return(n.height/2-s*t)/(1-t)}function Doe(e){let t=0;return()=>{e.style.transform="",e.style.transformOrigin="",e.style.justifyContent="flex-start";const n=Poe(e),o=Soe(e);if(e.style.justifyContent="",n<=0||o<=0){t=0;return}t=Math.max(t,o);const r=n/t;if(r>=Eoe)return;const s=Math.round(Toe(e,r)*10)/10||0;e.style.transformOrigin=`50% ${s}px`,e.style.transform=`scale(${r.toFixed(4)})`}}let u6=!1;function Boe(){if(u6)return;u6=!0;const e=eo(".g-cadre > .g-plateau");if(!e.length)return;const t=n=>{const o=Doe(n);let r=!1;const s=()=>{r||(r=!0,requestAnimationFrame(()=>{r=!1,o()}))},i=a=>a.target===n&&a.attributeName==="style";new MutationObserver(a=>{a.every(c=>i(c)||iK(c))||s()}).observe(n,{childList:!0,subtree:!0,attributes:!0,attributeFilter:["class","style"]}),new ResizeObserver(s).observe(n),o()};for(const n of e)t(n)}const Pn={longueur:34,epais:2,poids:3e3,air:2.5,brise:90,segments:9,noeud:1.25},Ki=1/240,f6=.25,Roe=12;class lT{grains=[];t=0;get vide(){return this.grains.length===0}pendre(t,n,o=1){const r=Pn.longueur*o/Pn.segments;this.reprendre(Array.from({length:Pn.segments+1},(s,i)=>({x:0,y:i*r})),t,n)}reprendre(t,n,o){this.grains=t.map(r=>({x:n.x+r.x,y:n.y+r.y,px:n.x+r.x,py:n.y+r.y})),this.t=o}avancer(t,n,o=1,r=!0){if(this.vide){this.pendre(n(t),t,o);return}for(t-this.t>f6&&(this.t=t-f6);this.t+Ki<=t;)this.t+=Ki,this.pas(n(this.t),o,r)}pas(t,n,o){const r=this.grains,s=Pn.segments,i=Pn.longueur*n/s,a=Math.max(0,1-Pn.air*Ki),c=this.t;r[0].x=r[0].px=t.x,r[0].y=r[0].py=t.y;for(let u=1;u<=s;u++){const f=r[u],d=(f.x-f.px)*a,h=(f.y-f.py)*a,p=o?Pn.brise*n*(u/s)*(.8*Math.sin(c*.63+1.3)+.6*Math.sin(c*1.7-u*.35)):0;f.px=f.x,f.py=f.y,f.x+=d+p*Ki*Ki,f.y+=h+Pn.poids*n*Ki*Ki}for(let u=0;u<Roe;u++)for(let f=0;f<s;f++){const d=r[f],h=r[f+1],p=h.x-d.x,m=h.y-d.y,g=Math.hypot(p,m)||1e-6,y=(g-i)/g;f===0?(h.x-=p*y,h.y-=m*y):(d.x+=p*y*.5,d.y+=m*y*.5,h.x-=p*y*.5,h.y-=m*y*.5)}}points(){return this.grains.map(({x:t,y:n})=>({x:t,y:n}))}relatifs(t,n=1){return this.grains.map(({x:o,y:r})=>({x:(o-t.x)/n,y:(r-t.y)/n}))}}const _s=e=>Math.round(e*100)/100;function uT(e){if(e.length<2)return"";const t=e;let n=`M${_s(t[0].x)} ${_s(t[0].y)}`;for(let r=1;r<t.length-1;r++){const s={x:(t[r].x+t[r+1].x)/2,y:(t[r].y+t[r+1].y)/2};n+=`Q${_s(t[r].x)} ${_s(t[r].y)} ${_s(s.x)} ${_s(s.y)}`}const o=t[t.length-1];return`${n}L${_s(o.x)} ${_s(o.y)}`}function Foe(e,t,n,o){if(t.length<2||typeof Path2D>"u")return;const r=t[t.length-1];e.save(),e.strokeStyle=o,e.fillStyle=o,e.lineWidth=Pn.epais*n,e.lineCap="round",e.lineJoin="round",e.stroke(new Path2D(uT(t))),e.beginPath(),e.arc(r.x,r.y,Pn.epais*Pn.noeud*n,0,2*Math.PI),e.fill(),e.restore()}const Kc={descente:1,galbeCol:.5,galbeEcrit:.8,marge:.15},Zh={tenu:0,souplesse:.5,suit:1.4},m0=[12,18.5],$oe=12-2.6,co={trait:1,tranche:.7,ecrit:.6},Dp=new WeakSet,Qb=(e,t)=>{const n=[e,[e[0]+(t[0]-e[0])/3,e[1]+(t[1]-e[1])/3],[e[0]+(t[0]-e[0])*2/3,e[1]+(t[1]-e[1])*2/3],t];return Dp.add(n),n},yh=([e,t])=>[24-e,t],YM=e=>{const t=[yh(e[0]),yh(e[1]),yh(e[2]),yh(e[3])];return Dp.has(e)&&Dp.add(t),t},Ioe=[[12,16.2],[10,15.1],[6.5,14.9],[2.6,15.5]],d6=[Ioe,Qb([2.6,15.5],[2.6,20]),[[2.6,20],[6.5,19.4],[10,19.6],[12,20.8]],Qb([12,20.8],[12,16.2])],h6=[Qb([2.6,20],[2.6,21.6]),[[2.6,20.8],[6.5,20.2],[10,20.4],[12,21.6]],[[2.6,21.6],[6.5,21],[10,21.2],[12,22.4]]],Bp=[[[4.3,16.48],[5.7,16.32],[8.7,16.36],[10.5,16.72]],[[4.3,17.58],[5.5,17.42],[8,17.45],[9.6,17.73]],[[4.3,18.68],[5.3,18.56],[6.6,18.56],[7.8,18.6]]],p6=[YM(Bp[0]),[[13.5,17.82],[15,17.48],[17.2,17.42],[18.6,17.5]],[[13.5,18.92],[14.5,18.7],[15.5,18.62],[16.4,18.61]]],qoe=[[12,20.8],[12,22.4]],_oe=["M5.9 2.2C6 7.6 11 11.2 11.6 11.2H12.4C13 11.2 18 7.6 18.1 2.2","M5.4 2.2H18.6","M5.98 3.2H18.02","M7.83 7.78C6.43 7.18 3.9 5.58 3.9 1.6C3.9 0.4 4.8 -0.1 5.6 0.2C6.2 0.4 6.1 1.3 5.5 1.4","M16.17 7.78C17.57 7.18 20.1 5.58 20.1 1.6C20.1 0.4 19.2 -0.1 18.4 0.2C17.8 0.4 17.9 1.3 18.5 1.4","M12 11.2V12.25","M10.6 12.7a1.4 0.45 0 1 0 2.8 0a1.4 0.45 0 1 0-2.8 0","M12 13.15V14.4","M11.4 14.4H12.6"],fT=(e,t)=>{const n=1-t,o=n*n*n,r=3*n*n*t,s=3*n*t*t,i=t*t*t;return[o*e[0][0]+r*e[1][0]+s*e[2][0]+i*e[3][0],o*e[0][1]+r*e[1][1]+s*e[2][1]+i*e[3][1]]},Ooe=(e,t)=>{const n=1-t,o=r=>3*n*n*(e[1][r]-e[0][r])+6*n*t*(e[2][r]-e[1][r])+3*t*t*(e[3][r]-e[2][r]);return[o(0),o(1)]},dT=e=>e*e*(3-2*e),m6=e=>Math.max(0,Math.min(1,e));function sg(e,t){const n=[];for(const o of e){const r=Dp.has(o)?1:16;for(let s=n.length?1:0;s<=r;s++)n.push(fT(o,s/r))}return t&&n.pop(),n}function hT(e){const t=m6(Math.abs(e-m0[0])/$oe);return dT(m6((t-Zh.tenu)/(1-Zh.tenu)))**Zh.souplesse}function pT([e,t],n){if(n===0)return[e,t];const o=n*Math.PI/180,r=e-m0[0],s=t-m0[1],i=Math.cos(o),a=Math.sin(o);return[m0[0]+r*i-s*a,m0[1]+r*a+s*i]}const ig=(e,t)=>pT(e,t*hT(e[0]));function Uoe(){const e=Bp[0],t=e[3],n=Ooe(e,1),o=Math.hypot(n[0],n[1]),r=[11.4,14.4+Kc.descente];return[r,[r[0],r[1]+Kc.galbeCol],[t[0]+n[0]/o*Kc.galbeEcrit,t[1]+n[1]/o*Kc.galbeEcrit],t]}const mT=Uoe(),Noe=YM(mT);function g6(e,t){const n=t*hT(e[3][0]),o=[];for(let r=0;r<=24;r++){const s=r/24;o.push(pT(fT(e,s),n*s**Zh.suit))}return o}function gT(e,t){const n=(c,u,f=!1)=>({pts:sg(c,f).map(d=>ig(d,e)),k:u,ferme:f}),o=(c,u,f=!1)=>({pts:sg(c.map(YM),f).map(d=>ig(d,-t)),k:u,ferme:f}),r=(c,u)=>({pts:sg([c],!1).map(f=>ig(f,-t)),k:u,ferme:!1}),s=[n(d6,co.trait,!0),o(d6,co.trait,!0),...h6.map(c=>n([c],co.tranche)),...h6.map(c=>o([c],co.tranche)),...Bp.slice(1).map(c=>n([c],co.ecrit)),...p6.slice(1).map(c=>r(c,co.ecrit))],i=g6(mT,e),a=g6(Noe,-t);return{pages:s,ecrits:[n([Bp[0]],co.ecrit),r(p6[0],co.ecrit)],bords:[i,a],gomme:[...i.slice().reverse(),...a]}}function yT(e,t,n){const o=[],r=[],s=e.length-1;return e.forEach((i,a)=>{const c=e[Math.max(0,a-1)],u=e[Math.min(s,a+1)],f=u[0]-c[0],d=u[1]-c[1],h=Math.hypot(f,d)||1,p=(t+(n-t)*dT(a/s))/2;o.push([i[0]-d/h*p,i[1]+f/h*p]),r.push([i[0]+d/h*p,i[1]-f/h*p])}),[...o,...r.reverse()]}const y6=e=>Math.round(e*1e3)/1e3;function Zr(e,t=!1){return"M"+e.map(n=>`${y6(n[0])} ${y6(n[1])}`).join("L")+(t?"Z":"")}const Gr={taille:56,soufflePeriode:2.4,pages:2.4,periode:2.8,premierReflet:.4,refletDuree:.9,refletEcart:.3,refletLong:.14},b6=[{de:.22,a:.84,l:1},{de:.12,a:.72,l:1},{de:.08,a:.86,l:.8}],x6=1.5*24/Gr.taille,v6=[12,22.4],Qoe=e=>e<=0?0:e>=1?1:e<.5?2*e*e:1-Math.pow(-2*e+2,2)/2,joe=(e,t,n)=>{const o=Math.max(0,Math.min(1,(n-e)/(t-e)));return o*o*(3-2*o)};function M6(e,t=!1){const n={dy:0,aile:0,reflets:b6.map(()=>null)};if(t||e<0)return n;const o=Math.sin(2*Math.PI*e/Gr.soufflePeriode)*joe(0,.8,e);n.dy=-3*o,n.aile=Gr.pages*o;const r=e-Gr.premierReflet;if(r>=0){const s=r%Gr.periode;b6.forEach((i,a)=>{const c=(s-a*Gr.refletEcart)/Gr.refletDuree;c>=0&&c<1&&(n.reflets[a]={debut:i.de+Qoe(c)*(i.a-i.de),long:Gr.refletLong*i.l})})}return n}let jb=!1,w6=0,bh=!1;const xh=new lT;let e1=null;function Goe(e){const t=D("accueilCarnet");if(!t)return;const n=e.dy*24/Gr.taille;t.querySelector(".coupe-corps")?.setAttribute("transform",`translate(0 ${n})`),zoe(t,e.aile),t.querySelectorAll(".coupe-reflet").forEach((o,r)=>{const s=e.reflets[r];o.style.opacity=s?"1":"0",s&&(o.style.strokeDasharray=`0 ${s.debut} ${s.long} 2`)})}let A6=0;function zoe(e,t){if(t===A6)return;A6=t;const n=gT(t,t),o=e.querySelectorAll(".coupe-page");n.pages.forEach((i,a)=>o[a]?.setAttribute("d",Zr(i.pts,i.ferme)));const r=e.querySelectorAll(".coupe-ecrit-pied");n.ecrits.forEach((i,a)=>r[a]?.setAttribute("d",Zr(i.pts)));const s=e.querySelectorAll(".coupe-pied");n.bords.forEach((i,a)=>s[a]?.setAttribute("d",Zr(yT(i,x6,x6*co.ecrit),!0))),e.querySelector(".coupe-gomme")?.setAttribute("d",Zr(n.gomme,!0))}function Voe(e){const t=D("accueilCarnet"),n=e[e.length-1];if(!t||!n)return;const o=24/48,r=e.map(a=>({x:v6[0]+a.x*o,y:v6[1]+a.y*o})),s=t.querySelector(".coupe-ficelle");s?.setAttribute("d",uT(r)),s?.setAttribute("stroke-width",String(Pn.epais*o));const i=t.querySelector(".coupe-noeud");i?.setAttribute("cx",String(r[r.length-1].x)),i?.setAttribute("cy",String(r[r.length-1].y)),i?.setAttribute("r",String(Pn.epais*Pn.noeud*o))}function Joe(e){e1=e}function Woe(e,t){if(e&&!jb&&(w6=t,bh=typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches,e1&&!bh?xh.reprendre(e1,{x:0,y:0},0):xh.pendre({x:0,y:0},0),e1=null),jb=e,!e)return;const n=(t-w6)/1e3;Goe(M6(n,bh)),bh||xh.avancer(n,o=>({x:0,y:M6(o).dy})),Voe(xh.points())}function Hoe(){jb=!1}const Ho={largeur:9.5,hauteur:16.5,trait:.6,pied:.75,sousMot:4,ouverture:60,perspective:.19,nuit:.16,fuiteX:.5,fuiteY:.55,poignee:2.2,poigneeEpais:.7,poigneeY:.51,decalage:210,sautSurPlace:3,dureeSurPlace:220,appui:80,ecrasement:.4,etirement:.17,pas:9,hauteurPas:2.5,dureePas:190,sortie:6.5,descente:7,dureeDescente:120,devant:3,enjambee:1.5,dureeSeuil:220,profondeur:10,chemin:40,dureeFond:420,fermeture:220,claque:12,tenue:700,reouverture:500,revient:3,periode:1e4,premier:3e3},bT="http://www.w3.org/2000/svg",Yoe="retour",zu="RETOUR",Za=11,C6=1.3,Xoe=.2*11,Koe=[3.7,13,22.1,32.1,42.5,52.5],Zoe=56.2,xT=e=>e*e*(3-2*e),k6=e=>1-(1-e)**3,Zc=e=>Math.max(0,Math.min(1,e)),Gb=e=>e*Math.PI/180;function ere(e,t,n,o,r){if(n>=t)return`M${t} ${o}H${e}V${r}H${t}Z`;const s=Math.max(e,n);return`M${s} ${o}H${e}V${r}H${s}`}function tre(){return Math.min(Ho.largeur,Ho.largeur*(1-Math.cos(Gb(Ho.ouverture))))}function L6(e,t){const n=Ho,o=Math.max(e,n.largeur+n.trait),r=o/2,s=r-e/2,i=r-n.largeur/2,a=Za+n.sousMot,c=a+n.hauteur;return{large:o,lettres:t.map(u=>s+u),bout:s-n.sortie,x0:i,xR:i+n.largeur,yT:a,yB:c,yS:c-n.pied,vx:i+n.fuiteX*tre(),vy:a+n.fuiteY*n.hauteur}}function nre(e,t){const n=Ho,o=[];let r=0;const s=p=>{o.push({genre:"appui",p,t:r,d:n.appui}),r+=n.appui},i=(p,m,g,y)=>{s(p),o.push({genre:"bond",a:p,b:m,h:g,t:r,d:y}),r+=y},a={x:e.lettres[t],y:Za};i(a,a,n.sautSurPlace,n.dureeSurPlace);const c=a.x-e.bout,u=Math.max(1,Math.round(c/n.pas));let f=a;for(let p=1;p<=u;p+=1){const m={x:a.x-c*p/u,y:Za};i(f,m,n.hauteurPas,n.dureePas),f=m}const d={x:e.x0-n.devant,y:e.yS},h={x:e.vx,y:e.yS};return i(f,d,n.descente,n.dureeDescente),i(d,h,n.enjambee,n.dureeSeuil),s(h),o.push({genre:"fond",t:r,d:n.dureeFond}),{etapes:o,duree:r+n.dureeFond}}function ore(e,t,n,o){const r=Ho;if(o<0)return{x:e.lettres[t],y:Za,sx:1,sy:1,opacite:1,dedans:!1};const s=(i,a)=>i>e.x0&&a>e.yT;for(const i of n.etapes){if(o>=i.t+i.d)continue;const a=Zc((o-i.t)/Math.max(1,i.d));if(i.genre==="appui"){const f=Math.sin(Math.PI*a);return{x:i.p.x,y:i.p.y,sx:1+r.ecrasement*.6*f,sy:1-r.ecrasement*f,opacite:1,dedans:s(i.p.x,i.p.y)}}if(i.genre==="bond"){const f=i.a.x+(i.b.x-i.a.x)*a,d=i.a.y+(i.b.y-i.a.y)*a-i.h*4*a*(1-a),h=r.etirement*Math.sin(Math.PI*a);return{x:f,y:d,sx:1-h*.5,sy:1+h,opacite:1,dedans:s(f,d)}}const c=r.chemin*a**1.4,u=r.profondeur/(r.profondeur+c);return{x:e.vx,y:e.vy+(e.yS-e.vy)*u,sx:u,sy:u,opacite:1-xT(Zc((c-r.chemin*.45)/(r.chemin*.55))),dedans:!0}}return{x:e.vx,y:e.vy,sx:0,sy:0,opacite:0,dedans:!0}}function g0(e){return{angle:Ho.ouverture,lettres:e.lettres.map(t=>({x:t,y:Za,sx:1,sy:1,opacite:1,dedans:!1}))}}function vT(e){return Math.max(...e.map((t,n)=>n*Ho.decalage+t.duree))}function rre(e){const t=Ho;return vT(e)+t.fermeture*1.9+t.tenue+t.reouverture}function sre(e,t,n){const o=Ho,r=vT(t),s=r+o.fermeture,i=s+o.fermeture*.9,a=i+o.tenue,c=a+o.reouverture;if(n<0||n>=c)return g0(e);if(n<r)return{angle:o.ouverture,lettres:t.map((f,d)=>ore(e,d,f,n-d*o.decalage))};if(n<a){const f=e.lettres.map(d=>({x:d,y:Za,sx:1,sy:1,opacite:0,dedans:!1}));return n<s?{angle:o.ouverture*(1-Zc((n-r)/o.fermeture)**2),lettres:f}:n<i?{angle:o.claque*Math.sin(Math.PI*Zc((n-s)/(i-s))),lettres:f}:{angle:0,lettres:f}}const u=Zc((n-a)/o.reouverture);return{angle:o.ouverture*k6(u),lettres:e.lettres.map(f=>({x:f,y:Za-o.revient*(1-k6(u)),sx:1,sy:1,opacite:xT(Zc(u*1.4-.25)),dedans:!1}))}}function Lo(e,t){const n=document.createElementNS(bT,e);return n.setAttribute("class",t),n}function Os(e,t){for(const[n,o]of Object.entries(t))e.setAttribute(n,String(o))}const ire=()=>{try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}};function are(e){const t=Ho;re(e),e.setAttribute("aria-label",Yoe);const n=document.createElementNS(bT,"svg");n.setAttribute("class","porte-retour"),n.setAttribute("aria-hidden","true");const o=Lo("clipPath",""),r="porteRetourCoupe";o.id=r;const s=Lo("rect","");o.append(s);const i=Lo("rect","porte-embrasure"),a=Lo("g","porte-lettres"),c=Lo("g","porte-lettres");c.setAttribute("clip-path",`url(#${r})`);const u=[...zu].map(T=>{const P=Lo("text","porte-lettre");return P.textContent=T,P}),f=Lo("path","porte-trait"),d=Lo("path","porte-trait"),h=Lo("circle","porte-poignee"),p=Lo("line","porte-bec");i.setAttribute("fill-opacity",String(t.nuit)),f.setAttribute("stroke-width",String(t.trait)),d.setAttribute("stroke-width",String(t.trait)),n.append(o,i,a,c,f,d,h,p),e.append(n);let m=Koe,g=Zoe;function y(){const T=Lo("text","porte-lettre porte-mesure");n.append(T);const P=$=>(T.textContent=$,T.getComputedTextLength?.()??0),S=P(zu);if(S>0){const $=Number.parseFloat(getComputedStyle(T).letterSpacing),F=Number.isFinite($)?$:Xoe;g=S-F,m=[...zu].map((R,I)=>P(zu.slice(0,I))+(P(zu[I])-F)/2)}T.remove()}let b=L6(g,m),M=[],x=0;function A(){b=L6(g,m),M=b.lettres.map((S,$)=>nre(b,$)),x=rre(M);const T=t.perspective*t.largeur*Math.sin(Gb(t.ouverture)),P=b.yB+T+t.trait;Os(n,{viewBox:`0 0 ${b.large} ${P}`,width:b.large*C6,height:P*C6})}function w(T){const{x0:P,xR:S,yT:$,yB:F}=b,R=Gb(T.angle),I=S-t.largeur*Math.cos(R),B=t.perspective*t.largeur*Math.sin(R),O=Math.max(0,Math.min(I,S)-P);Os(i,{x:P,y:$,width:O,height:t.hauteur}),Os(s,{x:P-30,y:$-3,width:O+30,height:t.hauteur+6}),Os(d,{d:`M${S} ${$}L${S} ${F}L${I} ${F+B}L${I} ${$-B}Z`}),Os(f,{d:ere(P,S,I,$,F)});const U=Math.abs(S-I)/t.largeur,J=.2,G=I+(S-I)*J,Y=$-B*(1-J),X=Y+(F+B*(1-J)-Y)*t.poigneeY,ve=U>=.2;Os(h,{cx:G,cy:X,r:t.poigneeEpais*.75,opacity:ve?1:0}),Os(p,{x1:G,y1:X,x2:G+(Math.sign(S-I)||1)*t.poignee*U,y2:X,"stroke-width":t.poigneeEpais,opacity:ve?1:0}),u.forEach((z,N)=>{const K=T.lettres[N],Z=K.dedans?c:a;z.parentNode!==Z&&Z.append(z),Os(z,{transform:`translate(${K.x} ${K.y}) scale(${K.sx} ${K.sy})`,opacity:K.opacite})})}let C=0,E=!1;const L=ji({step(){C+=1},draw(){const T=C*1e3/to-t.premier,P=T<0?-1:T%t.periode,S=P<0||P>=x;S&&E||(E=S,w(S?g0(b):sre(b,M,P)))}});return A(),w(g0(b)),{demarrer(){y(),A(),w(g0(b)),C=0,E=!0,!ire()&&!L.running&&L.start()},arreter(){L.stop(),w(g0(b))}}}const Rp="http://www.w3.org/2000/svg",Of=" ",cs={stats:"carnetStats",films:"carnetFilms",pays:"carnetPays",jour:"carnetJour"},cre={stats:"Stats",films:"Titres",pays:"Pays",jour:"Vol du jour"},y0={haut:82,pas:8,rayon:21,coeur:14.5,bord:27,grains:22,largeur:340};let ki=!1,Uf=null,Kl="pixele",Ws=null,Ma="",XM=null,MT=()=>{};function ce(e,t,n){const o=document.createElement(e);return t&&(o.className=t),n!==void 0&&(o.textContent=n),o}function Vu(e,t,n){const o=document.createElementNS(Rp,e);o.setAttribute("class",t);for(const[r,s]of Object.entries(n))o.setAttribute(r,String(s));return o}const $n=(e,t=0)=>e.toLocaleString("fr-FR",{minimumFractionDigits:t,maximumFractionDigits:t}),Ui=(e,t,n)=>`${$n(e)} ${e>1?n:t}`;function Fp(e,t,n){const o=ce("p","carnet-legende");return o.append(ce("b","",t),n),e.append(o),o}const lre=[["duree","Plus long vol"],["distance","Plus longue distance"],["score","Meilleur score"]];function ure(e,t){const n=Math.floor(t/60),o=String(t%60).padStart(n?2:1,"0");n&&e.append(String(n),ce("small","","min")),e.append(o,ce("small","","s"))}const fre=e=>e>=60?`${Math.floor(e/60)} min ${String(e%60).padStart(2,"0")} s`:`${e} s`;function dre(){const e=ce("div","carnet-vol"),t={duree:x0(CP),score:x0("zephyr"),distance:x0(AP)},n=Mt.dernierVol;for(const[o,r]of lre){const s=t[o],i=ce("div","carnet-vol-case");i.append(ce("div","carnet-etq",r));const a=ce("div",s>0?"carnet-grand":"carnet-grand rien");if(s<=0?a.textContent="—":o==="duree"?ure(a,s):o==="distance"?a.append($n(s),ce("small","","m")):a.textContent=$n(s),i.append(a),s>0&&n){const c=n[o],u=c>=s,f=ce("div",u?"carnet-suite battu":"carnet-suite"),d=ce("div","carnet-jauge");d.setAttribute("aria-hidden","true");const h=ce("i","");h.style.width=`${Math.min(1,c/s)*100}%`,d.append(h);const p=o==="duree"?fre(c):o==="distance"?`${$n(c)} m`:$n(c);f.append(d,ce("div","carnet-dernier",u?"record battu au dernier vol":`dernier vol${Of}: ${p}`)),i.append(f)}e.append(i)}return e}function hre(){const{n:e,nuls:t}=Mt.vols;if(e===0)return null;const n=`sur${Of}${$n(e)}`,o=t===0?`aucun vol fini à 0 ${n}`:`${$n(t)} vol${t>1?"s":""} ${n} fini${t>1?"s":""} à 0`;return ce("div","carnet-nuls",o)}function wT(e,t,n=!1){const o=ce("button","carnet-plus");o.type="button",o.dataset.feuille=e,o.setAttribute("aria-label",`Ouvrir : ${t}`);const r=ce("i","carnet-croix");return r.setAttribute("aria-hidden","true"),o.append(r),n&&o.append(ce("span","carnet-etq",t)),o.addEventListener("click",s=>{s.stopPropagation(),e==="pays"&&Ma&&(Ma="",$p()),KM(e),k("carnetFermer").focus({preventScroll:!0})}),o}function AT(){const e=new Map(fr.map(t=>[t.title,t.year==="—"?"":t.year]));return{titres:Mt.reconnus("pixele").filter(t=>e.has(t)),annees:e}}function pre(e){if(e==="pixele"){const t=AT().titres.length;return["films",t>0?Ui(t,"titre","titres"):"titres"]}if(e==="carte"){const t=Mt.reconnus("carte").length;return["pays",t>0?Ui(t,"pays","pays"):"pays"]}return null}const mre=e=>e.gagnes>0?"v":e.joues>0?"t":"n";function gre(){const e=ce("div","carnet-liste");for(const t of Al){const n=Mt.niveaux(t),o=ce("div",t===Kl?"carnet-jeu ouvert":"carnet-jeu");o.dataset.jeu=t;const r=ce("button","carnet-jeu-nom",Yy[t]);r.type="button",r.setAttribute("aria-pressed",String(t===Kl));const s=n.filter(u=>u.gagnes>0).length;r.setAttribute("aria-label",`${Yy[t]}, ${Ui(s,"niveau validé","niveaux validés")} sur ${n.length}`);const i=ce("span","carnet-jeu-tete");i.append(r);const a=pre(t);a&&i.append(wT(a[0],a[1]));const c=ce("span","carnet-pts");c.setAttribute("aria-hidden","true");for(const u of n)c.append(ce("i",mre(u)));o.append(i,c),o.addEventListener("click",()=>xre(t)),e.append(o)}return e}function yre(e,t){const{haut:n,rayon:o,bord:r}=y0,s=2*Math.PI*o,i=t/e.length,a=u=>[(u+.5)*i,n-o-4-u*y0.pas],c=document.createElementNS(Rp,"svg");c.setAttribute("viewBox",`0 0 ${t} ${n}`),c.setAttribute("role","img"),c.setAttribute("aria-label","Les cinq niveaux");for(let u=0;u+1<e.length;u++){const[f,d]=a(u),[h,p]=a(u+1),m=Math.hypot(h-f,p-d),g=(h-f)/m,y=(p-d)/m,b=(e[u]?.gagnes??0)>0&&(e[u+1]?.gagnes??0)>0;c.append(Vu("line",b?"carnet-lien fait":"carnet-lien",{x1:f+g*r,y1:d+y*r,x2:h-g*r,y2:p-y*r}))}return e.forEach((u,f)=>{const[d,h]=a(f);if(u.joues===0)c.append(Vu("circle","carnet-piste jamais",{cx:d,cy:h,r:o,"stroke-dasharray":`0.1 ${s/y0.grains-.1}`}));else{const m=u.gagnes>0;c.append(Vu("circle",m?"carnet-piste valide":"carnet-piste",{cx:d,cy:h,r:o})),m&&c.append(Vu("circle","carnet-coeur",{cx:d,cy:h,r:y0.coeur}))}const p=Vu("text",u.gagnes>0?"carnet-chiffre":"carnet-chiffre gris",{x:d,y:h+.5});p.textContent=String(f+1),c.append(p)}),c}function CT(){const e=D("carnetMontee");e&&(re(e),e.append(yre(Mt.niveaux(Kl),e.clientWidth||y0.largeur)))}const Ju=e=>`moy. ${$n(e/1e3,1)}${Of}s`,bre={pixele:Ju,memoire:Ju,carte:Ju,compte:Ju,pansophie:Ju,code:e=>`${$n(e,1)} ${e<2?"essai":"essais"}`,parfait:e=>`±${Of}${$n(e/1e3,2)}${Of}s`};function kT(){const e=k("carnetDetail");re(e);const t=ce("div","carnet-anneaux");t.id="carnetMontee";const n=ce("div","carnet-chiffres");for(const o of Mt.niveaux(Kl)){const r=ce("div","carnet-chiffre-niveau");o.gagnes>0&&(r.append(ce("span","",Ui(o.joues,"joué","joués")),ce("span","",Ui(o.gagnes,"validé","validés"))),o.moyenne!==null&&r.append(ce("b","",bre[Kl](o.moyenne)))),n.append(r)}e.append(t,n),CT()}function xre(e){Kl=e;for(const t of eo(".carnet-jeu",k(cs.stats))){const n=t.dataset.jeu===e;t.classList.toggle("ouvert",n),t.querySelector(".carnet-jeu-nom")?.setAttribute("aria-pressed",String(n))}kT()}function vre(){const e=k(cs.stats);re(e);const t=ce("div","carnet-sous-vol"),n=hre();n&&t.append(n),t.append(wT("jour","vol du jour",!0));const o=ce("div","carnet-tete-vol");o.append(dre(),t);const r=ce("div","carnet-jeux"),s=ce("div","carnet-detail");s.id="carnetDetail",r.append(gre(),s),e.append(o,r),kT()}function Mre(){const e=k(cs.films);re(e);const{titres:t,annees:n}=AT();if(t.length===0){Fp(e,"Aucun titre",` reconnu sur ${$n(fr.length)}`),e.append(ce("p","carnet-vide","Les titres reconnus dans Oracle s’écrivent ici."));return}Fp(e,Ui(t.length,"titre","titres"),`${t.length>1?" reconnus":" reconnu"} sur ${$n(fr.length)}`);const o=ce("div","carnet-films");for(const r of t.slice().reverse()){const s=ce("div","carnet-film");s.append(ce("span","carnet-titre",r),ce("span","carnet-an",n.get(r))),o.append(s)}e.append(o)}function wre(e){const t=c7(e),[n,o,r,s]=t.vb,i=Math.max(r,s),a=document.createElementNS(Rp,"svg");a.setAttribute("viewBox",`${n+r/2-i/2} ${o+s/2-i/2} ${i} ${i}`),a.setAttribute("aria-hidden","true");const c=document.createElementNS(Rp,"path");return c.setAttribute("d",t.d),a.append(c),a}function $p(){const e=k(cs.pays);re(e);const t=new Set(Mt.reconnus("carte")),n=Ws?Ws.filter(i=>t.has(i.fr)).length:t.size,o=Ws?` sur ${$n(Ws.length)}`:"",r=n>0?Fp(e,Ui(n,"pays","pays"),`${n>1?" reconnus":" reconnu"}${o}`):Fp(e,"Aucun pays",` reconnu${o}`);if(Ma&&t.has(Ma)&&r.append(` · ${Ma}`),!Ws)return;const s=ce("div","carnet-pays carnet-corps");for(const i of Ws){if(!t.has(i.fr)){const c=ce("div","carnet-case");c.append(ce("span","carnet-point")),s.append(c);continue}const a=ce("button","carnet-case");a.type="button",a.setAttribute("aria-label",i.fr),a.append(wre(i)),a.addEventListener("click",()=>{Ma=i.fr;const c=e.scrollTop;$p(),e.scrollTop=c}),s.append(a)}e.append(s)}function Are(){const e=k(cs.jour);re(e);const t=ce("div","carnet-jour"),n=pi.resultat(),o=ce("div","carnet-ligne");n.essais===0?o.append(ce("span","","pas encore volé aujourd’hui")):o.append(n.meilleur>0?`Meilleur du jour ${$n(n.meilleur)}`:"Aucun vol fini",ce("span","",` · ${Ui(n.essais,"essai","essais")}`));const r=ce("button","btn carnet-voler","Voler");r.type="button",r.addEventListener("click",()=>{Ip(),pi.armer(),MT()}),t.append(ce("div","carnet-date",new Date().toLocaleDateString("fr-FR",{weekday:"long",day:"numeric",month:"long"})),o,r),e.append(t)}function KM(e,t=!0){const n=cs[e??"stats"],o=cs[Uf??"stats"],r=k(n);if(!(n===o&&r.classList.contains("ouverte"))){k("carnet").style.setProperty("--sens",e?"1":"-1");for(const s of Object.values(cs)){const i=k(s);i.classList.toggle("part",t&&s===o&&s!==n),s!==n&&i.classList.remove("ouverte")}t&&r.offsetWidth,r.classList.add("ouverte"),r.scrollTop=0,Uf=e,k("carnetTitre").textContent=cre[e??"stats"]}}function E6(){const e=Uf;e&&(KM(null),k(cs.stats).querySelector(`.carnet-plus[data-feuille="${e}"]`)?.focus({preventScroll:!0}))}function Cre(){return ki}function ZM(e){Woe(e,performance.now()),D("accueilCarnet")?.classList.toggle("on",e)}function kre(){const e=D("carnet");ki||!e||(ki=!0,Ma="",vre(),Mre(),$p(),Are(),Ws||a7().then(t=>{Ws=t,ki&&$p()},()=>{}),KM(null,!1),e.classList.add("ouvert"),e.setAttribute("aria-hidden","false"),XM?.demarrer(),D("home")?.classList.add("feuillete"),e.focus({preventScroll:!0}))}function Ip(e=!1){if(!ki)return;ki=!1;const t=D("carnet");t?.classList.remove("ouvert"),t?.setAttribute("aria-hidden","true"),D("home")?.classList.remove("feuillete"),XM?.arreter(),Hoe(),e&&D("accueilCarnet")?.focus({preventScroll:!0})}function Lre(e){MT=e;const t=k("accueilCarnet");t.addEventListener("click",n=>{n.stopPropagation(),t.classList.contains("on")&&kre()}),XM=are(k("carnetFermer")),k("carnetFermer").addEventListener("click",()=>{Uf?E6():Ip(!0)}),window.addEventListener("resize",()=>{ki&&CT()}),rr(n=>!ki||n.key!=="Escape"?!1:(Uf?E6():Ip(!0),!0),{section:"home",priority:1})}const vh={fenetre:450,appui:120,lent:400};function S6(e){let t=0,n=0;for(const o of e)t+=o.p.pitch,n+=o.p.roll;return{pitch:t/e.length,roll:n/e.length}}class Ere{ecart={pitch:0,roll:0};mesures=[];lent=null;dernier=null;ajouter(t,n){const o=this.dernier===null?0:Math.max(0,Math.min(100,n-this.dernier));for(this.dernier=n,this.mesures.push({t:n,p:t});this.mesures.length>1&&n-this.mesures[0].t>vh.fenetre*2;)this.mesures.shift();const r=this.lent===null?1:1-Math.exp(-o/vh.lent);this.lent=this.lent?{pitch:this.lent.pitch+(t.pitch-this.lent.pitch)*r,roll:this.lent.roll+(t.roll-this.lent.roll)*r}:{...t},this.ecart={pitch:t.pitch-this.lent.pitch,roll:t.roll-this.lent.roll}}reference(t){const n=this.mesures.filter(r=>r.t<=t),o=n.filter(r=>r.t>=t-vh.fenetre&&r.t<=t-vh.appui);return o.length?S6(o):n.length?S6(n):null}}const t1=3e3,LT=1.2,zb=60,Us=20,Vr=.75,Nf=42*Vr,ET=23*Vr;function Sre(e){let t=e;return()=>{t=t+1831565813|0;let n=Math.imul(t^t>>>15,1|t);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}}const Pre=(()=>{const e=Sre(7),t=[],n=6;let o=[];const r=()=>{if(o.length===0){o=Array.from({length:n},(s,i)=>i);for(let s=n-1;s>0;s--){const i=Math.floor(e()*(s+1));[o[s],o[i]]=[o[i]??0,o[s]??0]}}return((o.pop()??0)+e())/n};for(let s=40;s<t1-20;){const i=e();let a=0;if(i<.14)t.push({t:"gate",x:s,y:.3+e()*.4,gap:50+e()*40}),a=Nf/Vr;else if(i<.4)t.push({t:"dot",x:s,y:r(),s:(9+e()*14)*Vr});else if(i<.6)t.push({t:"square",x:s,y:r(),s:(9+e()*14)*Vr});else if(i<.8)t.push({t:"diamond",x:s,y:r(),s:(9+e()*14)*Vr});else{const c=(25+e()*33)*Vr,u=(9+e()*9)*Vr;t.push(e()<.5?{t:"bar",x:s,y:r(),w:c,h:u}:{t:"bar",x:s,y:r(),w:u,h:c})}s+=32+e()*30+a}return t})();function Tre(e,t){return((e.x-t)%t1+t1)%t1-zb}function ST(e,t){const n=[];for(const o of Pre){const r=Tre(o,e);r<-zb||r>t+zb||n.push({...o,x:r})}return n}function P6(e,t,n,o,r,s){e.beginPath(),e.moveTo(t+s,n),e.arcTo(t+o,n,t+o,n+r,s),e.arcTo(t+o,n+r,t,n+r,s),e.arcTo(t,n+r,t,n,s),e.arcTo(t,n,t+o,n,s),e.closePath()}function T6(e,t,n,o){for(const r of ST(o,t)){const s=r.x,i=r.y*n;if(r.t==="gate"){const a=r.gap/2+ET;e.fillStyle=et;for(const c of[-1,1])e.beginPath(),e.moveTo(s,i+c*a),e.lineTo(s+Nf,i+c*a),e.lineTo(s+Nf/2,i+c*r.gap/2),e.closePath(),e.fill()}else{if(e.fillStyle=W,r.t==="dot")e.beginPath(),e.arc(s,i,r.s/2,0,7);else if(r.t==="square")P6(e,s-r.s/2,i-r.s/2,r.s,r.s,4*Vr);else if(r.t==="diamond"){const a=r.s*.62;e.beginPath(),e.moveTo(s,i-a),e.lineTo(s+a,i),e.lineTo(s,i+a),e.lineTo(s-a,i),e.closePath()}else r.t==="bar"&&P6(e,s-r.w/2,i-r.h/2,r.w,r.h,Math.min(r.w,r.h)/2);e.fill()}}}const Cc=.5;class Dre{constructor(t){this.cv=t}dessiner(t,n,o,r,s,i="droit"){if(this.cv.style.opacity=String(s),s<=.005||t<=0||n<=0)return;const a=this.cv.getContext("2d");if(!a)return;const c=Math.ceil((t+2*Us)*Cc),u=Math.ceil((n+2*Us)*Cc);(this.cv.width!==c||this.cv.height!==u)&&(this.cv.width=c,this.cv.height=u),a.setTransform(Cc,0,0,Cc,Us*Cc,Us*Cc),a.globalAlpha=1,a.clearRect(-Us,-Us,t+2*Us,n+2*Us),!(r<=.005)&&(a.globalAlpha=r,i==="couche"?(a.transform(0,1,-1,0,t,0),T6(a,n,t,o)):T6(a,t,n,o),a.globalAlpha=1)}cacher(){this.cv.style.opacity="0"}}const Ne=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)},Zl=e=>1-(1-Math.max(0,Math.min(1,e)))**3,eu=e=>{const t=Math.max(0,Math.min(1,e));return t<.5?4*t*t*t:1-(-2*t+2)**3/2},Bre=e=>{const t=Math.max(0,Math.min(1,e))-1;return 1+2.2*t*t*t+1.2*t*t};function PT(){return{dx:0,dy:0,saut:0,sx:1,sy:1,rot:0,queue:0,ouv:1,peur:0,regard:[1,0],rieur:!1}}const go={descente:56,remontee:38,pose:40},Od=(()=>{let e=0;const t={};for(const n of Object.keys(go))t[n]=e,e+=go[n];return t.fin=e,t})(),Rre=Od.fin,D6=440,B6=22,Fre=.82;function TT(e,t){const n=Od,o=-t*Fre;if(e<n.remontee){const r=e/go.descente;return D6+(o-D6)*Math.sin(Math.PI/2*r)}if(e<n.pose){const r=(e-n.remontee)/go.remontee;return o+(B6-o)*eu(r)}if(e<n.fin){const r=(e-n.pose)/go.pose;return B6*(1-eu(r))-5*Math.sin(Math.PI*r)*(1-r)}return 0}function $re(e,t){const n=PT(),o=Od;if(n.saut=TT(e,t),e<o.remontee){const r=e/go.descente,s=Ne((r-.45)/.55);n.rot=.18*(1-s)-.3*s,n.sy=1+.1*(1-s)-.04*s,n.sx=1-.05*(1-s)+.06*s,n.peur=.35*(1-s),n.regard=s<.5?[.3,1]:[.6,-.6],n.queue=(1.2+2*s)*Math.sin(e*(.45+.35*s))}else if(e<o.pose){const r=(e-o.remontee)/go.remontee,s=Math.sin(Math.PI*r);n.rot=-.3+.3*Ne(r),n.sy=.96+.04*Ne(r/.3)+.08*s,n.sx=2-n.sy,n.regard=r<.6?[.5,-.8]:[.8,.3],n.queue=1.6*Math.sin(e*.5)*(1-r)+.6*Math.sin(e*.2)}else if(e<o.fin){const r=(e-o.pose)/go.pose,s=1-Ne(r);n.rot=.06*Math.sin(r*Math.PI*2)*s,n.sy=1+.04*Math.sin(Math.PI*r)*s,n.sx=2-n.sy,n.regard=r<.5?[.8,.3]:[1,0],n.queue=.6*Math.sin(e*.2)*s}return n}function Ire(e,t){const n=Od,o=[],r=TT(e,t);if(e<n.pose){const s=1/(1+Math.max(0,r+t)/70),i=e<n.remontee?Ne(e/go.descente*1.6):1-Ne((e-n.remontee)/go.remontee*1.6);o.push([t,s,i])}if(e>=n.remontee){const s=(e-n.remontee)/(go.remontee+go.pose);o.push([0,1/(1+Math.max(0,r)/70),Ne((s-.4)/.6)])}return o}const kc=[[0,[1,0]],[50,[.3,-1]],[118,[1,.35]],[180,[-.8,.2]],[232,[.5,1]],[290,[1,-.3]],[345,[.35,.25]]];function qre(e){const t=(e%400+400)%400;let n=0;for(;n+1<kc.length&&kc[n+1][0]<=t;)n++;const o=kc[(n+kc.length-1)%kc.length][1],[r,s]=kc[n],i=Ne((t-r)/6);return[o[0]+(s[0]-o[0])*i,o[1]+(s[1]-o[1])*i]}function R6(e){return e>=0&&e<9?Math.abs(e-4.5)/4.5:1}const Vb=170,DT=300,n1=34;function _re(e,t){const n=Math.sin(e*2*Math.PI/80),o={dx:0,dy:3.5*Math.sin(e*2*Math.PI/156),saut:0,sx:1+.025*n,sy:1-.025*n,rot:.06*Math.sin(e*2*Math.PI/222+1)-.06*Math.sin(1),queue:.9*Math.sin(e*.11)*(.55+.45*Math.sin(e*.013)),ouv:Math.min(R6(e%197),R6(e%431-14)),peur:0,regard:qre(e),rieur:!1};if(t&&e>=Vb){const r=(e-Vb)%DT;if(r<10){const s=Ne(r/10);o.sy*=1-.16*s,o.sx*=1+.1*s}else if(r<n1){const s=(r-10)/24,i=Math.cos(Math.PI*s);o.saut=96*s*(1-s),o.sy*=1+.12*i,o.sx*=1-.06*i,o.rot-=.14*Math.sin(Math.PI*s),o.regard=[.6,-.6]}else if(r<n1+10){const s=Math.sin(Math.PI*(r-n1)/10);o.sy*=1-.14*s,o.sx*=1+.1*s}}return o}const Ln={trace:24,fleche:30,flecheTrace:16,rotation:62,rotationDuree:34,flecheFin:112,rappel:162,rappelPeriode:110},e3=Math.PI/2;function Ore(e){return-e3*Bre((e-Ln.rotation)/Ln.rotationDuree)}const Ure=!1;function BT(e,t){return 0}function Nre(e){const t=(n,o)=>({k:Zl(n/Ln.flecheTrace),alpha:1-Ne((n-o)/14)});if(e>=Ln.fleche&&e<Ln.flecheFin+14)return t(e-Ln.fleche,Ln.flecheFin-Ln.fleche);if(e>=Ln.rappel){const n=(e-Ln.rappel)%Ln.rappelPeriode;if(n<56)return t(n,42)}return{k:0,alpha:0}}function RT(e){return e===270||e===-90?1:-1}const oa={toursMax:1,oiseau:1,dureeMin:54,dureeMax:84,freinage:3};function FT(e,t=Math.random){const n=()=>({tours:Math.min(oa.toursMax,Math.floor(t()*(oa.toursMax+1)))+.25,duree:Math.round(oa.dureeMin+t()*(oa.dureeMax-oa.dureeMin))});return{oiseau:{...n(),tours:oa.oiseau},lettres:Array.from({length:e},n)}}function Qre(e){return 1-(1-Math.max(0,Math.min(1,e)))**oa.freinage}function $T(e,t,n=.25){return t*n*4*e3*(1-Qre(e))}const IT={ecart:5};function jre(e){return Math.max(0,...e.lettres.map((t,n)=>n*IT.ecart+t.duree))}function Gre(e,t,n,o){return $T((t-e*IT.ecart)/o.duree,n,o.tours)}const Jb=34;function zre(e,t,n){return(e+t*e3)*(1-eu(n/Jb))}const Vre=34;function Jre(e,t,n){if(!(n||!(t>=0&&t<Vre))){if(t<7){const o=Zl(t/7);e.sy*=1-.22*o,e.sx*=1+.14*o}else if(t<24){const o=(t-7)/17;e.saut+=72*o*(1-o),e.sy*=1+.1*Math.cos(Math.PI*o)}else{const o=Math.sin(Math.PI*(t-24)/10);e.sy*=1-.1*o,e.sx*=1+.07*o}t>=3&&t<30&&(e.rieur=!0)}}const qp=60;function Wre(e){return e===null||e<=0?1:1-2*Ne((e-10)/35)}function t3(e,t){return t.h>0?e.h/t.h:1}function Hre(e,t,n,o){const r=t3(t,n),s=o>0,i=d=>(d-t.w/2)/r+n.w/2,a=d=>(d-t.h/2)/r+n.h/2,c=d=>s?t.w-d:d,u=d=>s?t.h-d:d,f=[];for(const d of ST(e,t.w)){const h=d.y*t.h;if(d.t==="gate"){const p=s?c(d.x+Nf):d.x;f.push({t:"gate",x:i(p),w:Nf/r,cy:a(u(h)),gap:d.gap/r,half:(d.gap/2+ET)/r,scored:!1,flash:0})}else d.t==="bar"?f.push({t:"bar",x:i(c(d.x)),y:a(u(h)),w:d.w/r,h:d.h/r}):f.push({t:d.t,x:i(c(d.x)),y:a(u(h)),s:d.s/r})}return f}function Yre(e,t){return LT/t3(e,t)}function Xre(e,t,n){const o=t3(t,n),r=(s,i)=>s+(i-s)*e;return{echelle:r(o,1),cx:r(t.w/2,n.x+n.w/2),cy:r(t.h/2,n.y+n.h/2)}}function Kre(e){return eu(e/qp)}function Zre(e){return Ne((e-qp*.4)/(qp*.6))}const Dt={entre:.3,touche:2.8,cote:1,ecart:40,battements:4,ailes:38,freinage:45,balance:10,maladresse:1};function qT(){const e=Dt.touche-Dt.entre,t=Dt.touche,n=t+.32,o=n+.3,r=o+.38;return{entre:Dt.entre,plane:Dt.entre+e*.38,freine:Dt.entre+e*.68,touche:t,saut:n,reTouche:o,repos:r,fin:r+.4}}const _T=(22.4-12)/24,oo=(e,t,n)=>{const o=Math.max(0,Math.min(1,(n-e)/(t-e)));return o*o*(3-2*o)};function ag(e,t){const n=e.length;if(t<=e[0][0])return e[0][1];if(t>=e[n-1][0])return e[n-1][1];let o=0;for(;e[o+1][0]<t;)o++;const r=p=>p===0||p===n-1?0:(e[p+1][1]-e[p-1][1])/(e[p+1][0]-e[p-1][0]),[s,i]=e[o],[a,c]=e[o+1],u=a-s,f=(t-s)/u,d=f*f,h=d*f;return i*(2*h-3*d+1)+r(o)*u*(h-2*d+f)+c*(-2*h+3*d)+r(o+1)*u*(h-d)}function Mh(e,t){const n=e.length-1,o=Math.max(0,Math.min(1,t))*n,r=Math.min(n-1,Math.floor(o)),s=o-r,i=h=>e[Math.max(0,Math.min(n,h))],[a,c,u,f]=[i(r-1),i(r),i(r+1),i(r+2)],d=h=>.5*(2*c[h]+(-a[h]+u[h])*s+(2*a[h]-5*c[h]+4*u[h]-f[h])*s*s+(-a[h]+3*c[h]-3*u[h]+f[h])*s*s*s);return[d(0),d(1)]}function F6(e){const t=Dt.cote,n=e.taille/2,o=e.cible.x,r=Math.max(e.nom.droite+n+10,o+140),s=Math.max(n+4,Math.min(e.w-n-4,r)),i=t>0?e.oiseau.droite+Dt.ecart+n:e.oiseau.gauche-Dt.ecart-n,a={x:e.cible.x+8*Dt.maladresse*t,y:e.cible.y};return{aCote:a,cles:[[s+6*t,-e.taille],[s,e.nom.haut+15],[i+18*t,e.oiseau.haut-10],[i,(e.oiseau.haut+e.oiseau.bas)/2+25],[o+(i-o)*.5,Math.max(e.oiseau.bas+10,a.y-34)],[a.x,a.y]]}}function ese(e){return[[e.entre,Dt.battements],[e.plane-.06,Dt.battements],[e.plane+.06,1.4],[e.freine-.06,1.4],[e.freine+.06,4.4],[e.touche,4.4],[e.touche+.1,3.4],[e.saut+.1,3.4],[e.reTouche,3],[e.repos,1]]}function tse(e){return[[e.entre,Dt.ailes],[e.plane-.06,Dt.ailes],[e.plane+.1,2],[e.freine-.06,2],[e.freine+.08,Dt.freinage],[e.touche-.02,0],[e.touche+.08,0],[e.saut-.04,0],[e.saut+.04,24],[e.reTouche-.04,20],[e.reTouche+.08,0]]}function nse(e){return[[e.entre,10],[e.plane-.06,10],[e.plane+.12,22],[e.freine-.06,20],[e.freine+.08,18],[e.touche-.02,16],[e.touche+.07,-8],[e.touche+.22,3],[e.saut-.04,3],[e.saut+.06,14],[e.reTouche-.02,12],[e.reTouche+.07,-5],[e.reTouche+.22,2],[e.repos,0]]}const Lc=1/240;class ose{constructor(t){this.scene=t}horaire=qT();signature="";phases=[];parcours=[];longueurs=[];ficelle=new lT;relayee=!1;get k(){return this.scene.taille/48}attache(t){const n=this.etat(Math.max(t,this.horaire.entre));return{x:n.x,y:n.y+_T*this.scene.taille}}avancerFicelle(t){const n=this.horaire;t<n.entre||this.ficelle.avancer(Math.min(t,n.fin),o=>this.attache(o),this.k)}relaisFicelle(){return this.relayee||this.ficelle.vide?null:(this.relayee=!0,this.avancerFicelle(this.horaire.fin),this.ficelle.relatifs(this.attache(this.horaire.fin),this.k))}table(){const t=JSON.stringify(this.scene);if(t===this.signature)return;this.signature=t;const n=this.horaire,o=ese(n),r=Math.ceil((n.fin-n.entre)/Lc)+2,s=[],i=[];let a=0,c=0;for(let m=0;m<r;m++){const g=n.entre+m*Lc;s.push(a),i.push(c);const y=Math.max(0,-Math.cos(a));let b=0;g<n.plane?b=1+.55*y:g<n.freine?b=1-.25*oo(n.plane,n.freine,g):g<n.touche&&(b=.75*Math.pow(1-(g-n.freine)/(n.touche-n.freine),.9)*(1-.6*y)),c+=b*Lc,a+=2*Math.PI*ag(o,g)*Lc}const u=i[Math.round((n.touche-n.entre)/Lc)]||1;this.phases=s,this.parcours=i.map(m=>Math.min(1,m/u));const{cles:f}=F6(this.scene),d=[0];let h=Mh(f,0);for(let m=1;m<=400;m++){const g=Mh(f,m/400);d.push(d[m-1]+Math.hypot(g[0]-h[0],g[1]-h[1])),h=g}const p=d[400]||1;this.longueurs=d.map(m=>m/p)}parametre(t){const n=this.longueurs;if(t<=0)return 0;if(t>=1)return 1;let o=0,r=n.length-1;for(;r-o>1;){const i=o+r>>1;n[i]<t?o=i:r=i}const s=(t-n[o])/(n[r]-n[o]||1);return(o+s)/(n.length-1)}lire(t,n){const o=(n-this.horaire.entre)/Lc;if(o<=0)return t[0]??0;const r=Math.min(t.length-2,Math.floor(o)),s=o-r;return t[r]+(t[r+1]-t[r])*s}etat(t){const n=this.horaire;if(t<n.entre)return null;this.table();const o=this.scene,{cles:r,aCote:s}=F6(o),i=Dt.maladresse,a=(t-n.entre)/(n.touche-n.entre),c=a>=1?1:this.parametre(this.lire(this.parcours,t));let[u,f]=Mh(r,c);const d=Mh(r,Math.min(1,c+.01))[0]-u,h=this.lire(this.phases,t);let p=ag(tse(n),t);t>n.freine+.08&&t<n.touche&&(p=Dt.freinage*Math.pow(1-(t-n.freine)/(n.touche-n.freine),.9));let m=ag(nse(n),t)+p*Math.sin(h);const g=i*26*oo(n.touche-.02,n.touche+.06,t)*(1-oo(n.saut-.14,n.saut-.02,t));let y=m+g,b=0,M=1,x=1;if(a<1){const A=.18-.1*oo(n.freine-.05,n.freine+.15,t);f+=A*p*Math.sin(h),b=Math.max(-8,Math.min(8,d*2))*(1-oo(n.freine-.1,n.freine+.1,t)),b+=-13*oo(n.freine-.06,n.freine+.2,t)*(1-oo(n.touche-.1,n.touche,t));const w=oo(n.plane-.05,n.plane+.15,t)*(1-oo(n.freine-.15,n.freine,t))*oo(o.nom.bas+20,o.nom.bas+110,f),C=2*Math.PI*(t-n.plane)/1.4;u+=Dt.balance*Math.sin(C)*w,b+=7*Math.cos(C)*w,y+=5*Math.cos(C)*w,m-=5*Math.cos(C)*w}else{const A=(L,T)=>t>=L?T*Math.exp(-(t-L)/.08)*Math.cos((t-L)*30):0,w=A(n.touche,.14)+A(n.reTouche,.08);x=1-w,M=1+.6*w;const C=(L,T,P)=>t>=L?T*Math.exp(-(t-L)/.28)*Math.sin((t-L)*P):0;if(b=C(n.touche,-11*i,13)+C(n.reTouche,Dt.cote*4*i,15),t<n.saut)u=s.x,f=s.y;else if(t<n.reTouche){const L=(t-n.saut)/(n.reTouche-n.saut);u=s.x+(o.cible.x-s.x)*L*L*(3-2*L),f=o.cible.y-9*i*4*L*(1-L)}else u=o.cible.x,f=o.cible.y;const E=oo(n.repos,n.fin,t);b*=1-E,M=1+(M-1)*(1-E),x=1+(x-1)*(1-E)}if(y=Math.max(-35,Math.min(70,y)),m=Math.max(-35,Math.min(70,m)),t>=n.repos){const A=oo(n.repos,n.fin,t);y*=1-A,m*=1-A}return{x:u,y:f,rot:b,ex:M,ey:x,aG:y,aD:m,fini:t>=n.fin}}}let $6=null;function rse(){return typeof Path2D>"u"?null:($6??=_oe.map(e=>new Path2D(e)),$6)}let Ec=null;function sse(e){return Ec??=document.createElement("canvas"),(Ec.width!==e.width||Ec.height!==e.height)&&(Ec.width=e.width,Ec.height=e.height),Ec.getContext("2d")}function ise(e,t,n,o,r){const s=rse();if(!s||t.fini)return;const i=sse(e.canvas);if(!i)return;const a=n/24,c=o/a,u=A=>{A.strokeStyle=r,A.fillStyle=r,A.lineCap="round",A.lineJoin="round",A.translate(t.x,t.y+_T*n),A.rotate(t.rot*Math.PI/180),A.scale(t.ex*a,t.ey*a),A.translate(-12,-22.4)},f=e.getTransform(),d=1.3*n*Math.max(Math.hypot(f.a,f.b),Math.hypot(f.c,f.d)),h=f.a*t.x+f.c*t.y+f.e,p=f.b*t.x+f.d*t.y+f.f,m=Math.max(0,Math.floor(h-d)),g=Math.max(0,Math.floor(p-d)),y=Math.min(i.canvas.width,Math.ceil(h+d))-m,b=Math.min(i.canvas.height,Math.ceil(p+d))-g;if(y<=0||b<=0)return;i.setTransform(1,0,0,1,0,0),i.clearRect(m,g,y,b),i.setTransform(f),i.save(),u(i);const M=gT(t.aG,t.aD);for(const A of M.pages)i.lineWidth=c*A.k,i.stroke(new Path2D(Zr(A.pts,A.ferme)));i.lineWidth=c*co.tranche,i.stroke(new Path2D(Zr(qoe))),i.globalCompositeOperation="destination-out";const x=new Path2D(Zr(M.gomme,!0));i.lineWidth=c+2*Kc.marge,i.fill(x),i.stroke(x),i.restore(),i.globalCompositeOperation="source-over",e.save(),e.setTransform(1,0,0,1,0,0),e.drawImage(i.canvas,m,g,y,b,m,g,y,b),e.restore(),e.save(),u(e),e.lineWidth=c*co.ecrit;for(const A of M.ecrits)e.stroke(new Path2D(Zr(A.pts)));for(const A of M.bords)e.fill(new Path2D(Zr(yT(A,c,c*co.ecrit),!0)));e.translate(0,Kc.descente),e.lineWidth=c;for(const A of s)e.stroke(A);e.restore()}const uo={texte:"ZÉPHYR",taille:46,esp:.34,poids:200},ase='system-ui, -apple-system, "Helvetica Neue", Helvetica, Arial, sans-serif',cse=44,OT=30,UT=34,NT=9;(uo.texte.length-1)*NT+OT+UT;function lse(e,t){return`${e.poids} ${t}px ${ase}`}function QT(e,t,n){e.font=lse(t,n);let o=0;for(const r of t.texte)o+=e.measureText(r).width;return o+t.esp*n*(t.texte.length-1)}function I6(e,t,n,o,r){const s=QT(e,n,o);let i=t-s/2,a=0;for(const c of n.texte){const u=e.measureText(c).width;if(a===r)return{x:i,w:u};i+=u+n.esp*o,a++}return{x:i,w:0}}function q6(e,t,n,o,r,s,i,a){if(i<=.005)return;const c=QT(e,o,r);let u=t-c/2;e.save(),e.textBaseline="alphabetic",e.textAlign="left",e.lineJoin="round",e.lineCap="round";let f=0;for(const d of o.texte){const h=s-f*NT,p=Math.max(0,Math.min(1,h/cse)),m=Math.max(0,Math.min(1,(h-OT)/UT)),g=m*m*(3-2*m),y=e.measureText(d).width,b=a?.(f)??0,M=u,x=()=>{p>0&&g<1&&(e.setLineDash([p*r*5,9999]),e.globalAlpha=i*(1-g)*.9,e.strokeStyle=W,e.lineWidth=.7,e.strokeText(d,M,n)),g>0&&(e.setLineDash([]),e.globalAlpha=i*g,e.fillStyle=W,e.fillText(d,M,n))};if(e.save(),b!==0){const A=r*.36;e.translate(u+y/2,n-A),e.rotate(b),e.translate(-(u+y/2),-(n-A))}x(),e.restore(),u+=y+o.esp*r,f++}e.restore()}const es=3,Qf=20,_6=Qf+Od.remontee,tu=Qf+Rre,cg=qT().fin*60,jT=tu-30,use=12,fse=72,GT=60,dse=40,hse=90,Ge={elan:12,pose:58,titre:[2,40],titreReel:28,voile:[10,50],cadre:[34,78],bande:46,fin:80};let Li=null,Br=null,Wb=null,zT=0,ae=0,we="repos",Re=!1,_p=0;const qt=1/0;let nu=qt,ou=qt,or=qt,z0=-1,Op=0,VT=Math.random,Ra=FT([...uo.texte].length,VT),jf=0,Up=0,lg=null,Yo=qt,Xm=qt,Ud=qt,Nd=qt,Np=qt,Km=!1,Qp=null,Gn=null,Ei=null,yo=null,Oo={x:0,y:0},Gf=!1,zf=!1,Vn=null,V0=!1,bo=!1,n3=qt,Zm=0,o1=1,Hb=0,J0=null,Vf=!1,Si=null,Jf=!1;function ws(){return typeof matchMedia=="function"&&matchMedia(td).matches}function pse(){if(!bo)return null;if(Si)return Si.hautCadre;const e=document.querySelector("#taw .g-cadre")?.getBoundingClientRect();return e&&e.height>0?e.top:null}const mse=56;function vn(){const e=Br?.width??0,t=Br?.height??0,n=t>e,o=t/2,r=pse();return{w:e,h:t,cx:e/2,cy:o,port:n,titreY:r!==null?r+mse:Math.max(46,o-(n?180:150)),titreEch:!n&&t<500?.82:1,texteY:o+(n?150:112),sous:n?104:102}}function JT(e){return e.h/2-11*es-(e.port?56:22)}function WT(e){const t=D("accueilCarnet")?.querySelector("svg");if(!Br||!t)return null;const n=Br.ctx,o=uo.taille*e.titreEch,r=I6(n,e.cx,uo,o,0),s=I6(n,e.cx,uo,o,[...uo.texte].length-1),i=n.measureText("Z").actualBoundingBoxAscent||o*.72,a=t.getBoundingClientRect(),c=D("accueilCanvas")?.getBoundingClientRect()??{left:0,top:0},u=11*es;return{nom:{gauche:r.x,droite:s.x+s.w,haut:e.titreY-i,bas:e.titreY},oiseau:{gauche:e.cx-u,droite:e.cx+u,haut:e.cy-u,bas:e.cy+u},cible:{x:a.left+a.width/2-c.left,y:a.top+a.height/2-c.top},taille:a.width||48,w:e.w}}function O6(e,t){if(!Re&&e<Qf)return null;let n=t.cx,o=t.cy,r=es,s;Re?s=PT():e<tu?s=$re(e-Qf,JT(t)):s=_re(e-tu,we==="repos"),n+=s.dx,Re||Jre(s,e-nu,ws());let i=0;if(e>=ou&&e<or){const h=e-ou;i=BT();const p=(h-Ln.rotation)/Ln.rotationDuree;!Re&&p>0&&p<1&&(s.regard=[.3,.9])}const a=e-or;if(a>=0&&!Re&&Ure){i=zre(Op,z0,a);const h=Math.abs(Op+z0*(Math.PI/2));if(h>.1&&a<Jb){const p=a/Jb;s.saut+=26*(h/Math.PI)*Math.sin(Math.PI*p),s.peur=Math.max(s.peur,.4*(1-Ne(p*1.4)))}}else if(a>=0&&!Re&&a<Ra.oiseau.duree){const h=a/Ra.oiseau.duree;i=$T(h,z0,Ra.oiseau.tours),s.ouv=Math.min(s.ouv,.25+.75*Ne((h-.75)/.25))}we==="calibre"&&e>=Yo&&(n+=Oo.x,o+=Oo.y,s.regard=[.45,.3],s.peur=Math.max(s.peur,.25*Math.min(1,Math.hypot(Oo.x,Oo.y)/12)));const c=e-Ud;!Re&&c>=0&&c<GT&&(c<14?s.rot+=.3*Math.sin(Math.PI*c/14):c<26&&(s.rot+=.18*Math.sin(Math.PI*(c-14)/12)),c>=2&&c<30&&(s.rieur=!0));let u=1;const f=e-Nd;if(f>=0&&Gn)if(f<Ge.elan){const h=Ne(f/Ge.elan);s.sy*=1-.16*h,s.sx*=1+.1*h,s.rot-=.1*h,s.regard=[1,0]}else{const h=Math.min(1,(f-Ge.elan)/(Ge.pose-Ge.elan)),p=eu(h);n=Gn.de.x+(Gn.vers.x-Gn.de.x)*p,o=Gn.de.y+(Gn.vers.y-Gn.de.y)*p,r=es+(1-es)*p,s.saut=34*Math.sin(Math.PI*h)*(1-h*.3),s.dy*=1-h,s.rot=-.18*Math.sin(Math.PI*h)+s.rot*(1-h),s.regard=[1,0],s.sx=1+.12*Math.sin(Math.PI*h),s.sy=1-.08*Math.sin(Math.PI*h),s.queue*=1-h,s.peur=0,s.ouv=1,u=1-Ne(h*2)}let d=o+s.dy*(r/es)-s.saut*(r/es)+10*r*(1-s.sy);if(i!==0){const h=n-s.dx,[p,m]=[n-h,d-o],[g,y]=[Math.cos(i),Math.sin(i)];n=h+p*g-m*y,d=o+p*y+m*g;const b=Math.abs(Math.atan2(Math.sin(i),Math.cos(i)));u*=Math.max(0,1-b/.8)}return{x:n,y:d,tour:i,base:o,s:r,o:s,ombre:u}}function gse(e,t,n=1){e.save(),e.globalAlpha=n,e.translate(t.x,t.y),e.rotate(t.tour+t.o.rot),e.scale(t.s*t.o.sx,t.s*t.o.sy),e.fillStyle=W,tm(e,t.o.queue),e.fill(),t.o.rieur?jR(e):od(e,t.o.ouv,t.o.peur,t.o.regard),e.restore()}function yse(e,t,n){if(t.ombre<=0)return;const o=ae-Qf;if(!Re&&o>=0&&ae<tu){for(const[i,a,c]of Ire(o,JT(n)))c<=0||(e.save(),e.globalAlpha=.11*a*c,e.fillStyle=W,e.beginPath(),e.ellipse(t.x,t.base+i+11*t.s+3,25*a,3.6*a,0,0,7),e.fill(),e.restore());return}const r=t.base+11*t.s+3,s=1/(1+t.o.saut/70);e.save(),e.globalAlpha=.11*s*t.ombre,e.fillStyle=W,e.beginPath(),e.ellipse(t.x,r,25*s*(t.s/es),3.6*s*(t.s/es),0,0,7),e.fill(),e.restore()}function bse(){const e=[],t=Math.min(nu,ae);for(let n=tu+Vb+n1;n<t;n+=DT)e.push([n,.45]);return ws()||e.push([nu+24,.35]),e}function xse(e,t){const n=t.base+11*t.s+3;for(const[o,r]of bse()){const s=ae-o;if(!(s>=0&&s<=22))continue;const i=s/22;e.save(),e.fillStyle=et;for(let a=0;a<6;a++){const c=a%2?1:-1,u=a>>1;e.globalAlpha=.55*r*(1-i),e.beginPath(),e.arc(t.x+c*(16+u*9+26*Zl(i)*(.6+u*.3)),n-2-6*Zl(i)*(1+u*.4),(1.4+u*.7)*(1+i*.6),0,7),e.fill()}e.restore()}}function vse(e,t,n,o,r,s){e.beginPath(),e.moveTo(t+s,n),e.arcTo(t+o,n,t+o,n+r,s),e.arcTo(t+o,n+r,t,n+r,s),e.arcTo(t,n+r,t,n,s),e.arcTo(t,n,t+o,n,s),e.closePath()}function Mse(e,t){if(ae<ou)return;const n=(1-jf)*(1-Math.min(1,Math.max(0,ae-or)/10));if(n<=0)return;const o=ae-ou,r=Re?-Math.PI/2:Ore(o),s=118,i=196;e.save(),e.translate(t.cx,t.cy),e.rotate(r),e.globalAlpha=.5*n,e.strokeStyle=W,e.lineWidth=1,e.lineCap="round";const a=Re?1:Math.min(1,o/Ln.trace);if(e.setLineDash([a*640,9999]),vse(e,-s/2,-i/2,s,i,20),e.stroke(),e.setLineDash([]),e.globalAlpha=.5*n*(Re?1:Ne((o-18)/8)),e.beginPath(),e.moveTo(-12,-i/2+11),e.lineTo(12,-i/2+11),e.stroke(),e.restore(),ae>=or)return;const c=Re?{k:1,alpha:1}:Nre(o),u=n*c.alpha;if(u<=.01||c.k<=0)return;const f=128,d=.55,h=d-.85*c.k;e.save(),e.globalAlpha=.55*u,e.strokeStyle=W,e.fillStyle=W,e.lineWidth=1,e.lineCap="round",e.beginPath(),e.arc(t.cx,t.cy,f,d,h,!0),e.stroke(),e.translate(t.cx+f*Math.cos(h),t.cy+f*Math.sin(h)),e.rotate(h-Math.PI/2),e.globalAlpha=.55*u*Ne((c.k-.6)/.4),e.beginPath(),e.moveTo(0,0),e.lineTo(-7,-3.2),e.lineTo(-7,3.2),e.closePath(),e.fill(),e.restore()}function wse(e,t){if(we==="calibre"&&ae>=Yo){const r=ae-Yo;for(const s of[0,12]){const i=(r-s)%90;if(i<0||i>50)continue;const a=i/50;e.save(),e.globalAlpha=.3*(1-a)*(s?.6:1),e.strokeStyle=W,e.lineWidth=.8,e.beginPath(),e.arc(t.cx,t.cy,50+34*Zl(a),0,7),e.stroke(),e.restore()}return}const o=ae-Ud;if(o>=0&&o<26){const r=o/26;e.save(),e.globalAlpha=1-Ne(r),e.strokeStyle=W,e.lineWidth=1.5*(1-r)+.4,e.beginPath(),e.arc(t.cx,t.cy,62+12*Zl(r),0,7),e.stroke(),e.restore()}}function Ase(e,t){const n=Gn?.cadre;if(!n)return;const o=Ne(t/.5),r=Ne((t-.4)/.5);if(o<=0)return;const s=n.bord/2,i=n.x+s,a=n.y+s,c=n.w-n.bord,u=n.h-n.bord,f=Math.max(0,n.r-s);e.save(),e.strokeStyle=W,e.lineWidth=n.bord,e.lineCap="round";const d=(c/2-f)*o,h=i+c/2;e.beginPath();for(const p of[a,a+u])e.moveTo(h-d,p),e.lineTo(h+d,p);if(e.stroke(),r>0){const p=(u/2-f)*r;e.beginPath();for(const[m,g]of[[i+f,-1],[i+c-f,1]])e.moveTo(m,a),e.arc(m,a+f,f,-Math.PI/2,g<0?Math.PI:0,g<0),e.lineTo(m+g*f,a+f+p),e.moveTo(m,a+u),e.arc(m,a+u-f,f,Math.PI/2,g<0?Math.PI:0,g>0),e.lineTo(m+g*f,a+u-f-p);e.stroke()}e.restore()}let el=0,U6=-1;function HT(e){Math.abs(e-U6)<.004||(U6=e,document.documentElement.style.setProperty("--voile-accueil",e.toFixed(3)))}function N6(e,t,n){el=1-(1-el)*(1-.16*n),e.save(),e.globalAlpha=.16*n,e.fillStyle="rgb(251,251,249)",e.fillRect(0,0,t.w,t.h);const o=Math.max(t.w,t.h)*.5,r=e.createRadialGradient(t.cx,t.cy,0,t.cx,t.cy,o);r.addColorStop(0,"rgba(251,251,249,0.82)"),r.addColorStop(.55,"rgba(251,251,249,0.55)"),r.addColorStop(1,"rgba(251,251,249,0)"),e.globalAlpha=n,e.fillStyle=r,e.fillRect(0,0,t.w,t.h),e.restore()}function o3(){if(!Br)return;const e=Br.ctx,t=vn();e.clearRect(0,0,t.w,t.h),el=0;const n=ae-Nd;let o=n>=0?1-Ne((n-Ge.voile[0])/(Ge.voile[1]-Ge.voile[0])):1;if(bo){o=Math.min(o,1-Ne((ae-Xm)/hse));const i=1-Ne((ae-n3)/30);i>.005&&o>0&&(e.save(),e.globalAlpha=i*o,el=1-(1-el)*(1-i*o),e.fillStyle=Ze,e.fillRect(0,0,t.w,t.h),e.restore()),o>0&&N6(e,t,o),Wb?.cacher()}else{const i=Re?1:Ne(ae/50);Vf=t.port&&ws(),Wb?.dessiner(t.w,t.h,Zm,i*.85,o,Vf?"couche":"droit"),o>0&&N6(e,t,o)}n>=0&&!bo&&Ase(e,(n-Ge.cadre[0])/(Ge.cadre[1]-Ge.cadre[0]));const r=Vn&&n<0?Vn.etat(ae/60):null;if(Re||ae>=_6){const i=uo.taille*t.titreEch;if(n<Ge.titre[0]||!Gn?.titre)n<Ge.titre[0]&&q6(e,t.cx,t.titreY,uo,i,Re?1/0:ae-_6,V0?0:1,Cse());else{const a=eu((n-Ge.titre[0])/(Ge.titre[1]-Ge.titre[0])),c=Gn.titre,u={...uo,esp:uo.esp+(c.esp-uo.esp)*a};q6(e,t.cx+(c.cx-t.cx)*a,t.titreY+(c.base-t.titreY)*a,u,i+(c.taille-i)*a,1/0,V0?0:1-Ne((a-.7)/.3))}}const s=O6(ae,t);if(s&&Gf===!1){if(yse(e,s,t),n<0&&xse(e,s),Mse(e,t),wse(e,t),n>=Ge.elan&&n<Ge.pose+12){e.save(),e.fillStyle=et;for(let i=1;i<=5;i++){const a=O6(ae-i*3,t);a&&(e.globalAlpha=.35*(1-i/6)*(1-Ne((n-Ge.elan-30)/28)),e.beginPath(),e.arc(a.x-12*a.s,a.y+(i%2?2:-2)*a.s,(1+a.s*.9)*(1-i/8),0,7),e.fill())}e.restore()}gse(e,s)}r&&Vn&&!r.fini&&!V0&&(Foe(e,Vn.ficelle.points(),Vn.scene.taille/48,W),ise(e,r,Vn.scene.taille,1.5,W)),HT(el)}function Cse(){const e=ae-or;if(!(Re||!(e>=0)||e>jre(Ra)))return t=>Gre(t,e,z0,Ra.lettres[t])}let Yb="";function YT(e){const t=D("accueilMot");if(!t)return;let n="",o="";we==="tourne"?n="Tourne ton téléphone":we==="calibre"&&ae>=Yo?(n="Calibre ton téléphone",o="Appuie sur l’écran"):we==="note"&&(n="C’est noté"),t.classList.toggle("attend",we==="calibre"&&!Re&&ae-Yo<dse);const r=`${n}|${o}`;if(t.style.top=`${Math.round(e.texteY)}px`,r===Yb)return;Yb=r;const[s,i]=[t.querySelector(".l1"),t.querySelector(".l2")];n&&(s&&(s.textContent=n),i&&(i.textContent=o)),t.classList.toggle("on",n!=="")}function kse(){if(vn().port&&ws()){XT();return}KT()}function XT(){we="tourne",ou=ae,Xm=qt,or=qt,jf=Up=0,lg=null,J0=null,yo?.(),yo=Km?Q9(e=>{if(we!=="tourne")return;lg??=e.roll,J0=e.roll-lg;const t=Math.abs(J0);Up=Math.max(0,Math.min(1,(t-12)/30))}):null}function KT(){if(!Km||Jf){Zb(j6());return}we="calibre",Yo=ae+j6(),Xm=Yo,Ei=new Ere,Np=qt,yo?.(),yo=Q9((e,t)=>{we!=="calibre"||!Ei||ae<Yo||(Ei.ajouter(e,t),Np=ae)})}function ZT(e){if(!Li||!Br||we==="depart"||we==="parti")return;const t=!Re&&ws()&&!e.port;if(t&&!bo){const n=Vf;Vf=!1;const o=RT(sD());Li.ouvrirApercu(n?(r,s)=>Lse(e,o,r,s):void 0),bo=!0,n3=n?-qt:ae,D("taw")?.classList.add("apercu","entree-titre"),tD()}else!t&&bo&&(e2(),D("taw")?.classList.remove("apercu","entree-titre"),Li.fermerApercu(),bo=!1)}function Q6(e,t,n){const o=document.querySelector(e)?.getBoundingClientRect();return o&&o.height>0?new DOMRect(o.left-t,o.top-n,o.width,o.height):null}function Lse(e,t,n,o){const r=D("accueilCanvas")?.getBoundingClientRect(),[s,i]=r?[r.left,r.top]:[0,0],a={w:e.w,h:e.h},c=Q6("#tawCanvas",s,i),u=Q6("#taw .g-cadre",s,i),f={x:c?c.x:(a.w-n)/2,y:c?c.y:(a.h-o)/2,w:n,h:o};return Si={t:ae,ecran:a,canevas:f,origine:{x:f.x-(u?u.x:f.x)+n/2,y:f.y-(u?u.y:f.y)+o/2},hautCadre:u?u.y+i:null},{obs:Hre(Zm,a,f,t),allure:Yre(a,f)}}const r3=()=>document.querySelector("#taw .g-cadre"),eD=()=>document.querySelector("#taw .g-bande");function tD(){if(!Si)return;const e=ae-Si.t,t=r3(),n=eD();if(e>=qp||!t){e2();return}const{canevas:o,ecran:r,origine:s}=Si,i=Kre(e),a=Xre(i,r,o),c=Zre(e);D("taw")?.classList.add("liaison"),t.style.transformOrigin=`${s.x}px ${s.y}px`,t.style.transform=`translate(${a.cx-(o.x+o.w/2)}px, ${a.cy-(o.y+o.h/2)}px) scale(${a.echelle})`,t.style.borderColor=`color-mix(in srgb, var(--ink) ${(c*100).toFixed(1)}%, transparent)`,t.style.borderRadius=`calc(var(--cadre-r) * ${(i/a.echelle).toFixed(4)})`,n&&(n.style.opacity=String(c))}function e2(){Si=null,D("taw")?.classList.remove("liaison");const e=r3();if(e)for(const n of["transform","transformOrigin","borderColor","borderRadius"])e.style[n]="";const t=eD();t&&(t.style.opacity="")}function Ese(e){const t=r3();if(!Si||!t)return e();const n=t.style.transform;t.style.transform="";try{return e()}finally{t.style.transform=n}}function Sse(){const e=Math.max(0,ae-Hb);if(Hb=ae,Re)return;const t=we==="tourne"&&Km?Wre(J0):1;o1+=(t-o1)*.3,Zm+=LT*o1*e}let Xb=!1;function nD(e){const t=Xb&&!e.port;Xb=e.port,!(!t||!ws())&&(we==="repos"||we==="demande"||we==="tourne")&&oD()}function oD(){Op=we==="tourne"?BT():0,or=ae,z0=RT(sD()),Ra=FT([...uo.texte].length,VT)}function j6(){return or===qt?0:Math.max(0,or+Ra.oiseau.duree+use-ae)}function rD(e){V0=ws()&&!e.port&&we!=="repos"&&we!=="demande"}function Kb(){Sse(),nD(vn()),ZT(vn()),tD(),zf&&we==="repos"&&ae>=jT&&jp();const e=vn();if(we==="demande")Qp!==null&&(Re||ws()||ae-nu>=24)&&kse();else if(we==="tourne")jf+=(Up-jf)*.3,e.port||(or===qt&&oD(),yo?.(),yo=null,KT());else if(we==="calibre"&&Ei){if(e.port&&ws()){XT();return}const t=Ei.ecart,n={x:Math.max(-18,Math.min(18,t.roll*2.2)),y:Math.max(-18,Math.min(18,t.pitch*2.2))};Oo={x:Oo.x+(n.x-Oo.x)*.3,y:Oo.y+(n.y-Oo.y)*.3},ae-Yo>fse&&Np===qt&&(yo?.(),yo=null,Zb())}else if(we==="note")ae-Ud>=(Re?20:GT)&&Zb();else if(we==="depart"){const t=ae-Nd,n=D("taw");bo&&t>=Ge.voile[0]&&n?.classList.remove("apercu"),t>=Ge.titreReel&&n?.classList.remove("entree-titre"),t>=Ge.bande&&n?.classList.remove("entree-bande"),t>=Ge.pose&&!Gf&&(Gf=!0,bo?Gt.finApercu({garderTenue:Jf}):Gt.envol()),t>=Ge.cadre[1]&&n?.classList.remove("entree-cadre"),t>=Ge.fin&&iD()}}function sD(){if(typeof screen<"u"&&screen.orientation)return screen.orientation.angle;const e=window.orientation;return typeof e=="number"?e:void 0}function Pse(){if(we!=="calibre"||!Ei||ae<Yo)return;const e=Ei.reference(performance.now());e&&$W(e),Jf=!0,yo?.(),yo=null,we="note",Ud=ae,Oo={x:0,y:0}}function Zb(e=0){if(!Li)return;if(we="depart",Nd=ae+e,bo){Gt.choisirDepart(Ge.pose+e),D("taw")?.classList.add("entree","entree-titre"),D("home")?.classList.add("depart"),Gn=Ese(G6);return}if(Re){Li.ouvrirVol(Jf),Gt.envol(),Gf=!0,iD();return}D("taw")?.classList.add("entree","entree-titre","entree-bande","entree-cadre"),D("home")?.classList.add("depart"),Li.ouvrirVol(Jf),Gn=G6()}function G6(){const e=vn(),t=Gt.placeDeDepart();let n=null;const o=document.querySelector("#taw .g-head h2");if(o?.firstChild){const i=document.createRange();i.selectNodeContents(o);const a=typeof i.getBoundingClientRect=="function"?i.getBoundingClientRect():o.getBoundingClientRect(),c=getComputedStyle(o),u=parseFloat(c.fontSize)||15,f=parseFloat(c.letterSpacing)||0;a.width>0&&(n={cx:a.left+(a.width-f)/2,base:a.top+a.height/2+.35*u,taille:u,esp:f/u})}let r=null;const s=document.querySelector("#taw .g-cadre");if(s){const i=s.getBoundingClientRect(),a=getComputedStyle(s);i.width>0&&(r={x:i.left,y:i.top,w:i.width,h:i.height,r:parseFloat(a.borderTopLeftRadius)||0,bord:parseFloat(a.borderTopWidth)||1.5})}return{de:{x:e.cx,y:e.cy},vers:t,titre:n,cadre:r}}function iD(){we="parti",HT(0),e2(),bo=!1,D("taw")?.classList.remove("apercu"),cancelAnimationFrame(_p),yo?.(),yo=null,D("taw")?.classList.remove("entree","entree-titre","entree-bande","entree-cadre"),D("home")?.classList.remove("depart"),Li?.fermerAccueil()}function aD(e){if(we==="parti"||(ae=Re?ae+1:(e-zT)/1e3*60,Kb(),we==="parti"))return;if(rD(vn()),Vn&&ae<cg&&(Vn.scene=WT(vn())??Vn.scene),Vn?.avancerFicelle(ae/60),Vn&&ae>=cg){const n=Vn.relaisFicelle();n&&Joe(n)}o3(),YT(vn());const t=D("accueilJouer");t&&(t.disabled=we!=="repos"),ZM(we==="repos"&&!zf&&(Re||ae>=Math.max(tu,cg))),_p=requestAnimationFrame(aD)}function jp(){if(!(we!=="repos"||Cre())){if(ZM(!1),!Re&&ae<jT){zf=!0,tp();return}zf=!1,nu=ae,we="demande",Qp=null,tp().then(e=>{Km=e,Qp=e,Re&&Kb()}),Re&&Kb()}}function Tse(){if(!Br)return;Br.measure(),Xb=vn().port,cancelAnimationFrame(_p),Re=typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches,zT=performance.now(),ae=0,we="repos",nu=ou=or=Yo=Xm=Ud=Nd=qt,jf=Up=0,Op=0,V0=!1,Np=qt,Qp=null,Gn=null,Ei=null,Gf=!1,zf=!1,bo=!1,n3=qt,e2(),Zm=0,o1=1,Hb=0,J0=null,Vf=!1,D("taw")?.classList.remove("apercu"),Oo={x:0,y:0},Yb="",D("accueilMot")?.classList.remove("on"),pi.quitter(),Ip();const e=Re?null:WT(vn());Vn=e?new ose(e):null,ZM(Re),o3(),_p=requestAnimationFrame(aD)}function Dse(e){Li=e,Wb=new Dre(k("accueilFond")),Br=hx(k("accueilCanvas"),()=>{we!=="parti"&&(ZT(vn()),rD(vn()),nD(vn()),o3(),YT(vn()))}),k("home").addEventListener("click",jp),k("home").addEventListener("pointerdown",Pse),rr(t=>t.key!=="Enter"&&t.key!==" "||t.target instanceof HTMLButtonElement?!1:(jp(),!0),{section:"home"})}const Bse=new Set(["parfait"]),Rse=8e3;let ru=null,W0=0,ro=null;function cD(){return ru?D(ru.section):null}function lD(){return!!cD()?.querySelector(".g-over.show")}function Fse(){ro?.classList.remove("on")}function $se(){if(W0=0,!ru||lD())return;const e=cD()?.querySelector(".g-cadre");e&&(ro||(ro=document.createElement("button"),ro.type="button",ro.className="link g-passe",ro.textContent="Je passe",ro.addEventListener("click",t=>{t.preventDefault(),t.stopPropagation(),Ise()})),ro.parentElement!==e&&e.appendChild(ro),ro.offsetWidth,ro.classList.add("on"))}function Ise(){const e=ru;!e||lD()||e.passer()}function qse(e){s3(),!Bse.has(e.key)&&(ru=e,W0=setTimeout($se,Rse))}function s3(){W0&&clearTimeout(W0),W0=0,Fse(),ro?.remove(),ru=null}const Gp=(e,t=0,n=1)=>Math.min(n,Math.max(t,e));function _se(e,t){if(t<0)return null;const[n,o,r,s,i,a,c]=e.h,u=mt.vie[0]+(mt.vie[1]-mt.vie[0])*r;if(t>u)return null;const f=t/1e3,d=e.x-e.ox,h=e.y-e.oy,p=Math.hypot(d,h)||1,m=mt.force*(.55+.9*s)*(.6+Math.min(1,p/90)*.6),g=Math.atan2(h,d)+(i-.5)*.9,y=Math.cos(g)*m,b=Math.sin(g)*m-(mt.monte[0]+(mt.monte[1]-mt.monte[0])*a),M=mt.frein,x=mt.gravite/M,A=1-Math.exp(-M*f),w=Math.sin(f*(5+4*c)+o*20)*mt.flotte*Gp(f*2),C=t/u;return{x:e.x+y*A/M+w,y:e.y+x*f+(b-x)*A/M,rot:i*6+f*(6+10*a)*(c<.5?-1:1),bascule:Math.cos(f*(9+8*r)+n*10),alpha:C<.75?1:1-(C-.75)/.25}}const Ose=mt.effrite+mt.vie[1],Use={cote:150,haut:140,bas:260};let r1=null;function ex(){r1?.boucle.stop(),r1?.cv.remove(),r1=null}function Nse(){return u1.map(e=>Yx(e,1))}function Qse(e,t){return mt.effrite*Gp(e+(t-.5)*.25)}function jse(e,t){const n=Gp(e/(t*mt.vert));return{vire:n*n*(3-2*n),installe:Gp(e/mt.installe)}}const Gse=e=>[1,3,5].map(t=>parseInt(e.slice(t,t+2),16));function zse(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function Vse(e){if(ex(),zse())return!1;const t=QL(e,Use);if(!t)return!1;const{c:n,dpr:o,cw:r,lu:s,xs:i,ys:a,haut:c,bas:u,gauche:f,droite:d}=t,h=(f+d)/2/o,p=(c+u)/2/o,m=[];for(let P=0;P<i.length;P++)m.push(a[P]*r+i[P]);const{morceaux:g}=$S(s,r,t.ch,m,{forme:"papier",petite:mt.petit*o,grande:mt.grand*o,long:mt.long},Math.random),y=qS(s,r,m,t);if(!y||!g.length)return!1;let b=1;for(const P of g)b=Math.max(b,Math.hypot(P.cx/o-h,(P.cy/o-p)*2));const M=IS(g),x=Nse(),A=g.map((P,S)=>{const $=P.cx/o,F=P.cy/o,R=[0,0,0,0,0,0,0].map(()=>Math.random()),I=x[Math.floor(Math.random()*x.length)]??"#16160F";return{p:{x:$,y:F,ox:h,oy:p,h:R},m:P,place:M.places[S]??{x:0,y:0},depart:Qse(Math.hypot($-h,(F-p)*2)/b,Math.random()),teinte:I,papier:P.pixels.length>=o*o,parti:!1}}),w=Iy(s,r,g,M),C=Iy(s,r,g,M,P=>Gse(A[P]?.teinte??"#16160F"));if(!w||!C)return!1;let E=0;const L=()=>{n.setTransform(1,0,0,1,0,0),n.clearRect(0,0,t.cw,t.ch),n.drawImage(y.cv,y.x,y.y);for(const P of A){const S=_se(P.p,E-P.depart);if(!S)continue;const $=mt.vie[0]+(mt.vie[1]-mt.vie[0])*P.p.h[2],{vire:F,installe:R}=jse(E-P.depart,$),I=P.m,B=I.x1-I.x0+1,O=I.y1-I.y0+1,U=B/o,J=O/o,G=I.x0/o-P.p.x,Y=I.y0/o-P.p.y;if(n.setTransform(o,0,0,o,0,0),n.translate(S.x,S.y),n.rotate(S.rot*R),n.scale(1,1-(1-Math.max(.12,Math.abs(S.bascule)))*R),F<1&&(n.globalAlpha=S.alpha*(1-F),n.drawImage(w,P.place.x,P.place.y,B,O,G,Y,U,J)),!(F<=0))if(P.papier){n.globalAlpha=S.alpha*F*(1-F),n.drawImage(C,P.place.x,P.place.y,B,O,G,Y,U,J),n.globalAlpha=S.alpha*F,n.fillStyle=P.teinte;const X=I.long?2:3,ve=I.long?4.5:3,z=U+(X-U)*F,N=J+(ve-J)*F;n.fillRect(-z/2,-N/2,z,N)}else n.globalAlpha=S.alpha*F,n.drawImage(C,P.place.x,P.place.y,B,O,G,Y,U,J)}n.globalAlpha=1},T=ji({step(){E+=1e3/to;for(const P of A)P.parti||E<P.depart||(P.parti=!0,y.retirer(P.m));return E<Ose?!0:(ex(),!1)},draw:L});return jL(t,"zconfettis"),L(),r1={boucle:T,cv:t.cv},T.start(),!0}const Jse=420,z6=280,Wse=50,t2=380,i3=160,Sc=560,uD=180,fD=i3+20+t2,ug=fD+uD,Hs=i3+20+t2,tx=Jse,Hse=380,fg=170,Wu=1900,dD="rgba(22,22,15,0.08)",hD="var(--slow)",pD="var(--bouclier)",uc=new Map,nx=new Map;let wo=null,mD=null;function Yse(e,t){for(const n of e)uc.set(n.key,n);mD=t}function ox(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function a3(){D("defiBanner")?.classList.remove("on")}let ei=null,su=!1,H0=null,Ys=null,c3="0%",zp="0%",rx=0;function Xse(){su&&n2();const e=D("tawSlowBar"),t=D("tawWipeBar");if(!e||!t)return;const n=e.getBoundingClientRect(),o=t.getBoundingClientRect();if(!(n.width>0)||(e.classList.remove("ready"),t.classList.remove("ready"),H0=e.parentElement,!H0))return;Ys=document.createElement("div"),Ys.dataset.zspacer="1",Ys.style.height=`${o.bottom-n.top}px`,Ys.style.width="100%",Ys.style.pointerEvents="none",H0.insertBefore(Ys,e);const r=(c,u,f)=>{c.style.position="fixed",c.style.zIndex="70",c.style.margin="0",c.style.left=`${u.left}px`,c.style.top=`${u.top}px`,c.style.width=`${u.width}px`,c.style.height=`${u.height}px`,c.style.borderRadius=f,c.style.overflow="hidden",c.style.background=dD};r(e,n,"3px 0 0 3px"),r(t,o,"0 3px 3px 0"),rx=n.width;const s=D("tawSlowFill"),i=D("tawWipeFill"),a=c=>c&&(c.style.width||getComputedStyle(c).width)||"0%";c3=a(s),zp=a(i),s&&(s.style.height="100%",s.style.background=hD),i&&(i.style.height="100%",i.style.background=pD,i.style.marginLeft="auto"),document.body.append(e,t),ei=e,su=!0,Gt.holdGauges(!0)}function n2(){if(su){const e=s=>{if(s)for(const i of["position","zIndex","left","top","width","height","margin","transition","transform","opacity","visibility","background","backgroundColor","borderRadius","overflow"])s.style.removeProperty(i.replace(/[A-Z]/g,a=>`-${a.toLowerCase()}`))},t=D("tawSlowBar"),n=D("tawWipeBar");e(t),e(n);const o=[["tawSlowFill",c3],["tawWipeFill",zp]];for(const[s,i]of o){const a=D(s);a&&(a.style.transition="",a.style.background="",a.style.backgroundColor="",a.style.marginLeft="",a.style.width=i,a.style.height="")}const r=D("tawStage")?.querySelector(".g-bande")??H0;if(r){const s=r.querySelector(".taw-hud"),i=s?.parentElement===r?s.nextSibling:r.firstChild;t&&r.insertBefore(t,i),n&&r.insertBefore(n,i)}Ys?.remove()}D("zTimebar")?.remove(),Gt.holdGauges(!1),ei=null,su=!1,H0=null,Ys=null}let bt=null,Jn=null,b0=null,Ml=null;function Kse(){const e=D("tawStage")?.querySelector(".taw-hud"),t=D("tawScore"),n=D("tawLives");if(!e||!t||!n)return;const o=e.getBoundingClientRect(),r=t.getBoundingClientRect(),s=n.getBoundingClientRect();o.width>0&&(o2(),bt=document.createElement("div"),bt.id="zHud",bt.style.left=`${o.left}px`,bt.style.top=`${o.top}px`,bt.style.width=`${o.width}px`,bt.style.height=`${o.height}px`,Jn=t.cloneNode(!0),Jn.removeAttribute("id"),Jn.removeAttribute("aria-live"),Jn.style.left=`${r.left+r.width/2-o.left}px`,b0=n.cloneNode(!0),b0.removeAttribute("id"),b0.style.left=`${s.left+s.width/2-o.left}px`,bt.append(Jn,b0),document.body.appendChild(bt),document.body.classList.add("zhud"),Ml=e,e.style.visibility="hidden")}let l3=!1,Y0=null;function Zse(){const e=parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--paire-ecart"));return Number.isFinite(e)?e:19}function Wf(){if(!l3||!bt||!Jn)return;const e=parseFloat(bt.style.left)||0,t=parseFloat(bt.style.top)||0,n=e+(parseFloat(bt.style.width)||0)/2,o=Jn.getBoundingClientRect().width,r=ut.bloc(),s=r?r.getBoundingClientRect().width:0,i=r?Zse():0,a=s+i+o;Jn.style.left=`${n+a/2-o/2-e}px`,r&&ut.placer(n-a/2+s/2,t)}function eie(){if(u3(),!(!bt||!Jn)){if(l3=!0,typeof ResizeObserver=="function"){Y0=new ResizeObserver(()=>Wf()),Y0.observe(Jn);const e=ut.bloc();e&&Y0.observe(e)}Wf()}}function u3(){Y0?.disconnect(),Y0=null,l3=!1}function tie(){const e=Ml,t=bt;fie(),e&&(e.style.transition="none",e.style.opacity="0",e.style.visibility="",e.offsetWidth,e.style.transition=`opacity ${fg}ms ease`,e.style.opacity="1"),t&&(t.style.transition=`opacity ${fg}ms ease`,t.style.opacity="0"),Ml=null,window.setTimeout(()=>{o2(),e&&(e.style.transition="",e.style.opacity="")},fg)}function o2(){u3(),D("zHud")?.remove(),document.body.classList.remove("zhud"),Ml&&(Ml.style.visibility=""),Ml=null,bt=null,Jn=null,b0=null}function f3(){return wo?uc.get(wo)??null:null}function d3(){const e=f3();return e?!!D(e.section)?.querySelector(".g-over.show"):!1}function sx(e){if(!ei||!wo||d3())return;const t=f3();if(!t)return;const n=D(t.section),o=n?.querySelector(".g-timebar")??n?.querySelector(".o-timebar")??null;if(!o)return;const r=o.getBoundingClientRect();r.width>0&&(e?(ei.style.transition="top .30s cubic-bezier(.42,0,.18,1)",ei.offsetWidth):ei.style.transition="none",ei.style.top=`${r.top}px`)}function ix(e){if(!bt||!wo||d3())return;const t=f3();if(!t)return;const n=D(t.section)?.querySelector(t.hudSelector);if(!n)return;const o=n.getBoundingClientRect();o.width>0&&(e?(bt.style.transition="top .30s cubic-bezier(.42,0,.18,1)",bt.offsetWidth):bt.style.transition="none",bt.style.top=`${o.top}px`,Wf())}function V6(){sx(!1),ix(!1)}function J6(e){return e.filter(t=>t==="plein").length}function W6(e,t){re(e),t.forEach((n,o)=>{o>0&&e.append(" ");const r=document.createElement("span");r.className=`joyau ${n}`,r.textContent=n==="vide"?"◇":"◆",e.append(r)})}function nie(e){return Array.from(e.querySelectorAll(".joyau")).map(t=>t.classList.contains("plein")?"plein":t.classList.contains("rate")?"rate":"vide")}function oie(e){e.classList.remove("eclair"),e.offsetWidth,e.classList.add("eclair")}const rie={diamonds(e){if(!Jn)return;const t=Jn;if(t.classList.contains("dia")){const n=J6(nie(t));W6(t,e),J6(e)>n&&oie(t),Wf();return}t.style.opacity="0",setTimeout(()=>{t.classList.add("dia"),W6(t,e),t.style.opacity="1",Wf()},170)},entame(e){ut.entamer(e)},time(e){const t=ei?.firstElementChild;t&&(t.style.width=`${Math.max(0,Math.min(1,e))*100}%`)},verdict(e){(e||H.miseGardee)&&ut.acquire(),wie()}};function sie(){const e=D("taw")?.querySelector(".g-head h2");e&&(e.style.transition="opacity 340ms ease, transform 340ms ease",e.style.opacity="0",e.style.transform="translateY(-7px)")}function iie(e,t,n){if(t.textAlign!=="left"&&t.textAlign!=="start")return e.left+e.width/2;const o=document.createElement("div");o.textContent=n,Object.assign(o.style,{position:"fixed",visibility:"hidden",whiteSpace:"nowrap",fontFamily:t.fontFamily,fontSize:t.fontSize,fontWeight:t.fontWeight,letterSpacing:t.letterSpacing,textIndent:t.textIndent,textTransform:t.textTransform}),document.body.appendChild(o);const r=o.getBoundingClientRect().width;return o.remove(),e.left+r/2}function aie(){const e=Gt.nameInfo(),t=D("taw")?.querySelector(".g-head h2");if(!e||!t)return null;const n=t.getBoundingClientRect();if(!(n.width>0))return null;const o=getComputedStyle(t),r=document.createElement("div");r.className="zmorph-title",r.textContent=e.txt,r.style.fontFamily=o.fontFamily||e.fam,r.style.textTransform=o.textTransform||"uppercase",r.style.fontWeight=e.weight,r.style.fontSize=`${e.fs}px`,r.style.letterSpacing=e.track,r.style.textIndent=e.track,r.style.left=`${e.x}px`,r.style.top=`${e.y}px`,document.body.appendChild(r),Gt.hideName(),r.offsetWidth;const s="cubic-bezier(.42,0,.16,1)";return r.style.transition=[`left ${Sc}ms ${s}`,`top ${Sc}ms ${s}`,`font-size ${Sc}ms ${s}`,`letter-spacing ${Sc}ms ${s}`,`text-indent ${Sc}ms ${s}`,`font-weight ${Sc}ms ${s}`].join(", "),r.style.left=`${iie(n,o,e.txt)}px`,r.style.top=`${n.top+n.height/2}px`,r.style.fontSize=o.fontSize||"15px",r.style.fontWeight=o.fontWeight||"600",r.style.letterSpacing=o.letterSpacing||"0.34em",r.style.textIndent=o.textIndent||"0.34em",r}function cie(){const e=D("tawLives");e&&eo(".heart",e).forEach((t,n)=>{const o=90+n*Wse;t.style.transition=[`transform ${z6}ms cubic-bezier(.42,0,.2,1) ${o}ms`,`opacity ${z6}ms ease ${o}ms`].join(", "),t.style.transform="scale(.7)",t.style.opacity="0"})}function lie(){const e=D("tawSlowBar"),t=D("tawWipeBar");if(!e||!t)return;e.classList.remove("ready"),t.classList.remove("ready");const n=e.getBoundingClientRect(),o=t.getBoundingClientRect(),r="cubic-bezier(.42,0,.18,1)",s=i3+20+t2;for(const[i,a]of[[e,D("tawSlowFill")],[t,D("tawWipeFill")]])i.style.transition=`background-color ${s}ms ease`,i.style.backgroundColor="var(--line)",a&&(a.style.transition=`background-color ${s*.7}ms ease, width ${s}ms ${r}`,a.style.backgroundColor="var(--ink)",a.style.width="100%");setTimeout(()=>{e.style.transition="none",e.style.width=`${o.right-n.left}px`,e.style.borderRadius="3px";const i=D("tawSlowFill");i&&(i.style.transition="width .25s linear",i.style.width="100%"),t.style.visibility="hidden"},s)}function uie(){const e=D("tawSlowBar"),t=D("tawWipeBar"),n=D("tawSlowFill"),o=D("tawWipeFill");if(!e||!t||!n||!o)return;const r="cubic-bezier(.42,0,.18,1)",s=e.getBoundingClientRect().width,i=rx>0?rx:s/2,a=Math.min(s,n.getBoundingClientRect().width),c=i>0?Math.min(1,a/i)*100:0,u=i>0?Math.max(0,(a-i)/i)*100:0;for(const f of[e,t,n,o])f.style.transition="none";e.style.width=`${i}px`,e.style.borderRadius="3px 0 0 3px",n.style.width=`${c}%`,t.style.visibility="",t.style.opacity="1",t.style.transform="none",o.style.marginLeft="0%",o.style.width=`${u}%`,t.offsetWidth;for(const f of[e,t])f.style.transition=`background-color ${Hs}ms ease`,f.style.backgroundColor=dD;n.style.transition=`background-color ${Hs}ms ease, width ${Hs}ms ${r}`,n.style.backgroundColor=hD,n.style.width=c3,o.style.transition=[`background-color ${Hs*.6}ms ease`,`width ${Hs}ms ${r}`,`margin-left ${Hs}ms ${r}`].join(", "),o.style.backgroundColor=pD,o.style.width=zp,o.style.marginLeft=`calc(100% - ${zp})`}function fie(){const e=D("tawLives");if(e)for(const t of eo(".heart",e))t.style.transition="none",t.style.transform="scale(.7)",t.style.opacity="0"}function die(){const e=D("tawLives");if(e)for(const t of eo(".heart",e))t.style.transition=[`transform ${tx}ms cubic-bezier(.42,0,.2,1)`,`opacity ${tx*.6}ms ease`].join(", "),t.style.transform="",t.style.opacity=""}function hie(){for(const e of["tawSlowBar","tawWipeBar"]){const t=D(e);t&&(t.classList.remove("ready"),t.style.transition=`opacity ${t2}ms ease`,t.offsetWidth,t.style.opacity="0")}}function pie(){for(const e of["tawSlowBar","tawWipeBar"]){const t=D(e);t&&(t.style.transition=`opacity ${Hs}ms ease`,t.style.opacity="1")}}function iu(){const e=D("taw")?.querySelector(".g-head h2");e&&(e.style.transition="",e.style.opacity="",e.style.transform="");const t=D("tawLives");if(t)for(const o of eo(".heart",t))o.style.transition="",o.style.transform="",o.style.opacity="";for(const o of["tawSlowBar","tawWipeBar","tawSlowFill","tawWipeFill","tawCanvas"]){if(su&&o!=="tawCanvas")continue;const r=D(o);r&&(r.style.transition="",r.style.transform="",r.style.opacity="",r.style.height="",r.style.backgroundColor="")}const n=D("taw");n&&(n.style.transition="",n.style.opacity="",n.classList.remove("zfade"));for(const o of eo(".zmorph-title"))o.remove()}let ax=null;function gD(e="taw"){Hf();const t=D(e)?.querySelector(".g-cadre");if(!t)return;const n=t.getBoundingClientRect();if(!(n.width>0))return;const o=document.createElement("div");o.className="zcadre",o.style.left=`${n.left}px`,o.style.top=`${n.top}px`,o.style.width=`${n.width}px`,o.style.height=`${n.height}px`,document.body.appendChild(o),ax=o}function Hf(){ax?.remove(),ax=null}let cx=null;function mie(e,t,n){if(h3(),!e||!t||!(t.width>0))return;const o=gie(e);if(o.style.left=`${t.left}px`,o.style.top=`${t.top}px`,o.style.width=`${t.width}px`,o.style.height=`${t.height}px`,document.body.appendChild(o),cx=o,n?Vse(o):OS(o,"meles","zbulles")){o.style.visibility="hidden";return}Array.from(o.children).forEach((r,s)=>{r.style.setProperty("--rang",String(s))}),o.offsetWidth,o.style.transition=`background-color ${Hse}ms ease`,o.style.backgroundColor="transparent",o.classList.add("evapore")}function gie(e){const t=e.cloneNode(!0);t.removeAttribute("id");for(const n of eo("[id]",t))n.removeAttribute("id");for(const n of eo("button",t))n.remove();return t.className="zover",WI(t),t}function h3(){cx?.remove(),cx=null}function yie(){n2(),o2(),Hf(),h3(),iu(),document.body.classList.remove("zdefi")}let tl=null;const bie="(orientation: landscape) and (max-height: 500px)";function xie(e){const t=uc.get(e);if(!t)return;if(p3(),bt){eie();return}const n=D(t.section)?.querySelector(".g-head h2");if(!n)return;tl=document.createElement("div"),tl.className="zscore-slot",n.insertAdjacentElement("afterend",tl);const o=tl,r=ut.origine();window.matchMedia(bie).matches&&r&&Object.assign(o.style,{position:"fixed",left:`${r.left}px`,top:`${r.top}px`,width:`${r.width}px`,height:"18px",margin:"0"}),requestAnimationFrame(()=>ut.toEl(o))}function p3(){u3(),tl?.remove(),tl=null}function vie(e){if(nx.has(e.key))return;const t=D(e.againButtonId);nx.set(e.key,{onClick:()=>e.begin(),label:t?.textContent??"Rejouer"})}function yD(e){const t=uc.get(e),n=nx.get(e);if(!t||!n)return;const o=D(t.againButtonId);o&&(o.textContent=n.label,o.classList.remove("btn-retour"),o.style.display="",o.onclick=null)}function Mie(e,t=1){const n=uc.get(e),o=mD;if(!n||!o)return;wo=n.key,vie(n);const r=D(n.againButtonId);r&&(r.onclick=u=>{u.preventDefault(),g3()},r.style.display="none"),Ni("defi"),H.begin(n.key,t),Mt.ramasser(n.key,t),H.setPresenter(rie),document.body.classList.add("zdefi"),a3();const s=D("taw"),i=()=>{s&&(s.style.transition="",s.style.opacity=""),H.setInjecting(!0),o(n.key),H.setInjecting(!1),n.begin(),qse(n);const u=D(n.section);u&&!ox()&&(u.classList.remove("zin"),u.offsetWidth,u.classList.add("zin"),setTimeout(()=>u.classList.remove("zin"),360)),xie(n.key),requestAnimationFrame(()=>{sx(!0),ix(!0)}),setTimeout(()=>{sx(!1),ix(!1)},430)};if(ox()){i();return}Yf(!0),setTimeout(()=>Yf(!1),ug+480),Xse(),gD(),nJ(),sie();const a=aie();cie(),n.key==="parfait"?hie():lie();const c=D("tawCanvas");c&&(c.style.transition="opacity 300ms ease 100ms",c.style.opacity="0"),setTimeout(()=>{Kse(),s&&(s.style.transition=`opacity ${uD}ms ease`,s.style.opacity="0")},fD),setTimeout(Hf,ug+380),setTimeout(()=>{i(),a?(a.style.transition=`${a.style.transition}, opacity 280ms ease`,a.style.opacity="0",setTimeout(iu,320)):setTimeout(iu,120)},ug)}let X0=0;function m3(){X0&&window.clearTimeout(X0),X0=0}function wie(){m3(),X0=window.setTimeout(()=>{X0=0,g3()},zI)}function Yf(e){document.body.classList.toggle("zbascule",e)}let Vp=!1,lx=[];function Aie(){for(const e of lx)clearTimeout(e);lx=[],Vp=!1}function g3(){if(m3(),!wo||Vp)return;const e=wo,t=uc.get(e),n=t?D(t.section)?.querySelector(".g-over.show")??null:null,o=n?.getBoundingClientRect()??null;s3(),t?.stop(),yD(e);const r=H.erreurs,s=H.miseGardee,i=H.end();if(Mt.clore(i&&r===0),H.setPresenter(null),a3(),ox()||!su){Hf(),H6(e,i,0,r,s),n2(),o2(),iu();return}Vp=!0,Yf(!0),gD(t?.section),mie(n,o,i),H6(e,i,Wu,r,s),iu(),tie(),lx=[window.setTimeout(()=>{e==="parfait"?pie():uie()},Wu-Hs),window.setTimeout(die,Wu-tx),window.setTimeout(()=>Cie(),Wu),window.setTimeout(Hf,Wu+380)]}function H6(e,t,n,o=0,r=t){const s=uc.get(e),i=s?D(s.section):null;i&&(i.style.transition="",i.style.opacity=""),document.body.classList.remove("zdefi");for(const a of["home","game","memoire","carte","code","compte","parfait","pansophie"]){const c=D(a);c&&(a==="home"?c.style.display="none":c.classList.remove("show"))}if(k("taw").classList.add("show"),!r){const a=n>0?Math.max(0,n-jS):0;a>0?window.setTimeout(()=>ut.evaporate(),a):ut.evaporate()}p3(),wo=null,Gt.resumeFromInjection(t,n,o,r)}function Cie(){Vp=!1,Yf(!1),n2(),h3(),iu()}function kie(){Aie(),LV(),ex(),Gt.arreterSpectateur(),m3(),Yf(!1),s3(),yie(),ut.kill(),p3(),wo&&(yD(wo),wo=null),H.end(),Mt.clore(!1),H.setPresenter(null),a3()}let Y6=!1;function Lie(){Y6||(Y6=!0,vN(),window.addEventListener("resize",V6),window.addEventListener("scroll",V6,{passive:!0}),rr(e=>e.key!=="Enter"||!wo||!d3()?!1:(e.preventDefault(),e.stopPropagation(),g3(),!0),{section:null,priority:100,allowWhileTyping:!0}))}const r2=[qK,XK,$Z,WZ,$ee,Loe,eoe],y3=["home","taw",...r2.map(e=>e.section)],bD={home:"Zéphyr",taw:"Zéphyr — Déclic",game:"Oracle — Déclic",memoire:"Réminiscence — Déclic",carte:"Méridien — Déclic",code:"Arcane — Déclic",compte:"Abaque — Déclic",parfait:"Clepsydre — Déclic",pansophie:"Pansophie — Déclic"};function Eie(){for(const e of y3){const t=D(e);t&&(e==="home"?t.style.display="none":t.classList.remove("show"))}}function s2(){Sie();for(const e of r2)e.stop();H.injecting?Gt.suspend():(Gt.stop(),ut.kill())}function xD(e){Eie(),e==="home"?k("home").style.display="":k(e).classList.add("show"),document.title=bD[e]??"Déclic"}function s1(){kie(),s2(),xD("home"),Tse()}let K0=0;function Sie(){K0&&window.clearTimeout(K0),K0=0,Xo("main").classList.remove("cede")}function Pie(){if(K0)return;const e=Xo("main");if(H.injecting||document.body.classList.contains("zbascule"))return s1();e.classList.remove("monte"),e.classList.add("cede");const t=dx(e);if(!(t>1))return s1();K0=window.setTimeout(()=>{s1(),e.classList.add("monte")},t)}function Tie(e){s2();for(const t of y3)t!=="home"&&D(t)?.classList.remove("show");k("taw").classList.add("show"),Gt.preparer({garderTenue:e})}function Die(e){s2();for(const t of y3)t!=="home"&&D(t)?.classList.remove("show");k("taw").classList.add("show"),Gt.apercu(e)}function Bie(){Gt.stop(),k("taw").classList.remove("show")}function Rie(){k("home").style.display="none",document.title=bD.taw??"Déclic"}function Fie(e){const t=r2.find(n=>n.key===e);t&&(s2(),xD(t.section),t.begin())}function $ie(){Dse({ouvrirVol:Tie,ouvrirApercu:Die,fermerApercu:Bie,fermerAccueil:Rie}),Yse(r2,Fie);for(const t of["tawBackBtn","tawPauseHome","tawResultHome","backBtn","mbackBtn","cbackBtn","kbackBtn","co_backBtn","pbackBtn","pa_backBtn"])D(t)?.addEventListener("click",Pie);const e=Xo("main");e.addEventListener("animationend",t=>{t.target===e&&e.classList.remove("monte")})}let Jr=null,dg=null;function Iie(e){if(!$G()||fU())return;const t=D("tawCanvas");if(!t)return;const n=t.getBoundingClientRect(),o=e.getBoundingClientRect();Q.origine.x=n.left+t.clientLeft-o.left,Q.origine.y=n.top+t.clientTop-o.top}function qie(e){let t=0,n=0,o=0,r=0;for(let s=0;s+3<e.length;s+=4)e[s+3]<128||(t+=e[s],n+=e[s+1],o+=e[s+2],r++);return r?`rgb(${Math.round(t/r)} ${Math.round(n/r)} ${Math.round(o/r)})`:null}function _ie(e,t,n){const o=e-1;return!(t>0)||!(n>0)?Math.max(0,o):Math.max(0,Math.min(o,Math.round(t*n)-1))}const vD=30,Oie=3;let X6=vD,K6="",Z6=null;function Uie(e,t){return!e||e.length!==t.length?!0:t.some((n,o)=>Math.abs(n-e[o])>=Oie)}function Nie(e){if(++X6<vD)return;const t=e.canvas;if(!t||t.width<1||t.height<1)return;const n=document.documentElement.clientHeight,o=[...IG(),n,t.width,t.height];if(!Uie(Z6,o)||pF())return;X6=0;let r=null;try{const s=Math.min(t.width,64),i=t.clientHeight>0?t.height/t.clientHeight:1,a=_ie(t.height,n,i);r=qie(e.getImageData(Math.floor((t.width-s)/2),a,s,1).data)}catch{return}r&&(Z6=o,r!==K6&&(K6=r,document.documentElement.style.setProperty("--lavis-bas",r)))}function hg(){if(Jr){Iie(Jr.ctx.canvas);const e=c8(),t=e?performance.now():0;QG(Jr.ctx,Jr.width,Jr.height),e?.("lavis",performance.now()-t),dU(),Nie(Jr.ctx)}rq()}function Qie(){if(dg)return;const e=k("lavisFond");Jr=hx(e,(t,n)=>{Q.largeur=t,Q.hauteur=n,hg()}),Q.largeur=Jr.width,Q.hauteur=Jr.height,Ey(),document.addEventListener("visibilitychange",()=>{document.hidden||Ey()}),dg=ji({step:AG,draw:hg}),dg.start(),hg()}const jie=8,Gie=90;function zie(e){if(!e.autonome)return 0;const t=e.portrait?Math.max(e.largeur,e.hauteur):Math.min(e.largeur,e.hauteur),n=Math.round(t-e.vue);return n>=jie&&n<=Gie?n:0}function Vie(){return{autonome:navigator.standalone===!0||matchMedia("(display-mode: standalone)").matches||matchMedia("(display-mode: fullscreen)").matches,portrait:matchMedia("(orientation: portrait)").matches,largeur:screen.width,hauteur:screen.height,vue:innerHeight}}function e8(e=Vie()){document.documentElement.classList.toggle("ampute",zie(e)>0)}let t8=!1;function Jie(){t8||(t8=!0,e8(),window.addEventListener("resize",()=>e8()))}function Wie(){kD(),Gt.install(),FK(),WK(),BZ(),zZ(),Bee(),Zne(),Aoe(),fk({onLaunch:Mie}),Gt.features.relics=!0,Lie(),Boe(),Qie(),Jie(),$ie(),Lre(jp),s1(),document.documentElement.classList.add("pret"),v7().catch(()=>{})}Wie();ux(()=>import("./essai-CcxSIWsC.js"),[],import.meta.url).then(e=>e.installEssai());export{m5 as A,b5 as B,Qe as C,nz as D,M$ as E,oz as F,Al as G,Q1 as H,Hie as I,Sx as J,xc as K,Bi as L,rc as M,Yy as N,Px as O,EP as P,Yie as Q,aae as R,to as S,rae as T,tae as U,fo as V,Zie as a,eae as b,b$ as c,A1 as d,H as e,sae as f,uae as g,iae as h,oae as i,re as j,mj as k,nae as l,Xie as m,v$ as n,$C as o,Kie as p,r2 as q,cae as r,lae as s,Qa as t,jp as u,D as v,l as w,rj as x,fae as y,g3 as z};
