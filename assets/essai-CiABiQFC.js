import{c as Le,r as ie,s as ne,p as re,a as ae,b as oe,d as le,w as n,S as x,E as U,C as Te,e as se,i as ke,f as A,g as h,h as ue,j as ce,k as Me,l as Re,G as Pe,N as $,m as fe,n as J,t as H,o as j,q as F,u as De,v as Ie,P as qe,x as pe,y as Ge,z as je,A as Ne,B as _e,D as z,F as M,H as Oe,I as Ve,J as Ue,K as $e,L as Je,M as He,V as ze,O as me,Q as Be,R as Ye,T as Xe,U as B,W as Ze,X as Ke,Y as Qe,Z as de}from"./index-DquOcxYR.js";import{s as w,a as N,P as We,l as he}from"./index-BkMYKuGe.js";const et=60,tt=25;function it(e){if(!e.length)return{moy:0,lentes:0};const t=e.reduce((i,a)=>i+a,0)/e.length,r=100*e.filter(i=>i>tt).length/e.length;return{moy:t,lentes:r}}function nt(e){return`${e.moy.toFixed(1).replace(".",",")} ms · ${Math.round(e.lentes)} % lentes`}function rt(){const e=[];let t=0;return{noter(r){t&&e.push(r-t),t=r,e.length>et&&e.shift()},bilan:()=>it(e),oublier(){e.length=0,t=0}}}function at(e){if(!e.length)return{moy:0,pire:0};let t=0,r=0;for(const i of e)t+=i,i>r&&(r=i);return{moy:t/e.length,pire:r}}const ot=1e3;function lt(e,t){const r=a=>a.toFixed(1).replace(".",","),i=a=>a?`${r(a.moy)}/${r(a.pire)}`:"—";return`L ${i(e)} · V ${i(t)}`}function ge(){const e=[],t=r=>{for(;e.length&&r-e[0].t>ot;)e.shift()};return{noter(r,i){e.push({t:i,ms:r}),t(i)},bilan(r){return t(r),e.length?at(e.map(i=>i.ms)):null},oublier(){e.length=0}}}const be=137,st=`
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
`;function V(){const e=je("home");return!!e&&e.style.display!=="none"}function s(){return n.phase==="play"&&!n.apercu&&!V()&&!n.injecting&&!h.active}function S(){return s()&&!Je(n)}function y(){return s()&&!Ye(n)}const R=[];function l(e,t){if(e()&&R.length===0){t();return}R.push({pret:e,agir:t}),V()&&pe()}function ut(e){Qe(e),n.souffle=Math.max(n.souffle,be),n.relic={x:n.birdX,y:n.birdY,s:13,bob:0,rot:0}}function ct(){n.souffle=Math.max(n.souffle,be);const e=Math.min(n.width-30,n.birdX+n.width*.45);n.relic={x:e,y:n.birdY,s:13,bob:0,rot:0,rare:!0}}const P=5;function ft(){n.gcA=n.flightFrames+P*x}let v=1/0;function pt(){v=n.flightFrames+P*x,n.gcA=v+P*x}function mt(){if(v!==1/0){if(n.gcA!==v+P*x){v=1/0;return}n.flightFrames<v||!S()||(v=1/0,he(),w("tube"))}}function ve(){he(),N()}const dt=5;function xe(){n.gcPhase!=="tube"&&n.gcPhase!=="choix"||(n.gcChrono=Math.max(n.gcChrono,We-Math.round(dt/qe)))}function ht(){ve(),xe()}function L(e,t=null){e==="dl"&&(de(t),_=t!==null),n.tnTimer=e==="tn"?1:1/0,n.dlTimer=e==="dl"?1:1/0,n.svTimer=e==="sv"?1:1/0,n.gcA=1/0}let _=!1;function gt(){n.invulnTimer=0,He()}function bt(){n.lives=Math.max(n.lives,ze),me()}function vt(){n.lives=0,me(),Be.onDeath()}function Y(e){const t=n.dlLab;if(!(n.dlPhase!=="jeu"||!t))if(e){const[r,i]=Ie(t,t.sortie);n.birdX=r,n.birdY=i}else n.dlChrono=0}const Ee="zephyr:essai";function xt(){const e={immortel:!1,fausseFin:!1,heure:null,allure:1,graine:null,charge:1,echosCiel:Te.echos,toutJuste:!0,effetsSphere:{...U}};try{const t=JSON.parse(localStorage.getItem(Ee)??"{}");typeof t.immortel=="boolean"&&(e.immortel=t.immortel),typeof t.fausseFin=="boolean"&&(e.fausseFin=t.fausseFin),(t.heure==="midi"||t.heure==="minuit")&&(e.heure=t.heure),typeof t.allure=="number"&&ye.includes(t.allure)&&(e.allure=t.allure),typeof t.graine=="number"&&(e.graine=t.graine);const r=t.charge;typeof r=="number"&&se.includes(r)&&(e.charge=r),typeof t.echosCiel=="boolean"&&(e.echosCiel=t.echosCiel),typeof t.toutJuste=="boolean"&&(e.toutJuste=t.toutJuste);const i=t.effetsSphere;if(i&&typeof i=="object")for(const a of Object.keys(U)){const b=i[a];typeof b=="boolean"&&(e.effetsSphere[a]=b)}}catch{}return e}let o;function d(){try{localStorage.setItem(Ee,JSON.stringify(o))}catch{}}function Et(e){A.actif=e,o.immortel=e,d()}function yt(e){M.actif=e,o.fausseFin=e,d()}function k(e){ke(e==="midi"?B.midi:e==="minuit"?B.minuit:null),o.heure=e,d()}function T(e){Ge(e)}const ye=[1,.5,.25];function wt(e){ie(e),o.allure=e,d()}function X(){return 1+Math.floor(Math.random()*99999)}function Ct(e){re(e),o.charge=fe(),d()}function Z(e){ae(e),o.echosCiel=e,d()}function K(e){oe(e),o.toutJuste=e,d()}function St(e){le({[e]:!j()[e]}),o.effetsSphere={...j()},d()}const At=[["onde","Onde"],["traine","Traîne"],["tour","Tour"],["surLeVol","Sur le vol"],["desLaMontee","Dès la montée"]];function Q(e){ne(e),o.graine=e,d()}function W(){h.active||(V()?pe():Xe())}const Ft=[["Flottant","flottant"],["Retour","retour"],["Mur","couloir"],["Fente qui recule","fenteRecule"],["Fente qui fonce","fenteFonce"],["Porte","porte"],["Série","serie"],["Bombe","bombe"],["Gigogne","gigogne"],["À flèche","fleche"],["Muette","muette"],["Carrée","carree"],["Carrée gigogne","carreeGigogne"],["Carrée muette","carreeMuette"]];function G(e){n.flightFrames=Math.max(n.flightFrames,Math.round(e))}let g=!1;function Lt(){ue()&&(g=!0)}function Tt(){return De.find(e=>e.key===h.game)??null}const kt=[["Rectangle","rectangle"],["Galet grille","grille"],["Galet Voronoï","voronoi"],["Rond","rond"]];function Mt(){const e=[],t=h.active;if(t){const i=Tt(),a=[{libelle:"Gagner la manche",agir:()=>i?.reussir()},{libelle:"Rater la manche",agir:()=>i?.passer()}];i?.sansChrono||a.push({libelle:"Temps écoulé",agir:Ne}),a.push({libelle:"Arrêter le défi",agir:_e}),e.push({titre:`Défi : ${h.game?$[h.game]:""}`,choix:a})}!t&&n.dlPhase!=="none"&&e.push({titre:"Dédale en cours",choix:[{libelle:"Sortie",agir:()=>Y(!0)},{libelle:"Perdu",agir:()=>Y(!1)}],note:n.dlPhase==="jeu"?void 0:"Agit quand la bille roule."}),!t&&n.gcPhase!=="none"&&e.push({titre:"Grande cassure en cours",choix:[{libelle:"Effondrement",agir:()=>w("effondrement")},{libelle:"Entrée",agir:()=>w("entree")},{libelle:"Tube",agir:()=>w("tube")},{libelle:"Fin du tube",agir:()=>N()},{libelle:"Fin du tube, 5 s",agir:()=>{N(),xe()}},{libelle:"Bout du tube",agir:()=>w("choix")},{libelle:"Retour au vol",agir:()=>w("retour")}],note:`Phase : ${n.gcPhase}.`});const r=[{libelle:"Immortel",agir:()=>Et(!A.actif),allume:A.actif}];if(t||r.push({libelle:"Perdre une vie",agir:()=>l(s,gt)},{libelle:"Vies au plein",agir:()=>l(s,bt)},{libelle:"Cœur rare",agir:()=>l(s,()=>z(!0))},{libelle:"Fin de partie",agir:()=>l(s,vt)},{libelle:"Fausse fin",agir:()=>yt(!M.actif),allume:M.actif}),e.push({titre:"Survie",choix:r,note:"Immortel : les cœurs se perdent, jamais le dernier. Fausse fin : à chaque mort, la carte montre un vol tiré au hasard (temps, score, défis réussis, record) ; rien de réel ne change."}),t||(e.push({titre:"Pouvoirs",choix:[{libelle:"Ralenti plein",agir:()=>l(s,()=>n.slowGauge=1)},{libelle:"Bouclier plein",agir:()=>l(s,()=>n.wipeGauge=1)}],note:"La jauge se remplit : le pouvoir est prêt, à lancer comme en jeu."}),e.push({titre:"Mini-jeux",choix:[...Pe.map(i=>({libelle:$[i],agir:()=>l(y,()=>ut(i))})),{libelle:"Loterie rare",agir:()=>l(y,ct)}],note:"« Loterie rare » : une relique rare devant l’oiseau ; prise, on choisit le mini-jeu."}),e.push({titre:"Grands événements",choix:[{libelle:"Trou noir",agir:()=>l(y,()=>L("tn"))},{libelle:"Dédale",agir:()=>l(y,()=>L("dl"))},{libelle:"Salve",agir:()=>l(y,()=>L("sv"))},{libelle:"Grande cassure",agir:()=>l(S,ft)},{libelle:"Tube dans 5 s",agir:()=>l(S,pt)},{libelle:"Fin du tube",agir:()=>l(S,ve)},{libelle:"Fin du tube, 5 s",agir:()=>l(S,ht)}],note:"La grande cassure a son heure, à 6 min de vol libre, une fois par vol ; ce menu la lance aussi, 5 s de vol après (et la consomme). « Tube dans 5 s » : 5 s de vol, puis droit dans le tube. « Fin du tube, 5 s » : le chronomètre à 5 s, le vol se perd au temps (sans l’immortel)."}),e.push({titre:"Dédale, forme imposée",choix:kt.map(([i,a])=>({libelle:i,agir:()=>l(y,()=>L("dl",a))}))})),!t){e.push({titre:"Faire naître",choix:[...Ft.map(([u,q])=>({libelle:u,agir:()=>l(s,()=>Oe(q))})),{libelle:"Relique",agir:()=>l(s,Ve)},{libelle:"Braise",agir:()=>l(s,Ue)},{libelle:"Cœur",agir:()=>l(s,()=>z())}],note:"Au bord droit. Une fente que ses règles écartent reste un mur entier."});const i=Math.floor(n.flightFrames/x);e.push({titre:`Temps du vol : ${i} s`,choix:[{libelle:"Aller à 1 min",agir:()=>l(s,()=>G(60*x))},{libelle:"Aller à 2 min",agir:()=>l(s,()=>G(120*x))},{libelle:"Tout arrivé",agir:()=>l(s,()=>G(Ze))}],note:"Le temps ne fait qu’avancer : obstacles et allure de cette heure-là."}),e.push({titre:"Observation",choix:[...ye.map(u=>({libelle:`Allure ×${String(u).replace(".",",")}`,agir:()=>wt(u),allume:o.allure===u})),{libelle:"Image par image",agir:()=>l(s,Lt)}],note:"Image par image : touche l’étiquette pour avancer, appui long pour le menu."}),e.push({titre:"Charge de la grande cassure",choix:se.map(u=>({libelle:`Charge ×${String(u).replace(".",",")}`,agir:()=>Ct(u),allume:fe()===u})),note:"Multiplie ses facteurs de densité (pièces en route) : la marge qui reste, au téléphone, sous le compteur."}),e.push({titre:"Échos du ciel",choix:[{libelle:"Avec échos",agir:()=>Z(!0),allume:J()},{libelle:"Sans échos",agir:()=>Z(!1),allume:!J()}],note:"Les traînes pâles des miettes du ciel : sans elles, environ 2,7 fois moins de polygones au plus chargé."}),e.push({titre:"Tracé choisi au bout du tube",choix:[{libelle:"Toujours juste",agir:()=>K(!0),allume:H()},{libelle:"Comme en jeu",agir:()=>K(!1),allume:!H()}],note:"Toujours juste : le tracé validé compte pour le vrai, et le vol reprend à chaque fois."}),e.push({titre:"Effets de la sphère",choix:At.map(([u,q])=>({libelle:q,agir:()=>St(u),allume:j()[u]})),note:"Chacun s’allume ou s’éteint. « Sur le vol » : l’onde et la traîne aussi sur les obstacles. « Dès la montée » : l’onde, sinon à l’effondrement seulement."});const a=o.graine,b=[{libelle:"Graine fixe",agir:()=>Q(a===null?X():null),allume:a!==null}];a!==null&&b.push({libelle:"Rejouer ce vol",agir:W},{libelle:"Autre graine",agir:()=>{Q(X()),W()}}),e.push({titre:a===null?"Rejouer un vol":`Rejouer un vol : graine ${a}`,choix:b,note:a===null?"Graine fixe : chaque vol part du même hasard, dès le prochain.":"Mêmes obstacles et événements ; tes gestes font diverger le vol."})}return e.push({titre:"Ambiance",choix:[{libelle:"Jour",agir:()=>k("midi"),allume:o.heure==="midi"},{libelle:"Nuit",agir:()=>k("minuit"),allume:o.heure==="minuit"},{libelle:"Heure réelle",agir:()=>k(null),allume:o.heure===null}],note:"En automne, la nuit fonce le ciel et la pluie forcit."}),e.push({titre:"Saison",choix:[{libelle:"Automne",agir:()=>T("automne"),allume:F.visee==="automne"},{libelle:"Hiver",agir:()=>T("hiver"),allume:F.visee==="hiver"},{libelle:"Printemps",agir:()=>T("printemps"),allume:F.visee==="printemps"},{libelle:"Été",agir:()=>T("ete"),allume:F.visee==="ete"}],note:"L’hiver est toujours un soir, le printemps un matin, l’été une fin d’après-midi, sauf si « Jour » ou « Nuit » est choisi."}),e}function we(e){for(const t of["touchstart","touchend","mousedown","mouseup","pointerdown","pointerup"])e.addEventListener(t,r=>r.stopPropagation(),{passive:!0})}let c,f,p,m=!1,D=!1,C;const ee=rt(),Ce=ge(),Se=ge();let Rt=0;function Pt(e){ee.noter(e),++Rt%30===0&&(C.textContent=`${nt(ee.bilan())} · ${lt(Ce.bilan(e),Se.bilan(e))}`)}function E(){c.textContent=g?"+1 image":A.actif?"Essai ∞":"Essai",c.classList.toggle("ouvert",m)}function Ae(){Re(p);for(const e of Mt()){const t=document.createElement("h3");t.textContent=e.titre;const r=document.createElement("div");r.className="rang";for(const i of e.choix){const a=document.createElement("button");a.type="button",a.textContent=i.libelle,i.allume&&a.classList.add("allume"),a.addEventListener("click",b=>{if(b.stopPropagation(),i.allume!==void 0){const u=p.scrollTop;i.agir(),Ae(),p.scrollTop=u,E();return}I(),i.agir(),E()}),r.append(a)}if(p.append(t,r),e.note){const i=document.createElement("p");i.className="note",i.textContent=e.note,p.append(i)}}}function Fe(){m||(m=!0,g?(g=!1,D=n.phase==="paused"):D=ue(),ce(!0),Ae(),p.scrollTop=0,f.hidden=!1,O(),E())}function Dt(e,t){return Math.max(120,Math.floor(e-t-It))}const It=8;function O(){if(f.hidden)return;const e=window.visualViewport,t=(e?.height??window.innerHeight)+(e?.offsetTop??0);p.style.maxHeight=`${Dt(t,p.getBoundingClientRect().top)}px`}function I(){m&&(m=!1,f.hidden=!0,ce(!1),D&&Me(),D=!1,E())}const qt=450;function te(){m?I():g?(Ke()||(g=!1),E()):Fe()}function Gt(){we(c);let e=0,t=!1;const r=()=>{e&&window.clearTimeout(e),e=0};c.addEventListener("pointerdown",i=>{try{c.setPointerCapture(i.pointerId)}catch{}r(),t=!1,e=window.setTimeout(()=>{e=0,t=!0,Fe()},qt)}),c.addEventListener("pointerup",i=>{r();const a=t;t=!1,!(a||i.button!==0)&&te()}),c.addEventListener("pointercancel",r),c.addEventListener("click",i=>{i.stopPropagation(),i.detail===0&&te()})}function _t(){matchMedia("(display-mode: standalone)").matches||navigator.standalone,Le();const e=document.createElement("style");e.textContent=st,document.head.append(e),c=document.createElement("button"),c.type="button",c.className="essai-etiquette",Gt(),f=document.createElement("div"),f.className="essai-fond",f.hidden=!0,we(f),f.addEventListener("click",r=>{r.stopPropagation(),r.target===f&&I()}),p=document.createElement("div"),p.className="essai-menu",f.append(p),window.visualViewport?.addEventListener("resize",O),window.addEventListener("resize",O),C=document.createElement("div"),C.className="essai-compteur",C.setAttribute("aria-hidden","true"),document.body.append(f,c,C),o=xt(),A.actif=o.immortel,M.actif=o.fausseFin,o.heure!==null&&k(o.heure),ie(o.allure),ne(o.graine),re(o.charge),ae(o.echosCiel),oe(o.toutJuste),le(o.effetsSphere),$e((r,i)=>(r==="lavis"?Ce:Se).noter(i,performance.now())),E();const t=r=>{for(Pt(r);!m&&R[0]?.pret();)R.shift()?.agir();m||mt(),g&&n.phase!=="paused"&&(g=!1,E()),_&&n.dlPhase!=="none"&&n.dlPhase!=="calme"&&(de(null),_=!1);const i=n.injecting&&!h.active||h.injecting;c.classList.toggle("cache",i),C.classList.toggle("cache",i||m),i&&I(),requestAnimationFrame(t)};requestAnimationFrame(t)}export{Dt as hauteurMenu,_t as installEssai,mt as veillerTube};
