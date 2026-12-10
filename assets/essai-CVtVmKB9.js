import{c as Le,r as te,s as ie,p as ne,a as re,b as ae,d as oe,e as le,w as n,S as x,E as _,C as Te,f as se,i as ke,g as A,h,j as ue,k as ce,l as Fe,m as Me,G as Re,N as O,n as fe,o as V,t as H,q as I,u as U,v as De,x as Pe,P as Ie,y as pe,z as qe,H as $,A as Ge,B as je,D as J,F as Ne,I as _e,J as Oe,K as Ve,L as He,M as Ue,V as $e,O as de,Q as Je,R as ze,T as Be,U as Ye,W as Xe,X as Ze,Y as me}from"./index-DFapF5n5.js";import{s as y,a as q,P as Ke,l as he}from"./index-DQcRIQl1.js";const Qe=60,We=25;function et(e){if(!e.length)return{moy:0,lentes:0};const t=e.reduce((i,a)=>i+a,0)/e.length,r=100*e.filter(i=>i>We).length/e.length;return{moy:t,lentes:r}}function tt(e){return`${e.moy.toFixed(1).replace(".",",")} ms · ${Math.round(e.lentes)} % lentes`}function it(){const e=[];let t=0;return{noter(r){t&&e.push(r-t),t=r,e.length>Qe&&e.shift()},bilan:()=>et(e),oublier(){e.length=0,t=0}}}function nt(e){if(!e.length)return{moy:0,pire:0};let t=0,r=0;for(const i of e)t+=i,i>r&&(r=i);return{moy:t/e.length,pire:r}}const rt=1e3;function at(e,t){const r=a=>a.toFixed(1).replace(".",","),i=a=>a?`${r(a.moy)}/${r(a.pire)}`:"—";return`L ${i(e)} · V ${i(t)}`}function ge(){const e=[],t=r=>{for(;e.length&&r-e[0].t>rt;)e.shift()};return{noter(r,i){e.push({t:i,ms:r}),t(i)},bilan(r){return t(r),e.length?nt(e.map(i=>i.ms)):null},oublier(){e.length=0}}}const ot=137,lt=`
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
`;function N(){const e=qe("home");return!!e&&e.style.display!=="none"}function s(){return n.phase==="play"&&!n.apercu&&!N()&&!n.injecting&&!h.active}function w(){return s()&&!He(n)}function S(){return s()&&!ze(n)}const k=[];function l(e,t){if(e()&&k.length===0){t();return}k.push({pret:e,agir:t}),N()&&pe()}function st(e){Ze(e),n.souffle=Math.max(n.souffle,ot),n.relic={x:n.birdX,y:n.birdY,s:13,bob:0,rot:0}}const F=5;function ut(){n.gcA=n.flightFrames+F*x}let v=1/0;function ct(){v=n.flightFrames+F*x,n.gcA=v+F*x}function ft(){if(v!==1/0){if(n.gcA!==v+F*x){v=1/0;return}n.flightFrames<v||!w()||(v=1/0,he(),y("tube"))}}function be(){he(),q()}const pt=5;function ve(){n.gcPhase!=="tube"&&n.gcPhase!=="choix"||(n.gcChrono=Math.max(n.gcChrono,Ke-Math.round(pt/Ie)))}function dt(){be(),ve()}function L(e,t=null){e==="dl"&&(me(t),G=t!==null),n.tnTimer=e==="tn"?1:1/0,n.dlTimer=e==="dl"?1:1/0,n.svTimer=e==="sv"?1:1/0,n.gcA=1/0}let G=!1;function mt(){n.invulnTimer=0,Ue()}function ht(){n.lives=Math.max(n.lives,$e),de()}function gt(){n.lives=0,de(),Je.onDeath()}function z(e){const t=n.dlLab;if(!(n.dlPhase!=="jeu"||!t))if(e){const[r,i]=Pe(t,t.sortie);n.birdX=r,n.birdY=i}else n.dlChrono=0}const xe="zephyr:essai";function bt(){const e={immortel:!1,heure:null,allure:1,graine:null,charge:1,echosCiel:Te.echos,toutJuste:!0,effetsSphere:{..._},hiver:!0};try{const t=JSON.parse(localStorage.getItem(xe)??"{}");typeof t.immortel=="boolean"&&(e.immortel=t.immortel),(t.heure==="midi"||t.heure==="minuit")&&(e.heure=t.heure),typeof t.allure=="number"&&Ee.includes(t.allure)&&(e.allure=t.allure),typeof t.graine=="number"&&(e.graine=t.graine);const r=t.charge;typeof r=="number"&&se.includes(r)&&(e.charge=r),typeof t.echosCiel=="boolean"&&(e.echosCiel=t.echosCiel),typeof t.hiver=="boolean"&&(e.hiver=t.hiver),typeof t.toutJuste=="boolean"&&(e.toutJuste=t.toutJuste);const i=t.effetsSphere;if(i&&typeof i=="object")for(const a of Object.keys(_)){const b=i[a];typeof b=="boolean"&&(e.effetsSphere[a]=b)}}catch{}return e}let o;function m(){try{localStorage.setItem(xe,JSON.stringify(o))}catch{}}function vt(e){A.actif=e,o.immortel=e,m()}function T(e){ke(e==="midi"?$.midi:e==="minuit"?$.minuit:null),o.heure=e,m()}function B(e){ae(e),o.hiver=e,m()}const Ee=[1,.5,.25];function xt(e){te(e),o.allure=e,m()}function Y(){return 1+Math.floor(Math.random()*99999)}function Et(e){ne(e),o.charge=fe(),m()}function X(e){re(e),o.echosCiel=e,m()}function Z(e){oe(e),o.toutJuste=e,m()}function yt(e){le({[e]:!I()[e]}),o.effetsSphere={...I()},m()}const Ct=[["onde","Onde"],["traine","Traîne"],["tour","Tour"],["surLeVol","Sur le vol"],["desLaMontee","Dès la montée"]];function K(e){ie(e),o.graine=e,m()}function Q(){h.active||(N()?pe():Be())}const St=[["Flottant","flottant"],["Retour","retour"],["Mur","couloir"],["Fente qui recule","fenteRecule"],["Fente qui fonce","fenteFonce"],["Porte","porte"],["Série","serie"],["Bombe","bombe"],["Gigogne","gigogne"],["Muette","muette"],["Carrée","carree"],["Carrée gigogne","carreeGigogne"],["Carrée muette","carreeMuette"]];function P(e){n.flightFrames=Math.max(n.flightFrames,Math.round(e))}let g=!1;function wt(){ue()&&(g=!0)}function At(){return De.find(e=>e.key===h.game)??null}const Lt=[["Rectangle","rectangle"],["Galet grille","grille"],["Galet Voronoï","voronoi"],["Rond","rond"]];function Tt(){const e=[],t=h.active;if(t){const i=At(),a=[{libelle:"Gagner la manche",agir:()=>i?.reussir()},{libelle:"Rater la manche",agir:()=>i?.passer()}];i?.sansChrono||a.push({libelle:"Temps écoulé",agir:Ge}),a.push({libelle:"Arrêter le défi",agir:je}),e.push({titre:`Défi : ${h.game?O[h.game]:""}`,choix:a})}!t&&n.dlPhase!=="none"&&e.push({titre:"Dédale en cours",choix:[{libelle:"Sortie",agir:()=>z(!0)},{libelle:"Perdu",agir:()=>z(!1)}],note:n.dlPhase==="jeu"?void 0:"Agit quand la bille roule."}),!t&&n.gcPhase!=="none"&&e.push({titre:"Grande cassure en cours",choix:[{libelle:"Effondrement",agir:()=>y("effondrement")},{libelle:"Entrée",agir:()=>y("entree")},{libelle:"Tube",agir:()=>y("tube")},{libelle:"Fin du tube",agir:()=>q()},{libelle:"Fin du tube, 5 s",agir:()=>{q(),ve()}},{libelle:"Bout du tube",agir:()=>y("choix")},{libelle:"Retour au vol",agir:()=>y("retour")}],note:`Phase : ${n.gcPhase}.`});const r=[{libelle:"Immortel",agir:()=>vt(!A.actif),allume:A.actif}];if(t||r.push({libelle:"Perdre une vie",agir:()=>l(s,mt)},{libelle:"Vies au plein",agir:()=>l(s,ht)},{libelle:"Cœur rare",agir:()=>l(s,()=>J(!0))},{libelle:"Fin de partie",agir:()=>l(s,gt)}),e.push({titre:"Survie",choix:r,note:"Immortel : les cœurs se perdent, jamais le dernier."}),t||(e.push({titre:"Mini-jeux",choix:Re.map(i=>({libelle:O[i],agir:()=>l(S,()=>st(i))}))}),e.push({titre:"Grands événements",choix:[{libelle:"Trou noir",agir:()=>l(S,()=>L("tn"))},{libelle:"Dédale",agir:()=>l(S,()=>L("dl"))},{libelle:"Salve",agir:()=>l(S,()=>L("sv"))},{libelle:"Grande cassure",agir:()=>l(w,ut)},{libelle:"Tube dans 5 s",agir:()=>l(w,ct)},{libelle:"Fin du tube",agir:()=>l(w,be)},{libelle:"Fin du tube, 5 s",agir:()=>l(w,dt)}],note:"La grande cassure a son heure, à 6 min de vol libre, une fois par vol ; ce menu la lance aussi, 5 s de vol après (et la consomme). « Tube dans 5 s » : 5 s de vol, puis droit dans le tube. « Fin du tube, 5 s » : le chronomètre à 5 s, le vol se perd au temps (sans l’immortel)."}),e.push({titre:"Dédale, forme imposée",choix:Lt.map(([i,a])=>({libelle:i,agir:()=>l(S,()=>L("dl",a))}))})),!t){e.push({titre:"Faire naître",choix:[...St.map(([u,D])=>({libelle:u,agir:()=>l(s,()=>Ne(D))})),{libelle:"Relique",agir:()=>l(s,_e)},{libelle:"Braise",agir:()=>l(s,Oe)},{libelle:"Cœur",agir:()=>l(s,()=>J())}],note:"Au bord droit. Une fente que ses règles écartent reste un mur entier."});const i=Math.floor(n.flightFrames/x);e.push({titre:`Temps du vol : ${i} s`,choix:[{libelle:"Aller à 1 min",agir:()=>l(s,()=>P(60*x))},{libelle:"Aller à 2 min",agir:()=>l(s,()=>P(120*x))},{libelle:"Tout arrivé",agir:()=>l(s,()=>P(Ye))},{libelle:"Ralenti prêt",agir:()=>l(s,()=>n.slowGauge=1)},{libelle:"Bouclier prêt",agir:()=>l(s,()=>n.wipeGauge=1)}],note:"Le temps ne fait qu’avancer : obstacles et allure de cette heure-là."}),e.push({titre:"Observation",choix:[...Ee.map(u=>({libelle:`Allure ×${String(u).replace(".",",")}`,agir:()=>xt(u),allume:o.allure===u})),{libelle:"Image par image",agir:()=>l(s,wt)}],note:"Image par image : touche l’étiquette pour avancer, appui long pour le menu."}),e.push({titre:"Charge de la grande cassure",choix:se.map(u=>({libelle:`Charge ×${String(u).replace(".",",")}`,agir:()=>Et(u),allume:fe()===u})),note:"Multiplie ses facteurs de densité (pièces en route) : la marge qui reste, au téléphone, sous le compteur."}),e.push({titre:"Échos du ciel",choix:[{libelle:"Avec échos",agir:()=>X(!0),allume:V()},{libelle:"Sans échos",agir:()=>X(!1),allume:!V()}],note:"Les traînes pâles des miettes du ciel : sans elles, environ 2,7 fois moins de polygones au plus chargé."}),e.push({titre:"Tracé choisi au bout du tube",choix:[{libelle:"Toujours juste",agir:()=>Z(!0),allume:H()},{libelle:"Comme en jeu",agir:()=>Z(!1),allume:!H()}],note:"Toujours juste : le tracé validé compte pour le vrai, et le vol reprend à chaque fois."}),e.push({titre:"Effets de la sphère",choix:Ct.map(([u,D])=>({libelle:D,agir:()=>yt(u),allume:I()[u]})),note:"Chacun s’allume ou s’éteint. « Sur le vol » : l’onde et la traîne aussi sur les obstacles. « Dès la montée » : l’onde, sinon à l’effondrement seulement."});const a=o.graine,b=[{libelle:"Graine fixe",agir:()=>K(a===null?Y():null),allume:a!==null}];a!==null&&b.push({libelle:"Rejouer ce vol",agir:Q},{libelle:"Autre graine",agir:()=>{K(Y()),Q()}}),e.push({titre:a===null?"Rejouer un vol":`Rejouer un vol : graine ${a}`,choix:b,note:a===null?"Graine fixe : chaque vol part du même hasard, dès le prochain.":"Mêmes obstacles et événements ; tes gestes font diverger le vol."})}return e.push({titre:"Ambiance",choix:[{libelle:"Jour",agir:()=>T("midi"),allume:o.heure==="midi"},{libelle:"Nuit",agir:()=>T("minuit"),allume:o.heure==="minuit"},{libelle:"Heure réelle",agir:()=>T(null),allume:o.heure===null}],note:"La nuit amène l’orage."}),e.push({titre:"Saison",choix:[{libelle:"Hiver",agir:()=>B(!0),allume:U.hiver},{libelle:"Sans saison",agir:()=>B(!1),allume:!U.hiver}],note:"L’hiver est toujours un soir, sauf si « Jour » ou « Nuit » est choisi."}),e}function ye(e){for(const t of["touchstart","touchend","mousedown","mouseup","pointerdown","pointerup"])e.addEventListener(t,r=>r.stopPropagation(),{passive:!0})}let c,f,p,d=!1,M=!1,C;const W=it(),Ce=ge(),Se=ge();let kt=0;function Ft(e){W.noter(e),++kt%30===0&&(C.textContent=`${tt(W.bilan())} · ${at(Ce.bilan(e),Se.bilan(e))}`)}function E(){c.textContent=g?"+1 image":A.actif?"Essai ∞":"Essai",c.classList.toggle("ouvert",d)}function we(){Me(p);for(const e of Tt()){const t=document.createElement("h3");t.textContent=e.titre;const r=document.createElement("div");r.className="rang";for(const i of e.choix){const a=document.createElement("button");a.type="button",a.textContent=i.libelle,i.allume&&a.classList.add("allume"),a.addEventListener("click",b=>{if(b.stopPropagation(),i.allume!==void 0){const u=p.scrollTop;i.agir(),we(),p.scrollTop=u,E();return}R(),i.agir(),E()}),r.append(a)}if(p.append(t,r),e.note){const i=document.createElement("p");i.className="note",i.textContent=e.note,p.append(i)}}}function Ae(){d||(d=!0,g?(g=!1,M=n.phase==="paused"):M=ue(),ce(!0),we(),p.scrollTop=0,f.hidden=!1,j(),E())}function Mt(e,t){return Math.max(120,Math.floor(e-t-Rt))}const Rt=8;function j(){if(f.hidden)return;const e=window.visualViewport,t=(e?.height??window.innerHeight)+(e?.offsetTop??0);p.style.maxHeight=`${Mt(t,p.getBoundingClientRect().top)}px`}function R(){d&&(d=!1,f.hidden=!0,ce(!1),M&&Fe(),M=!1,E())}const Dt=450;function ee(){d?R():g?(Xe()||(g=!1),E()):Ae()}function Pt(){ye(c);let e=0,t=!1;const r=()=>{e&&window.clearTimeout(e),e=0};c.addEventListener("pointerdown",i=>{try{c.setPointerCapture(i.pointerId)}catch{}r(),t=!1,e=window.setTimeout(()=>{e=0,t=!0,Ae()},Dt)}),c.addEventListener("pointerup",i=>{r();const a=t;t=!1,!(a||i.button!==0)&&ee()}),c.addEventListener("pointercancel",r),c.addEventListener("click",i=>{i.stopPropagation(),i.detail===0&&ee()})}function Gt(){matchMedia("(display-mode: standalone)").matches||navigator.standalone,Le();const e=document.createElement("style");e.textContent=lt,document.head.append(e),c=document.createElement("button"),c.type="button",c.className="essai-etiquette",Pt(),f=document.createElement("div"),f.className="essai-fond",f.hidden=!0,ye(f),f.addEventListener("click",r=>{r.stopPropagation(),r.target===f&&R()}),p=document.createElement("div"),p.className="essai-menu",f.append(p),window.visualViewport?.addEventListener("resize",j),window.addEventListener("resize",j),C=document.createElement("div"),C.className="essai-compteur",C.setAttribute("aria-hidden","true"),document.body.append(f,c,C),o=bt(),A.actif=o.immortel,o.heure!==null&&T(o.heure),te(o.allure),ie(o.graine),ne(o.charge),re(o.echosCiel),ae(o.hiver,!0),oe(o.toutJuste),le(o.effetsSphere),Ve((r,i)=>(r==="lavis"?Ce:Se).noter(i,performance.now())),E();const t=r=>{for(Ft(r);!d&&k[0]?.pret();)k.shift()?.agir();d||ft(),g&&n.phase!=="paused"&&(g=!1,E()),G&&n.dlPhase!=="none"&&n.dlPhase!=="calme"&&(me(null),G=!1);const i=n.injecting&&!h.active||h.injecting;c.classList.toggle("cache",i),C.classList.toggle("cache",i||d),i&&R(),requestAnimationFrame(t)};requestAnimationFrame(t)}export{Mt as hauteurMenu,Gt as installEssai,ft as veillerTube};
