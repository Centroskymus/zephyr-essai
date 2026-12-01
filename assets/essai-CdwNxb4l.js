import{r as J,s as Y,p as K,a as X,b as Q,E as q,C as de,c as Z,i as me,d as y,w as r,e as d,f as W,g as ee,h as he,j as ge,k as E,G as be,N as G,S as C,l as te,m as V,n as D,o as ve,q as xe,t as ne,u as Ee,H as N,v as we,x as ye,y as $,z as Se,A as Ce,B as Le,D as Ae,F as ke,V as Me,I as ie,J as Re,K as Te,L as De,M as Fe,P as Ie,O as Pe,Q as qe,R as re}from"./index-DFtBcXXL.js";const Ge=60,Ve=25;function Ne(e){if(!e.length)return{moy:0,lentes:0};const t=e.reduce((n,a)=>n+a,0)/e.length,i=100*e.filter(n=>n>Ve).length/e.length;return{moy:t,lentes:i}}function $e(e){return`${e.moy.toFixed(1).replace(".",",")} ms · ${Math.round(e.lentes)} % lentes`}function _e(){const e=[];let t=0;return{noter(i){t&&e.push(i-t),t=i,e.length>Ge&&e.shift()},bilan:()=>Ne(e),oublier(){e.length=0,t=0}}}function je(e){if(!e.length)return{moy:0,pire:0};let t=0,i=0;for(const n of e)t+=n,n>i&&(i=n);return{moy:t/e.length,pire:i}}const Ue=1e3;function Oe(e,t){const i=a=>a.toFixed(1).replace(".",","),n=a=>a?`${i(a.moy)}/${i(a.pire)}`:"—";return`L ${n(e)} · V ${n(t)}`}function ae(){const e=[],t=i=>{for(;e.length&&i-e[0].t>Ue;)e.shift()};return{noter(i,n){e.push({t:n,ms:i}),t(n)},bilan(i){return t(i),e.length?je(e.map(n=>n.ms)):null},oublier(){e.length=0}}}const ze=137,He=`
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
`;function P(){const e=Ee("home");return!!e&&e.style.display!=="none"}function s(){return r.phase==="play"&&!r.apercu&&!P()&&!r.injecting&&!d.active}function Be(){return s()&&!De(r)}function w(){return s()&&!Te(r)}const A=[];function l(e,t){if(e()&&A.length===0){t();return}A.push({pret:e,agir:t}),P()&&ne()}function Je(e){qe(e),r.souffle=Math.max(r.souffle,ze),r.relic={x:r.birdX,y:r.birdY,s:13,bob:0,rot:0}}const Ye=5;function Ke(){r.gcA=r.flightFrames+Ye*C}function S(e,t=null){e==="dl"&&(re(t),F=t!==null),r.tnTimer=e==="tn"?1:1/0,r.dlTimer=e==="dl"?1:1/0,r.svTimer=e==="sv"?1:1/0}let F=!1;function Xe(){r.invulnTimer=0,ke()}function Qe(){r.lives=Math.max(r.lives,Me),r.gcMort=-1,ie()}function Ze(){r.lives=0,ie(),Re.onDeath()}function _(e){const t=r.dlLab;if(!(r.dlPhase!=="jeu"||!t))if(e){const[i,n]=xe(t,t.sortie);r.birdX=i,r.birdY=n}else r.dlChrono=0}const oe="zephyr:essai";function We(){const e={immortel:!1,heure:null,allure:1,graine:null,charge:1,echosCiel:de.echos,effetsSphere:{...q}};try{const t=JSON.parse(localStorage.getItem(oe)??"{}");typeof t.immortel=="boolean"&&(e.immortel=t.immortel),(t.heure==="midi"||t.heure==="minuit")&&(e.heure=t.heure),typeof t.allure=="number"&&le.includes(t.allure)&&(e.allure=t.allure),typeof t.graine=="number"&&(e.graine=t.graine);const i=t.charge;typeof i=="number"&&Z.includes(i)&&(e.charge=i),typeof t.echosCiel=="boolean"&&(e.echosCiel=t.echosCiel);const n=t.effetsSphere;if(n&&typeof n=="object")for(const a of Object.keys(q)){const g=n[a];typeof g=="boolean"&&(e.effetsSphere[a]=g)}}catch{}return e}let o;function v(){try{localStorage.setItem(oe,JSON.stringify(o))}catch{}}function et(e){y.actif=e,o.immortel=e,v()}function L(e){me(e==="midi"?N.midi:e==="minuit"?N.minuit:null),o.heure=e,v()}const le=[1,.5,.25];function tt(e){J(e),o.allure=e,v()}function j(){return 1+Math.floor(Math.random()*99999)}function nt(e){K(e),o.charge=te(),v()}function U(e){X(e),o.echosCiel=e,v()}function it(e){Q({[e]:!D()[e]}),o.effetsSphere={...D()},v()}const rt=[["onde","Onde"],["traine","Traîne"],["tour","Tour"],["surLeVol","Sur le vol"],["desLaMontee","Dès la montée"]];function O(e){Y(e),o.graine=e,v()}function z(){d.active||(P()?ne():Fe())}const at=[["Flottant","flottant"],["Retour","retour"],["Mur","couloir"],["Fente qui recule","fenteRecule"],["Fente qui fonce","fenteFonce"],["Porte","porte"],["Série","serie"],["Bombe","bombe"],["Gigogne","gigogne"],["Muette","muette"],["Carrée","carree"],["Carrée gigogne","carreeGigogne"],["Carrée muette","carreeMuette"]];function T(e){r.flightFrames=Math.max(r.flightFrames,Math.round(e))}let m=!1;function ot(){W()&&(m=!0)}function lt(){return ve.find(e=>e.key===d.game)??null}const st=[["Rectangle","rectangle"],["Galet grille","grille"],["Galet Voronoï","voronoi"],["Rond","rond"]];function ut(){const e=[],t=d.active;if(t){const n=lt(),a=[{libelle:"Gagner la manche",agir:()=>n?.reussir()},{libelle:"Rater la manche",agir:()=>n?.passer()}];d.game!=="parfait"&&a.push({libelle:"Temps écoulé",agir:we}),a.push({libelle:"Arrêter le défi",agir:ye}),e.push({titre:`Défi : ${d.game?G[d.game]:""}`,choix:a})}!t&&r.dlPhase!=="none"&&e.push({titre:"Dédale en cours",choix:[{libelle:"Sortie",agir:()=>_(!0)},{libelle:"Perdu",agir:()=>_(!1)}],note:r.dlPhase==="jeu"?void 0:"Agit quand la bille roule."}),!t&&r.gcPhase!=="none"&&e.push({titre:"Grande cassure en cours",choix:[{libelle:"Effondrement",agir:()=>E("effondrement")},{libelle:"Entrée",agir:()=>E("entree")},{libelle:"Tube",agir:()=>E("tube")},{libelle:"Bout du tube",agir:()=>E("choix")},{libelle:"Retour au vol",agir:()=>E("retour")}],note:`Phase : ${r.gcPhase}.`});const i=[{libelle:"Immortel",agir:()=>et(!y.actif),allume:y.actif}];if(t||i.push({libelle:"Perdre une vie",agir:()=>l(s,Xe)},{libelle:"Vies au plein",agir:()=>l(s,Qe)},{libelle:"Cœur rare",agir:()=>l(s,()=>$(!0))},{libelle:"Fin de partie",agir:()=>l(s,Ze)}),e.push({titre:"Survie",choix:i,note:"Immortel : les cœurs se perdent, jamais le dernier."}),t||(e.push({titre:"Mini-jeux",choix:be.map(n=>({libelle:G[n],agir:()=>l(w,()=>Je(n))}))}),e.push({titre:"Grands événements",choix:[{libelle:"Trou noir",agir:()=>l(w,()=>S("tn"))},{libelle:"Dédale",agir:()=>l(w,()=>S("dl"))},{libelle:"Salve",agir:()=>l(w,()=>S("sv"))},{libelle:"Grande cassure",agir:()=>l(Be,Ke)}],note:"La grande cassure a son heure, à 6 min de vol libre, une fois par vol ; ce menu la lance aussi, 5 s de vol après (et la consomme)."}),e.push({titre:"Dédale, forme imposée",choix:st.map(([n,a])=>({libelle:n,agir:()=>l(w,()=>S("dl",a))}))})),!t){e.push({titre:"Faire naître",choix:[...at.map(([u,R])=>({libelle:u,agir:()=>l(s,()=>Se(R))})),{libelle:"Relique",agir:()=>l(s,Ce)},{libelle:"Braise",agir:()=>l(s,Le)},{libelle:"Cœur",agir:()=>l(s,()=>$())}],note:"Au bord droit. Une fente que ses règles écartent reste un mur entier."});const n=Math.floor(r.flightFrames/C);e.push({titre:`Temps du vol : ${n} s`,choix:[{libelle:"Aller à 1 min",agir:()=>l(s,()=>T(60*C))},{libelle:"Aller à 2 min",agir:()=>l(s,()=>T(120*C))},{libelle:"Tout arrivé",agir:()=>l(s,()=>T(Ie))},{libelle:"Ralenti prêt",agir:()=>l(s,()=>r.slowGauge=1)},{libelle:"Bouclier prêt",agir:()=>l(s,()=>r.wipeGauge=1)}],note:"Le temps ne fait qu’avancer : obstacles et allure de cette heure-là."}),e.push({titre:"Observation",choix:[...le.map(u=>({libelle:`Allure ×${String(u).replace(".",",")}`,agir:()=>tt(u),allume:o.allure===u})),{libelle:"Image par image",agir:()=>l(s,ot)}],note:"Image par image : touche l’étiquette pour avancer, appui long pour le menu."}),e.push({titre:"Charge de la grande cassure",choix:Z.map(u=>({libelle:`Charge ×${String(u).replace(".",",")}`,agir:()=>nt(u),allume:te()===u})),note:"Multiplie ses facteurs de densité (pièces en route) : la marge qui reste, au téléphone, sous le compteur."}),e.push({titre:"Échos du ciel",choix:[{libelle:"Avec échos",agir:()=>U(!0),allume:V()},{libelle:"Sans échos",agir:()=>U(!1),allume:!V()}],note:"Les traînes pâles des miettes du ciel : sans elles, environ 2,7 fois moins de polygones au plus chargé."}),e.push({titre:"Effets de la sphère",choix:rt.map(([u,R])=>({libelle:R,agir:()=>it(u),allume:D()[u]})),note:"Chacun s’allume ou s’éteint. « Sur le vol » : l’onde et la traîne aussi sur les obstacles. « Dès la montée » : l’onde, sinon à l’effondrement seulement."});const a=o.graine,g=[{libelle:"Graine fixe",agir:()=>O(a===null?j():null),allume:a!==null}];a!==null&&g.push({libelle:"Rejouer ce vol",agir:z},{libelle:"Autre graine",agir:()=>{O(j()),z()}}),e.push({titre:a===null?"Rejouer un vol":`Rejouer un vol : graine ${a}`,choix:g,note:a===null?"Graine fixe : chaque vol part du même hasard, dès le prochain.":"Mêmes obstacles et événements ; tes gestes font diverger le vol."})}return e.push({titre:"Ambiance",choix:[{libelle:"Jour",agir:()=>L("midi"),allume:o.heure==="midi"},{libelle:"Nuit",agir:()=>L("minuit"),allume:o.heure==="minuit"},{libelle:"Heure réelle",agir:()=>L(null),allume:o.heure===null}],note:"La nuit amène l’orage."}),e}function se(e){for(const t of["touchstart","touchend","mousedown","mouseup","pointerdown","pointerup"])e.addEventListener(t,i=>i.stopPropagation(),{passive:!0})}let c,p,f,h=!1,k=!1,x;const H=_e(),ue=ae(),ce=ae();let ct=0;function pt(e){H.noter(e),++ct%30===0&&(x.textContent=`${$e(H.bilan())} · ${Oe(ue.bilan(e),ce.bilan(e))}`)}function b(){c.textContent=m?"+1 image":y.actif?"Essai ∞":"Essai",c.classList.toggle("ouvert",h)}function pe(){ge(f);for(const e of ut()){const t=document.createElement("h3");t.textContent=e.titre;const i=document.createElement("div");i.className="rang";for(const n of e.choix){const a=document.createElement("button");a.type="button",a.textContent=n.libelle,n.allume&&a.classList.add("allume"),a.addEventListener("click",g=>{if(g.stopPropagation(),n.allume!==void 0){const u=f.scrollTop;n.agir(),pe(),f.scrollTop=u,b();return}M(),n.agir(),b()}),i.append(a)}if(f.append(t,i),e.note){const n=document.createElement("p");n.className="note",n.textContent=e.note,f.append(n)}}}function fe(){h||(h=!0,m?(m=!1,k=r.phase==="paused"):k=W(),ee(!0),pe(),f.scrollTop=0,p.hidden=!1,I(),b())}function ft(e,t){return Math.max(120,Math.floor(e-t-dt))}const dt=8;function I(){if(p.hidden)return;const e=window.visualViewport,t=(e?.height??window.innerHeight)+(e?.offsetTop??0);f.style.maxHeight=`${ft(t,f.getBoundingClientRect().top)}px`}function M(){h&&(h=!1,p.hidden=!0,ee(!1),k&&he(),k=!1,b())}const mt=450;function B(){h?M():m?(Pe()||(m=!1),b()):fe()}function ht(){se(c);let e=0,t=!1;const i=()=>{e&&window.clearTimeout(e),e=0};c.addEventListener("pointerdown",n=>{try{c.setPointerCapture(n.pointerId)}catch{}i(),t=!1,e=window.setTimeout(()=>{e=0,t=!0,fe()},mt)}),c.addEventListener("pointerup",n=>{i();const a=t;t=!1,!(a||n.button!==0)&&B()}),c.addEventListener("pointercancel",i),c.addEventListener("click",n=>{n.stopPropagation(),n.detail===0&&B()})}function bt(){matchMedia("(display-mode: standalone)").matches||navigator.standalone;const e=document.createElement("style");e.textContent=He,document.head.append(e),c=document.createElement("button"),c.type="button",c.className="essai-etiquette",ht(),p=document.createElement("div"),p.className="essai-fond",p.hidden=!0,se(p),p.addEventListener("click",i=>{i.stopPropagation(),i.target===p&&M()}),f=document.createElement("div"),f.className="essai-menu",p.append(f),window.visualViewport?.addEventListener("resize",I),window.addEventListener("resize",I),x=document.createElement("div"),x.className="essai-compteur",x.setAttribute("aria-hidden","true"),document.body.append(p,c,x),o=We(),y.actif=o.immortel,o.heure!==null&&L(o.heure),J(o.allure),Y(o.graine),K(o.charge),X(o.echosCiel),Q(o.effetsSphere),Ae((i,n)=>(i==="lavis"?ue:ce).noter(n,performance.now())),b();const t=i=>{for(pt(i);!h&&A[0]?.pret();)A.shift()?.agir();m&&r.phase!=="paused"&&(m=!1,b()),F&&r.dlPhase!=="none"&&r.dlPhase!=="calme"&&(re(null),F=!1);const n=r.injecting&&!d.active||d.injecting;c.classList.toggle("cache",n),x.classList.toggle("cache",n||h),n&&M(),requestAnimationFrame(t)};requestAnimationFrame(t)}export{ft as hauteurMenu,bt as installEssai};
