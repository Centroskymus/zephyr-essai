import{r as X,s as Q,p as Z,a as W,b as ee,w as r,S as v,E as N,C as he,c as te,i as be,d as C,e as d,f as ne,g as ie,h as ve,j as xe,k as y,G as Ee,N as $,l as re,m as _,n as D,o as ye,q as we,t as ae,u as Se,v as Ce,H as j,x as Ae,y as Le,z as U,A as ke,B as Me,D as Te,F as Ie,I as Re,J as Fe,V as De,K as oe,L as Pe,M as qe,O as Ge,P as Ve,Q as Ne,R as $e,T as le}from"./index-BuuzcKRC.js";const _e=60,je=25;function Ue(e){if(!e.length)return{moy:0,lentes:0};const t=e.reduce((n,a)=>n+a,0)/e.length,i=100*e.filter(n=>n>je).length/e.length;return{moy:t,lentes:i}}function Oe(e){return`${e.moy.toFixed(1).replace(".",",")} ms · ${Math.round(e.lentes)} % lentes`}function ze(){const e=[];let t=0;return{noter(i){t&&e.push(i-t),t=i,e.length>_e&&e.shift()},bilan:()=>Ue(e),oublier(){e.length=0,t=0}}}function Be(e){if(!e.length)return{moy:0,pire:0};let t=0,i=0;for(const n of e)t+=n,n>i&&(i=n);return{moy:t/e.length,pire:i}}const He=1e3;function Je(e,t){const i=a=>a.toFixed(1).replace(".",","),n=a=>a?`${i(a.moy)}/${i(a.pire)}`:"—";return`L ${n(e)} · V ${n(t)}`}function se(){const e=[],t=i=>{for(;e.length&&i-e[0].t>He;)e.shift()};return{noter(i,n){e.push({t:n,ms:i}),t(n)},bilan(i){return t(i),e.length?Be(e.map(n=>n.ms)):null},oublier(){e.length=0}}}const Ye=137,Ke=`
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
`;function V(){const e=Se("home");return!!e&&e.style.display!=="none"}function s(){return r.phase==="play"&&!r.apercu&&!V()&&!r.injecting&&!d.active}function P(){return s()&&!Re(r)}function S(){return s()&&!qe(r)}const k=[];function l(e,t){if(e()&&k.length===0){t();return}k.push({pret:e,agir:t}),V()&&ae()}function Xe(e){$e(e),r.souffle=Math.max(r.souffle,Ye),r.relic={x:r.birdX,y:r.birdY,s:13,bob:0,rot:0}}const M=5;function Qe(){r.gcA=r.flightFrames+M*v}let b=1/0;function Ze(){b=r.flightFrames+M*v,r.gcA=b+M*v}function We(){if(b!==1/0){if(r.gcA!==b+M*v){b=1/0;return}r.flightFrames<b||!P()||(b=1/0,Ce(),y("tube"))}}function A(e,t=null){e==="dl"&&(le(t),q=t!==null),r.tnTimer=e==="tn"?1:1/0,r.dlTimer=e==="dl"?1:1/0,r.svTimer=e==="sv"?1:1/0}let q=!1;function et(){r.invulnTimer=0,Fe()}function tt(){r.lives=Math.max(r.lives,De),r.gcMort=-1,oe()}function nt(){r.lives=0,oe(),Pe.onDeath()}function O(e){const t=r.dlLab;if(!(r.dlPhase!=="jeu"||!t))if(e){const[i,n]=we(t,t.sortie);r.birdX=i,r.birdY=n}else r.dlChrono=0}const ue="zephyr:essai";function it(){const e={immortel:!1,heure:null,allure:1,graine:null,charge:1,echosCiel:he.echos,effetsSphere:{...N}};try{const t=JSON.parse(localStorage.getItem(ue)??"{}");typeof t.immortel=="boolean"&&(e.immortel=t.immortel),(t.heure==="midi"||t.heure==="minuit")&&(e.heure=t.heure),typeof t.allure=="number"&&ce.includes(t.allure)&&(e.allure=t.allure),typeof t.graine=="number"&&(e.graine=t.graine);const i=t.charge;typeof i=="number"&&te.includes(i)&&(e.charge=i),typeof t.echosCiel=="boolean"&&(e.echosCiel=t.echosCiel);const n=t.effetsSphere;if(n&&typeof n=="object")for(const a of Object.keys(N)){const h=n[a];typeof h=="boolean"&&(e.effetsSphere[a]=h)}}catch{}return e}let o;function E(){try{localStorage.setItem(ue,JSON.stringify(o))}catch{}}function rt(e){C.actif=e,o.immortel=e,E()}function L(e){be(e==="midi"?j.midi:e==="minuit"?j.minuit:null),o.heure=e,E()}const ce=[1,.5,.25];function at(e){X(e),o.allure=e,E()}function z(){return 1+Math.floor(Math.random()*99999)}function ot(e){Z(e),o.charge=re(),E()}function B(e){W(e),o.echosCiel=e,E()}function lt(e){ee({[e]:!D()[e]}),o.effetsSphere={...D()},E()}const st=[["onde","Onde"],["traine","Traîne"],["tour","Tour"],["surLeVol","Sur le vol"],["desLaMontee","Dès la montée"]];function H(e){Q(e),o.graine=e,E()}function J(){d.active||(V()?ae():Ge())}const ut=[["Flottant","flottant"],["Retour","retour"],["Mur","couloir"],["Fente qui recule","fenteRecule"],["Fente qui fonce","fenteFonce"],["Porte","porte"],["Série","serie"],["Bombe","bombe"],["Gigogne","gigogne"],["Muette","muette"],["Carrée","carree"],["Carrée gigogne","carreeGigogne"],["Carrée muette","carreeMuette"]];function F(e){r.flightFrames=Math.max(r.flightFrames,Math.round(e))}let g=!1;function ct(){ne()&&(g=!0)}function ft(){return ye.find(e=>e.key===d.game)??null}const pt=[["Rectangle","rectangle"],["Galet grille","grille"],["Galet Voronoï","voronoi"],["Rond","rond"]];function dt(){const e=[],t=d.active;if(t){const n=ft(),a=[{libelle:"Gagner la manche",agir:()=>n?.reussir()},{libelle:"Rater la manche",agir:()=>n?.passer()}];d.game!=="parfait"&&a.push({libelle:"Temps écoulé",agir:Ae}),a.push({libelle:"Arrêter le défi",agir:Le}),e.push({titre:`Défi : ${d.game?$[d.game]:""}`,choix:a})}!t&&r.dlPhase!=="none"&&e.push({titre:"Dédale en cours",choix:[{libelle:"Sortie",agir:()=>O(!0)},{libelle:"Perdu",agir:()=>O(!1)}],note:r.dlPhase==="jeu"?void 0:"Agit quand la bille roule."}),!t&&r.gcPhase!=="none"&&e.push({titre:"Grande cassure en cours",choix:[{libelle:"Effondrement",agir:()=>y("effondrement")},{libelle:"Entrée",agir:()=>y("entree")},{libelle:"Tube",agir:()=>y("tube")},{libelle:"Bout du tube",agir:()=>y("choix")},{libelle:"Retour au vol",agir:()=>y("retour")}],note:`Phase : ${r.gcPhase}.`});const i=[{libelle:"Immortel",agir:()=>rt(!C.actif),allume:C.actif}];if(t||i.push({libelle:"Perdre une vie",agir:()=>l(s,et)},{libelle:"Vies au plein",agir:()=>l(s,tt)},{libelle:"Cœur rare",agir:()=>l(s,()=>U(!0))},{libelle:"Fin de partie",agir:()=>l(s,nt)}),e.push({titre:"Survie",choix:i,note:"Immortel : les cœurs se perdent, jamais le dernier."}),t||(e.push({titre:"Mini-jeux",choix:Ee.map(n=>({libelle:$[n],agir:()=>l(S,()=>Xe(n))}))}),e.push({titre:"Grands événements",choix:[{libelle:"Trou noir",agir:()=>l(S,()=>A("tn"))},{libelle:"Dédale",agir:()=>l(S,()=>A("dl"))},{libelle:"Salve",agir:()=>l(S,()=>A("sv"))},{libelle:"Grande cassure",agir:()=>l(P,Qe)},{libelle:"Tube dans 5 s",agir:()=>l(P,Ze)}],note:"La grande cassure a son heure, à 6 min de vol libre, une fois par vol ; ce menu la lance aussi, 5 s de vol après (et la consomme). « Tube dans 5 s » : 5 s de vol, puis droit dans le tube."}),e.push({titre:"Dédale, forme imposée",choix:pt.map(([n,a])=>({libelle:n,agir:()=>l(S,()=>A("dl",a))}))})),!t){e.push({titre:"Faire naître",choix:[...ut.map(([u,R])=>({libelle:u,agir:()=>l(s,()=>ke(R))})),{libelle:"Relique",agir:()=>l(s,Me)},{libelle:"Braise",agir:()=>l(s,Te)},{libelle:"Cœur",agir:()=>l(s,()=>U())}],note:"Au bord droit. Une fente que ses règles écartent reste un mur entier."});const n=Math.floor(r.flightFrames/v);e.push({titre:`Temps du vol : ${n} s`,choix:[{libelle:"Aller à 1 min",agir:()=>l(s,()=>F(60*v))},{libelle:"Aller à 2 min",agir:()=>l(s,()=>F(120*v))},{libelle:"Tout arrivé",agir:()=>l(s,()=>F(Ve))},{libelle:"Ralenti prêt",agir:()=>l(s,()=>r.slowGauge=1)},{libelle:"Bouclier prêt",agir:()=>l(s,()=>r.wipeGauge=1)}],note:"Le temps ne fait qu’avancer : obstacles et allure de cette heure-là."}),e.push({titre:"Observation",choix:[...ce.map(u=>({libelle:`Allure ×${String(u).replace(".",",")}`,agir:()=>at(u),allume:o.allure===u})),{libelle:"Image par image",agir:()=>l(s,ct)}],note:"Image par image : touche l’étiquette pour avancer, appui long pour le menu."}),e.push({titre:"Charge de la grande cassure",choix:te.map(u=>({libelle:`Charge ×${String(u).replace(".",",")}`,agir:()=>ot(u),allume:re()===u})),note:"Multiplie ses facteurs de densité (pièces en route) : la marge qui reste, au téléphone, sous le compteur."}),e.push({titre:"Échos du ciel",choix:[{libelle:"Avec échos",agir:()=>B(!0),allume:_()},{libelle:"Sans échos",agir:()=>B(!1),allume:!_()}],note:"Les traînes pâles des miettes du ciel : sans elles, environ 2,7 fois moins de polygones au plus chargé."}),e.push({titre:"Effets de la sphère",choix:st.map(([u,R])=>({libelle:R,agir:()=>lt(u),allume:D()[u]})),note:"Chacun s’allume ou s’éteint. « Sur le vol » : l’onde et la traîne aussi sur les obstacles. « Dès la montée » : l’onde, sinon à l’effondrement seulement."});const a=o.graine,h=[{libelle:"Graine fixe",agir:()=>H(a===null?z():null),allume:a!==null}];a!==null&&h.push({libelle:"Rejouer ce vol",agir:J},{libelle:"Autre graine",agir:()=>{H(z()),J()}}),e.push({titre:a===null?"Rejouer un vol":`Rejouer un vol : graine ${a}`,choix:h,note:a===null?"Graine fixe : chaque vol part du même hasard, dès le prochain.":"Mêmes obstacles et événements ; tes gestes font diverger le vol."})}return e.push({titre:"Ambiance",choix:[{libelle:"Jour",agir:()=>L("midi"),allume:o.heure==="midi"},{libelle:"Nuit",agir:()=>L("minuit"),allume:o.heure==="minuit"},{libelle:"Heure réelle",agir:()=>L(null),allume:o.heure===null}],note:"La nuit amène l’orage."}),e}function fe(e){for(const t of["touchstart","touchend","mousedown","mouseup","pointerdown","pointerup"])e.addEventListener(t,i=>i.stopPropagation(),{passive:!0})}let c,f,p,m=!1,T=!1,w;const Y=ze(),pe=se(),de=se();let mt=0;function gt(e){Y.noter(e),++mt%30===0&&(w.textContent=`${Oe(Y.bilan())} · ${Je(pe.bilan(e),de.bilan(e))}`)}function x(){c.textContent=g?"+1 image":C.actif?"Essai ∞":"Essai",c.classList.toggle("ouvert",m)}function me(){xe(p);for(const e of dt()){const t=document.createElement("h3");t.textContent=e.titre;const i=document.createElement("div");i.className="rang";for(const n of e.choix){const a=document.createElement("button");a.type="button",a.textContent=n.libelle,n.allume&&a.classList.add("allume"),a.addEventListener("click",h=>{if(h.stopPropagation(),n.allume!==void 0){const u=p.scrollTop;n.agir(),me(),p.scrollTop=u,x();return}I(),n.agir(),x()}),i.append(a)}if(p.append(t,i),e.note){const n=document.createElement("p");n.className="note",n.textContent=e.note,p.append(n)}}}function ge(){m||(m=!0,g?(g=!1,T=r.phase==="paused"):T=ne(),ie(!0),me(),p.scrollTop=0,f.hidden=!1,G(),x())}function ht(e,t){return Math.max(120,Math.floor(e-t-bt))}const bt=8;function G(){if(f.hidden)return;const e=window.visualViewport,t=(e?.height??window.innerHeight)+(e?.offsetTop??0);p.style.maxHeight=`${ht(t,p.getBoundingClientRect().top)}px`}function I(){m&&(m=!1,f.hidden=!0,ie(!1),T&&ve(),T=!1,x())}const vt=450;function K(){m?I():g?(Ne()||(g=!1),x()):ge()}function xt(){fe(c);let e=0,t=!1;const i=()=>{e&&window.clearTimeout(e),e=0};c.addEventListener("pointerdown",n=>{try{c.setPointerCapture(n.pointerId)}catch{}i(),t=!1,e=window.setTimeout(()=>{e=0,t=!0,ge()},vt)}),c.addEventListener("pointerup",n=>{i();const a=t;t=!1,!(a||n.button!==0)&&K()}),c.addEventListener("pointercancel",i),c.addEventListener("click",n=>{n.stopPropagation(),n.detail===0&&K()})}function yt(){matchMedia("(display-mode: standalone)").matches||navigator.standalone;const e=document.createElement("style");e.textContent=Ke,document.head.append(e),c=document.createElement("button"),c.type="button",c.className="essai-etiquette",xt(),f=document.createElement("div"),f.className="essai-fond",f.hidden=!0,fe(f),f.addEventListener("click",i=>{i.stopPropagation(),i.target===f&&I()}),p=document.createElement("div"),p.className="essai-menu",f.append(p),window.visualViewport?.addEventListener("resize",G),window.addEventListener("resize",G),w=document.createElement("div"),w.className="essai-compteur",w.setAttribute("aria-hidden","true"),document.body.append(f,c,w),o=it(),C.actif=o.immortel,o.heure!==null&&L(o.heure),X(o.allure),Q(o.graine),Z(o.charge),W(o.echosCiel),ee(o.effetsSphere),Ie((i,n)=>(i==="lavis"?pe:de).noter(n,performance.now())),x();const t=i=>{for(gt(i);!m&&k[0]?.pret();)k.shift()?.agir();m||We(),g&&r.phase!=="paused"&&(g=!1,x()),q&&r.dlPhase!=="none"&&r.dlPhase!=="calme"&&(le(null),q=!1);const n=r.injecting&&!d.active||d.injecting;c.classList.toggle("cache",n),w.classList.toggle("cache",n||m),n&&I(),requestAnimationFrame(t)};requestAnimationFrame(t)}export{ht as hauteurMenu,yt as installEssai,We as veillerTube};
