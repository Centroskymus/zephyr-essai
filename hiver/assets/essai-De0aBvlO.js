import{r as W,s as Z,p as ee,a as te,b as ie,c as ne,w as r,S as x,E as V,C as xe,d as re,i as Ee,e as C,f as d,g as ae,h as oe,j as ye,k as we,l as y,G as Se,N as $,m as le,n as j,o as D,q as U,t as Ce,u as Ae,v as se,x as Le,y as ke,H as _,z as Me,A as Te,B as H,D as Ie,F as Re,I as Fe,J as De,K as Pe,L as qe,V as Ge,M as ue,O as Ne,P as Ve,Q as $e,R as je,T as Ue,U as _e,W as ce}from"./index-BqxsC5WR.js";const He=60,Oe=25;function ze(e){if(!e.length)return{moy:0,lentes:0};const t=e.reduce((i,a)=>i+a,0)/e.length,n=100*e.filter(i=>i>Oe).length/e.length;return{moy:t,lentes:n}}function Be(e){return`${e.moy.toFixed(1).replace(".",",")} ms · ${Math.round(e.lentes)} % lentes`}function Je(){const e=[];let t=0;return{noter(n){t&&e.push(n-t),t=n,e.length>He&&e.shift()},bilan:()=>ze(e),oublier(){e.length=0,t=0}}}function Ye(e){if(!e.length)return{moy:0,pire:0};let t=0,n=0;for(const i of e)t+=i,i>n&&(n=i);return{moy:t/e.length,pire:n}}const Ke=1e3;function Xe(e,t){const n=a=>a.toFixed(1).replace(".",","),i=a=>a?`${n(a.moy)}/${n(a.pire)}`:"—";return`L ${i(e)} · V ${i(t)}`}function fe(){const e=[],t=n=>{for(;e.length&&n-e[0].t>Ke;)e.shift()};return{noter(n,i){e.push({t:i,ms:n}),t(i)},bilan(n){return t(n),e.length?Ye(e.map(i=>i.ms)):null},oublier(){e.length=0}}}const Qe=137,We=`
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
`;function N(){const e=Le("home");return!!e&&e.style.display!=="none"}function s(){return r.phase==="play"&&!r.apercu&&!N()&&!r.injecting&&!d.active}function P(){return s()&&!Pe(r)}function S(){return s()&&!Ve(r)}const k=[];function l(e,t){if(e()&&k.length===0){t();return}k.push({pret:e,agir:t}),N()&&se()}function Ze(e){_e(e),r.souffle=Math.max(r.souffle,Qe),r.relic={x:r.birdX,y:r.birdY,s:13,bob:0,rot:0}}const M=5;function et(){r.gcA=r.flightFrames+M*x}let v=1/0;function tt(){v=r.flightFrames+M*x,r.gcA=v+M*x}function it(){if(v!==1/0){if(r.gcA!==v+M*x){v=1/0;return}r.flightFrames<v||!P()||(v=1/0,ke(),y("tube"))}}function A(e,t=null){e==="dl"&&(ce(t),q=t!==null),r.tnTimer=e==="tn"?1:1/0,r.dlTimer=e==="dl"?1:1/0,r.svTimer=e==="sv"?1:1/0}let q=!1;function nt(){r.invulnTimer=0,qe()}function rt(){r.lives=Math.max(r.lives,Ge),r.gcMort=-1,ue()}function at(){r.lives=0,ue(),Ne.onDeath()}function O(e){const t=r.dlLab;if(!(r.dlPhase!=="jeu"||!t))if(e){const[n,i]=Ae(t,t.sortie);r.birdX=n,r.birdY=i}else r.dlChrono=0}const pe="zephyr:essai";function ot(){const e={immortel:!1,heure:null,allure:1,graine:null,charge:1,echosCiel:xe.echos,effetsSphere:{...V},hiver:!0};try{const t=JSON.parse(localStorage.getItem(pe)??"{}");typeof t.immortel=="boolean"&&(e.immortel=t.immortel),(t.heure==="midi"||t.heure==="minuit")&&(e.heure=t.heure),typeof t.allure=="number"&&de.includes(t.allure)&&(e.allure=t.allure),typeof t.graine=="number"&&(e.graine=t.graine);const n=t.charge;typeof n=="number"&&re.includes(n)&&(e.charge=n),typeof t.echosCiel=="boolean"&&(e.echosCiel=t.echosCiel),typeof t.hiver=="boolean"&&(e.hiver=t.hiver);const i=t.effetsSphere;if(i&&typeof i=="object")for(const a of Object.keys(V)){const b=i[a];typeof b=="boolean"&&(e.effetsSphere[a]=b)}}catch{}return e}let o;function g(){try{localStorage.setItem(pe,JSON.stringify(o))}catch{}}function lt(e){C.actif=e,o.immortel=e,g()}function L(e){Ee(e==="midi"?_.midi:e==="minuit"?_.minuit:null),o.heure=e,g()}function z(e){ie(e),o.hiver=e,g()}const de=[1,.5,.25];function st(e){W(e),o.allure=e,g()}function B(){return 1+Math.floor(Math.random()*99999)}function ut(e){ee(e),o.charge=le(),g()}function J(e){te(e),o.echosCiel=e,g()}function ct(e){ne({[e]:!D()[e]}),o.effetsSphere={...D()},g()}const ft=[["onde","Onde"],["traine","Traîne"],["tour","Tour"],["surLeVol","Sur le vol"],["desLaMontee","Dès la montée"]];function Y(e){Z(e),o.graine=e,g()}function K(){d.active||(N()?se():$e())}const pt=[["Flottant","flottant"],["Retour","retour"],["Mur","couloir"],["Fente qui recule","fenteRecule"],["Fente qui fonce","fenteFonce"],["Porte","porte"],["Série","serie"],["Bombe","bombe"],["Gigogne","gigogne"],["Muette","muette"],["Carrée","carree"],["Carrée gigogne","carreeGigogne"],["Carrée muette","carreeMuette"]];function F(e){r.flightFrames=Math.max(r.flightFrames,Math.round(e))}let h=!1;function dt(){ae()&&(h=!0)}function mt(){return Ce.find(e=>e.key===d.game)??null}const ht=[["Rectangle","rectangle"],["Galet grille","grille"],["Galet Voronoï","voronoi"],["Rond","rond"]];function gt(){const e=[],t=d.active;if(t){const i=mt(),a=[{libelle:"Gagner la manche",agir:()=>i?.reussir()},{libelle:"Rater la manche",agir:()=>i?.passer()}];d.game!=="parfait"&&a.push({libelle:"Temps écoulé",agir:Me}),a.push({libelle:"Arrêter le défi",agir:Te}),e.push({titre:`Défi : ${d.game?$[d.game]:""}`,choix:a})}!t&&r.dlPhase!=="none"&&e.push({titre:"Dédale en cours",choix:[{libelle:"Sortie",agir:()=>O(!0)},{libelle:"Perdu",agir:()=>O(!1)}],note:r.dlPhase==="jeu"?void 0:"Agit quand la bille roule."}),!t&&r.gcPhase!=="none"&&e.push({titre:"Grande cassure en cours",choix:[{libelle:"Effondrement",agir:()=>y("effondrement")},{libelle:"Entrée",agir:()=>y("entree")},{libelle:"Tube",agir:()=>y("tube")},{libelle:"Bout du tube",agir:()=>y("choix")},{libelle:"Retour au vol",agir:()=>y("retour")}],note:`Phase : ${r.gcPhase}.`});const n=[{libelle:"Immortel",agir:()=>lt(!C.actif),allume:C.actif}];if(t||n.push({libelle:"Perdre une vie",agir:()=>l(s,nt)},{libelle:"Vies au plein",agir:()=>l(s,rt)},{libelle:"Cœur rare",agir:()=>l(s,()=>H(!0))},{libelle:"Fin de partie",agir:()=>l(s,at)}),e.push({titre:"Survie",choix:n,note:"Immortel : les cœurs se perdent, jamais le dernier."}),t||(e.push({titre:"Mini-jeux",choix:Se.map(i=>({libelle:$[i],agir:()=>l(S,()=>Ze(i))}))}),e.push({titre:"Grands événements",choix:[{libelle:"Trou noir",agir:()=>l(S,()=>A("tn"))},{libelle:"Dédale",agir:()=>l(S,()=>A("dl"))},{libelle:"Salve",agir:()=>l(S,()=>A("sv"))},{libelle:"Grande cassure",agir:()=>l(P,et)},{libelle:"Tube dans 5 s",agir:()=>l(P,tt)}],note:"La grande cassure a son heure, à 6 min de vol libre, une fois par vol ; ce menu la lance aussi, 5 s de vol après (et la consomme). « Tube dans 5 s » : 5 s de vol, puis droit dans le tube."}),e.push({titre:"Dédale, forme imposée",choix:ht.map(([i,a])=>({libelle:i,agir:()=>l(S,()=>A("dl",a))}))})),!t){e.push({titre:"Faire naître",choix:[...pt.map(([u,R])=>({libelle:u,agir:()=>l(s,()=>Ie(R))})),{libelle:"Relique",agir:()=>l(s,Re)},{libelle:"Braise",agir:()=>l(s,Fe)},{libelle:"Cœur",agir:()=>l(s,()=>H())}],note:"Au bord droit. Une fente que ses règles écartent reste un mur entier."});const i=Math.floor(r.flightFrames/x);e.push({titre:`Temps du vol : ${i} s`,choix:[{libelle:"Aller à 1 min",agir:()=>l(s,()=>F(60*x))},{libelle:"Aller à 2 min",agir:()=>l(s,()=>F(120*x))},{libelle:"Tout arrivé",agir:()=>l(s,()=>F(je))},{libelle:"Ralenti prêt",agir:()=>l(s,()=>r.slowGauge=1)},{libelle:"Bouclier prêt",agir:()=>l(s,()=>r.wipeGauge=1)}],note:"Le temps ne fait qu’avancer : obstacles et allure de cette heure-là."}),e.push({titre:"Observation",choix:[...de.map(u=>({libelle:`Allure ×${String(u).replace(".",",")}`,agir:()=>st(u),allume:o.allure===u})),{libelle:"Image par image",agir:()=>l(s,dt)}],note:"Image par image : touche l’étiquette pour avancer, appui long pour le menu."}),e.push({titre:"Charge de la grande cassure",choix:re.map(u=>({libelle:`Charge ×${String(u).replace(".",",")}`,agir:()=>ut(u),allume:le()===u})),note:"Multiplie ses facteurs de densité (pièces en route) : la marge qui reste, au téléphone, sous le compteur."}),e.push({titre:"Échos du ciel",choix:[{libelle:"Avec échos",agir:()=>J(!0),allume:j()},{libelle:"Sans échos",agir:()=>J(!1),allume:!j()}],note:"Les traînes pâles des miettes du ciel : sans elles, environ 2,7 fois moins de polygones au plus chargé."}),e.push({titre:"Effets de la sphère",choix:ft.map(([u,R])=>({libelle:R,agir:()=>ct(u),allume:D()[u]})),note:"Chacun s’allume ou s’éteint. « Sur le vol » : l’onde et la traîne aussi sur les obstacles. « Dès la montée » : l’onde, sinon à l’effondrement seulement."});const a=o.graine,b=[{libelle:"Graine fixe",agir:()=>Y(a===null?B():null),allume:a!==null}];a!==null&&b.push({libelle:"Rejouer ce vol",agir:K},{libelle:"Autre graine",agir:()=>{Y(B()),K()}}),e.push({titre:a===null?"Rejouer un vol":`Rejouer un vol : graine ${a}`,choix:b,note:a===null?"Graine fixe : chaque vol part du même hasard, dès le prochain.":"Mêmes obstacles et événements ; tes gestes font diverger le vol."})}return e.push({titre:"Ambiance",choix:[{libelle:"Jour",agir:()=>L("midi"),allume:o.heure==="midi"},{libelle:"Nuit",agir:()=>L("minuit"),allume:o.heure==="minuit"},{libelle:"Heure réelle",agir:()=>L(null),allume:o.heure===null}],note:"La nuit amène l’orage."}),e.push({titre:"Saison",choix:[{libelle:"Hiver",agir:()=>z(!0),allume:U.hiver},{libelle:"Sans saison",agir:()=>z(!1),allume:!U.hiver}],note:"L’hiver est toujours un soir, sauf si « Jour » ou « Nuit » est choisi."}),e}function me(e){for(const t of["touchstart","touchend","mousedown","mouseup","pointerdown","pointerup"])e.addEventListener(t,n=>n.stopPropagation(),{passive:!0})}let c,f,p,m=!1,T=!1,w;const X=Je(),he=fe(),ge=fe();let bt=0;function vt(e){X.noter(e),++bt%30===0&&(w.textContent=`${Be(X.bilan())} · ${Xe(he.bilan(e),ge.bilan(e))}`)}function E(){c.textContent=h?"+1 image":C.actif?"Essai ∞":"Essai",c.classList.toggle("ouvert",m)}function be(){we(p);for(const e of gt()){const t=document.createElement("h3");t.textContent=e.titre;const n=document.createElement("div");n.className="rang";for(const i of e.choix){const a=document.createElement("button");a.type="button",a.textContent=i.libelle,i.allume&&a.classList.add("allume"),a.addEventListener("click",b=>{if(b.stopPropagation(),i.allume!==void 0){const u=p.scrollTop;i.agir(),be(),p.scrollTop=u,E();return}I(),i.agir(),E()}),n.append(a)}if(p.append(t,n),e.note){const i=document.createElement("p");i.className="note",i.textContent=e.note,p.append(i)}}}function ve(){m||(m=!0,h?(h=!1,T=r.phase==="paused"):T=ae(),oe(!0),be(),p.scrollTop=0,f.hidden=!1,G(),E())}function xt(e,t){return Math.max(120,Math.floor(e-t-Et))}const Et=8;function G(){if(f.hidden)return;const e=window.visualViewport,t=(e?.height??window.innerHeight)+(e?.offsetTop??0);p.style.maxHeight=`${xt(t,p.getBoundingClientRect().top)}px`}function I(){m&&(m=!1,f.hidden=!0,oe(!1),T&&ye(),T=!1,E())}const yt=450;function Q(){m?I():h?(Ue()||(h=!1),E()):ve()}function wt(){me(c);let e=0,t=!1;const n=()=>{e&&window.clearTimeout(e),e=0};c.addEventListener("pointerdown",i=>{try{c.setPointerCapture(i.pointerId)}catch{}n(),t=!1,e=window.setTimeout(()=>{e=0,t=!0,ve()},yt)}),c.addEventListener("pointerup",i=>{n();const a=t;t=!1,!(a||i.button!==0)&&Q()}),c.addEventListener("pointercancel",n),c.addEventListener("click",i=>{i.stopPropagation(),i.detail===0&&Q()})}function Ct(){matchMedia("(display-mode: standalone)").matches||navigator.standalone;const e=document.createElement("style");e.textContent=We,document.head.append(e),c=document.createElement("button"),c.type="button",c.className="essai-etiquette",wt(),f=document.createElement("div"),f.className="essai-fond",f.hidden=!0,me(f),f.addEventListener("click",n=>{n.stopPropagation(),n.target===f&&I()}),p=document.createElement("div"),p.className="essai-menu",f.append(p),window.visualViewport?.addEventListener("resize",G),window.addEventListener("resize",G),w=document.createElement("div"),w.className="essai-compteur",w.setAttribute("aria-hidden","true"),document.body.append(f,c,w),o=ot(),C.actif=o.immortel,o.heure!==null&&L(o.heure),W(o.allure),Z(o.graine),ee(o.charge),te(o.echosCiel),ie(o.hiver,!0),ne(o.effetsSphere),De((n,i)=>(n==="lavis"?he:ge).noter(i,performance.now())),E();const t=n=>{for(vt(n);!m&&k[0]?.pret();)k.shift()?.agir();m||it(),h&&r.phase!=="paused"&&(h=!1,E()),q&&r.dlPhase!=="none"&&r.dlPhase!=="calme"&&(ce(null),q=!1);const i=r.injecting&&!d.active||d.injecting;c.classList.toggle("cache",i),w.classList.toggle("cache",i||m),i&&I(),requestAnimationFrame(t)};requestAnimationFrame(t)}export{xt as hauteurMenu,Ct as installEssai,it as veillerTube};
