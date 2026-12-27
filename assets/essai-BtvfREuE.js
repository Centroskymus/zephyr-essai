import{r as Ye,e as de,c as me,a as he,d as Xe,b as Ze,f as Ke,g as Qe,h as ge,s as be,p as ve,i as xe,j as Ee,k as we,w as r,S as C,E as Q,C as We,l as ye,m as et,n as w,o as f,q as Se,t as Ce,u as tt,G as it,N as W,v as Le,x as ee,y as te,z as U,A as P,B as nt,D as rt,P as at,F as Ae,H as ot,I as Fe,J as st,K as V,L as I,M as $,O as De,Q as Te,R as lt,T as ut,U as ct,V as ft,W as Me,X as pt,Y as dt,Z as ke,_ as mt,$ as ht,a0 as gt,a1 as bt,a2 as ie,a3 as vt,a4 as xt,a5 as Et,a6 as Pe}from"./index-Dz72M1Tz.js";import{c as wt,m as yt}from"./catalogue-DWxIzpxj.js";import{l as St,C as Ct,p as Lt,c as At,g as Ft,q as Dt,f as J,i as Tt,b as Re,v as Mt,E as kt}from"./reserve-BFjb3Bdt.js";import{s as A,a as H,P as Pt,l as X}from"./index-DPn-E6D5.js";const Ie=e=>e.replace("fond-",""),ne=new Map,N=new Map;function Rt(e){Re(e)?de(Ie(e),null,me()):he(e,null)}async function re(e,t){const n=(N.get(e)??0)+1;if(N.set(e,n),!t?.actif){Rt(e);return}const i=JSON.stringify(t.fichiers.map(d=>[d.id,Ft(d).map(ze=>ze.a)]));let a=ne.get(e);if(a?.fichiers!==i){if(a={fichiers:i,sons:await Dt(t,J(e))},N.get(e)!==n)return;ne.set(e,a)}const g=Tt(t.force);if(Re(e)){de(Ie(e),{tampon:a.sons[0],volume:g},me());return}const u=d=>J(e)?0:Xe(Mt(d),d.sampleRate);he(e,{sons:a.sons.map(d=>({tampon:d,debut:u(d)})),volume:g})}const It=1e3;function qt(){const e=new Map;Ze((t,n)=>{if(t==="pendule"?!Ke(n):J(t)&&n<=0)return;const i=performance.now();i-(e.get(t)??-1/0)<It||(e.set(t,i),window.parent.dispatchEvent(new CustomEvent(kt,{detail:t})))})}function Gt(e){if(St().then(async t=>{for(const n of t)await re(n.cle,n)}).catch(t=>console.warn("atelier des sons :",t)),window.parent!==window){qt(),window.addEventListener(Ct,t=>{const n=t.detail;Lt(n).then(i=>re(n,i)).catch(i=>console.warn("atelier des sons :",i))}),window.addEventListener(At,t=>{Ye(),e(t.detail)});for(const t of["dragover","drop"])window.addEventListener(t,n=>n.preventDefault())}}const jt=60,Nt=25;function _t(e){if(!e.length)return{moy:0,lentes:0};const t=e.reduce((i,a)=>i+a,0)/e.length,n=100*e.filter(i=>i>Nt).length/e.length;return{moy:t,lentes:n}}function Ot(e){return`${e.moy.toFixed(1).replace(".",",")} ms · ${Math.round(e.lentes)} % lentes`}function Ut(){const e=[];let t=0;return{noter(n){t&&e.push(n-t),t=n,e.length>jt&&e.shift()},bilan:()=>_t(e),oublier(){e.length=0,t=0}}}function Vt(e){if(!e.length)return{moy:0,pire:0};let t=0,n=0;for(const i of e)t+=i,i>n&&(n=i);return{moy:t/e.length,pire:n}}const $t=1e3;function Jt(e,t){const n=a=>a.toFixed(1).replace(".",","),i=a=>a?`${n(a.moy)}/${n(a.pire)}`:"—";return`L ${i(e)} · V ${i(t)}`}function qe(){const e=[],t=n=>{for(;e.length&&n-e[0].t>$t;)e.shift()};return{noter(n,i){e.push({t:i,ms:n}),t(i)},bilan(n){return t(n),e.length?Vt(e.map(i=>i.ms)):null},oublier(){e.length=0}}}const Ge=137,Ht=`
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
`;function j(){const e=yt("home");return!!e&&e.style.display!=="none"}function o(){return r.phase==="play"&&!r.apercu&&!j()&&!r.injecting&&!f.active}function D(){return o()&&!ut(r)}function b(){return o()&&!dt(r)}const M=[];function l(e,t){if(e()&&M.length===0){t();return}M.push({pret:e,agir:t}),j()&&Ae()}function Z(e){Et(e),r.souffle=Math.max(r.souffle,Ge),r.relic={x:r.birdX,y:r.birdY,s:13,bob:0,rot:0}}function c(e,t){r.phase==="over"&&!f.active&&!j()&&ke(),l(e,t)}function Bt(){const{actif:e}=w;w.actif=!1,r.lives=1,K(),w.actif=e}function B(e,t){!f.active&&!r.injecting&&c(b,()=>Z("pixele")),M.push({pret:()=>{const n=Ue();return!n||!f.active||f.injecting||f.outcome!==null?!1:(t()||e(n),t())},agir:()=>{}})}function _(e){let t=!1;const n=f.ecouter(({signal:i})=>{i!=="manche-gagnee"&&i!=="manche-ratee"||(t=!0,n())});B(e,()=>t)}const zt={vol:()=>c(o,()=>{}),porte:()=>c(o,()=>$("porte")),bombe:()=>c(o,()=>$("bombe")),vie:()=>c(o,K),coeur:()=>c(o,()=>V()),multiplicateur:()=>c(o,Te),trefle:()=>c(o,De),loterie:()=>c(b,()=>Z("pixele")),trouNoir:()=>c(b,()=>T("tn")),dedale:()=>c(b,()=>T("dl")),bouclier:()=>c(o,()=>{r.wipeGauge=1,bt()}),ralenti:()=>c(o,()=>{r.slowGauge=1,gt()}),cassure:()=>c(D,()=>X()),fin:()=>c(o,Bt),defi:()=>B(()=>{},()=>!0),reussir:()=>_(e=>e.reussir()),rater:()=>_(e=>e.passer()),passer:()=>_(ht),ecouler:()=>B(Fe,()=>f.ecoule),automne:()=>E("automne"),hiver:()=>E("hiver"),printemps:()=>E("printemps"),ete:()=>E("ete")};function Yt(e){k(),mt(),M.length=0,zt[e]()}function Xt(){r.souffle=Math.max(r.souffle,Ge);const e=Math.min(r.width-30,r.birdX+r.width*.45);r.relic={x:e,y:r.birdY,s:13,bob:0,rot:0,rare:!0}}const q=5;function Zt(){r.gcA=r.flightFrames+q*C}let S=1/0;function Kt(){S=r.flightFrames+q*C,r.gcA=S+q*C}function Qt(){if(S!==1/0){if(r.gcA!==S+q*C){S=1/0;return}r.flightFrames<S||!D()||(S=1/0,X(),A("tube"))}}function je(){X(),H()}const Wt=5;function Ne(){r.gcPhase!=="tube"&&r.gcPhase!=="choix"||(r.gcChrono=Math.max(r.gcChrono,Pt-Math.round(Wt/at)))}function ei(){je(),Ne()}function T(e,t=null){e==="dl"&&(Pe(t),z=t!==null),r.tnTimer=e==="tn"?1:1/0,r.dlTimer=e==="dl"?1:1/0,r.svTimer=e==="sv"?1:1/0,r.gcA=1/0}let z=!1;function K(){r.invulnTimer=0,ct()}function ti(){r.lives=Math.max(r.lives,ft),Me()}function ii(){r.lives=0,Me(),pt.onDeath()}function ae(e){const t=r.dlLab;if(!(r.dlPhase!=="jeu"||!t))if(e){const[n,i]=rt(t,t.sortie);r.birdX=n,r.birdY=i}else r.dlChrono=0}const _e="zephyr:essai";function ni(){const e={immortel:!1,fausseFin:!1,heure:null,allure:1,graine:null,charge:1,echosCiel:We.echos,toutJuste:!0,effetsSphere:{...Q}};try{const t=JSON.parse(localStorage.getItem(_e)??"{}");typeof t.immortel=="boolean"&&(e.immortel=t.immortel),typeof t.fausseFin=="boolean"&&(e.fausseFin=t.fausseFin),(t.heure==="midi"||t.heure==="minuit")&&(e.heure=t.heure),typeof t.allure=="number"&&Oe.includes(t.allure)&&(e.allure=t.allure),typeof t.graine=="number"&&(e.graine=t.graine);const n=t.charge;typeof n=="number"&&ye.includes(n)&&(e.charge=n),typeof t.echosCiel=="boolean"&&(e.echosCiel=t.echosCiel),typeof t.toutJuste=="boolean"&&(e.toutJuste=t.toutJuste);const i=t.effetsSphere;if(i&&typeof i=="object")for(const a of Object.keys(Q)){const g=i[a];typeof g=="boolean"&&(e.effetsSphere[a]=g)}}catch{}return e}let s;function x(){try{localStorage.setItem(_e,JSON.stringify(s))}catch{}}function ri(e){w.actif=e,s.immortel=e,x()}function ai(e){I.actif=e,s.fausseFin=e,x()}function R(e){et(e==="midi"?ie.midi:e==="minuit"?ie.minuit:null),s.heure=e,x()}function E(e){ot(e)}const Oe=[1,.5,.25];function oi(e){ge(e),s.allure=e,x()}function oe(){return 1+Math.floor(Math.random()*99999)}function si(e){ve(e),s.charge=Le(),x()}function se(e){xe(e),s.echosCiel=e,x()}function le(e){Ee(e),s.toutJuste=e,x()}function li(e){we({[e]:!U()[e]}),s.effetsSphere={...U()},x()}const ui=[["onde","Onde"],["traine","Traîne"],["tour","Tour"],["surLeVol","Sur le vol"],["desLaMontee","Dès la montée"]];function ue(e){be(e),s.graine=e,x()}function ce(){f.active||(j()?Ae():ke())}const ci=[["Flottant","flottant"],["Retour","retour"],["Mur","couloir"],["Fente qui recule","fenteRecule"],["Fente qui fonce","fenteFonce"],["Porte","porte"],["Série","serie"],["Bombe","bombe"],["Gigogne","gigogne"],["À flèche","fleche"],["Muette","muette"],["Carrée","carree"],["Carrée gigogne","carreeGigogne"],["Carrée muette","carreeMuette"]];function O(e){r.flightFrames=Math.max(r.flightFrames,Math.round(e))}let y=!1;function fi(){Se()&&(y=!0)}function Ue(){return nt.find(e=>e.key===f.game)??null}const pi=[["Rectangle","rectangle"],["Galet grille","grille"],["Galet Voronoï","voronoi"],["Rond","rond"]];function di(){const e=[],t=f.active;if(t){const i=Ue(),a=[{libelle:"Gagner la manche",agir:()=>i?.reussir()},{libelle:"Rater la manche",agir:()=>i?.passer()}];i?.sansChrono||a.push({libelle:"Temps écoulé",agir:Fe}),a.push({libelle:"Arrêter le défi",agir:st}),e.push({titre:`Défi : ${f.game?W[f.game]:""}`,choix:a})}!t&&r.dlPhase!=="none"&&e.push({titre:"Dédale en cours",choix:[{libelle:"Sortie",agir:()=>ae(!0)},{libelle:"Perdu",agir:()=>ae(!1)}],note:r.dlPhase==="jeu"?void 0:"Agit quand la bille roule."}),!t&&r.gcPhase!=="none"&&e.push({titre:"Grande cassure en cours",choix:[{libelle:"Effondrement",agir:()=>A("effondrement")},{libelle:"Entrée",agir:()=>A("entree")},{libelle:"Tube",agir:()=>A("tube")},{libelle:"Fin du tube",agir:()=>H()},{libelle:"Fin du tube, 5 s",agir:()=>{H(),Ne()}},{libelle:"Bout du tube",agir:()=>A("choix")},{libelle:"Retour au vol",agir:()=>A("retour")}],note:`Phase : ${r.gcPhase}.`});const n=[{libelle:"Immortel",agir:()=>ri(!w.actif),allume:w.actif}];if(t||n.push({libelle:"Perdre une vie",agir:()=>l(o,K)},{libelle:"Vies au plein",agir:()=>l(o,ti)},{libelle:"Cœur rare",agir:()=>l(o,()=>V(!0))},{libelle:"Fin de partie",agir:()=>l(o,ii)},{libelle:"Fausse fin",agir:()=>ai(!I.actif),allume:I.actif}),e.push({titre:"Survie",choix:n,note:"Immortel : les cœurs se perdent, jamais le dernier. Fausse fin : à chaque mort, la carte montre un vol tiré au hasard (temps, score, défis réussis, record) ; rien de réel ne change."}),t||(e.push({titre:"Pouvoirs",choix:[{libelle:"Ralenti plein",agir:()=>l(o,()=>r.slowGauge=1)},{libelle:"Bouclier plein",agir:()=>l(o,()=>r.wipeGauge=1)}],note:"La jauge se remplit : le pouvoir est prêt, à lancer comme en jeu."}),e.push({titre:"Mini-jeux",choix:[...it.map(i=>({libelle:W[i],agir:()=>l(b,()=>Z(i))})),{libelle:"Loterie rare",agir:()=>l(b,Xt)}],note:"« Loterie rare » : une relique rare devant l’oiseau ; prise, on choisit le mini-jeu."}),e.push({titre:"Grands événements",choix:[{libelle:"Trou noir",agir:()=>l(b,()=>T("tn"))},{libelle:"Dédale",agir:()=>l(b,()=>T("dl"))},{libelle:"Salve",agir:()=>l(b,()=>T("sv"))},{libelle:"Grande cassure",agir:()=>l(D,Zt)},{libelle:"Tube dans 5 s",agir:()=>l(D,Kt)},{libelle:"Fin du tube",agir:()=>l(D,je)},{libelle:"Fin du tube, 5 s",agir:()=>l(D,ei)}],note:"La grande cassure a son heure, à 6 min de vol libre, une fois par vol ; ce menu la lance aussi, 5 s de vol après (et la consomme). « Tube dans 5 s » : 5 s de vol, puis droit dans le tube. « Fin du tube, 5 s » : le chronomètre à 5 s, le vol se perd au temps (sans l’immortel)."}),e.push({titre:"Dédale, forme imposée",choix:pi.map(([i,a])=>({libelle:i,agir:()=>l(b,()=>T("dl",a))}))})),!t){e.push({titre:"Faire naître",choix:[...ci.map(([u,d])=>({libelle:u,agir:()=>l(o,()=>$(d))})),{libelle:"Relique",agir:()=>l(o,De)},{libelle:"Braise",agir:()=>l(o,Te)},{libelle:"Cœur",agir:()=>l(o,()=>V())}],note:"Au bord droit. Une fente que ses règles écartent reste un mur entier."});const i=Math.floor(r.flightFrames/C);e.push({titre:`Temps du vol : ${i} s`,choix:[{libelle:"Aller à 1 min",agir:()=>l(o,()=>O(60*C))},{libelle:"Aller à 2 min",agir:()=>l(o,()=>O(120*C))},{libelle:"Tout arrivé",agir:()=>l(o,()=>O(vt))}],note:"Le temps ne fait qu’avancer : obstacles et allure de cette heure-là."}),e.push({titre:"Observation",choix:[...Oe.map(u=>({libelle:`Allure ×${String(u).replace(".",",")}`,agir:()=>oi(u),allume:s.allure===u})),{libelle:"Image par image",agir:()=>l(o,fi)}],note:"Image par image : touche l’étiquette pour avancer, appui long pour le menu."}),e.push({titre:"Charge de la grande cassure",choix:ye.map(u=>({libelle:`Charge ×${String(u).replace(".",",")}`,agir:()=>si(u),allume:Le()===u})),note:"Multiplie ses facteurs de densité (pièces en route) : la marge qui reste, au téléphone, sous le compteur."}),e.push({titre:"Échos du ciel",choix:[{libelle:"Avec échos",agir:()=>se(!0),allume:ee()},{libelle:"Sans échos",agir:()=>se(!1),allume:!ee()}],note:"Les traînes pâles des miettes du ciel : sans elles, environ 2,7 fois moins de polygones au plus chargé."}),e.push({titre:"Tracé choisi au bout du tube",choix:[{libelle:"Toujours juste",agir:()=>le(!0),allume:te()},{libelle:"Comme en jeu",agir:()=>le(!1),allume:!te()}],note:"Toujours juste : le tracé validé compte pour le vrai, et le vol reprend à chaque fois."}),e.push({titre:"Effets de la sphère",choix:ui.map(([u,d])=>({libelle:d,agir:()=>li(u),allume:U()[u]})),note:"Chacun s’allume ou s’éteint. « Sur le vol » : l’onde et la traîne aussi sur les obstacles. « Dès la montée » : l’onde, sinon à l’effondrement seulement."});const a=s.graine,g=[{libelle:"Graine fixe",agir:()=>ue(a===null?oe():null),allume:a!==null}];a!==null&&g.push({libelle:"Rejouer ce vol",agir:ce},{libelle:"Autre graine",agir:()=>{ue(oe()),ce()}}),e.push({titre:a===null?"Rejouer un vol":`Rejouer un vol : graine ${a}`,choix:g,note:a===null?"Graine fixe : chaque vol part du même hasard, dès le prochain.":"Mêmes obstacles et événements ; tes gestes font diverger le vol."})}return window.parent===window&&e.push({titre:"Sons",choix:[{libelle:"Atelier des sons",agir:()=>location.assign("./atelier-sons.html")}],note:"Pour essayer tes sons à la place de ceux du jeu."}),e.push({titre:"Ambiance",choix:[{libelle:"Jour",agir:()=>R("midi"),allume:s.heure==="midi"},{libelle:"Nuit",agir:()=>R("minuit"),allume:s.heure==="minuit"},{libelle:"Heure réelle",agir:()=>R(null),allume:s.heure===null}],note:"En automne, la nuit fonce le ciel et la pluie forcit."}),e.push({titre:"Saison",choix:[{libelle:"Automne",agir:()=>E("automne"),allume:P.visee==="automne"},{libelle:"Hiver",agir:()=>E("hiver"),allume:P.visee==="hiver"},{libelle:"Printemps",agir:()=>E("printemps"),allume:P.visee==="printemps"},{libelle:"Été",agir:()=>E("ete"),allume:P.visee==="ete"}],note:"L’hiver est toujours un soir, le printemps un matin, l’été une fin d’après-midi, sauf si « Jour » ou « Nuit » est choisi."}),e}function Ve(e){for(const t of["touchstart","touchend","mousedown","mouseup","pointerdown","pointerup"])e.addEventListener(t,n=>n.stopPropagation(),{passive:!0})}let p,m,h,v=!1,G=!1,F;const fe=Ut(),$e=qe(),Je=qe();let mi=0;function hi(e){fe.noter(e),++mi%30===0&&(F.textContent=`${Ot(fe.bilan())} · ${Jt($e.bilan(e),Je.bilan(e))}`)}function L(){p.textContent=y?"+1 image":w.actif?"Essai ∞":"Essai",p.classList.toggle("ouvert",v)}function He(){wt(h);for(const e of di()){const t=document.createElement("h3");t.textContent=e.titre;const n=document.createElement("div");n.className="rang";for(const i of e.choix){const a=document.createElement("button");a.type="button",a.textContent=i.libelle,i.allume&&a.classList.add("allume"),a.addEventListener("click",g=>{if(g.stopPropagation(),i.allume!==void 0){const u=h.scrollTop;i.agir(),He(),h.scrollTop=u,L();return}k(),i.agir(),L()}),n.append(a)}if(h.append(t,n),e.note){const i=document.createElement("p");i.className="note",i.textContent=e.note,h.append(i)}}}function Be(){v||(v=!0,y?(y=!1,G=r.phase==="paused"):G=Se(),Ce(!0),He(),h.scrollTop=0,m.hidden=!1,Y(),L())}function gi(e,t){return Math.max(120,Math.floor(e-t-bi))}const bi=8;function Y(){if(m.hidden)return;const e=window.visualViewport,t=(e?.height??window.innerHeight)+(e?.offsetTop??0);h.style.maxHeight=`${gi(t,h.getBoundingClientRect().top)}px`}function k(){v&&(v=!1,m.hidden=!0,Ce(!1),G&&tt(),G=!1,L())}const vi=450;function pe(){v?k():y?(xt()||(y=!1),L()):Be()}function xi(){Ve(p);let e=0,t=!1;const n=()=>{e&&window.clearTimeout(e),e=0};p.addEventListener("pointerdown",i=>{try{p.setPointerCapture(i.pointerId)}catch{}n(),t=!1,e=window.setTimeout(()=>{e=0,t=!0,Be()},vi)}),p.addEventListener("pointerup",i=>{n();const a=t;t=!1,!(a||i.button!==0)&&pe()}),p.addEventListener("pointercancel",n),p.addEventListener("click",i=>{i.stopPropagation(),i.detail===0&&pe()})}function Ci(){matchMedia("(display-mode: standalone)").matches||navigator.standalone,Qe();const e=document.createElement("style");e.textContent=Ht,document.head.append(e),p=document.createElement("button"),p.type="button",p.className="essai-etiquette",xi(),m=document.createElement("div"),m.className="essai-fond",m.hidden=!0,Ve(m),m.addEventListener("click",n=>{n.stopPropagation(),n.target===m&&k()}),h=document.createElement("div"),h.className="essai-menu",m.append(h),window.visualViewport?.addEventListener("resize",Y),window.addEventListener("resize",Y),F=document.createElement("div"),F.className="essai-compteur",F.setAttribute("aria-hidden","true"),document.body.append(m,p,F),Gt(Yt),s=ni(),w.actif=s.immortel,I.actif=s.fausseFin,s.heure!==null&&R(s.heure),ge(s.allure),be(s.graine),ve(s.charge),xe(s.echosCiel),Ee(s.toutJuste),we(s.effetsSphere),lt((n,i)=>(n==="lavis"?$e:Je).noter(i,performance.now())),L();const t=n=>{for(hi(n);!v&&M[0]?.pret();)M.shift()?.agir();v||Qt(),y&&r.phase!=="paused"&&(y=!1,L()),z&&r.dlPhase!=="none"&&r.dlPhase!=="calme"&&(Pe(null),z=!1);const i=r.injecting&&!f.active||f.injecting;p.classList.toggle("cache",i),F.classList.toggle("cache",i||v),i&&k(),requestAnimationFrame(t)};requestAnimationFrame(t)}export{gi as hauteurMenu,Ci as installEssai,Qt as veillerTube};
