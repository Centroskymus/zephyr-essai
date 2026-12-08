import{r as ee,s as te,p as ie,a as ne,b as re,c as ae,d as oe,w as r,S as x,E as N,C as Ce,e as le,i as Ae,f as C,g as d,h as se,j as ue,k as Le,l as Te,m as y,n as ce,G as ke,N as V,o as fe,q as $,t as J,u as q,v as U,x as Me,y as Fe,z as pe,A as Ie,B as de,H as _,D as Re,F as De,I as H,J as qe,K as Pe,L as Ge,M as je,O as Ne,P as Ve,V as $e,Q as me,R as Je,T as Ue,U as _e,W as He,X as Oe,Y as ze,Z as he}from"./index-C5h6-5LU.js";const Be=60,Ye=25;function Xe(e){if(!e.length)return{moy:0,lentes:0};const t=e.reduce((i,a)=>i+a,0)/e.length,n=100*e.filter(i=>i>Ye).length/e.length;return{moy:t,lentes:n}}function Ke(e){return`${e.moy.toFixed(1).replace(".",",")} ms · ${Math.round(e.lentes)} % lentes`}function Ze(){const e=[];let t=0;return{noter(n){t&&e.push(n-t),t=n,e.length>Be&&e.shift()},bilan:()=>Xe(e),oublier(){e.length=0,t=0}}}function Qe(e){if(!e.length)return{moy:0,pire:0};let t=0,n=0;for(const i of e)t+=i,i>n&&(n=i);return{moy:t/e.length,pire:n}}const We=1e3;function et(e,t){const n=a=>a.toFixed(1).replace(".",","),i=a=>a?`${n(a.moy)}/${n(a.pire)}`:"—";return`L ${i(e)} · V ${i(t)}`}function ge(){const e=[],t=n=>{for(;e.length&&n-e[0].t>We;)e.shift()};return{noter(n,i){e.push({t:i,ms:n}),t(i)},bilan(n){return t(n),e.length?Qe(e.map(i=>i.ms)):null},oublier(){e.length=0}}}const tt=137,it=`
.essai-etiquette {
  position: fixed;
  top: calc(env(safe-area-inset-top, 0px) + 4px);
  left: calc(50% + 70px);
  z-index: 10001;
  height: 40px;
  padding: 8px 12px;
  border: 0;
  background: none;
  color: var(--ink);
  font: 600 9px/24px var(--sans);
  text-transform: uppercase;
  white-space: nowrap;
  touch-action: none;
  user-select: none;
  -webkit-user-select: none;
  -webkit-touch-callout: none;
  -webkit-tap-highlight-color: transparent;
  isolation: isolate;
}
.essai-etiquette::before {
  content: '';
  position: absolute;
  inset: 8px 6px;
  z-index: -1;
  border: 1px solid var(--ink);
  border-radius: 6px;
  background: var(--voile-fond);
  backdrop-filter: var(--voile-flou);
  -webkit-backdrop-filter: var(--voile-flou);
}
.essai-etiquette.ouvert { color: var(--bg); }
.essai-etiquette.ouvert::before { background: var(--ink); }
.essai-etiquette.cache { visibility: hidden; }
.essai-compteur {
  position: fixed;
  top: calc(env(safe-area-inset-top, 0px) + 38px);
  left: calc(50% + 76px);
  z-index: 10001;
  padding: 1px 5px;
  border-radius: 4px;
  background: var(--voile-fond);
  color: var(--ink);
  font: 500 9px/14px ui-monospace, Menlo, monospace;
  white-space: nowrap;
  pointer-events: none;
}
.essai-compteur:empty, .essai-compteur.cache { visibility: hidden; }

.essai-fond {
  position: fixed;
  inset: 0;
  z-index: 10000;
  touch-action: none;
}
.essai-fond[hidden] { display: none; }
.essai-menu {
  position: absolute;
  top: calc(env(safe-area-inset-top, 0px) + 44px);
  left: calc(env(safe-area-inset-left, 0px) + 4px);
  width: min(560px, calc(100vw - env(safe-area-inset-left, 0px) - env(safe-area-inset-right, 0px) - 8px));
  max-height: calc(100svh - env(safe-area-inset-top, 0px) - env(safe-area-inset-bottom, 0px) - 50px);
  overflow-y: auto;
  overscroll-behavior: contain;
  -webkit-overflow-scrolling: touch;
  touch-action: pan-y;
  box-sizing: border-box;
  padding: 4px 10px 24px;
  border: 1px solid var(--ink);
  border-radius: 10px;
  background: var(--voile-fond);
  backdrop-filter: var(--voile-flou);
  -webkit-backdrop-filter: var(--voile-flou);
  color: var(--ink);
  font-family: var(--sans);
  user-select: none;
  -webkit-user-select: none;
  -webkit-touch-callout: none;
}
.essai-menu h3 {
  margin: 10px 0 4px;
  font: 600 10px/1.2 var(--sans);
  letter-spacing: 0.08em;
  text-transform: uppercase;
  opacity: 0.6;
}
.essai-menu .rang {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(120px, 1fr));
  gap: 6px;
}
.essai-menu button {
  height: 44px;
  min-width: 0;
  padding: 0 6px;
  border: 1px solid var(--ink);
  border-radius: 6px;
  background: none;
  color: var(--ink);
  font: 500 13px/1 var(--sans);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  touch-action: manipulation;
  -webkit-tap-highlight-color: transparent;
}
.essai-menu button:active { background: var(--ink); color: var(--bg); }
.essai-menu button.allume { background: var(--ink); color: var(--bg); }
.essai-menu .note {
  margin: 4px 0 0;
  font-size: 11px;
  opacity: 0.6;
}
`;function j(){const e=Ie("home");return!!e&&e.style.display!=="none"}function s(){return r.phase==="play"&&!r.apercu&&!j()&&!r.injecting&&!d.active}function L(){return s()&&!Ne(r)}function S(){return s()&&!Ue(r)}const k=[];function l(e,t){if(e()&&k.length===0){t();return}k.push({pret:e,agir:t}),j()&&pe()}function nt(e){ze(e),r.souffle=Math.max(r.souffle,tt),r.relic={x:r.birdX,y:r.birdY,s:13,bob:0,rot:0}}const M=5;function rt(){r.gcA=r.flightFrames+M*x}let v=1/0;function at(){v=r.flightFrames+M*x,r.gcA=v+M*x}function ot(){if(v!==1/0){if(r.gcA!==v+M*x){v=1/0;return}r.flightFrames<v||!L()||(v=1/0,de(),y("tube"))}}function lt(){de(),ce()}function A(e,t=null){e==="dl"&&(he(t),P=t!==null),r.tnTimer=e==="tn"?1:1/0,r.dlTimer=e==="dl"?1:1/0,r.svTimer=e==="sv"?1:1/0,r.gcA=1/0}let P=!1;function st(){r.invulnTimer=0,Ve()}function ut(){r.lives=Math.max(r.lives,$e),me()}function ct(){r.lives=0,me(),Je.onDeath()}function O(e){const t=r.dlLab;if(!(r.dlPhase!=="jeu"||!t))if(e){const[n,i]=Fe(t,t.sortie);r.birdX=n,r.birdY=i}else r.dlChrono=0}const be="zephyr:essai";function ft(){const e={immortel:!1,heure:null,allure:1,graine:null,charge:1,echosCiel:Ce.echos,toutJuste:!0,effetsSphere:{...N},hiver:!0};try{const t=JSON.parse(localStorage.getItem(be)??"{}");typeof t.immortel=="boolean"&&(e.immortel=t.immortel),(t.heure==="midi"||t.heure==="minuit")&&(e.heure=t.heure),typeof t.allure=="number"&&ve.includes(t.allure)&&(e.allure=t.allure),typeof t.graine=="number"&&(e.graine=t.graine);const n=t.charge;typeof n=="number"&&le.includes(n)&&(e.charge=n),typeof t.echosCiel=="boolean"&&(e.echosCiel=t.echosCiel),typeof t.hiver=="boolean"&&(e.hiver=t.hiver),typeof t.toutJuste=="boolean"&&(e.toutJuste=t.toutJuste);const i=t.effetsSphere;if(i&&typeof i=="object")for(const a of Object.keys(N)){const b=i[a];typeof b=="boolean"&&(e.effetsSphere[a]=b)}}catch{}return e}let o;function h(){try{localStorage.setItem(be,JSON.stringify(o))}catch{}}function pt(e){C.actif=e,o.immortel=e,h()}function T(e){Ae(e==="midi"?_.midi:e==="minuit"?_.minuit:null),o.heure=e,h()}function z(e){re(e),o.hiver=e,h()}const ve=[1,.5,.25];function dt(e){ee(e),o.allure=e,h()}function B(){return 1+Math.floor(Math.random()*99999)}function mt(e){ie(e),o.charge=fe(),h()}function Y(e){ne(e),o.echosCiel=e,h()}function X(e){ae(e),o.toutJuste=e,h()}function ht(e){oe({[e]:!q()[e]}),o.effetsSphere={...q()},h()}const gt=[["onde","Onde"],["traine","Traîne"],["tour","Tour"],["surLeVol","Sur le vol"],["desLaMontee","Dès la montée"]];function K(e){te(e),o.graine=e,h()}function Z(){d.active||(j()?pe():_e())}const bt=[["Flottant","flottant"],["Retour","retour"],["Mur","couloir"],["Fente qui recule","fenteRecule"],["Fente qui fonce","fenteFonce"],["Porte","porte"],["Série","serie"],["Bombe","bombe"],["Gigogne","gigogne"],["Muette","muette"],["Carrée","carree"],["Carrée gigogne","carreeGigogne"],["Carrée muette","carreeMuette"]];function D(e){r.flightFrames=Math.max(r.flightFrames,Math.round(e))}let g=!1;function vt(){se()&&(g=!0)}function xt(){return Me.find(e=>e.key===d.game)??null}const Et=[["Rectangle","rectangle"],["Galet grille","grille"],["Galet Voronoï","voronoi"],["Rond","rond"]];function yt(){const e=[],t=d.active;if(t){const i=xt(),a=[{libelle:"Gagner la manche",agir:()=>i?.reussir()},{libelle:"Rater la manche",agir:()=>i?.passer()}];d.game!=="parfait"&&a.push({libelle:"Temps écoulé",agir:Re}),a.push({libelle:"Arrêter le défi",agir:De}),e.push({titre:`Défi : ${d.game?V[d.game]:""}`,choix:a})}!t&&r.dlPhase!=="none"&&e.push({titre:"Dédale en cours",choix:[{libelle:"Sortie",agir:()=>O(!0)},{libelle:"Perdu",agir:()=>O(!1)}],note:r.dlPhase==="jeu"?void 0:"Agit quand la bille roule."}),!t&&r.gcPhase!=="none"&&e.push({titre:"Grande cassure en cours",choix:[{libelle:"Effondrement",agir:()=>y("effondrement")},{libelle:"Entrée",agir:()=>y("entree")},{libelle:"Tube",agir:()=>y("tube")},{libelle:"Fin du tube",agir:()=>ce()},{libelle:"Bout du tube",agir:()=>y("choix")},{libelle:"Retour au vol",agir:()=>y("retour")}],note:`Phase : ${r.gcPhase}.`});const n=[{libelle:"Immortel",agir:()=>pt(!C.actif),allume:C.actif}];if(t||n.push({libelle:"Perdre une vie",agir:()=>l(s,st)},{libelle:"Vies au plein",agir:()=>l(s,ut)},{libelle:"Cœur rare",agir:()=>l(s,()=>H(!0))},{libelle:"Fin de partie",agir:()=>l(s,ct)}),e.push({titre:"Survie",choix:n,note:"Immortel : les cœurs se perdent, jamais le dernier."}),t||(e.push({titre:"Mini-jeux",choix:ke.map(i=>({libelle:V[i],agir:()=>l(S,()=>nt(i))}))}),e.push({titre:"Grands événements",choix:[{libelle:"Trou noir",agir:()=>l(S,()=>A("tn"))},{libelle:"Dédale",agir:()=>l(S,()=>A("dl"))},{libelle:"Salve",agir:()=>l(S,()=>A("sv"))},{libelle:"Grande cassure",agir:()=>l(L,rt)},{libelle:"Tube dans 5 s",agir:()=>l(L,at)},{libelle:"Fin du tube",agir:()=>l(L,lt)}],note:"La grande cassure a son heure, à 6 min de vol libre, une fois par vol ; ce menu la lance aussi, 5 s de vol après (et la consomme). « Tube dans 5 s » : 5 s de vol, puis droit dans le tube."}),e.push({titre:"Dédale, forme imposée",choix:Et.map(([i,a])=>({libelle:i,agir:()=>l(S,()=>A("dl",a))}))})),!t){e.push({titre:"Faire naître",choix:[...bt.map(([u,R])=>({libelle:u,agir:()=>l(s,()=>qe(R))})),{libelle:"Relique",agir:()=>l(s,Pe)},{libelle:"Braise",agir:()=>l(s,Ge)},{libelle:"Cœur",agir:()=>l(s,()=>H())}],note:"Au bord droit. Une fente que ses règles écartent reste un mur entier."});const i=Math.floor(r.flightFrames/x);e.push({titre:`Temps du vol : ${i} s`,choix:[{libelle:"Aller à 1 min",agir:()=>l(s,()=>D(60*x))},{libelle:"Aller à 2 min",agir:()=>l(s,()=>D(120*x))},{libelle:"Tout arrivé",agir:()=>l(s,()=>D(He))},{libelle:"Ralenti prêt",agir:()=>l(s,()=>r.slowGauge=1)},{libelle:"Bouclier prêt",agir:()=>l(s,()=>r.wipeGauge=1)}],note:"Le temps ne fait qu’avancer : obstacles et allure de cette heure-là."}),e.push({titre:"Observation",choix:[...ve.map(u=>({libelle:`Allure ×${String(u).replace(".",",")}`,agir:()=>dt(u),allume:o.allure===u})),{libelle:"Image par image",agir:()=>l(s,vt)}],note:"Image par image : touche l’étiquette pour avancer, appui long pour le menu."}),e.push({titre:"Charge de la grande cassure",choix:le.map(u=>({libelle:`Charge ×${String(u).replace(".",",")}`,agir:()=>mt(u),allume:fe()===u})),note:"Multiplie ses facteurs de densité (pièces en route) : la marge qui reste, au téléphone, sous le compteur."}),e.push({titre:"Échos du ciel",choix:[{libelle:"Avec échos",agir:()=>Y(!0),allume:$()},{libelle:"Sans échos",agir:()=>Y(!1),allume:!$()}],note:"Les traînes pâles des miettes du ciel : sans elles, environ 2,7 fois moins de polygones au plus chargé."}),e.push({titre:"Tracé choisi au bout du tube",choix:[{libelle:"Toujours juste",agir:()=>X(!0),allume:J()},{libelle:"Comme en jeu",agir:()=>X(!1),allume:!J()}],note:"Toujours juste : le tracé validé compte pour le vrai, et le vol reprend à chaque fois."}),e.push({titre:"Effets de la sphère",choix:gt.map(([u,R])=>({libelle:R,agir:()=>ht(u),allume:q()[u]})),note:"Chacun s’allume ou s’éteint. « Sur le vol » : l’onde et la traîne aussi sur les obstacles. « Dès la montée » : l’onde, sinon à l’effondrement seulement."});const a=o.graine,b=[{libelle:"Graine fixe",agir:()=>K(a===null?B():null),allume:a!==null}];a!==null&&b.push({libelle:"Rejouer ce vol",agir:Z},{libelle:"Autre graine",agir:()=>{K(B()),Z()}}),e.push({titre:a===null?"Rejouer un vol":`Rejouer un vol : graine ${a}`,choix:b,note:a===null?"Graine fixe : chaque vol part du même hasard, dès le prochain.":"Mêmes obstacles et événements ; tes gestes font diverger le vol."})}return e.push({titre:"Ambiance",choix:[{libelle:"Jour",agir:()=>T("midi"),allume:o.heure==="midi"},{libelle:"Nuit",agir:()=>T("minuit"),allume:o.heure==="minuit"},{libelle:"Heure réelle",agir:()=>T(null),allume:o.heure===null}],note:"La nuit amène l’orage."}),e.push({titre:"Saison",choix:[{libelle:"Hiver",agir:()=>z(!0),allume:U.hiver},{libelle:"Sans saison",agir:()=>z(!1),allume:!U.hiver}],note:"L’hiver est toujours un soir, sauf si « Jour » ou « Nuit » est choisi."}),e}function xe(e){for(const t of["touchstart","touchend","mousedown","mouseup","pointerdown","pointerup"])e.addEventListener(t,n=>n.stopPropagation(),{passive:!0})}let c,f,p,m=!1,F=!1,w;const Q=Ze(),Ee=ge(),ye=ge();let wt=0;function St(e){Q.noter(e),++wt%30===0&&(w.textContent=`${Ke(Q.bilan())} · ${et(Ee.bilan(e),ye.bilan(e))}`)}function E(){c.textContent=g?"+1 image":C.actif?"Essai ∞":"Essai",c.classList.toggle("ouvert",m)}function we(){Te(p);for(const e of yt()){const t=document.createElement("h3");t.textContent=e.titre;const n=document.createElement("div");n.className="rang";for(const i of e.choix){const a=document.createElement("button");a.type="button",a.textContent=i.libelle,i.allume&&a.classList.add("allume"),a.addEventListener("click",b=>{if(b.stopPropagation(),i.allume!==void 0){const u=p.scrollTop;i.agir(),we(),p.scrollTop=u,E();return}I(),i.agir(),E()}),n.append(a)}if(p.append(t,n),e.note){const i=document.createElement("p");i.className="note",i.textContent=e.note,p.append(i)}}}function Se(){m||(m=!0,g?(g=!1,F=r.phase==="paused"):F=se(),ue(!0),we(),p.scrollTop=0,f.hidden=!1,G(),E())}function Ct(e,t){return Math.max(120,Math.floor(e-t-At))}const At=8;function G(){if(f.hidden)return;const e=window.visualViewport,t=(e?.height??window.innerHeight)+(e?.offsetTop??0);p.style.maxHeight=`${Ct(t,p.getBoundingClientRect().top)}px`}function I(){m&&(m=!1,f.hidden=!0,ue(!1),F&&Le(),F=!1,E())}const Lt=450;function W(){m?I():g?(Oe()||(g=!1),E()):Se()}function Tt(){xe(c);let e=0,t=!1;const n=()=>{e&&window.clearTimeout(e),e=0};c.addEventListener("pointerdown",i=>{try{c.setPointerCapture(i.pointerId)}catch{}n(),t=!1,e=window.setTimeout(()=>{e=0,t=!0,Se()},Lt)}),c.addEventListener("pointerup",i=>{n();const a=t;t=!1,!(a||i.button!==0)&&W()}),c.addEventListener("pointercancel",n),c.addEventListener("click",i=>{i.stopPropagation(),i.detail===0&&W()})}function Mt(){matchMedia("(display-mode: standalone)").matches||navigator.standalone;const e=document.createElement("style");e.textContent=it,document.head.append(e),c=document.createElement("button"),c.type="button",c.className="essai-etiquette",Tt(),f=document.createElement("div"),f.className="essai-fond",f.hidden=!0,xe(f),f.addEventListener("click",n=>{n.stopPropagation(),n.target===f&&I()}),p=document.createElement("div"),p.className="essai-menu",f.append(p),window.visualViewport?.addEventListener("resize",G),window.addEventListener("resize",G),w=document.createElement("div"),w.className="essai-compteur",w.setAttribute("aria-hidden","true"),document.body.append(f,c,w),o=ft(),C.actif=o.immortel,o.heure!==null&&T(o.heure),ee(o.allure),te(o.graine),ie(o.charge),ne(o.echosCiel),re(o.hiver,!0),ae(o.toutJuste),oe(o.effetsSphere),je((n,i)=>(n==="lavis"?Ee:ye).noter(i,performance.now())),E();const t=n=>{for(St(n);!m&&k[0]?.pret();)k.shift()?.agir();m||ot(),g&&r.phase!=="paused"&&(g=!1,E()),P&&r.dlPhase!=="none"&&r.dlPhase!=="calme"&&(he(null),P=!1);const i=r.injecting&&!d.active||d.injecting;c.classList.toggle("cache",i),w.classList.toggle("cache",i||m),i&&I(),requestAnimationFrame(t)};requestAnimationFrame(t)}export{Ct as hauteurMenu,Mt as installEssai,ot as veillerTube};
