import{r as J,s as Y,p as K,a as X,b as Q,E as I,C as de,c as Z,i as me,d as y,w as r,e as d,f as W,g as ee,h as ge,j as he,k as E,G as be,N as G,S as R,l as te,m as V,n as P,o as ve,q as xe,t as ne,u as Ee,H as N,v as we,x as ye,y as $,z as Ce,A as Le,B as Se,D as ke,F as Ae,I as Me,V as Re,J as ie,K as Te,L as Pe,M as qe,O as De,P as Fe,Q as Ie,R as Ge,T as re}from"./index-COglU4eo.js";const Ve=60,Ne=25;function $e(e){if(!e.length)return{moy:0,lentes:0};const t=e.reduce((n,a)=>n+a,0)/e.length,i=100*e.filter(n=>n>Ne).length/e.length;return{moy:t,lentes:i}}function je(e){return`${e.moy.toFixed(1).replace(".",",")} ms · ${Math.round(e.lentes)} % lentes`}function _e(){const e=[];let t=0;return{noter(i){t&&e.push(i-t),t=i,e.length>Ve&&e.shift()},bilan:()=>$e(e),oublier(){e.length=0,t=0}}}function Oe(e){if(!e.length)return{moy:0,pire:0};let t=0,i=0;for(const n of e)t+=n,n>i&&(i=n);return{moy:t/e.length,pire:i}}const Ue=1e3;function ze(e,t){const i=a=>a.toFixed(1).replace(".",","),n=a=>a?`${i(a.moy)}/${i(a.pire)}`:"—";return`L ${n(e)} · V ${n(t)}`}function ae(){const e=[],t=i=>{for(;e.length&&i-e[0].t>Ue;)e.shift()};return{noter(i,n){e.push({t:n,ms:i}),t(n)},bilan(i){return t(i),e.length?Oe(e.map(n=>n.ms)):null},oublier(){e.length=0}}}const He=137,Be=`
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
`;function F(){const e=Ee("home");return!!e&&e.style.display!=="none"}function s(){return r.phase==="play"&&!r.apercu&&!F()&&!r.injecting&&!d.active}function Je(){return s()&&!qe(r)}function w(){return s()&&!Pe(r)}const S=[];function l(e,t){if(e()&&S.length===0){t();return}S.push({pret:e,agir:t}),F()&&ne()}function Ye(e){Ge(e),r.souffle=Math.max(r.souffle,He),r.relic={x:r.birdX,y:r.birdY,s:13,bob:0,rot:0}}function C(e,t=null){e==="dl"&&(re(t),q=t!==null),r.tnTimer=e==="tn"?1:1/0,r.dlTimer=e==="dl"?1:1/0,r.svTimer=e==="sv"?1:1/0}let q=!1;function Ke(){r.invulnTimer=0,Me()}function Xe(){r.lives=Math.max(r.lives,Re),r.gcMort=-1,ie()}function Qe(){r.lives=0,ie(),Te.onDeath()}function j(e){const t=r.dlLab;if(!(r.dlPhase!=="jeu"||!t))if(e){const[i,n]=xe(t,t.sortie);r.birdX=i,r.birdY=n}else r.dlChrono=0}const oe="zephyr:essai";function Ze(){const e={immortel:!1,heure:null,allure:1,graine:null,charge:1,echosCiel:de.echos,effets:{...I}};try{const t=JSON.parse(localStorage.getItem(oe)??"{}");typeof t.immortel=="boolean"&&(e.immortel=t.immortel),(t.heure==="midi"||t.heure==="minuit")&&(e.heure=t.heure),typeof t.allure=="number"&&le.includes(t.allure)&&(e.allure=t.allure),typeof t.graine=="number"&&(e.graine=t.graine);const i=t.charge;typeof i=="number"&&Z.includes(i)&&(e.charge=i),typeof t.echosCiel=="boolean"&&(e.echosCiel=t.echosCiel);const n=t.effets;if(n&&typeof n=="object")for(const a of Object.keys(I)){const h=n[a];typeof h=="boolean"&&(e.effets[a]=h)}}catch{}return e}let o;function v(){try{localStorage.setItem(oe,JSON.stringify(o))}catch{}}function We(e){y.actif=e,o.immortel=e,v()}function L(e){me(e==="midi"?N.midi:e==="minuit"?N.minuit:null),o.heure=e,v()}const le=[1,.5,.25];function et(e){J(e),o.allure=e,v()}function _(){return 1+Math.floor(Math.random()*99999)}function tt(e){K(e),o.charge=te(),v()}function O(e){X(e),o.echosCiel=e,v()}function nt(e){Q({[e]:!P()[e]}),o.effets={...P()},v()}const it=[["onde","Onde"],["traine","Traîne"],["tour","Tour"],["surLeVol","Sur le vol"],["desLaMontee","Dès la montée"],["aspire","Aspiration"]];function U(e){Y(e),o.graine=e,v()}function z(){d.active||(F()?ne():De())}const rt=[["Flottant","flottant"],["Retour","retour"],["Mur","couloir"],["Fente qui recule","fenteRecule"],["Fente qui fonce","fenteFonce"],["Porte","porte"],["Série","serie"],["Bombe","bombe"],["Gigogne","gigogne"],["Muette","muette"],["Carrée","carree"],["Carrée gigogne","carreeGigogne"],["Carrée muette","carreeMuette"]];function T(e){r.flightFrames=Math.max(r.flightFrames,Math.round(e))}let m=!1;function at(){W()&&(m=!0)}function ot(){return ve.find(e=>e.key===d.game)??null}const lt=[["Rectangle","rectangle"],["Galet grille","grille"],["Galet Voronoï","voronoi"],["Rond","rond"]];function st(){const e=[],t=d.active;if(t){const n=ot(),a=[{libelle:"Gagner la manche",agir:()=>n?.reussir()},{libelle:"Rater la manche",agir:()=>n?.passer()}];d.game!=="parfait"&&a.push({libelle:"Temps écoulé",agir:we}),a.push({libelle:"Arrêter le défi",agir:ye}),e.push({titre:`Défi : ${d.game?G[d.game]:""}`,choix:a})}!t&&r.dlPhase!=="none"&&e.push({titre:"Dédale en cours",choix:[{libelle:"Sortie",agir:()=>j(!0)},{libelle:"Perdu",agir:()=>j(!1)}],note:r.dlPhase==="jeu"?void 0:"Agit quand la bille roule."}),!t&&r.gcPhase!=="none"&&e.push({titre:"Grande cassure en cours",choix:[{libelle:"Effondrement",agir:()=>E("effondrement")},{libelle:"Entrée",agir:()=>E("entree")},{libelle:"Tube",agir:()=>E("tube")},{libelle:"Bout du tube",agir:()=>E("choix")},{libelle:"Retour au vol",agir:()=>E("retour")}],note:`Phase : ${r.gcPhase}.`});const i=[{libelle:"Immortel",agir:()=>We(!y.actif),allume:y.actif}];if(t||i.push({libelle:"Perdre une vie",agir:()=>l(s,Ke)},{libelle:"Vies au plein",agir:()=>l(s,Xe)},{libelle:"Cœur rare",agir:()=>l(s,()=>$(!0))},{libelle:"Fin de partie",agir:()=>l(s,Qe)}),e.push({titre:"Survie",choix:i,note:"Immortel : les cœurs se perdent, jamais le dernier."}),t||(e.push({titre:"Mini-jeux",choix:be.map(n=>({libelle:G[n],agir:()=>l(w,()=>Ye(n))}))}),e.push({titre:"Grands événements",choix:[{libelle:"Trou noir",agir:()=>l(w,()=>C("tn"))},{libelle:"Dédale",agir:()=>l(w,()=>C("dl"))},{libelle:"Salve",agir:()=>l(w,()=>C("sv"))},{libelle:"Grande cassure",agir:()=>l(Je,Ce)}],note:"La grande cassure a son heure, à 6 min de vol libre, une fois par vol ; ce menu la lance aussi (et la consomme)."}),e.push({titre:"Dédale, forme imposée",choix:lt.map(([n,a])=>({libelle:n,agir:()=>l(w,()=>C("dl",a))}))})),!t){e.push({titre:"Faire naître",choix:[...rt.map(([u,M])=>({libelle:u,agir:()=>l(s,()=>Le(M))})),{libelle:"Relique",agir:()=>l(s,Se)},{libelle:"Braise",agir:()=>l(s,ke)},{libelle:"Cœur",agir:()=>l(s,()=>$())}],note:"Au bord droit. Une fente que ses règles écartent reste un mur entier."});const n=Math.floor(r.flightFrames/R);e.push({titre:`Temps du vol : ${n} s`,choix:[{libelle:"Aller à 1 min",agir:()=>l(s,()=>T(60*R))},{libelle:"Aller à 2 min",agir:()=>l(s,()=>T(120*R))},{libelle:"Tout arrivé",agir:()=>l(s,()=>T(Fe))},{libelle:"Ralenti prêt",agir:()=>l(s,()=>r.slowGauge=1)},{libelle:"Bouclier prêt",agir:()=>l(s,()=>r.wipeGauge=1)}],note:"Le temps ne fait qu’avancer : obstacles et allure de cette heure-là."}),e.push({titre:"Observation",choix:[...le.map(u=>({libelle:`Allure ×${String(u).replace(".",",")}`,agir:()=>et(u),allume:o.allure===u})),{libelle:"Image par image",agir:()=>l(s,at)}],note:"Image par image : touche l’étiquette pour avancer, appui long pour le menu."}),e.push({titre:"Charge de la grande cassure",choix:Z.map(u=>({libelle:`Charge ×${String(u).replace(".",",")}`,agir:()=>tt(u),allume:te()===u})),note:"Multiplie ses facteurs de densité (pièces en route) : la marge qui reste, au téléphone, sous le compteur."}),e.push({titre:"Échos du ciel",choix:[{libelle:"Avec échos",agir:()=>O(!0),allume:V()},{libelle:"Sans échos",agir:()=>O(!1),allume:!V()}],note:"Les traînes pâles des miettes du ciel : sans elles, environ 2,7 fois moins de polygones au plus chargé."}),e.push({titre:"Effets de la sphère",choix:it.map(([u,M])=>({libelle:M,agir:()=>nt(u),allume:P()[u]})),note:"Chacun s’allume ou s’éteint. « Sur le vol » : l’onde et la traîne aussi sur les obstacles. « Dès la montée » : l’onde, sinon à l’effondrement seulement."});const a=o.graine,h=[{libelle:"Graine fixe",agir:()=>U(a===null?_():null),allume:a!==null}];a!==null&&h.push({libelle:"Rejouer ce vol",agir:z},{libelle:"Autre graine",agir:()=>{U(_()),z()}}),e.push({titre:a===null?"Rejouer un vol":`Rejouer un vol : graine ${a}`,choix:h,note:a===null?"Graine fixe : chaque vol part du même hasard, dès le prochain.":"Mêmes obstacles et événements ; tes gestes font diverger le vol."})}return e.push({titre:"Ambiance",choix:[{libelle:"Jour",agir:()=>L("midi"),allume:o.heure==="midi"},{libelle:"Nuit",agir:()=>L("minuit"),allume:o.heure==="minuit"},{libelle:"Heure réelle",agir:()=>L(null),allume:o.heure===null}],note:"La nuit amène l’orage."}),e}function se(e){for(const t of["touchstart","touchend","mousedown","mouseup","pointerdown","pointerup"])e.addEventListener(t,i=>i.stopPropagation(),{passive:!0})}let c,f,p,g=!1,k=!1,x;const H=_e(),ue=ae(),ce=ae();let ut=0;function ct(e){H.noter(e),++ut%30===0&&(x.textContent=`${je(H.bilan())} · ${ze(ue.bilan(e),ce.bilan(e))}`)}function b(){c.textContent=m?"+1 image":y.actif?"Essai ∞":"Essai",c.classList.toggle("ouvert",g)}function fe(){he(p);for(const e of st()){const t=document.createElement("h3");t.textContent=e.titre;const i=document.createElement("div");i.className="rang";for(const n of e.choix){const a=document.createElement("button");a.type="button",a.textContent=n.libelle,n.allume&&a.classList.add("allume"),a.addEventListener("click",h=>{if(h.stopPropagation(),n.allume!==void 0){const u=p.scrollTop;n.agir(),fe(),p.scrollTop=u,b();return}A(),n.agir(),b()}),i.append(a)}if(p.append(t,i),e.note){const n=document.createElement("p");n.className="note",n.textContent=e.note,p.append(n)}}}function pe(){g||(g=!0,m?(m=!1,k=r.phase==="paused"):k=W(),ee(!0),fe(),p.scrollTop=0,f.hidden=!1,D(),b())}function ft(e,t){return Math.max(120,Math.floor(e-t-pt))}const pt=8;function D(){if(f.hidden)return;const e=window.visualViewport,t=(e?.height??window.innerHeight)+(e?.offsetTop??0);p.style.maxHeight=`${ft(t,p.getBoundingClientRect().top)}px`}function A(){g&&(g=!1,f.hidden=!0,ee(!1),k&&ge(),k=!1,b())}const dt=450;function B(){g?A():m?(Ie()||(m=!1),b()):pe()}function mt(){se(c);let e=0,t=!1;const i=()=>{e&&window.clearTimeout(e),e=0};c.addEventListener("pointerdown",n=>{try{c.setPointerCapture(n.pointerId)}catch{}i(),t=!1,e=window.setTimeout(()=>{e=0,t=!0,pe()},dt)}),c.addEventListener("pointerup",n=>{i();const a=t;t=!1,!(a||n.button!==0)&&B()}),c.addEventListener("pointercancel",i),c.addEventListener("click",n=>{n.stopPropagation(),n.detail===0&&B()})}function ht(){matchMedia("(display-mode: standalone)").matches||navigator.standalone;const e=document.createElement("style");e.textContent=Be,document.head.append(e),c=document.createElement("button"),c.type="button",c.className="essai-etiquette",mt(),f=document.createElement("div"),f.className="essai-fond",f.hidden=!0,se(f),f.addEventListener("click",i=>{i.stopPropagation(),i.target===f&&A()}),p=document.createElement("div"),p.className="essai-menu",f.append(p),window.visualViewport?.addEventListener("resize",D),window.addEventListener("resize",D),x=document.createElement("div"),x.className="essai-compteur",x.setAttribute("aria-hidden","true"),document.body.append(f,c,x),o=Ze(),y.actif=o.immortel,o.heure!==null&&L(o.heure),J(o.allure),Y(o.graine),K(o.charge),X(o.echosCiel),Q(o.effets),Ae((i,n)=>(i==="lavis"?ue:ce).noter(n,performance.now())),b();const t=i=>{for(ct(i);!g&&S[0]?.pret();)S.shift()?.agir();m&&r.phase!=="paused"&&(m=!1,b()),q&&r.dlPhase!=="none"&&r.dlPhase!=="calme"&&(re(null),q=!1);const n=r.injecting&&!d.active||d.injecting;c.classList.toggle("cache",n),x.classList.toggle("cache",n||g),n&&A(),requestAnimationFrame(t)};requestAnimationFrame(t)}export{ft as hauteurMenu,ht as installEssai};
