import{fq as Qe,fr as de,fs as me,ft as he,fu as We,h as et,fv as tt,fw as it,eb as nt,w as r,S as C,aL as rt,a as at,a3 as P,ez as ot,fx as st,u as lt,ab as ut,cy as ct,c5 as ft,dy as W}from"./bruits-vQ1_--OU.js";import{cC as ge,cD as be,cE as ve,cF as xe,cG as ee,cH as Ee,cI as w,a8 as f,H as pt,I as te,cJ as we,cy as ie,cK as ne,cx as J,cL as O,cM as V,b8 as ye,i as dt,cN as mt}from"./sortieDuTrou-Z4HwYRwN.js";import{r as Se,s as Ce,i as ht,f as Le,a as De,d as gt,G as bt,c as vt,t as Ae,e as Fe,b as xt,g as R,h as Te,j as Me,k as Et,l as wt,m as ke,n as yt,p as St,o as Ct,q as Lt,u as Dt,v as At,w as Pe}from"./index-D2UVyPZ7.js";import{b as Ft,P as H,C as Tt,m as Mt,g as kt,F as Pt,n as B,e as It,k as Ie,f as Rt,B as Re,H as Ge,c as Gt,D as qt,I as jt,v as Nt,E as _t}from"./moments-Dfivjoye.js";import{ck as D,cl as $,cm as Ut,cn as Z}from"./index-C655P9-w.js";const qe=e=>e.replace("fond-",""),re=new Map,N=new Map;function Jt(e){Ie(e)?de(qe(e),null,me()):he(e,null)}async function je(e,t){const i=(N.get(e)??0)+1;if(N.set(e,i),!t?.actif){Jt(e);return}const n=JSON.stringify(t.fichiers.map(d=>[d.id,kt(d).map(Ke=>Ke.a)]));let a=re.get(e);if(a?.fichiers!==n){if(a={fichiers:n,sons:await Pt(t,B(e))},N.get(e)!==i)return;re.set(e,a)}const g=It(t.force);if(Ie(e)){de(qe(e),{tampon:a.sons[0],volume:g},me());return}const u=d=>B(e)?0:et(Nt(d),d.sampleRate);he(e,{sons:a.sons.map(d=>({tampon:d,debut:u(d)})),volume:g})}async function Ne(e){const[t,...i]=await Promise.all([Rt(e),...Re(e).map(a=>Ge(a))]),n=i.filter(a=>a!==void 0);We(e,Gt(t??qt(e),n))}async function Ot(e){const t=H.find(i=>jt(i)===e);t||await je(e,await Ge(e));for(const i of H)(i===t||Re(i).some(n=>n===e))&&await Ne(i)}const Vt=1e3;function Ht(){const e=new Map;tt((t,i)=>{if(t==="pendule"?!it(i):B(t)&&i<=0)return;const n=performance.now();n-(e.get(t)??-1/0)<Vt||(e.set(t,n),window.parent.dispatchEvent(new CustomEvent(_t,{detail:t})))})}function Bt(e){if(Ft().then(async t=>{for(const i of t)await je(i.cle,i);if(typeof indexedDB<"u")for(const i of H)await Ne(i)}).catch(t=>console.warn("atelier des sons :",t)),window.parent!==window){Ht(),window.addEventListener(Tt,t=>{Ot(t.detail).catch(i=>console.warn("atelier des sons :",i))}),window.addEventListener(Mt,t=>{Qe(),e(t.detail)});for(const t of["dragover","drop"])window.addEventListener(t,i=>i.preventDefault())}}const $t=60,zt=25;function Yt(e){if(!e.length)return{moy:0,lentes:0};const t=e.reduce((n,a)=>n+a,0)/e.length,i=100*e.filter(n=>n>zt).length/e.length;return{moy:t,lentes:i}}function Xt(e){return`${e.moy.toFixed(1).replace(".",",")} ms · ${Math.round(e.lentes)} % lentes`}function Zt(){const e=[];let t=0;return{noter(i){t&&e.push(i-t),t=i,e.length>$t&&e.shift()},bilan:()=>Yt(e),oublier(){e.length=0,t=0}}}function Kt(e){if(!e.length)return{moy:0,pire:0};let t=0,i=0;for(const n of e)t+=n,n>i&&(i=n);return{moy:t/e.length,pire:i}}const Qt=1e3;function Wt(e,t){const i=a=>a.toFixed(1).replace(".",","),n=a=>a?`${i(a.moy)}/${i(a.pire)}`:"—";return`L ${n(e)} · V ${n(t)}`}function _e(){const e=[],t=i=>{for(;e.length&&i-e[0].t>Qt;)e.shift()};return{noter(i,n){e.push({t:n,ms:i}),t(n)},bilan(i){return t(i),e.length?Kt(e.map(n=>n.ms)):null},oublier(){e.length=0}}}const Ue=137,ei=`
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
`;function j(){const e=lt("home");return!!e&&e.style.display!=="none"}function o(){return r.phase==="play"&&!r.apercu&&!j()&&!r.injecting&&!f.active}function F(){return o()&&!ut(r)}function b(){return o()&&!ft(r)}const M=[];function l(e,t){if(e()&&M.length===0){t();return}M.push({pret:e,agir:t}),j()&&Ae()}function K(e){At(e),r.souffle=Math.max(r.souffle,Ue),r.relic={x:r.birdX,y:r.birdY,s:13,bob:0,rot:0}}function c(e,t){r.phase==="over"&&!f.active&&!j()&&ke(),l(e,t)}function ti(){const{actif:e}=w;w.actif=!1,r.lives=1,Q(),w.actif=e}function z(e,t){!f.active&&!r.injecting&&c(b,()=>K("pixele")),M.push({pret:()=>{const i=Be();return!i||!f.active||f.injecting||f.outcome!==null?!1:(t()||e(i),t())},agir:()=>{}})}function _(e){let t=!1;const i=f.ecouter(({signal:n})=>{n!=="manche-gagnee"&&n!=="manche-ratee"||(t=!0,i())});z(e,()=>t)}const ii={vol:()=>c(o,()=>{}),porte:()=>c(o,()=>V("porte")),bombe:()=>c(o,()=>V("bombe")),vie:()=>c(o,Q),coeur:()=>c(o,()=>O()),multiplicateur:()=>c(o,Me),trefle:()=>c(o,Te),loterie:()=>c(b,()=>K("pixele")),trouNoir:()=>c(b,()=>T("tn")),dedale:()=>c(b,()=>T("dl")),bouclier:()=>c(o,()=>{r.wipeGauge=1,Lt()}),ralenti:()=>c(o,()=>{r.slowGauge=1,Ct()}),cassure:()=>c(F,()=>Z()),fin:()=>c(o,ti),defi:()=>z(()=>{},()=>!0),reussir:()=>_(e=>e.reussir()),rater:()=>_(e=>e.passer()),passer:()=>_(St),ecouler:()=>z(Fe,()=>f.ecoule),automne:()=>E("automne"),hiver:()=>E("hiver"),printemps:()=>E("printemps"),ete:()=>E("ete")};function ni(e){k(),yt(),M.length=0,ii[e]()}function ri(){r.souffle=Math.max(r.souffle,Ue);const e=Math.min(r.width-30,r.birdX+r.width*.45);r.relic={x:e,y:r.birdY,s:13,bob:0,rot:0,rare:!0}}const G=5;function ai(){r.gcA=r.flightFrames+G*C}let S=1/0;function oi(){S=r.flightFrames+G*C,r.gcA=S+G*C}function si(){if(S!==1/0){if(r.gcA!==S+G*C){S=1/0;return}r.flightFrames<S||!F()||(S=1/0,Z(),D("tube"))}}function Je(){Z(),$()}const li=5;function Oe(){r.gcPhase!=="tube"&&r.gcPhase!=="choix"||(r.gcChrono=Math.max(r.gcChrono,Ut-Math.round(li/ot)))}function ui(){Je(),Oe()}function T(e,t=null){e==="dl"&&(Pe(t),Y=t!==null),r.tnTimer=e==="tn"?1:1/0,r.dlTimer=e==="dl"?1:1/0,r.svTimer=e==="sv"?1:1/0,r.gcA=1/0}let Y=!1;function Q(){r.invulnTimer=0,wt()}function ci(){r.lives=Math.max(r.lives,ct),ye()}function fi(){r.lives=0,ye(),dt.onDeath()}function ae(e){const t=r.dlLab;if(!(r.dlPhase!=="jeu"||!t))if(e){const[i,n]=vt(t,t.sortie);r.birdX=i,r.birdY=n}else r.dlChrono=0}const Ve="zephyr:essai";function pi(){const e={immortel:!1,fausseFin:!1,heure:null,allure:1,graine:null,charge:1,echosCiel:rt.echos,toutJuste:!0,effetsSphere:{...ee}};try{const t=JSON.parse(localStorage.getItem(Ve)??"{}");typeof t.immortel=="boolean"&&(e.immortel=t.immortel),typeof t.fausseFin=="boolean"&&(e.fausseFin=t.fausseFin),(t.heure==="midi"||t.heure==="minuit")&&(e.heure=t.heure),typeof t.allure=="number"&&He.includes(t.allure)&&(e.allure=t.allure),typeof t.graine=="number"&&(e.graine=t.graine);const i=t.charge;typeof i=="number"&&Ee.includes(i)&&(e.charge=i),typeof t.echosCiel=="boolean"&&(e.echosCiel=t.echosCiel),typeof t.toutJuste=="boolean"&&(e.toutJuste=t.toutJuste);const n=t.effetsSphere;if(n&&typeof n=="object")for(const a of Object.keys(ee)){const g=n[a];typeof g=="boolean"&&(e.effetsSphere[a]=g)}}catch{}return e}let s;function x(){try{localStorage.setItem(Ve,JSON.stringify(s))}catch{}}function di(e){w.actif=e,s.immortel=e,x()}function mi(e){R.actif=e,s.fausseFin=e,x()}function I(e){ht(e==="midi"?W.midi:e==="minuit"?W.minuit:null),s.heure=e,x()}function E(e){st(e)}const He=[1,.5,.25];function hi(e){Se(e),s.allure=e,x()}function oe(){return 1+Math.floor(Math.random()*99999)}function gi(e){ge(e),s.charge=we(),x()}function se(e){be(e),s.echosCiel=e,x()}function le(e){ve(e),s.toutJuste=e,x()}function bi(e){xe({[e]:!J()[e]}),s.effetsSphere={...J()},x()}const vi=[["onde","Onde"],["traine","Traîne"],["tour","Tour"],["surLeVol","Sur le vol"],["desLaMontee","Dès la montée"]];function ue(e){Ce(e),s.graine=e,x()}function ce(){f.active||(j()?Ae():ke())}const xi=[["Flottant","flottant"],["Retour","retour"],["Mur","couloir"],["Fente qui recule","fenteRecule"],["Fente qui fonce","fenteFonce"],["Porte","porte"],["Série","serie"],["Bombe","bombe"],["Gigogne","gigogne"],["À flèche","fleche"],["Muette","muette"],["Carrée","carree"],["Carrée gigogne","carreeGigogne"],["Carrée muette","carreeMuette"]];function U(e){r.flightFrames=Math.max(r.flightFrames,Math.round(e))}let y=!1;function Ei(){Le()&&(y=!0)}function Be(){return bt.find(e=>e.key===f.game)??null}const wi=[["Rectangle","rectangle"],["Galet grille","grille"],["Galet Voronoï","voronoi"],["Rond","rond"]];function yi(){const e=[],t=f.active;if(t){const n=Be(),a=[{libelle:"Gagner la manche",agir:()=>n?.reussir()},{libelle:"Rater la manche",agir:()=>n?.passer()}];n?.sansChrono||a.push({libelle:"Temps écoulé",agir:Fe}),a.push({libelle:"Arrêter le défi",agir:xt}),e.push({titre:`Défi : ${f.game?te[f.game]:""}`,choix:a})}!t&&r.dlPhase!=="none"&&e.push({titre:"Dédale en cours",choix:[{libelle:"Sortie",agir:()=>ae(!0)},{libelle:"Perdu",agir:()=>ae(!1)}],note:r.dlPhase==="jeu"?void 0:"Agit quand la bille roule."}),!t&&r.gcPhase!=="none"&&e.push({titre:"Grande cassure en cours",choix:[{libelle:"Effondrement",agir:()=>D("effondrement")},{libelle:"Entrée",agir:()=>D("entree")},{libelle:"Tube",agir:()=>D("tube")},{libelle:"Fin du tube",agir:()=>$()},{libelle:"Fin du tube, 5 s",agir:()=>{$(),Oe()}},{libelle:"Bout du tube",agir:()=>D("choix")},{libelle:"Retour au vol",agir:()=>D("retour")}],note:`Phase : ${r.gcPhase}.`});const i=[{libelle:"Immortel",agir:()=>di(!w.actif),allume:w.actif}];if(t||i.push({libelle:"Perdre une vie",agir:()=>l(o,Q)},{libelle:"Vies au plein",agir:()=>l(o,ci)},{libelle:"Cœur rare",agir:()=>l(o,()=>O(!0))},{libelle:"Fin de partie",agir:()=>l(o,fi)},{libelle:"Fausse fin",agir:()=>mi(!R.actif),allume:R.actif}),e.push({titre:"Survie",choix:i,note:"Immortel : les cœurs se perdent, jamais le dernier. Fausse fin : à chaque mort, la carte montre un vol tiré au hasard (temps, score, défis réussis, record) ; rien de réel ne change."}),t||(e.push({titre:"Pouvoirs",choix:[{libelle:"Ralenti plein",agir:()=>l(o,()=>r.slowGauge=1)},{libelle:"Bouclier plein",agir:()=>l(o,()=>r.wipeGauge=1)}],note:"La jauge se remplit : le pouvoir est prêt, à lancer comme en jeu."}),e.push({titre:"Mini-jeux",choix:[...pt.map(n=>({libelle:te[n],agir:()=>l(b,()=>K(n))})),{libelle:"Loterie rare",agir:()=>l(b,ri)}],note:"« Loterie rare » : une relique rare devant l’oiseau ; prise, on choisit le mini-jeu."}),e.push({titre:"Grands événements",choix:[{libelle:"Trou noir",agir:()=>l(b,()=>T("tn"))},{libelle:"Dédale",agir:()=>l(b,()=>T("dl"))},{libelle:"Salve",agir:()=>l(b,()=>T("sv"))},{libelle:"Grande cassure",agir:()=>l(F,ai)},{libelle:"Tube dans 5 s",agir:()=>l(F,oi)},{libelle:"Fin du tube",agir:()=>l(F,Je)},{libelle:"Fin du tube, 5 s",agir:()=>l(F,ui)}],note:"La grande cassure a son heure, à 6 min de vol libre, une fois par vol ; ce menu la lance aussi, 5 s de vol après (et la consomme). « Tube dans 5 s » : 5 s de vol, puis droit dans le tube. « Fin du tube, 5 s » : le chronomètre à 5 s, le vol se perd au temps (sans l’immortel)."}),e.push({titre:"Dédale, forme imposée",choix:wi.map(([n,a])=>({libelle:n,agir:()=>l(b,()=>T("dl",a))}))})),!t){e.push({titre:"Faire naître",choix:[...xi.map(([u,d])=>({libelle:u,agir:()=>l(o,()=>V(d))})),{libelle:"Relique",agir:()=>l(o,Te)},{libelle:"Braise",agir:()=>l(o,Me)},{libelle:"Cœur",agir:()=>l(o,()=>O())}],note:"Au bord droit. Une fente que ses règles écartent reste un mur entier."});const n=Math.floor(r.flightFrames/C);e.push({titre:`Temps du vol : ${n} s`,choix:[{libelle:"Aller à 1 min",agir:()=>l(o,()=>U(60*C))},{libelle:"Aller à 2 min",agir:()=>l(o,()=>U(120*C))},{libelle:"Tout arrivé",agir:()=>l(o,()=>U(mt))}],note:"Le temps ne fait qu’avancer : obstacles et allure de cette heure-là."}),e.push({titre:"Observation",choix:[...He.map(u=>({libelle:`Allure ×${String(u).replace(".",",")}`,agir:()=>hi(u),allume:s.allure===u})),{libelle:"Image par image",agir:()=>l(o,Ei)}],note:"Image par image : touche l’étiquette pour avancer, appui long pour le menu."}),e.push({titre:"Charge de la grande cassure",choix:Ee.map(u=>({libelle:`Charge ×${String(u).replace(".",",")}`,agir:()=>gi(u),allume:we()===u})),note:"Multiplie ses facteurs de densité (pièces en route) : la marge qui reste, au téléphone, sous le compteur."}),e.push({titre:"Échos du ciel",choix:[{libelle:"Avec échos",agir:()=>se(!0),allume:ie()},{libelle:"Sans échos",agir:()=>se(!1),allume:!ie()}],note:"Les traînes pâles des miettes du ciel : sans elles, environ 2,7 fois moins de polygones au plus chargé."}),e.push({titre:"Tracé choisi au bout du tube",choix:[{libelle:"Toujours juste",agir:()=>le(!0),allume:ne()},{libelle:"Comme en jeu",agir:()=>le(!1),allume:!ne()}],note:"Toujours juste : le tracé validé compte pour le vrai, et le vol reprend à chaque fois."}),e.push({titre:"Effets de la sphère",choix:vi.map(([u,d])=>({libelle:d,agir:()=>bi(u),allume:J()[u]})),note:"Chacun s’allume ou s’éteint. « Sur le vol » : l’onde et la traîne aussi sur les obstacles. « Dès la montée » : l’onde, sinon à l’effondrement seulement."});const a=s.graine,g=[{libelle:"Graine fixe",agir:()=>ue(a===null?oe():null),allume:a!==null}];a!==null&&g.push({libelle:"Rejouer ce vol",agir:ce},{libelle:"Autre graine",agir:()=>{ue(oe()),ce()}}),e.push({titre:a===null?"Rejouer un vol":`Rejouer un vol : graine ${a}`,choix:g,note:a===null?"Graine fixe : chaque vol part du même hasard, dès le prochain.":"Mêmes obstacles et événements ; tes gestes font diverger le vol."})}return window.parent===window&&e.push({titre:"Sons",choix:[{libelle:"Atelier des sons",agir:()=>location.assign("./atelier-sons.html")}],note:"Pour essayer tes sons à la place de ceux du jeu."}),e.push({titre:"Ambiance",choix:[{libelle:"Jour",agir:()=>I("midi"),allume:s.heure==="midi"},{libelle:"Nuit",agir:()=>I("minuit"),allume:s.heure==="minuit"},{libelle:"Heure réelle",agir:()=>I(null),allume:s.heure===null}],note:"En automne, la nuit fonce le ciel et la pluie forcit."}),e.push({titre:"Saison",choix:[{libelle:"Automne",agir:()=>E("automne"),allume:P.visee==="automne"},{libelle:"Hiver",agir:()=>E("hiver"),allume:P.visee==="hiver"},{libelle:"Printemps",agir:()=>E("printemps"),allume:P.visee==="printemps"},{libelle:"Été",agir:()=>E("ete"),allume:P.visee==="ete"}],note:"L’hiver est toujours un soir, le printemps un matin, l’été une fin d’après-midi, sauf si « Jour » ou « Nuit » est choisi."}),e}function $e(e){for(const t of["touchstart","touchend","mousedown","mouseup","pointerdown","pointerup"])e.addEventListener(t,i=>i.stopPropagation(),{passive:!0})}let p,m,h,v=!1,q=!1,A;const fe=Zt(),ze=_e(),Ye=_e();let Si=0;function Ci(e){fe.noter(e),++Si%30===0&&(A.textContent=`${Xt(fe.bilan())} · ${Wt(ze.bilan(e),Ye.bilan(e))}`)}function L(){p.textContent=y?"+1 image":w.actif?"Essai ∞":"Essai",p.classList.toggle("ouvert",v)}function Xe(){at(h);for(const e of yi()){const t=document.createElement("h3");t.textContent=e.titre;const i=document.createElement("div");i.className="rang";for(const n of e.choix){const a=document.createElement("button");a.type="button",a.textContent=n.libelle,n.allume&&a.classList.add("allume"),a.addEventListener("click",g=>{if(g.stopPropagation(),n.allume!==void 0){const u=h.scrollTop;n.agir(),Xe(),h.scrollTop=u,L();return}k(),n.agir(),L()}),i.append(a)}if(h.append(t,i),e.note){const n=document.createElement("p");n.className="note",n.textContent=e.note,h.append(n)}}}function Ze(){v||(v=!0,y?(y=!1,q=r.phase==="paused"):q=Le(),De(!0),Xe(),h.scrollTop=0,m.hidden=!1,X(),L())}function Li(e,t){return Math.max(120,Math.floor(e-t-Di))}const Di=8;function X(){if(m.hidden)return;const e=window.visualViewport,t=(e?.height??window.innerHeight)+(e?.offsetTop??0);h.style.maxHeight=`${Li(t,h.getBoundingClientRect().top)}px`}function k(){v&&(v=!1,m.hidden=!0,De(!1),q&&gt(),q=!1,L())}const Ai=450;function pe(){v?k():y?(Dt()||(y=!1),L()):Ze()}function Fi(){$e(p);let e=0,t=!1;const i=()=>{e&&window.clearTimeout(e),e=0};p.addEventListener("pointerdown",n=>{try{p.setPointerCapture(n.pointerId)}catch{}i(),t=!1,e=window.setTimeout(()=>{e=0,t=!0,Ze()},Ai)}),p.addEventListener("pointerup",n=>{i();const a=t;t=!1,!(a||n.button!==0)&&pe()}),p.addEventListener("pointercancel",i),p.addEventListener("click",n=>{n.stopPropagation(),n.detail===0&&pe()})}function Ri(){matchMedia("(display-mode: standalone)").matches||navigator.standalone,nt();const e=document.createElement("style");e.textContent=ei,document.head.append(e),p=document.createElement("button"),p.type="button",p.className="essai-etiquette",Fi(),m=document.createElement("div"),m.className="essai-fond",m.hidden=!0,$e(m),m.addEventListener("click",i=>{i.stopPropagation(),i.target===m&&k()}),h=document.createElement("div"),h.className="essai-menu",m.append(h),window.visualViewport?.addEventListener("resize",X),window.addEventListener("resize",X),A=document.createElement("div"),A.className="essai-compteur",A.setAttribute("aria-hidden","true"),document.body.append(m,p,A),Bt(ni),s=pi(),w.actif=s.immortel,R.actif=s.fausseFin,s.heure!==null&&I(s.heure),Se(s.allure),Ce(s.graine),ge(s.charge),be(s.echosCiel),ve(s.toutJuste),xe(s.effetsSphere),Et((i,n)=>(i==="lavis"?ze:Ye).noter(n,performance.now())),L();const t=i=>{for(Ci(i);!v&&M[0]?.pret();)M.shift()?.agir();v||si(),y&&r.phase!=="paused"&&(y=!1,L()),Y&&r.dlPhase!=="none"&&r.dlPhase!=="calme"&&(Pe(null),Y=!1);const n=r.injecting&&!f.active||f.injecting;p.classList.toggle("cache",n),A.classList.toggle("cache",n||v),n&&k(),requestAnimationFrame(t)};requestAnimationFrame(t)}export{Li as hauteurMenu,Ri as installEssai,si as veillerTube};
