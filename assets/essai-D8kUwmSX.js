import{c as Le,r as te,s as ie,p as ne,a as re,b as ae,d as oe,w as n,S as x,E as V,C as Te,e as le,i as ke,f as A,g as d,h as se,j as ue,k as Me,l as Re,G as Fe,N as U,m as ce,n as $,t as J,o as G,q as L,u as Pe,v as De,P as Ie,x as fe,y as qe,z as Ge,A as je,B as Ne,D as H,F as _e,H as Oe,I as Ve,J as Ue,K as $e,L as Je,V as He,M as pe,O as ze,Q as Be,R as Ye,T as z,U as Xe,W as Ze,X as Ke,Y as me}from"./index-BuEmO1Ha.js";import{s as w,a as j,P as Qe,l as de}from"./index-C2iAZejf.js";const We=60,et=25;function tt(e){if(!e.length)return{moy:0,lentes:0};const t=e.reduce((i,a)=>i+a,0)/e.length,r=100*e.filter(i=>i>et).length/e.length;return{moy:t,lentes:r}}function it(e){return`${e.moy.toFixed(1).replace(".",",")} ms · ${Math.round(e.lentes)} % lentes`}function nt(){const e=[];let t=0;return{noter(r){t&&e.push(r-t),t=r,e.length>We&&e.shift()},bilan:()=>tt(e),oublier(){e.length=0,t=0}}}function rt(e){if(!e.length)return{moy:0,pire:0};let t=0,r=0;for(const i of e)t+=i,i>r&&(r=i);return{moy:t/e.length,pire:r}}const at=1e3;function ot(e,t){const r=a=>a.toFixed(1).replace(".",","),i=a=>a?`${r(a.moy)}/${r(a.pire)}`:"—";return`L ${i(e)} · V ${i(t)}`}function he(){const e=[],t=r=>{for(;e.length&&r-e[0].t>at;)e.shift()};return{noter(r,i){e.push({t:i,ms:r}),t(i)},bilan(r){return t(r),e.length?rt(e.map(i=>i.ms)):null},oublier(){e.length=0}}}const ge=137,lt=`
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
`;function O(){const e=Ge("home");return!!e&&e.style.display!=="none"}function s(){return n.phase==="play"&&!n.apercu&&!O()&&!n.injecting&&!d.active}function S(){return s()&&!$e(n)}function y(){return s()&&!Be(n)}const R=[];function o(e,t){if(e()&&R.length===0){t();return}R.push({pret:e,agir:t}),O()&&fe()}function st(e){Ke(e),n.souffle=Math.max(n.souffle,ge),n.relic={x:n.birdX,y:n.birdY,s:13,bob:0,rot:0}}function ut(){n.souffle=Math.max(n.souffle,ge);const e=Math.min(n.width-30,n.birdX+n.width*.45);n.relic={x:e,y:n.birdY,s:13,bob:0,rot:0,rare:!0}}const F=5;function ct(){n.gcA=n.flightFrames+F*x}let v=1/0;function ft(){v=n.flightFrames+F*x,n.gcA=v+F*x}function pt(){if(v!==1/0){if(n.gcA!==v+F*x){v=1/0;return}n.flightFrames<v||!S()||(v=1/0,de(),w("tube"))}}function be(){de(),j()}const mt=5;function ve(){n.gcPhase!=="tube"&&n.gcPhase!=="choix"||(n.gcChrono=Math.max(n.gcChrono,Qe-Math.round(mt/Ie)))}function dt(){be(),ve()}function T(e,t=null){e==="dl"&&(me(t),N=t!==null),n.tnTimer=e==="tn"?1:1/0,n.dlTimer=e==="dl"?1:1/0,n.svTimer=e==="sv"?1:1/0,n.gcA=1/0}let N=!1;function ht(){n.invulnTimer=0,Je()}function gt(){n.lives=Math.max(n.lives,He),pe()}function bt(){n.lives=0,pe(),ze.onDeath()}function B(e){const t=n.dlLab;if(!(n.dlPhase!=="jeu"||!t))if(e){const[r,i]=De(t,t.sortie);n.birdX=r,n.birdY=i}else n.dlChrono=0}const xe="zephyr:essai";function vt(){const e={immortel:!1,heure:null,allure:1,graine:null,charge:1,echosCiel:Te.echos,toutJuste:!0,effetsSphere:{...V}};try{const t=JSON.parse(localStorage.getItem(xe)??"{}");typeof t.immortel=="boolean"&&(e.immortel=t.immortel),(t.heure==="midi"||t.heure==="minuit")&&(e.heure=t.heure),typeof t.allure=="number"&&Ee.includes(t.allure)&&(e.allure=t.allure),typeof t.graine=="number"&&(e.graine=t.graine);const r=t.charge;typeof r=="number"&&le.includes(r)&&(e.charge=r),typeof t.echosCiel=="boolean"&&(e.echosCiel=t.echosCiel),typeof t.toutJuste=="boolean"&&(e.toutJuste=t.toutJuste);const i=t.effetsSphere;if(i&&typeof i=="object")for(const a of Object.keys(V)){const b=i[a];typeof b=="boolean"&&(e.effetsSphere[a]=b)}}catch{}return e}let l;function g(){try{localStorage.setItem(xe,JSON.stringify(l))}catch{}}function xt(e){A.actif=e,l.immortel=e,g()}function M(e){ke(e==="midi"?z.midi:e==="minuit"?z.minuit:null),l.heure=e,g()}function k(e){qe(e)}const Ee=[1,.5,.25];function Et(e){te(e),l.allure=e,g()}function Y(){return 1+Math.floor(Math.random()*99999)}function yt(e){ne(e),l.charge=ce(),g()}function X(e){re(e),l.echosCiel=e,g()}function Z(e){ae(e),l.toutJuste=e,g()}function wt(e){oe({[e]:!G()[e]}),l.effetsSphere={...G()},g()}const Ct=[["onde","Onde"],["traine","Traîne"],["tour","Tour"],["surLeVol","Sur le vol"],["desLaMontee","Dès la montée"]];function K(e){ie(e),l.graine=e,g()}function Q(){d.active||(O()?fe():Ye())}const St=[["Flottant","flottant"],["Retour","retour"],["Mur","couloir"],["Fente qui recule","fenteRecule"],["Fente qui fonce","fenteFonce"],["Porte","porte"],["Série","serie"],["Bombe","bombe"],["Gigogne","gigogne"],["Muette","muette"],["Carrée","carree"],["Carrée gigogne","carreeGigogne"],["Carrée muette","carreeMuette"]];function q(e){n.flightFrames=Math.max(n.flightFrames,Math.round(e))}let h=!1;function At(){se()&&(h=!0)}function Lt(){return Pe.find(e=>e.key===d.game)??null}const Tt=[["Rectangle","rectangle"],["Galet grille","grille"],["Galet Voronoï","voronoi"],["Rond","rond"]];function kt(){const e=[],t=d.active;if(t){const i=Lt(),a=[{libelle:"Gagner la manche",agir:()=>i?.reussir()},{libelle:"Rater la manche",agir:()=>i?.passer()}];i?.sansChrono||a.push({libelle:"Temps écoulé",agir:je}),a.push({libelle:"Arrêter le défi",agir:Ne}),e.push({titre:`Défi : ${d.game?U[d.game]:""}`,choix:a})}!t&&n.dlPhase!=="none"&&e.push({titre:"Dédale en cours",choix:[{libelle:"Sortie",agir:()=>B(!0)},{libelle:"Perdu",agir:()=>B(!1)}],note:n.dlPhase==="jeu"?void 0:"Agit quand la bille roule."}),!t&&n.gcPhase!=="none"&&e.push({titre:"Grande cassure en cours",choix:[{libelle:"Effondrement",agir:()=>w("effondrement")},{libelle:"Entrée",agir:()=>w("entree")},{libelle:"Tube",agir:()=>w("tube")},{libelle:"Fin du tube",agir:()=>j()},{libelle:"Fin du tube, 5 s",agir:()=>{j(),ve()}},{libelle:"Bout du tube",agir:()=>w("choix")},{libelle:"Retour au vol",agir:()=>w("retour")}],note:`Phase : ${n.gcPhase}.`});const r=[{libelle:"Immortel",agir:()=>xt(!A.actif),allume:A.actif}];if(t||r.push({libelle:"Perdre une vie",agir:()=>o(s,ht)},{libelle:"Vies au plein",agir:()=>o(s,gt)},{libelle:"Cœur rare",agir:()=>o(s,()=>H(!0))},{libelle:"Fin de partie",agir:()=>o(s,bt)}),e.push({titre:"Survie",choix:r,note:"Immortel : les cœurs se perdent, jamais le dernier."}),t||(e.push({titre:"Pouvoirs",choix:[{libelle:"Ralenti plein",agir:()=>o(s,()=>n.slowGauge=1)},{libelle:"Bouclier plein",agir:()=>o(s,()=>n.wipeGauge=1)}],note:"La jauge se remplit : le pouvoir est prêt, à lancer comme en jeu."}),e.push({titre:"Mini-jeux",choix:[...Fe.map(i=>({libelle:U[i],agir:()=>o(y,()=>st(i))})),{libelle:"Loterie rare",agir:()=>o(y,ut)}],note:"« Loterie rare » : une relique rare devant l’oiseau ; prise, on choisit le mini-jeu."}),e.push({titre:"Grands événements",choix:[{libelle:"Trou noir",agir:()=>o(y,()=>T("tn"))},{libelle:"Dédale",agir:()=>o(y,()=>T("dl"))},{libelle:"Salve",agir:()=>o(y,()=>T("sv"))},{libelle:"Grande cassure",agir:()=>o(S,ct)},{libelle:"Tube dans 5 s",agir:()=>o(S,ft)},{libelle:"Fin du tube",agir:()=>o(S,be)},{libelle:"Fin du tube, 5 s",agir:()=>o(S,dt)}],note:"La grande cassure a son heure, à 6 min de vol libre, une fois par vol ; ce menu la lance aussi, 5 s de vol après (et la consomme). « Tube dans 5 s » : 5 s de vol, puis droit dans le tube. « Fin du tube, 5 s » : le chronomètre à 5 s, le vol se perd au temps (sans l’immortel)."}),e.push({titre:"Dédale, forme imposée",choix:Tt.map(([i,a])=>({libelle:i,agir:()=>o(y,()=>T("dl",a))}))})),!t){e.push({titre:"Faire naître",choix:[...St.map(([u,I])=>({libelle:u,agir:()=>o(s,()=>_e(I))})),{libelle:"Relique",agir:()=>o(s,Oe)},{libelle:"Braise",agir:()=>o(s,Ve)},{libelle:"Cœur",agir:()=>o(s,()=>H())}],note:"Au bord droit. Une fente que ses règles écartent reste un mur entier."});const i=Math.floor(n.flightFrames/x);e.push({titre:`Temps du vol : ${i} s`,choix:[{libelle:"Aller à 1 min",agir:()=>o(s,()=>q(60*x))},{libelle:"Aller à 2 min",agir:()=>o(s,()=>q(120*x))},{libelle:"Tout arrivé",agir:()=>o(s,()=>q(Xe))}],note:"Le temps ne fait qu’avancer : obstacles et allure de cette heure-là."}),e.push({titre:"Observation",choix:[...Ee.map(u=>({libelle:`Allure ×${String(u).replace(".",",")}`,agir:()=>Et(u),allume:l.allure===u})),{libelle:"Image par image",agir:()=>o(s,At)}],note:"Image par image : touche l’étiquette pour avancer, appui long pour le menu."}),e.push({titre:"Charge de la grande cassure",choix:le.map(u=>({libelle:`Charge ×${String(u).replace(".",",")}`,agir:()=>yt(u),allume:ce()===u})),note:"Multiplie ses facteurs de densité (pièces en route) : la marge qui reste, au téléphone, sous le compteur."}),e.push({titre:"Échos du ciel",choix:[{libelle:"Avec échos",agir:()=>X(!0),allume:$()},{libelle:"Sans échos",agir:()=>X(!1),allume:!$()}],note:"Les traînes pâles des miettes du ciel : sans elles, environ 2,7 fois moins de polygones au plus chargé."}),e.push({titre:"Tracé choisi au bout du tube",choix:[{libelle:"Toujours juste",agir:()=>Z(!0),allume:J()},{libelle:"Comme en jeu",agir:()=>Z(!1),allume:!J()}],note:"Toujours juste : le tracé validé compte pour le vrai, et le vol reprend à chaque fois."}),e.push({titre:"Effets de la sphère",choix:Ct.map(([u,I])=>({libelle:I,agir:()=>wt(u),allume:G()[u]})),note:"Chacun s’allume ou s’éteint. « Sur le vol » : l’onde et la traîne aussi sur les obstacles. « Dès la montée » : l’onde, sinon à l’effondrement seulement."});const a=l.graine,b=[{libelle:"Graine fixe",agir:()=>K(a===null?Y():null),allume:a!==null}];a!==null&&b.push({libelle:"Rejouer ce vol",agir:Q},{libelle:"Autre graine",agir:()=>{K(Y()),Q()}}),e.push({titre:a===null?"Rejouer un vol":`Rejouer un vol : graine ${a}`,choix:b,note:a===null?"Graine fixe : chaque vol part du même hasard, dès le prochain.":"Mêmes obstacles et événements ; tes gestes font diverger le vol."})}return e.push({titre:"Ambiance",choix:[{libelle:"Jour",agir:()=>M("midi"),allume:l.heure==="midi"},{libelle:"Nuit",agir:()=>M("minuit"),allume:l.heure==="minuit"},{libelle:"Heure réelle",agir:()=>M(null),allume:l.heure===null}],note:"La nuit amène l’orage."}),e.push({titre:"Saison",choix:[{libelle:"Automne",agir:()=>k("automne"),allume:L.visee==="automne"},{libelle:"Hiver",agir:()=>k("hiver"),allume:L.visee==="hiver"},{libelle:"Printemps",agir:()=>k("printemps"),allume:L.visee==="printemps"},{libelle:"Été",agir:()=>k("ete"),allume:L.visee==="ete"}],note:"L’hiver est toujours un soir, le printemps un matin, l’été une fin d’après-midi, sauf si « Jour » ou « Nuit » est choisi."}),e}function ye(e){for(const t of["touchstart","touchend","mousedown","mouseup","pointerdown","pointerup"])e.addEventListener(t,r=>r.stopPropagation(),{passive:!0})}let c,f,p,m=!1,P=!1,C;const W=nt(),we=he(),Ce=he();let Mt=0;function Rt(e){W.noter(e),++Mt%30===0&&(C.textContent=`${it(W.bilan())} · ${ot(we.bilan(e),Ce.bilan(e))}`)}function E(){c.textContent=h?"+1 image":A.actif?"Essai ∞":"Essai",c.classList.toggle("ouvert",m)}function Se(){Re(p);for(const e of kt()){const t=document.createElement("h3");t.textContent=e.titre;const r=document.createElement("div");r.className="rang";for(const i of e.choix){const a=document.createElement("button");a.type="button",a.textContent=i.libelle,i.allume&&a.classList.add("allume"),a.addEventListener("click",b=>{if(b.stopPropagation(),i.allume!==void 0){const u=p.scrollTop;i.agir(),Se(),p.scrollTop=u,E();return}D(),i.agir(),E()}),r.append(a)}if(p.append(t,r),e.note){const i=document.createElement("p");i.className="note",i.textContent=e.note,p.append(i)}}}function Ae(){m||(m=!0,h?(h=!1,P=n.phase==="paused"):P=se(),ue(!0),Se(),p.scrollTop=0,f.hidden=!1,_(),E())}function Ft(e,t){return Math.max(120,Math.floor(e-t-Pt))}const Pt=8;function _(){if(f.hidden)return;const e=window.visualViewport,t=(e?.height??window.innerHeight)+(e?.offsetTop??0);p.style.maxHeight=`${Ft(t,p.getBoundingClientRect().top)}px`}function D(){m&&(m=!1,f.hidden=!0,ue(!1),P&&Me(),P=!1,E())}const Dt=450;function ee(){m?D():h?(Ze()||(h=!1),E()):Ae()}function It(){ye(c);let e=0,t=!1;const r=()=>{e&&window.clearTimeout(e),e=0};c.addEventListener("pointerdown",i=>{try{c.setPointerCapture(i.pointerId)}catch{}r(),t=!1,e=window.setTimeout(()=>{e=0,t=!0,Ae()},Dt)}),c.addEventListener("pointerup",i=>{r();const a=t;t=!1,!(a||i.button!==0)&&ee()}),c.addEventListener("pointercancel",r),c.addEventListener("click",i=>{i.stopPropagation(),i.detail===0&&ee()})}function jt(){matchMedia("(display-mode: standalone)").matches||navigator.standalone,Le();const e=document.createElement("style");e.textContent=lt,document.head.append(e),c=document.createElement("button"),c.type="button",c.className="essai-etiquette",It(),f=document.createElement("div"),f.className="essai-fond",f.hidden=!0,ye(f),f.addEventListener("click",r=>{r.stopPropagation(),r.target===f&&D()}),p=document.createElement("div"),p.className="essai-menu",f.append(p),window.visualViewport?.addEventListener("resize",_),window.addEventListener("resize",_),C=document.createElement("div"),C.className="essai-compteur",C.setAttribute("aria-hidden","true"),document.body.append(f,c,C),l=vt(),A.actif=l.immortel,l.heure!==null&&M(l.heure),te(l.allure),ie(l.graine),ne(l.charge),re(l.echosCiel),ae(l.toutJuste),oe(l.effetsSphere),Ue((r,i)=>(r==="lavis"?we:Ce).noter(i,performance.now())),E();const t=r=>{for(Rt(r);!m&&R[0]?.pret();)R.shift()?.agir();m||pt(),h&&n.phase!=="paused"&&(h=!1,E()),N&&n.dlPhase!=="none"&&n.dlPhase!=="calme"&&(me(null),N=!1);const i=n.injecting&&!d.active||d.injecting;c.classList.toggle("cache",i),C.classList.toggle("cache",i||m),i&&D(),requestAnimationFrame(t)};requestAnimationFrame(t)}export{Ft as hauteurMenu,jt as installEssai,pt as veillerTube};
