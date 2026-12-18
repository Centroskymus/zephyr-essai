import{c as Ae,r as te,s as ie,p as ne,a as re,b as ae,d as oe,w as n,S as x,E as V,C as Le,e as le,i as Te,f as A,g as d,h as se,j as ue,k as ke,l as Fe,G as Me,N as U,m as ce,n as $,t as J,o as G,q as L,u as Pe,v as Re,P as De,x as fe,y as Ie,z as qe,A as Ge,B as je,D as H,F as Ne,H as _e,I as Oe,J as Ve,K as Ue,L as $e,V as Je,M as pe,O as He,Q as ze,R as Be,T as z,U as Ye,W as Xe,X as Ze,Y as me}from"./index-bQuKuRJT.js";import{s as y,a as j,P as Ke,l as de}from"./index-CDHtXxNI.js";const Qe=60,We=25;function et(e){if(!e.length)return{moy:0,lentes:0};const t=e.reduce((i,a)=>i+a,0)/e.length,r=100*e.filter(i=>i>We).length/e.length;return{moy:t,lentes:r}}function tt(e){return`${e.moy.toFixed(1).replace(".",",")} ms · ${Math.round(e.lentes)} % lentes`}function it(){const e=[];let t=0;return{noter(r){t&&e.push(r-t),t=r,e.length>Qe&&e.shift()},bilan:()=>et(e),oublier(){e.length=0,t=0}}}function nt(e){if(!e.length)return{moy:0,pire:0};let t=0,r=0;for(const i of e)t+=i,i>r&&(r=i);return{moy:t/e.length,pire:r}}const rt=1e3;function at(e,t){const r=a=>a.toFixed(1).replace(".",","),i=a=>a?`${r(a.moy)}/${r(a.pire)}`:"—";return`L ${i(e)} · V ${i(t)}`}function he(){const e=[],t=r=>{for(;e.length&&r-e[0].t>rt;)e.shift()};return{noter(r,i){e.push({t:i,ms:r}),t(i)},bilan(r){return t(r),e.length?nt(e.map(i=>i.ms)):null},oublier(){e.length=0}}}const ot=137,lt=`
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
`;function O(){const e=qe("home");return!!e&&e.style.display!=="none"}function s(){return n.phase==="play"&&!n.apercu&&!O()&&!n.injecting&&!d.active}function w(){return s()&&!Ue(n)}function S(){return s()&&!ze(n)}const M=[];function l(e,t){if(e()&&M.length===0){t();return}M.push({pret:e,agir:t}),O()&&fe()}function st(e){Ze(e),n.souffle=Math.max(n.souffle,ot),n.relic={x:n.birdX,y:n.birdY,s:13,bob:0,rot:0}}const P=5;function ut(){n.gcA=n.flightFrames+P*x}let v=1/0;function ct(){v=n.flightFrames+P*x,n.gcA=v+P*x}function ft(){if(v!==1/0){if(n.gcA!==v+P*x){v=1/0;return}n.flightFrames<v||!w()||(v=1/0,de(),y("tube"))}}function ge(){de(),j()}const pt=5;function be(){n.gcPhase!=="tube"&&n.gcPhase!=="choix"||(n.gcChrono=Math.max(n.gcChrono,Ke-Math.round(pt/De)))}function mt(){ge(),be()}function T(e,t=null){e==="dl"&&(me(t),N=t!==null),n.tnTimer=e==="tn"?1:1/0,n.dlTimer=e==="dl"?1:1/0,n.svTimer=e==="sv"?1:1/0,n.gcA=1/0}let N=!1;function dt(){n.invulnTimer=0,$e()}function ht(){n.lives=Math.max(n.lives,Je),pe()}function gt(){n.lives=0,pe(),He.onDeath()}function B(e){const t=n.dlLab;if(!(n.dlPhase!=="jeu"||!t))if(e){const[r,i]=Re(t,t.sortie);n.birdX=r,n.birdY=i}else n.dlChrono=0}const ve="zephyr:essai";function bt(){const e={immortel:!1,heure:null,allure:1,graine:null,charge:1,echosCiel:Le.echos,toutJuste:!0,effetsSphere:{...V}};try{const t=JSON.parse(localStorage.getItem(ve)??"{}");typeof t.immortel=="boolean"&&(e.immortel=t.immortel),(t.heure==="midi"||t.heure==="minuit")&&(e.heure=t.heure),typeof t.allure=="number"&&xe.includes(t.allure)&&(e.allure=t.allure),typeof t.graine=="number"&&(e.graine=t.graine);const r=t.charge;typeof r=="number"&&le.includes(r)&&(e.charge=r),typeof t.echosCiel=="boolean"&&(e.echosCiel=t.echosCiel),typeof t.toutJuste=="boolean"&&(e.toutJuste=t.toutJuste);const i=t.effetsSphere;if(i&&typeof i=="object")for(const a of Object.keys(V)){const b=i[a];typeof b=="boolean"&&(e.effetsSphere[a]=b)}}catch{}return e}let o;function g(){try{localStorage.setItem(ve,JSON.stringify(o))}catch{}}function vt(e){A.actif=e,o.immortel=e,g()}function F(e){Te(e==="midi"?z.midi:e==="minuit"?z.minuit:null),o.heure=e,g()}function k(e){Ie(e)}const xe=[1,.5,.25];function xt(e){te(e),o.allure=e,g()}function Y(){return 1+Math.floor(Math.random()*99999)}function Et(e){ne(e),o.charge=ce(),g()}function X(e){re(e),o.echosCiel=e,g()}function Z(e){ae(e),o.toutJuste=e,g()}function yt(e){oe({[e]:!G()[e]}),o.effetsSphere={...G()},g()}const Ct=[["onde","Onde"],["traine","Traîne"],["tour","Tour"],["surLeVol","Sur le vol"],["desLaMontee","Dès la montée"]];function K(e){ie(e),o.graine=e,g()}function Q(){d.active||(O()?fe():Be())}const St=[["Flottant","flottant"],["Retour","retour"],["Mur","couloir"],["Fente qui recule","fenteRecule"],["Fente qui fonce","fenteFonce"],["Porte","porte"],["Série","serie"],["Bombe","bombe"],["Gigogne","gigogne"],["Muette","muette"],["Carrée","carree"],["Carrée gigogne","carreeGigogne"],["Carrée muette","carreeMuette"]];function q(e){n.flightFrames=Math.max(n.flightFrames,Math.round(e))}let h=!1;function wt(){se()&&(h=!0)}function At(){return Pe.find(e=>e.key===d.game)??null}const Lt=[["Rectangle","rectangle"],["Galet grille","grille"],["Galet Voronoï","voronoi"],["Rond","rond"]];function Tt(){const e=[],t=d.active;if(t){const i=At(),a=[{libelle:"Gagner la manche",agir:()=>i?.reussir()},{libelle:"Rater la manche",agir:()=>i?.passer()}];i?.sansChrono||a.push({libelle:"Temps écoulé",agir:Ge}),a.push({libelle:"Arrêter le défi",agir:je}),e.push({titre:`Défi : ${d.game?U[d.game]:""}`,choix:a})}!t&&n.dlPhase!=="none"&&e.push({titre:"Dédale en cours",choix:[{libelle:"Sortie",agir:()=>B(!0)},{libelle:"Perdu",agir:()=>B(!1)}],note:n.dlPhase==="jeu"?void 0:"Agit quand la bille roule."}),!t&&n.gcPhase!=="none"&&e.push({titre:"Grande cassure en cours",choix:[{libelle:"Effondrement",agir:()=>y("effondrement")},{libelle:"Entrée",agir:()=>y("entree")},{libelle:"Tube",agir:()=>y("tube")},{libelle:"Fin du tube",agir:()=>j()},{libelle:"Fin du tube, 5 s",agir:()=>{j(),be()}},{libelle:"Bout du tube",agir:()=>y("choix")},{libelle:"Retour au vol",agir:()=>y("retour")}],note:`Phase : ${n.gcPhase}.`});const r=[{libelle:"Immortel",agir:()=>vt(!A.actif),allume:A.actif}];if(t||r.push({libelle:"Perdre une vie",agir:()=>l(s,dt)},{libelle:"Vies au plein",agir:()=>l(s,ht)},{libelle:"Cœur rare",agir:()=>l(s,()=>H(!0))},{libelle:"Fin de partie",agir:()=>l(s,gt)}),e.push({titre:"Survie",choix:r,note:"Immortel : les cœurs se perdent, jamais le dernier."}),t||(e.push({titre:"Pouvoirs",choix:[{libelle:"Ralenti plein",agir:()=>l(s,()=>n.slowGauge=1)},{libelle:"Bouclier plein",agir:()=>l(s,()=>n.wipeGauge=1)}],note:"La jauge se remplit : le pouvoir est prêt, à lancer comme en jeu."}),e.push({titre:"Mini-jeux",choix:Me.map(i=>({libelle:U[i],agir:()=>l(S,()=>st(i))}))}),e.push({titre:"Grands événements",choix:[{libelle:"Trou noir",agir:()=>l(S,()=>T("tn"))},{libelle:"Dédale",agir:()=>l(S,()=>T("dl"))},{libelle:"Salve",agir:()=>l(S,()=>T("sv"))},{libelle:"Grande cassure",agir:()=>l(w,ut)},{libelle:"Tube dans 5 s",agir:()=>l(w,ct)},{libelle:"Fin du tube",agir:()=>l(w,ge)},{libelle:"Fin du tube, 5 s",agir:()=>l(w,mt)}],note:"La grande cassure a son heure, à 6 min de vol libre, une fois par vol ; ce menu la lance aussi, 5 s de vol après (et la consomme). « Tube dans 5 s » : 5 s de vol, puis droit dans le tube. « Fin du tube, 5 s » : le chronomètre à 5 s, le vol se perd au temps (sans l’immortel)."}),e.push({titre:"Dédale, forme imposée",choix:Lt.map(([i,a])=>({libelle:i,agir:()=>l(S,()=>T("dl",a))}))})),!t){e.push({titre:"Faire naître",choix:[...St.map(([u,I])=>({libelle:u,agir:()=>l(s,()=>Ne(I))})),{libelle:"Relique",agir:()=>l(s,_e)},{libelle:"Braise",agir:()=>l(s,Oe)},{libelle:"Cœur",agir:()=>l(s,()=>H())}],note:"Au bord droit. Une fente que ses règles écartent reste un mur entier."});const i=Math.floor(n.flightFrames/x);e.push({titre:`Temps du vol : ${i} s`,choix:[{libelle:"Aller à 1 min",agir:()=>l(s,()=>q(60*x))},{libelle:"Aller à 2 min",agir:()=>l(s,()=>q(120*x))},{libelle:"Tout arrivé",agir:()=>l(s,()=>q(Ye))}],note:"Le temps ne fait qu’avancer : obstacles et allure de cette heure-là."}),e.push({titre:"Observation",choix:[...xe.map(u=>({libelle:`Allure ×${String(u).replace(".",",")}`,agir:()=>xt(u),allume:o.allure===u})),{libelle:"Image par image",agir:()=>l(s,wt)}],note:"Image par image : touche l’étiquette pour avancer, appui long pour le menu."}),e.push({titre:"Charge de la grande cassure",choix:le.map(u=>({libelle:`Charge ×${String(u).replace(".",",")}`,agir:()=>Et(u),allume:ce()===u})),note:"Multiplie ses facteurs de densité (pièces en route) : la marge qui reste, au téléphone, sous le compteur."}),e.push({titre:"Échos du ciel",choix:[{libelle:"Avec échos",agir:()=>X(!0),allume:$()},{libelle:"Sans échos",agir:()=>X(!1),allume:!$()}],note:"Les traînes pâles des miettes du ciel : sans elles, environ 2,7 fois moins de polygones au plus chargé."}),e.push({titre:"Tracé choisi au bout du tube",choix:[{libelle:"Toujours juste",agir:()=>Z(!0),allume:J()},{libelle:"Comme en jeu",agir:()=>Z(!1),allume:!J()}],note:"Toujours juste : le tracé validé compte pour le vrai, et le vol reprend à chaque fois."}),e.push({titre:"Effets de la sphère",choix:Ct.map(([u,I])=>({libelle:I,agir:()=>yt(u),allume:G()[u]})),note:"Chacun s’allume ou s’éteint. « Sur le vol » : l’onde et la traîne aussi sur les obstacles. « Dès la montée » : l’onde, sinon à l’effondrement seulement."});const a=o.graine,b=[{libelle:"Graine fixe",agir:()=>K(a===null?Y():null),allume:a!==null}];a!==null&&b.push({libelle:"Rejouer ce vol",agir:Q},{libelle:"Autre graine",agir:()=>{K(Y()),Q()}}),e.push({titre:a===null?"Rejouer un vol":`Rejouer un vol : graine ${a}`,choix:b,note:a===null?"Graine fixe : chaque vol part du même hasard, dès le prochain.":"Mêmes obstacles et événements ; tes gestes font diverger le vol."})}return e.push({titre:"Ambiance",choix:[{libelle:"Jour",agir:()=>F("midi"),allume:o.heure==="midi"},{libelle:"Nuit",agir:()=>F("minuit"),allume:o.heure==="minuit"},{libelle:"Heure réelle",agir:()=>F(null),allume:o.heure===null}],note:"La nuit amène l’orage."}),e.push({titre:"Saison",choix:[{libelle:"Automne",agir:()=>k("automne"),allume:L.visee==="automne"},{libelle:"Hiver",agir:()=>k("hiver"),allume:L.visee==="hiver"},{libelle:"Printemps",agir:()=>k("printemps"),allume:L.visee==="printemps"},{libelle:"Été",agir:()=>k("ete"),allume:L.visee==="ete"}],note:"L’hiver est toujours un soir, le printemps un matin, l’été une fin d’après-midi, sauf si « Jour » ou « Nuit » est choisi."}),e}function Ee(e){for(const t of["touchstart","touchend","mousedown","mouseup","pointerdown","pointerup"])e.addEventListener(t,r=>r.stopPropagation(),{passive:!0})}let c,f,p,m=!1,R=!1,C;const W=it(),ye=he(),Ce=he();let kt=0;function Ft(e){W.noter(e),++kt%30===0&&(C.textContent=`${tt(W.bilan())} · ${at(ye.bilan(e),Ce.bilan(e))}`)}function E(){c.textContent=h?"+1 image":A.actif?"Essai ∞":"Essai",c.classList.toggle("ouvert",m)}function Se(){Fe(p);for(const e of Tt()){const t=document.createElement("h3");t.textContent=e.titre;const r=document.createElement("div");r.className="rang";for(const i of e.choix){const a=document.createElement("button");a.type="button",a.textContent=i.libelle,i.allume&&a.classList.add("allume"),a.addEventListener("click",b=>{if(b.stopPropagation(),i.allume!==void 0){const u=p.scrollTop;i.agir(),Se(),p.scrollTop=u,E();return}D(),i.agir(),E()}),r.append(a)}if(p.append(t,r),e.note){const i=document.createElement("p");i.className="note",i.textContent=e.note,p.append(i)}}}function we(){m||(m=!0,h?(h=!1,R=n.phase==="paused"):R=se(),ue(!0),Se(),p.scrollTop=0,f.hidden=!1,_(),E())}function Mt(e,t){return Math.max(120,Math.floor(e-t-Pt))}const Pt=8;function _(){if(f.hidden)return;const e=window.visualViewport,t=(e?.height??window.innerHeight)+(e?.offsetTop??0);p.style.maxHeight=`${Mt(t,p.getBoundingClientRect().top)}px`}function D(){m&&(m=!1,f.hidden=!0,ue(!1),R&&ke(),R=!1,E())}const Rt=450;function ee(){m?D():h?(Xe()||(h=!1),E()):we()}function Dt(){Ee(c);let e=0,t=!1;const r=()=>{e&&window.clearTimeout(e),e=0};c.addEventListener("pointerdown",i=>{try{c.setPointerCapture(i.pointerId)}catch{}r(),t=!1,e=window.setTimeout(()=>{e=0,t=!0,we()},Rt)}),c.addEventListener("pointerup",i=>{r();const a=t;t=!1,!(a||i.button!==0)&&ee()}),c.addEventListener("pointercancel",r),c.addEventListener("click",i=>{i.stopPropagation(),i.detail===0&&ee()})}function Gt(){matchMedia("(display-mode: standalone)").matches||navigator.standalone,Ae();const e=document.createElement("style");e.textContent=lt,document.head.append(e),c=document.createElement("button"),c.type="button",c.className="essai-etiquette",Dt(),f=document.createElement("div"),f.className="essai-fond",f.hidden=!0,Ee(f),f.addEventListener("click",r=>{r.stopPropagation(),r.target===f&&D()}),p=document.createElement("div"),p.className="essai-menu",f.append(p),window.visualViewport?.addEventListener("resize",_),window.addEventListener("resize",_),C=document.createElement("div"),C.className="essai-compteur",C.setAttribute("aria-hidden","true"),document.body.append(f,c,C),o=bt(),A.actif=o.immortel,o.heure!==null&&F(o.heure),te(o.allure),ie(o.graine),ne(o.charge),re(o.echosCiel),ae(o.toutJuste),oe(o.effetsSphere),Ve((r,i)=>(r==="lavis"?ye:Ce).noter(i,performance.now())),E();const t=r=>{for(Ft(r);!m&&M[0]?.pret();)M.shift()?.agir();m||ft(),h&&n.phase!=="paused"&&(h=!1,E()),N&&n.dlPhase!=="none"&&n.dlPhase!=="calme"&&(me(null),N=!1);const i=n.injecting&&!d.active||d.injecting;c.classList.toggle("cache",i),C.classList.toggle("cache",i||m),i&&D(),requestAnimationFrame(t)};requestAnimationFrame(t)}export{Mt as hauteurMenu,Gt as installEssai,ft as veillerTube};
