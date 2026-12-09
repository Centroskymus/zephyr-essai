import{r as te,s as ie,p as ne,a as re,b as ae,c as oe,d as le,w as n,S as x,E as N,C as Le,e as se,i as Te,f as A,g as d,h as ue,j as ce,k as ke,l as Fe,m as y,n as P,G as Me,N as O,o as fe,q as V,t as $,u as q,v as H,x as Re,y as De,P as Ie,z as Pe,A as pe,B as qe,D as de,H as U,F as Ge,I as _e,J,K as je,L as Ne,M as Oe,O as Ve,Q as $e,R as He,V as Ue,T as me,U as Je,W as ze,X as Be,Y as Ye,Z as Ze,_ as Xe,$ as he}from"./index-CjEOpXNd.js";const Ke=60,Qe=25;function We(e){if(!e.length)return{moy:0,lentes:0};const t=e.reduce((i,a)=>i+a,0)/e.length,r=100*e.filter(i=>i>Qe).length/e.length;return{moy:t,lentes:r}}function et(e){return`${e.moy.toFixed(1).replace(".",",")} ms · ${Math.round(e.lentes)} % lentes`}function tt(){const e=[];let t=0;return{noter(r){t&&e.push(r-t),t=r,e.length>Ke&&e.shift()},bilan:()=>We(e),oublier(){e.length=0,t=0}}}function it(e){if(!e.length)return{moy:0,pire:0};let t=0,r=0;for(const i of e)t+=i,i>r&&(r=i);return{moy:t/e.length,pire:r}}const nt=1e3;function rt(e,t){const r=a=>a.toFixed(1).replace(".",","),i=a=>a?`${r(a.moy)}/${r(a.pire)}`:"—";return`L ${i(e)} · V ${i(t)}`}function ge(){const e=[],t=r=>{for(;e.length&&r-e[0].t>nt;)e.shift()};return{noter(r,i){e.push({t:i,ms:r}),t(i)},bilan(r){return t(r),e.length?it(e.map(i=>i.ms)):null},oublier(){e.length=0}}}const at=137,ot=`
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
`;function j(){const e=qe("home");return!!e&&e.style.display!=="none"}function s(){return n.phase==="play"&&!n.apercu&&!j()&&!n.injecting&&!d.active}function C(){return s()&&!$e(n)}function w(){return s()&&!ze(n)}const k=[];function l(e,t){if(e()&&k.length===0){t();return}k.push({pret:e,agir:t}),j()&&pe()}function lt(e){Xe(e),n.souffle=Math.max(n.souffle,at),n.relic={x:n.birdX,y:n.birdY,s:13,bob:0,rot:0}}const F=5;function st(){n.gcA=n.flightFrames+F*x}let v=1/0;function ut(){v=n.flightFrames+F*x,n.gcA=v+F*x}function ct(){if(v!==1/0){if(n.gcA!==v+F*x){v=1/0;return}n.flightFrames<v||!C()||(v=1/0,de(),y("tube"))}}function be(){de(),P()}const ft=5;function ve(){n.gcPhase!=="tube"&&n.gcPhase!=="choix"||(n.gcChrono=Math.max(n.gcChrono,Ie-Math.round(ft/Pe)))}function pt(){be(),ve()}function L(e,t=null){e==="dl"&&(he(t),G=t!==null),n.tnTimer=e==="tn"?1:1/0,n.dlTimer=e==="dl"?1:1/0,n.svTimer=e==="sv"?1:1/0,n.gcA=1/0}let G=!1;function dt(){n.invulnTimer=0,He()}function mt(){n.lives=Math.max(n.lives,Ue),me()}function ht(){n.lives=0,me(),Je.onDeath()}function z(e){const t=n.dlLab;if(!(n.dlPhase!=="jeu"||!t))if(e){const[r,i]=De(t,t.sortie);n.birdX=r,n.birdY=i}else n.dlChrono=0}const xe="zephyr:essai";function gt(){const e={immortel:!1,heure:null,allure:1,graine:null,charge:1,echosCiel:Le.echos,toutJuste:!0,effetsSphere:{...N},hiver:!0};try{const t=JSON.parse(localStorage.getItem(xe)??"{}");typeof t.immortel=="boolean"&&(e.immortel=t.immortel),(t.heure==="midi"||t.heure==="minuit")&&(e.heure=t.heure),typeof t.allure=="number"&&Ee.includes(t.allure)&&(e.allure=t.allure),typeof t.graine=="number"&&(e.graine=t.graine);const r=t.charge;typeof r=="number"&&se.includes(r)&&(e.charge=r),typeof t.echosCiel=="boolean"&&(e.echosCiel=t.echosCiel),typeof t.hiver=="boolean"&&(e.hiver=t.hiver),typeof t.toutJuste=="boolean"&&(e.toutJuste=t.toutJuste);const i=t.effetsSphere;if(i&&typeof i=="object")for(const a of Object.keys(N)){const b=i[a];typeof b=="boolean"&&(e.effetsSphere[a]=b)}}catch{}return e}let o;function h(){try{localStorage.setItem(xe,JSON.stringify(o))}catch{}}function bt(e){A.actif=e,o.immortel=e,h()}function T(e){Te(e==="midi"?U.midi:e==="minuit"?U.minuit:null),o.heure=e,h()}function B(e){ae(e),o.hiver=e,h()}const Ee=[1,.5,.25];function vt(e){te(e),o.allure=e,h()}function Y(){return 1+Math.floor(Math.random()*99999)}function xt(e){ne(e),o.charge=fe(),h()}function Z(e){re(e),o.echosCiel=e,h()}function X(e){oe(e),o.toutJuste=e,h()}function Et(e){le({[e]:!q()[e]}),o.effetsSphere={...q()},h()}const yt=[["onde","Onde"],["traine","Traîne"],["tour","Tour"],["surLeVol","Sur le vol"],["desLaMontee","Dès la montée"]];function K(e){ie(e),o.graine=e,h()}function Q(){d.active||(j()?pe():Be())}const St=[["Flottant","flottant"],["Retour","retour"],["Mur","couloir"],["Fente qui recule","fenteRecule"],["Fente qui fonce","fenteFonce"],["Porte","porte"],["Série","serie"],["Bombe","bombe"],["Gigogne","gigogne"],["Muette","muette"],["Carrée","carree"],["Carrée gigogne","carreeGigogne"],["Carrée muette","carreeMuette"]];function I(e){n.flightFrames=Math.max(n.flightFrames,Math.round(e))}let g=!1;function wt(){ue()&&(g=!0)}function Ct(){return Re.find(e=>e.key===d.game)??null}const At=[["Rectangle","rectangle"],["Galet grille","grille"],["Galet Voronoï","voronoi"],["Rond","rond"]];function Lt(){const e=[],t=d.active;if(t){const i=Ct(),a=[{libelle:"Gagner la manche",agir:()=>i?.reussir()},{libelle:"Rater la manche",agir:()=>i?.passer()}];d.game!=="parfait"&&a.push({libelle:"Temps écoulé",agir:Ge}),a.push({libelle:"Arrêter le défi",agir:_e}),e.push({titre:`Défi : ${d.game?O[d.game]:""}`,choix:a})}!t&&n.dlPhase!=="none"&&e.push({titre:"Dédale en cours",choix:[{libelle:"Sortie",agir:()=>z(!0)},{libelle:"Perdu",agir:()=>z(!1)}],note:n.dlPhase==="jeu"?void 0:"Agit quand la bille roule."}),!t&&n.gcPhase!=="none"&&e.push({titre:"Grande cassure en cours",choix:[{libelle:"Effondrement",agir:()=>y("effondrement")},{libelle:"Entrée",agir:()=>y("entree")},{libelle:"Tube",agir:()=>y("tube")},{libelle:"Fin du tube",agir:()=>P()},{libelle:"Fin du tube, 5 s",agir:()=>{P(),ve()}},{libelle:"Bout du tube",agir:()=>y("choix")},{libelle:"Retour au vol",agir:()=>y("retour")}],note:`Phase : ${n.gcPhase}.`});const r=[{libelle:"Immortel",agir:()=>bt(!A.actif),allume:A.actif}];if(t||r.push({libelle:"Perdre une vie",agir:()=>l(s,dt)},{libelle:"Vies au plein",agir:()=>l(s,mt)},{libelle:"Cœur rare",agir:()=>l(s,()=>J(!0))},{libelle:"Fin de partie",agir:()=>l(s,ht)}),e.push({titre:"Survie",choix:r,note:"Immortel : les cœurs se perdent, jamais le dernier."}),t||(e.push({titre:"Mini-jeux",choix:Me.map(i=>({libelle:O[i],agir:()=>l(w,()=>lt(i))}))}),e.push({titre:"Grands événements",choix:[{libelle:"Trou noir",agir:()=>l(w,()=>L("tn"))},{libelle:"Dédale",agir:()=>l(w,()=>L("dl"))},{libelle:"Salve",agir:()=>l(w,()=>L("sv"))},{libelle:"Grande cassure",agir:()=>l(C,st)},{libelle:"Tube dans 5 s",agir:()=>l(C,ut)},{libelle:"Fin du tube",agir:()=>l(C,be)},{libelle:"Fin du tube, 5 s",agir:()=>l(C,pt)}],note:"La grande cassure a son heure, à 6 min de vol libre, une fois par vol ; ce menu la lance aussi, 5 s de vol après (et la consomme). « Tube dans 5 s » : 5 s de vol, puis droit dans le tube. « Fin du tube, 5 s » : le chronomètre à 5 s, le vol se perd au temps (sans l’immortel)."}),e.push({titre:"Dédale, forme imposée",choix:At.map(([i,a])=>({libelle:i,agir:()=>l(w,()=>L("dl",a))}))})),!t){e.push({titre:"Faire naître",choix:[...St.map(([u,D])=>({libelle:u,agir:()=>l(s,()=>je(D))})),{libelle:"Relique",agir:()=>l(s,Ne)},{libelle:"Braise",agir:()=>l(s,Oe)},{libelle:"Cœur",agir:()=>l(s,()=>J())}],note:"Au bord droit. Une fente que ses règles écartent reste un mur entier."});const i=Math.floor(n.flightFrames/x);e.push({titre:`Temps du vol : ${i} s`,choix:[{libelle:"Aller à 1 min",agir:()=>l(s,()=>I(60*x))},{libelle:"Aller à 2 min",agir:()=>l(s,()=>I(120*x))},{libelle:"Tout arrivé",agir:()=>l(s,()=>I(Ye))},{libelle:"Ralenti prêt",agir:()=>l(s,()=>n.slowGauge=1)},{libelle:"Bouclier prêt",agir:()=>l(s,()=>n.wipeGauge=1)}],note:"Le temps ne fait qu’avancer : obstacles et allure de cette heure-là."}),e.push({titre:"Observation",choix:[...Ee.map(u=>({libelle:`Allure ×${String(u).replace(".",",")}`,agir:()=>vt(u),allume:o.allure===u})),{libelle:"Image par image",agir:()=>l(s,wt)}],note:"Image par image : touche l’étiquette pour avancer, appui long pour le menu."}),e.push({titre:"Charge de la grande cassure",choix:se.map(u=>({libelle:`Charge ×${String(u).replace(".",",")}`,agir:()=>xt(u),allume:fe()===u})),note:"Multiplie ses facteurs de densité (pièces en route) : la marge qui reste, au téléphone, sous le compteur."}),e.push({titre:"Échos du ciel",choix:[{libelle:"Avec échos",agir:()=>Z(!0),allume:V()},{libelle:"Sans échos",agir:()=>Z(!1),allume:!V()}],note:"Les traînes pâles des miettes du ciel : sans elles, environ 2,7 fois moins de polygones au plus chargé."}),e.push({titre:"Tracé choisi au bout du tube",choix:[{libelle:"Toujours juste",agir:()=>X(!0),allume:$()},{libelle:"Comme en jeu",agir:()=>X(!1),allume:!$()}],note:"Toujours juste : le tracé validé compte pour le vrai, et le vol reprend à chaque fois."}),e.push({titre:"Effets de la sphère",choix:yt.map(([u,D])=>({libelle:D,agir:()=>Et(u),allume:q()[u]})),note:"Chacun s’allume ou s’éteint. « Sur le vol » : l’onde et la traîne aussi sur les obstacles. « Dès la montée » : l’onde, sinon à l’effondrement seulement."});const a=o.graine,b=[{libelle:"Graine fixe",agir:()=>K(a===null?Y():null),allume:a!==null}];a!==null&&b.push({libelle:"Rejouer ce vol",agir:Q},{libelle:"Autre graine",agir:()=>{K(Y()),Q()}}),e.push({titre:a===null?"Rejouer un vol":`Rejouer un vol : graine ${a}`,choix:b,note:a===null?"Graine fixe : chaque vol part du même hasard, dès le prochain.":"Mêmes obstacles et événements ; tes gestes font diverger le vol."})}return e.push({titre:"Ambiance",choix:[{libelle:"Jour",agir:()=>T("midi"),allume:o.heure==="midi"},{libelle:"Nuit",agir:()=>T("minuit"),allume:o.heure==="minuit"},{libelle:"Heure réelle",agir:()=>T(null),allume:o.heure===null}],note:"La nuit amène l’orage."}),e.push({titre:"Saison",choix:[{libelle:"Hiver",agir:()=>B(!0),allume:H.hiver},{libelle:"Sans saison",agir:()=>B(!1),allume:!H.hiver}],note:"L’hiver est toujours un soir, sauf si « Jour » ou « Nuit » est choisi."}),e}function ye(e){for(const t of["touchstart","touchend","mousedown","mouseup","pointerdown","pointerup"])e.addEventListener(t,r=>r.stopPropagation(),{passive:!0})}let c,f,p,m=!1,M=!1,S;const W=tt(),Se=ge(),we=ge();let Tt=0;function kt(e){W.noter(e),++Tt%30===0&&(S.textContent=`${et(W.bilan())} · ${rt(Se.bilan(e),we.bilan(e))}`)}function E(){c.textContent=g?"+1 image":A.actif?"Essai ∞":"Essai",c.classList.toggle("ouvert",m)}function Ce(){Fe(p);for(const e of Lt()){const t=document.createElement("h3");t.textContent=e.titre;const r=document.createElement("div");r.className="rang";for(const i of e.choix){const a=document.createElement("button");a.type="button",a.textContent=i.libelle,i.allume&&a.classList.add("allume"),a.addEventListener("click",b=>{if(b.stopPropagation(),i.allume!==void 0){const u=p.scrollTop;i.agir(),Ce(),p.scrollTop=u,E();return}R(),i.agir(),E()}),r.append(a)}if(p.append(t,r),e.note){const i=document.createElement("p");i.className="note",i.textContent=e.note,p.append(i)}}}function Ae(){m||(m=!0,g?(g=!1,M=n.phase==="paused"):M=ue(),ce(!0),Ce(),p.scrollTop=0,f.hidden=!1,_(),E())}function Ft(e,t){return Math.max(120,Math.floor(e-t-Mt))}const Mt=8;function _(){if(f.hidden)return;const e=window.visualViewport,t=(e?.height??window.innerHeight)+(e?.offsetTop??0);p.style.maxHeight=`${Ft(t,p.getBoundingClientRect().top)}px`}function R(){m&&(m=!1,f.hidden=!0,ce(!1),M&&ke(),M=!1,E())}const Rt=450;function ee(){m?R():g?(Ze()||(g=!1),E()):Ae()}function Dt(){ye(c);let e=0,t=!1;const r=()=>{e&&window.clearTimeout(e),e=0};c.addEventListener("pointerdown",i=>{try{c.setPointerCapture(i.pointerId)}catch{}r(),t=!1,e=window.setTimeout(()=>{e=0,t=!0,Ae()},Rt)}),c.addEventListener("pointerup",i=>{r();const a=t;t=!1,!(a||i.button!==0)&&ee()}),c.addEventListener("pointercancel",r),c.addEventListener("click",i=>{i.stopPropagation(),i.detail===0&&ee()})}function Pt(){matchMedia("(display-mode: standalone)").matches||navigator.standalone;const e=document.createElement("style");e.textContent=ot,document.head.append(e),c=document.createElement("button"),c.type="button",c.className="essai-etiquette",Dt(),f=document.createElement("div"),f.className="essai-fond",f.hidden=!0,ye(f),f.addEventListener("click",r=>{r.stopPropagation(),r.target===f&&R()}),p=document.createElement("div"),p.className="essai-menu",f.append(p),window.visualViewport?.addEventListener("resize",_),window.addEventListener("resize",_),S=document.createElement("div"),S.className="essai-compteur",S.setAttribute("aria-hidden","true"),document.body.append(f,c,S),o=gt(),A.actif=o.immortel,o.heure!==null&&T(o.heure),te(o.allure),ie(o.graine),ne(o.charge),re(o.echosCiel),ae(o.hiver,!0),oe(o.toutJuste),le(o.effetsSphere),Ve((r,i)=>(r==="lavis"?Se:we).noter(i,performance.now())),E();const t=r=>{for(kt(r);!m&&k[0]?.pret();)k.shift()?.agir();m||ct(),g&&n.phase!=="paused"&&(g=!1,E()),G&&n.dlPhase!=="none"&&n.dlPhase!=="calme"&&(he(null),G=!1);const i=n.injecting&&!d.active||d.injecting;c.classList.toggle("cache",i),S.classList.toggle("cache",i||m),i&&R(),requestAnimationFrame(t)};requestAnimationFrame(t)}export{Ft as hauteurMenu,Pt as installEssai,ct as veillerTube};
