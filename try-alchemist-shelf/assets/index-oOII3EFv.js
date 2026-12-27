var We=Object.defineProperty;var Je=(e,o,t)=>o in e?We(e,o,{enumerable:!0,configurable:!0,writable:!0,value:t}):e[o]=t;var fe=(e,o,t)=>Je(e,typeof o!="symbol"?o+"":o,t);(function(){const o=document.createElement("link").relList;if(o&&o.supports&&o.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))s(n);new MutationObserver(n=>{for(const i of n)if(i.type==="childList")for(const a of i.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&s(a)}).observe(document,{childList:!0,subtree:!0});function t(n){const i={};return n.integrity&&(i.integrity=n.integrity),n.referrerPolicy&&(i.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?i.credentials="include":n.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function s(n){if(n.ep)return;n.ep=!0;const i=t(n);fetch(n.href,i)}})();const Ee=[523.25,587.33,659.25,783.99,880,1046.5,1174.66,1318.51,1567.98,1760];class Xe{constructor(){fe(this,"ctx",null);fe(this,"noiseBuf",null);fe(this,"isMuted",!1)}unlock(){try{if(!this.ctx){const o=window.AudioContext||window.webkitAudioContext;this.ctx=new o}if(this.ctx.state==="suspended"&&this.ctx.resume(),!this.noiseBuf&&this.ctx){const o=Math.floor(this.ctx.sampleRate*.4),t=this.ctx.createBuffer(1,o,this.ctx.sampleRate),s=t.getChannelData(0);for(let n=0;n<o;n++)s[n]=Math.random()*2-1;this.noiseBuf=t}}catch{}}toggleMute(){return this.isMuted=!this.isMuted,this.isMuted}getCtx(){return this.isMuted||(this.ctx||this.unlock(),!this.ctx||this.ctx.state==="suspended")?null:this.ctx}tone(o,t,s,n,i=0,a){const l=this.getCtx();if(!l)return;const c=l.currentTime+i,r=l.createOscillator(),f=l.createGain();r.type=s,r.frequency.setValueAtTime(o,c),a&&r.frequency.exponentialRampToValueAtTime(Math.max(20,a),c+t),f.gain.setValueAtTime(1e-4,c),f.gain.linearRampToValueAtTime(n,c+.01),f.gain.exponentialRampToValueAtTime(1e-4,c+t),r.connect(f),f.connect(l.destination),r.start(c),r.stop(c+t+.025)}noiseBurst(o,t,s,n,i=0){const a=this.getCtx();if(!a||!this.noiseBuf)return;const l=a.currentTime+i,c=a.createBufferSource();c.buffer=this.noiseBuf;const r=a.createBiquadFilter();r.type="bandpass",r.frequency.setValueAtTime(o,l),r.Q.setValueAtTime(t,l);const f=a.createGain();f.gain.setValueAtTime(1e-4,l),f.gain.linearRampToValueAtTime(n,l+.008),f.gain.exponentialRampToValueAtTime(1e-4,l+s),c.connect(r),r.connect(f),f.connect(a.destination),c.start(l),c.stop(l+s+.02)}playPickup(){this.tone(920,.075,"sine",.09,0,1280),this.tone(1840,.05,"triangle",.035,.01)}playTapToDock(o){var t;if(o>=2){this.tone(880,.11,"sine",.13,0,1175),this.tone(1320,.09,"triangle",.07,.025,1760);try{(t=navigator.vibrate)==null||t.call(navigator,12)}catch{}}else this.tone(660,.085,"sine",.1,0,880),this.tone(1320,.05,"triangle",.04,.012)}playPlace(){this.tone(240,.095,"triangle",.16,0,118),this.tone(1340,.065,"sine",.055,.014,1080),this.noiseBurst(900,2.2,.04,.035,.005)}playSlideForward(){this.noiseBurst(680,1.4,.11,.045,0),this.tone(320,.09,"triangle",.06,.03,510)}playInvalid(){this.tone(180,.12,"sawtooth",.05,0,128)}playClink(){this.tone(2100,.08,"sine",.09,0,2500),this.tone(3150,.06,"triangle",.05,.01)}playMatch(o){var n;const t=Math.min(Ee.length-1,Math.max(0,o-1)),s=Ee[t];this.tone(118,.17,"sine",.22,0,42),this.noiseBurst(3200,1.2,.16,.075,0),this.tone(s,.36,"sine",.15,.01),this.tone(s*1.25,.34,"triangle",.1,.045),this.tone(s*1.5,.42,"sine",.13,.085),this.tone(s*2,.3,"sine",.08,.13),o>=2&&this.tone(s*2.5,.26,"sine",.06,.17);try{(n=navigator.vibrate)==null||n.call(navigator,o>=3?[18,16,26,16,32]:o>=2?[18,18,28]:20)}catch{}}playChainLightning(o=1){var s;const t=360+o*95;this.noiseBurst(4200,.9,.22,.12,0),this.tone(140,.22,"sawtooth",.11,0,48),this.tone(t,.18,"triangle",.13,.02,t*1.9),this.tone(t*1.5,.26,"sine",.12,.06,t*2.4);try{(s=navigator.vibrate)==null||s.call(navigator,[22,18,35])}catch{}}playUnlock(){this.noiseBurst(2600,2.5,.12,.06,0),this.tone(660,.14,"triangle",.1,0,990),this.tone(1320,.24,"sine",.09,.06,1760)}playShuffle(){for(let o=0;o<4;o++)this.tone(420+o*110,.08,"sine",.07,o*.045,620+o*140)}playClimaxFanfare(){[523.25,659.25,783.99,1046.5,1318.51,1567.98].forEach((t,s)=>this.tone(t,.28,"triangle",.1,s*.045)),this.noiseBurst(3800,1.5,.24,.06,.12)}playClear(){var t;[523.25,659.25,783.99,1046.5,1318.51,1567.98].forEach((s,n)=>{this.tone(s,.56,"sine",.13,n*.065),this.tone(s*2,.32,"triangle",.04,n*.065+.02)});try{(t=navigator.vibrate)==null||t.call(navigator,[25,25,45,20,55])}catch{}}}const I=new Xe;function Ge(e){return[e[0]?{...e[0]}:null,e[1]?{...e[1]}:null,e[2]?{...e[2]}:null]}function Fe(e){return{id:e.id,front:Ge(e.front),backLayers:e.backLayers.map(Ge),chainLocks:e.chainLocks,mysteryBack:e.mysteryBack}}function be(e){return{...e,shelves:e.shelves.map(Fe),dock:e.dock.map(o=>({...o})),history:[]}}function Ye(e){return{shelves:e.shelves.map(Fe),dock:e.dock.map(o=>({...o})),dockCapacity:e.dockCapacity,moves:e.moves,matchesCleared:e.matchesCleared,combo:e.combo,maxCombo:e.maxCombo,feverCharge:e.feverCharge,lastMatchAtMove:e.lastMatchAtMove,score:e.score,maxDockUsed:e.maxDockUsed,status:e.status}}function Ce(e){return e[0]===null&&e[1]===null&&e[2]===null}function ye(e,o,t){if(e.status!=="playing"||e.dock.length>=e.dockCapacity)return!1;const s=e.shelves[o];if(!s||s.chainLocks>0)return!1;const n=s.front[t];return!!(n&&n.iceLayers===0)}function me(e){if(e.dock.length>=e.dockCapacity)return!1;for(let o=0;o<e.shelves.length;o++){const t=e.shelves[o];if(!(t.chainLocks>0)){for(let s=0;s<3;s++)if(t.front[s]&&t.front[s].iceLayers===0)return!0}}return!1}function $e(e,o){if(e.front[o]!==null||e.backLayers.length===0)return!1;const t=[];for(let s=0;s<e.backLayers.length;s++){const n=e.backLayers[s][o];n&&(t.push(n),e.backLayers[s][o]=null)}if(t.length===0)return e.backLayers=e.backLayers.filter(s=>!Ce(s)),!1;e.front[o]=t.shift();for(let s=0;s<t.length;s++){for(;e.backLayers.length<=s;)e.backLayers.push([null,null,null]);e.backLayers[s][o]=t[s]}return e.backLayers=e.backLayers.filter(s=>!Ce(s)),!0}const oe=5;function Le(e){if(e.stageNumber<2||e.status!=="playing"||e.totalTriplets-e.matchesCleared!==1)return!1;for(const t of e.shelves){if(t.backLayers.length>0||t.chainLocks>0)return!1;for(const s of t.front)if(s&&s.iceLayers>0)return!1}return!0}function _e(e,o,t,s=!0){if(!ye(e,o,t))return{tapped:!1,unlockedShelfIndices:[],meltedCount:0,triggeredCatalyst:!1,triggeredFever:!1,status:e.status};if(s){const h=Ye(e);e.history.push(h),e.history.length>30&&e.history.shift()}const n=e.shelves[o],i=n.front[t];n.front[t]=null;const a=$e(n,t);let l=-1;for(let h=0;h<e.dock.length;h++)e.dock[h].type===i.type&&(l=h);const c=l!==-1?l+1:e.dock.length;e.dock.splice(c,0,i),e.moves+=1;let r=0,f=-1;for(let h=0;h<e.dock.length;h++)e.dock[h].type===i.type&&(f===-1&&(f=h),r++);let b,L,C,v=!1,w=!1;const T=[];let g=0;if(r>=3){const h=[],k=[];let M=0;for(const E of e.dock)E.type===i.type&&M<3?(h.push(E),M++):k.push(E);e.dock=k,b=i.type,L=f+1,v=h.some(E=>!!E.spark),e.matchesCleared+=1;const A=e.lastMatchAtMove,R=A>0&&e.moves-A<=4,V=A>0&&e.moves-A<=3;e.combo=R?e.combo+1:1,e.maxCombo=Math.max(e.maxCombo,e.combo),e.lastMatchAtMove=e.moves,C=100*e.combo,e.score+=C,e.feverCharge=V?Math.min(oe,e.feverCharge+1):1,e.feverCharge>=oe&&(w=!0,e.feverCharge=0);for(let E=0;E<e.shelves.length;E++){const Q=e.shelves[E];Q.chainLocks>0&&(Q.chainLocks-=1,Q.chainLocks===0&&T.push(E));for(let Z=0;Z<3;Z++){const D=Q.front[Z];D&&D.iceLayers>0&&(D.iceLayers-=1,g++)}}}return e.maxDockUsed=Math.max(e.maxDockUsed,e.dock.length),e.matchesCleared>=e.totalTriplets?e.status="cleared":!v&&!w&&!Le(e)&&(e.dock.length>=e.dockCapacity||!me(e))&&(e.status="stuck"),{tapped:!0,pickedItem:i,insertedDockIdx:c,sameTypeCountInDock:r,promotedSlot:a?{shelfIdx:o,slotIdx:t}:void 0,matchedType:b,matchCenterDockIdx:L,combo:e.combo,scoreGained:C,unlockedShelfIndices:T,meltedCount:g,triggeredCatalyst:v,triggeredFever:w,status:e.status}}function ce(e,o=!1,t=!0){if(e.status!=="playing"&&!(o&&e.status==="stuck"))return null;const s=new Map,n=(g,h)=>{if(!g)return;const k=s.get(g.type)??{total:0,dockHits:0,iceHits:0,frontHits:0};k.total+=1,h==="dock"&&(k.dockHits+=1),h==="front"&&(k.frontHits+=1),g.iceLayers>0&&(k.iceHits+=1),s.set(g.type,k)};for(const g of e.dock)n(g,"dock");for(const g of e.shelves){for(const h of g.front)n(h,"front");for(const h of g.backLayers)for(const k of h)n(k,"back")}let i=null,a=-1e9;for(const[g,h]of s.entries()){if(h.total<3)continue;const k=h.total-h.dockHits-h.frontHits,M=t?h.dockHits*100+h.iceHits*20+h.frontHits*5:(h.total-h.dockHits>=3?200:0)+h.iceHits*25+k*12-h.dockHits*40;M>a&&(a=M,i=g)}if(!i)return null;let l=0,c=0;const r=[],f=[],b=()=>{const g=[];for(const h of e.dock)h.type===i&&l<3?(l++,c++):g.push(h);e.dock=g},L=()=>{var g;for(let h=0;h<e.shelves.length&&l<3;h++){const k=e.shelves[h];for(let M=0;M<3&&l<3;M++)((g=k.front[M])==null?void 0:g.type)===i&&(k.front[M]=null,l++,r.push({shelfIdx:h,slotIdx:M,fromBack:!1}),$e(k,M)&&f.push({shelfIdx:h,slotIdx:M}))}},C=()=>{var g;for(let h=0;h<e.shelves.length&&l<3;h++){const k=e.shelves[h];for(let M=0;M<k.backLayers.length&&l<3;M++){const A=k.backLayers[M];for(let R=0;R<3&&l<3;R++)((g=A[R])==null?void 0:g.type)===i&&(A[R]=null,l++,r.push({shelfIdx:h,slotIdx:R,fromBack:!0}))}k.backLayers=k.backLayers.filter(M=>!Ce(M))}};t?(b(),L(),C()):(C(),L(),b()),e.matchesCleared+=1,e.combo+=1,e.maxCombo=Math.max(e.maxCombo,e.combo),e.lastMatchAtMove=e.moves;const v=150*e.combo;e.score+=v;const w=[];let T=0;for(let g=0;g<e.shelves.length;g++){const h=e.shelves[g];h.chainLocks>0&&(h.chainLocks-=1,h.chainLocks===0&&w.push(g));for(let k=0;k<3;k++){const M=h.front[k];M&&M.iceLayers>0&&(M.iceLayers-=1,T++)}}return e.matchesCleared>=e.totalTriplets?e.status="cleared":e.dock.length<e.dockCapacity&&me(e)?e.status="playing":e.status="stuck",{blastedType:i,removedFromDock:c,sources:r,promotedSlots:f,unlockedShelfIndices:w,meltedCount:T,scoreGained:v}}function Ke(e){const o=e.history.pop();return o?(e.shelves=o.shelves,e.dock=o.dock,e.dockCapacity=Math.max(e.dockCapacity,o.dockCapacity),e.moves=o.moves,e.matchesCleared=o.matchesCleared,e.combo=o.combo,e.maxCombo=o.maxCombo,e.feverCharge=o.feverCharge,e.lastMatchAtMove=o.lastMatchAtMove,e.score=o.score,e.maxDockUsed=o.maxDockUsed,e.status="playing",!0):!1}function Qe(e){e.usedContinue=!0,e.dockCapacity=Math.min(8,e.dockCapacity+1);const o=ce(e,!0,!0);return e.matchesCleared>=e.totalTriplets?e.status="cleared":e.dock.length<e.dockCapacity&&me(e)&&(e.status="playing"),o}function et(e){return e.s=e.s*1664525+1013904223>>>0,e.s/4294967296}function tt(e,o=Date.now()){const t={s:o>>>0||42},s=[];for(const a of e.shelves){a.chainLocks>0&&(a.chainLocks=Math.max(0,a.chainLocks-1));for(let l=0;l<3;l++){const c=a.front[l];c&&(c.iceLayers>0&&(c.iceLayers=Math.max(0,c.iceLayers-1)),s.push(c))}for(const l of a.backLayers)for(let c=0;c<3;c++)l[c]&&s.push(l[c])}for(let a=s.length-1;a>0;a--){const l=Math.floor(et(t)*(a+1));[s[a],s[l]]=[s[l],s[a]]}const n=[];for(let a=0;a<e.shelves.length;a++){const l=e.shelves[a];if(!(l.chainLocks>0))for(let c=0;c<3;c++)l.front[c]&&n.push({si:a,fi:c})}let i=0;if(e.dock.length>0&&n.length>0){const a=e.dock[0].type,l=Math.min(2,3-e.dock.filter(c=>c.type===a).length);for(let c=s.length-1;c>=0&&i<l;c--)if(s[c].type===a){const[r]=s.splice(c,1),f=n[i++];e.shelves[f.si].front[f.fi]=r}}for(let a=0;a<e.shelves.length;a++){const l=e.shelves[a];for(let c=0;c<3;c++)l.front[c]&&n.findIndex((r,f)=>f<i&&r.si===a&&r.fi===c)===-1&&s.length>0&&(l.front[c]=s.pop())}for(const a of e.shelves){for(const l of a.backLayers)for(let c=0;c<3;c++)l[c]&&s.length>0&&(l[c]=s.pop());for(let l=0;l<3;l++)a.front[l]===null&&$e(a,l)}e.history=[],e.combo=0,e.matchesCleared>=e.totalTriplets?e.status="cleared":e.dock.length<e.dockCapacity&&me(e)?e.status="playing":e.status="stuck"}function st(e){var s;const o=e.front.map(n=>n?`${n.type}:${n.iceLayers}`:"_").join(","),t=((s=e.backLayers[0])==null?void 0:s.map(n=>n?n.type:"_").join(","))??"";return`${e.chainLocks}|${e.backLayers.length}|${o}|${t}`}function je(e){const o=e.dock.map(s=>s.type).sort().join(","),t=e.shelves.map(st).join(";");return`${e.matchesCleared}#${o}#${t}`}function Pe(e){var i;let o=e.matchesCleared*1300-e.dock.length*65;const t=new Map;for(const a of e.dock)t.set(a.type,(t.get(a.type)??0)+1);const s=new Map,n=new Map;for(const a of e.shelves){if(a.chainLocks>0){o-=a.chainLocks*28;continue}for(let l=0;l<3;l++){const c=a.front[l];if(!c)continue;if(c.iceLayers>0){o-=c.iceLayers*18;continue}s.set(c.type,(s.get(c.type)??0)+1);const r=(i=a.backLayers[0])==null?void 0:i[l];r&&n.set(r.type,(n.get(r.type)??0)+1)}}for(const[a,l]of t.entries()){const c=s.get(a)??0,r=n.get(a)??0;l+c>=3?o+=180:l===2&&r>=1?o+=85:l+c+r<3&&(o-=l*75)}for(const[a,l]of s.entries())!t.has(a)&&l>=3&&(o+=95);return o}function He(e,o=2400){var i,a;const t=be(e),s=new Set([je(t)]),n=[{board:t,h:Pe(t)}];for(;n.length>0&&s.size<o;){let l=0;for(let C=1;C<n.length;C++)n[C].h>n[l].h&&(l=C);const c=n.splice(l,1)[0].board;if(c.status==="cleared"||c.matchesCleared>=c.totalTriplets)return!0;const r=new Map;for(const C of c.dock)r.set(C.type,(r.get(C.type)??0)+1);const f=new Map,b=new Map;for(let C=0;C<c.shelves.length;C++){const v=c.shelves[C];if(!(v.chainLocks>0))for(let w=0;w<3;w++){if(!ye(c,C,w))continue;const T=v.front[w],g=v.backLayers.length,h=((a=(i=v.backLayers[0])==null?void 0:i[w])==null?void 0:a.type)??"_";if((r.get(T.type)??0)===2){const R=`${T.type}>${h}`,V=f.get(R);(!V||g>V.depth)&&f.set(R,{si:C,fi:w,depth:g});continue}const M=`${T.type}>${h}:${v.backLayers.length>1?1:0}`,A=b.get(M);(!A||g>A.depth)&&b.set(M,{si:C,fi:w,depth:g})}}const L=f.size>0?Array.from(f.values()):Array.from(b.values());for(const C of L){const v=be(c),w=_e(v,C.si,C.fi,!1);if(!w.tapped)continue;if((w.triggeredCatalyst||w.triggeredFever)&&ce(v,!1,!1),v.status==="cleared"||v.matchesCleared>=v.totalTriplets)return!0;if(v.status==="stuck")continue;const T=je(v);s.has(T)||(s.add(T),n.push({board:v,h:Pe(v)}))}n.length>200&&(n.sort((C,v)=>v.h-C.h),n.length=100)}return!1}const we=["ruby_flask","sapphire_prism","emerald_cone","golden_hourglass","amethyst_moon","astral_pearl","amber_honey","rose_twindrop","teal_shell","obsidian_egg","crimson_shroom","jade_scroll","cobalt_astrolabe","sun_chalice","violet_skull","mint_lantern","copper_bell","frost_lotus"],K={ruby_flask:{id:"ruby_flask",ja:"紅蓮の丸瓶",en:"Ruby Flask",color:"#ff476c",glow:"#ff9eb2"},sapphire_prism:{id:"sapphire_prism",ja:"蒼氷の結晶",en:"Sapphire Prism",color:"#39a7ff",glow:"#b5e2ff"},emerald_cone:{id:"emerald_cone",ja:"翠露のフラスコ",en:"Emerald Cone",color:"#2ecc71",glow:"#a9f5c8"},golden_hourglass:{id:"golden_hourglass",ja:"黄金の砂時計",en:"Gold Hourglass",color:"#f5b82e",glow:"#ffeaa0"},amethyst_moon:{id:"amethyst_moon",ja:"紫月の雫石",en:"Amethyst Moon",color:"#a855f7",glow:"#e0c0ff"},astral_pearl:{id:"astral_pearl",ja:"星詠みの真珠",en:"Astral Pearl",color:"#e2e8f0",glow:"#fff8dc"},amber_honey:{id:"amber_honey",ja:"琥珀の蜜壺",en:"Amber Honey",color:"#f97316",glow:"#fed7aa"},rose_twindrop:{id:"rose_twindrop",ja:"薔薇の香水瓶",en:"Rose Twindrop",color:"#f472b6",glow:"#fbcfe8"},teal_shell:{id:"teal_shell",ja:"碧海の貝瓶",en:"Teal Shell",color:"#14b8a6",glow:"#99f6e4"},obsidian_egg:{id:"obsidian_egg",ja:"黒曜の星卵",en:"Obsidian Egg",color:"#6366f1",glow:"#c7d2fe"},crimson_shroom:{id:"crimson_shroom",ja:"紅茸の標本瓶",en:"Crimson Shroom",color:"#ef4444",glow:"#fecaca"},jade_scroll:{id:"jade_scroll",ja:"翡翠の巻物",en:"Jade Scroll",color:"#10b981",glow:"#a7f3d0"},cobalt_astrolabe:{id:"cobalt_astrolabe",ja:"蒼天の天球儀",en:"Cobalt Astrolabe",color:"#2563eb",glow:"#93c5fd"},sun_chalice:{id:"sun_chalice",ja:"太陽の聖杯",en:"Sun Chalice",color:"#eab308",glow:"#fef08a"},violet_skull:{id:"violet_skull",ja:"紫水晶の髑髏",en:"Violet Skull",color:"#9333ea",glow:"#e9d5ff"},mint_lantern:{id:"mint_lantern",ja:"蛍火のランタン",en:"Mint Lantern",color:"#84cc16",glow:"#d9f99d"},copper_bell:{id:"copper_bell",ja:"魔導の銅鈴",en:"Copper Bell",color:"#d97706",glow:"#fde68a"},frost_lotus:{id:"frost_lotus",ja:"氷華の結晶蓮",en:"Frost Lotus",color:"#06b6d4",glow:"#a5f3fc"}};function W(e){return e.s=e.s*1664525+1013904223>>>0,e.s/4294967296}function U(e,o){for(let t=e.length-1;t>0;t--){const s=Math.floor(W(o)*(t+1));[e[t],e[s]]=[e[s],e[t]]}}let ot=1;function N(e,o=0){return{uid:`it_${ot++}`,type:e,iceLayers:o}}function nt(e,o="normal"){const t=Math.max(1,Math.floor(e)),s=t>=5&&t%5===0;if(o==="hard"){const a=Math.min(4,Math.floor((t-1)/5));return t<=3?{stageNumber:t,difficulty:"hard",isBossStage:s,shelfCount:6,dockCapacity:6,itemTypes:16,triplets:18,lockSchedule:[2,6],frostedItems:3,maxIceLayers:2,mysteryShelves:1,decoyPairs:3,targetGreedyMax:0}:t<=7?{stageNumber:t,difficulty:"hard",isBossStage:s,shelfCount:8,dockCapacity:6,itemTypes:18,triplets:Math.min(24,21+Math.floor((t-4)/2)*3),lockSchedule:[2,6,11],frostedItems:4,maxIceLayers:2,mysteryShelves:2,decoyPairs:4,targetGreedyMax:0}:{stageNumber:t,difficulty:"hard",isBossStage:s,shelfCount:9,dockCapacity:6,itemTypes:18,triplets:Math.min(30,24+a*2),lockSchedule:[2,6,11,16],frostedItems:5,maxIceLayers:2,mysteryShelves:3,decoyPairs:4,targetGreedyMax:0}}if(t===1)return{stageNumber:1,difficulty:"normal",isBossStage:!1,shelfCount:4,dockCapacity:7,itemTypes:10,triplets:11,lockSchedule:[],frostedItems:0,maxIceLayers:0,mysteryShelves:0,decoyPairs:2,targetGreedyMax:.25};if(t===2)return{stageNumber:2,difficulty:"normal",isBossStage:!1,shelfCount:6,dockCapacity:7,itemTypes:15,triplets:16,lockSchedule:[2,6],frostedItems:2,maxIceLayers:1,mysteryShelves:1,decoyPairs:3,targetGreedyMax:.05};if(t===3)return{stageNumber:3,difficulty:"normal",isBossStage:!1,shelfCount:6,dockCapacity:7,itemTypes:16,triplets:18,lockSchedule:[2,6],frostedItems:3,maxIceLayers:1,mysteryShelves:2,decoyPairs:3,targetGreedyMax:0};if(t<=5)return{stageNumber:t,difficulty:"normal",isBossStage:s,shelfCount:6,dockCapacity:7,itemTypes:17,triplets:20,lockSchedule:[2,7],frostedItems:3,maxIceLayers:s?2:1,mysteryShelves:2,decoyPairs:3,targetGreedyMax:0};if(t<=9)return{stageNumber:t,difficulty:"normal",isBossStage:s,shelfCount:8,dockCapacity:7,itemTypes:18,triplets:23,lockSchedule:[2,6,11],frostedItems:4,maxIceLayers:2,mysteryShelves:2,decoyPairs:4,targetGreedyMax:0};const i=Math.min(2,Math.floor((t-10)/10));return{stageNumber:t,difficulty:"normal",isBossStage:s,shelfCount:9,dockCapacity:7,itemTypes:18,triplets:Math.min(30,26+i*2),lockSchedule:s?[2,6,11,16]:[2,7,12,17],frostedItems:4,maxIceLayers:2,mysteryShelves:3,decoyPairs:4,targetGreedyMax:0}}function xe(e,o){var Ie;const t={s:o>>>0},s=we.slice(0,Math.min(we.length,Math.max(1,e.itemTypes))),n=e.stageNumber===1&&e.difficulty==="normal",i=e.triplets,a=[];for(;a.length<i;){const p=[...s];if(U(p,t),n&&a.length===0){const m=p.indexOf("ruby_flask");m>0&&([p[0],p[m]]=[p[m],p[0]])}for(const m of p){if(a.length>=i)break;a.length>0&&a[a.length-1]===m||a.push(m)}}const l=Math.min(e.decoyPairs,Math.max(0,Math.floor((i-4)/2))),c=new Set(a.slice(0,Math.min(4,i)));for(let p=0;p<l;p++){const m=i-1-p;if(c.has(a[m])){for(let x=4;x<i-l;x++)if(!c.has(a[x])){[a[m],a[x]]=[a[x],a[m]];break}}}const r=e.shelfCount*3,f=Array.from({length:r},()=>[]),b=Array.from({length:e.shelfCount},(p,m)=>m);U(b,t);const L=new Map,C=Math.min(e.lockSchedule.length,Math.max(0,e.shelfCount-4));for(let p=0;p<C;p++)L.set(b[p],e.lockSchedule[p]);const v=[],w=[];for(let p=0;p<r;p++)L.has(Math.floor(p/3))?w.push(p):v.push(p);U(v,t),U(w,t);const T=Math.min(l*2,Math.max(0,v.length-4)),g=Math.floor(T/2),h=v.slice(0,g*2),k=v.slice(g*2),M=new Set,A=new Set;n&&A.add("ruby_flask");const R=[];for(let p=0;p<g;p++){const m=a[i-1-p];R.push(m),f[h[p*2]].push(N(m)),f[h[p*2+1]].push(N(m))}const V=i-g;let E=0;const Q=(p,m)=>{let x=m[0],S=f[x].length;for(let _=1;_<m.length;_++){const G=m[_],H=f[G].length;(H<S||H===S&&W(t)<.35)&&(x=G,S=H)}return f[x].push(p),x};n&&k.length>=3&&(f[k[0]].push(N(a[0])),f[k[1]].push(N(a[0])),f[k[2]].push(N(a[0])),E=1);const Z=[];for(let p=0;p<=3&&k.length>=p+3&&E+1<V;p+=3){const m=a[E],x=a[E+1];A.add(m),A.add(x);const S=k[p],_=k[p+1],G=k[p+2];f[S].length===0&&f[_].length===0&&f[G].length===0&&(f[S].push(N(m),N(x)),f[_].push(N(m),N(x)),f[G].push(N(x),N(m)),M.add(Math.floor(S/3)),M.add(Math.floor(_/3)),M.add(Math.floor(G/3)),E+=2)}for(let p=E;p<V;p++){const m=a[p];Z.push({item:N(m),order:p}),Z.push({item:N(m),order:p}),Z.push({item:N(m),order:p})}Z.sort((p,m)=>p.order+W(t)*2.2-(m.order+W(t)*2.2));for(const p of Z){const m=[...k];for(const x of w){const S=L.get(Math.floor(x/3))??0;p.order>=S+1&&m.push(x)}h.length>0&&p.order>=Math.max(4,i-g*2-2)&&m.push(...h),Q(p.item,m)}for(const p of w)if(f[p].length===0){const m=k.reduce((x,S)=>f[S].length>f[x].length?S:x,k[0]);m!==void 0&&f[m].length>=2&&f[p].push(f[m].pop())}for(const p of R){const m=[...k].sort((S,_)=>f[_].length-f[S].length),x=m[Math.floor(W(t)*Math.min(3,m.length))]??k[0];f[x].push(N(p))}if(v.length>0){const m=(()=>{const x=new Map;for(const S of v){const _=f[S][0];if(!_)continue;const G=x.get(_.type)??[];G.push(S),x.set(_.type,G)}return x})();for(const[x,S]of m.entries()){if(n&&x==="ruby_flask"||S.length<3)continue;const _=S[S.length-1],G=k.filter(H=>f[H].length>=2);U(G,t);for(const H of G){const Ae=f[H].length-1,ve=f[H][Ae];if(ve.type===x||(((Ie=m.get(ve.type))==null?void 0:Ie.length)??0)>=2)continue;const Ue=f[_][0];f[_][0]=ve,f[H][Ae]=Ue;break}}}const D=Array.from({length:e.shelfCount},(p,m)=>{const x=[null,null,null],S=[];for(let _=0;_<3;_++){const G=f[m*3+_];G.length>0&&(x[_]=G[0]);for(let H=1;H<G.length;H++){for(;S.length<H;)S.push([null,null,null]);S[H-1][_]=G[H]}}return{id:`shelf_${m}`,front:x,backLayers:S,chainLocks:L.get(m)??0,mysteryBack:!1}});if(e.frostedItems>0){const p=new Set(h),m=[];for(let x=0;x<D.length;x++)if(!(D[x].chainLocks>0))for(let S=0;S<3;S++){if(p.has(x*3+S))continue;const _=D[x].front[S];_&&_.iceLayers===0&&!A.has(_.type)&&m.push(_)}U(m,t);for(let x=0;x<Math.min(e.frostedItems,m.length);x++)m[x].iceLayers=e.maxIceLayers>=2&&x%2===0?2:1}if(e.mysteryShelves>0){const p=D.map((m,x)=>({s:m,si:x})).filter(({s:m,si:x})=>m.backLayers.length>0&&!M.has(x));U(p,t);for(let m=0;m<Math.min(e.mysteryShelves,p.length);m++)p[m].s.mysteryBack=!0}if(e.difficulty==="normal"&&e.stageNumber>=5){const p=[];for(const m of D)for(const x of m.backLayers)for(const S of x)S&&p.push(S);if(p.length>0){const m=p[Math.floor(W(t)*p.length)];m.spark=!0}}return{stageNumber:e.stageNumber,difficulty:e.difficulty,isBossStage:e.isBossStage,shelves:D,dock:[],dockCapacity:e.dockCapacity,moves:0,matchesCleared:0,totalTriplets:e.triplets,combo:0,maxCombo:0,feverCharge:0,lastMatchAtMove:0,score:0,maxDockUsed:0,usedContinue:!1,status:"playing",history:[]}}function at(e,o=16,t=777){const s={s:t>>>0};let n=0;for(let i=0;i<o;i++){const a=be(e);let l=0;for(;a.status==="playing"&&l<140;){l++;const c=new Map;for(const g of a.dock)c.set(g.type,(c.get(g.type)??0)+1);const r=[],f=new Map;for(let g=0;g<a.shelves.length;g++)for(let h=0;h<3;h++){if(!ye(a,g,h))continue;const k=a.shelves[g].front[h].type;r.push({si:g,fi:h,type:k}),f.set(k,(f.get(k)??0)+1)}if(r.length===0)break;const b=r.filter(g=>(c.get(g.type)??0)===2),L=r.filter(g=>{const h=c.get(g.type)??0,k=f.get(g.type)??0;return h===1&&k>=2&&a.dock.length<=a.dockCapacity-2||h===0&&k>=3&&a.dock.length<=a.dockCapacity-3}),C=r.filter(g=>{const h=c.get(g.type)??0,k=f.get(g.type)??0;return h===1&&k===1||h===0&&k===2}),v=b.length>0?b:L.length>0?L:C.length>0?C:r,w=v[Math.floor(W(s)*v.length)],T=_e(a,w.si,w.fi,!1);(T.triggeredCatalyst||T.triggeredFever)&&ce(a,!1,!1)}a.status==="cleared"&&n++}return n/o}function it(e,o="normal"){const t=nt(e,o),s=t.stageNumber*10007+(o==="hard"?888881:20261227);let n=null,i=2;for(let l=0;l<28;l++){const c=xe(t,s+l*997),r=at(c,20,s+l*31);if(!(n!==null&&r>=i)&&He(c,1800)&&(i=r,n=c,i<=t.targetGreedyMax))break}if(n)return n;const a={...t,lockSchedule:t.lockSchedule.slice(0,Math.max(0,t.lockSchedule.length-1)),frostedItems:Math.max(0,t.frostedItems-1),maxIceLayers:1};for(let l=0;l<24;l++){const c=xe(a,s+55555+l*131);if(He(c,2400))return c}return xe(a,s+99999)}function lt(){const e=document.getElementById("bg-canvas");if(!e)return;const o=e.getContext("2d");if(!o)return;let t=0,s=0;const n=Array.from({length:28},()=>({x:Math.random(),y:Math.random(),r:1.2+Math.random()*2.2,vx:(Math.random()-.5)*.008,vy:-.006-Math.random()*.012,phase:Math.random()*Math.PI*2})),i=()=>{const l=Math.min(window.devicePixelRatio||1,2);t=window.innerWidth,s=window.innerHeight,e.width=Math.floor(t*l),e.height=Math.floor(s*l),o.setTransform(l,0,0,l,0,0)};i(),window.addEventListener("resize",i,{passive:!0});const a=l=>{const c=l*.001;o.clearRect(0,0,t,s);for(const r of n){r.x+=r.vx*.016,r.y+=r.vy*.016,r.y<-.04&&(r.y=1.04,r.x=Math.random()),r.x<-.04&&(r.x=1.04),r.x>1.04&&(r.x=-.04);const f=.2+.35*(.5+.5*Math.sin(c*1.8+r.phase));o.fillStyle=`rgba(255, 224, 148, ${f.toFixed(3)})`,o.beginPath(),o.arc(r.x*t,r.y*s,r.r,0,Math.PI*2),o.fill()}requestAnimationFrame(a)};requestAnimationFrame(a)}let Y=null,y=null,ne=null,Me=0;const J=[],X=[],ee=[],te=[],se=[];function Ne(){if(!Y)return;const e=Math.min(window.devicePixelRatio||1,2);Y.width=Math.floor(window.innerWidth*e),Y.height=Math.floor(window.innerHeight*e),y==null||y.setTransform(e,0,0,e,0,0)}function rt(){Y=document.getElementById("fx-canvas"),Y&&(y=Y.getContext("2d"),Ne(),window.addEventListener("resize",Ne,{passive:!0}))}function De(e){if(!y||!Y){ne=null;return}const o=Math.min(.05,Math.max(.001,(e-Me)/1e3));Me=e,y.clearRect(0,0,window.innerWidth,window.innerHeight);for(let t=X.length-1;t>=0;t--){const s=X[t];if(s.delay>0){s.delay-=o;continue}if(s.life+=o,s.life>=s.maxLife){X.splice(t,1);continue}const n=s.life/s.maxLife,i=s.r0+(s.r1-s.r0)*(1-(1-n)*(1-n));y.save(),y.globalAlpha=(1-n)*.9,y.strokeStyle=s.color,y.lineWidth=5*(1-n)+1,y.beginPath(),y.arc(s.x,s.y,i,0,Math.PI*2),y.stroke(),y.restore()}for(let t=se.length-1;t>=0;t--){const s=se[t];if(s.life+=o,s.life>=s.maxLife){se.splice(t,1);continue}const n=s.life/s.maxLife,i=(s.x0+s.x1)/2,a=Math.min(s.y0,s.y1)-42,l=(1-n)*(1-n)*s.x0+2*(1-n)*n*i+n*n*s.x1,c=(1-n)*(1-n)*s.y0+2*(1-n)*n*a+n*n*s.y1;y.save(),y.globalAlpha=1-n*.4,y.fillStyle=s.color,y.shadowBlur=14,y.shadowColor=s.color,y.beginPath(),y.arc(l,c,8*(1-n*.35),0,Math.PI*2),y.fill(),y.restore()}for(let t=te.length-1;t>=0;t--){const s=te[t];if(s.life+=o,s.life>=s.maxLife){te.splice(t,1);continue}const n=1-s.life/s.maxLife;y.save(),y.globalAlpha=n,y.strokeStyle=s.color,y.shadowBlur=18,y.shadowColor=s.color,y.lineWidth=5*n+1,y.lineCap="round",y.lineJoin="round",y.beginPath(),s.points.forEach((i,a)=>{a===0?y.moveTo(i.x,i.y):y.lineTo(i.x,i.y)}),y.stroke(),y.strokeStyle="#ffffff",y.lineWidth=2*n,y.stroke(),y.restore()}for(let t=J.length-1;t>=0;t--){const s=J[t];if(s.life+=o,s.life>=s.maxLife){J.splice(t,1);continue}s.x+=s.vx*o,s.y+=s.vy*o,s.vy+=(s.gravity??260)*o;const n=1-s.life/s.maxLife;y.save(),y.globalAlpha=n,y.fillStyle=s.color;const i=s.size*(.45+.55*n);s.diamond?(y.translate(s.x,s.y),y.rotate(s.life*6),y.beginPath(),y.moveTo(0,-i*1.5),y.lineTo(i*.7,0),y.lineTo(0,i*1.5),y.lineTo(-i*.7,0),y.closePath(),y.fill()):(y.beginPath(),y.arc(s.x,s.y,i,0,Math.PI*2),y.fill()),y.restore()}for(let t=ee.length-1;t>=0;t--){const s=ee[t];if(s.life+=o,s.life>=s.maxLife){ee.splice(t,1);continue}s.y+=s.vy*o;const n=s.life/s.maxLife,i=n<.16?.6+n/.16*.55:1.15-Math.min(.15,(n-.16)*.3),a=1-Math.pow(n,2.2);y.save(),y.globalAlpha=a,y.translate(s.x,s.y),y.scale(i,i),y.font=`900 ${s.size}px system-ui, -apple-system, sans-serif`,y.textAlign="center",y.lineWidth=5,y.strokeStyle="rgba(26, 13, 10, 0.94)",y.strokeText(s.text,0,0),y.fillStyle=s.color,y.fillText(s.text,0,0),y.restore()}J.length>0||X.length>0||ee.length>0||te.length>0||se.length>0?ne=requestAnimationFrame(De):ne=null}function ge(){ne===null&&(Me=performance.now(),ne=requestAnimationFrame(De))}function ct(e,o,t){se.push({x0:e.left+e.width/2,y0:e.top+e.height/2,x1:o.left+o.width/2,y1:o.top+o.height/2,color:t,life:0,maxLife:.14}),ge()}function re(e,o,t,s,n,i){const a=e.left+e.width/2,l=e.top+e.height/2;X.push({x:a,y:l,r0:14,r1:Math.max(e.width*.72,92),color:t,life:0,maxLife:.42,delay:0}),X.push({x:a,y:l,r0:8,r1:Math.max(e.width*.92,118),color:"#ffe88a",life:0,maxLife:.5,delay:.06});for(let r=0;r<42;r++){const f=Math.PI*2*r/42+(Math.random()-.5)*.25,b=95+Math.random()*230,L=r%5===0;J.push({x:a+(Math.random()-.5)*44,y:l+(Math.random()-.5)*18,vx:Math.cos(f)*b,vy:Math.sin(f)*b-(L?140:95),size:L?5+Math.random()*3.5:3.2+Math.random()*4.5,color:r%3===0?"#fff6c4":r%2===0?t:o,life:0,maxLife:.5+Math.random()*.34,diamond:r%4===1,gravity:L?-90:280})}const c=i??(n>=4?`×${n} AMAZING!!`:n===3?"×3 AWESOME!":n===2?"COMBO ×2!":`+${s}`);ee.push({x:a,y:l-10,vy:-68,text:c,color:i?"#fff4a8":n>=2?"#ffe26a":"#fff8dc",size:i?23:n>=2?22:19,life:0,maxLife:.88}),ge()}function qe(e,o,t="#ffe875"){const s=e.left+e.width/2,n=e.top+e.height/2;for(const i of o){const a=i.left+i.width/2,l=i.top+i.height/2,c=[{x:s,y:n}],r=6;for(let f=1;f<r;f++){const b=f/r;c.push({x:s+(a-s)*b+(Math.random()-.5)*34,y:n+(l-n)*b+(Math.random()-.5)*34})}c.push({x:a,y:l}),te.push({points:c,color:t,life:0,maxLife:.28}),X.push({x:a,y:l,r0:10,r1:68,color:t,life:0,maxLife:.34,delay:.04});for(let f=0;f<16;f++){const b=Math.random()*Math.PI*2,L=70+Math.random()*160;J.push({x:a,y:l,vx:Math.cos(b)*L,vy:Math.sin(b)*L-60,size:3.5+Math.random()*3.5,color:f%2===0?"#ffffff":t,life:0,maxLife:.42,diamond:!0})}}ge()}function ft(){const e=window.innerWidth,o=["#ffd43b","#ff6b8b","#7cd4ff","#69db7c","#d0bfff","#fff3c4"];for(let t=0;t<85;t++)J.push({x:e*.5+(Math.random()-.5)*140,y:window.innerHeight*.35,vx:(Math.random()-.5)*420,vy:-240-Math.random()*210,size:4+Math.random()*4.5,color:o[t%o.length],life:0,maxLife:1.05+Math.random()*.65,diamond:t%3===0});ge()}function z(e,o=""){const t=`${e}_${o}`.replace(/[^a-zA-Z0-9_]/g,"");switch(e){case"ruby_flask":return`<svg class="item-svg" viewBox="0 0 64 64" aria-hidden="true">
        <defs>
          <radialGradient id="rf_${t}" cx="38%" cy="38%" r="62%">
            <stop offset="0%" stop-color="#ff9fb4"/>
            <stop offset="55%" stop-color="#e62b57"/>
            <stop offset="100%" stop-color="#7d0b28"/>
          </radialGradient>
        </defs>
        <ellipse cx="32" cy="57" rx="16" ry="4" fill="rgba(0,0,0,0.34)"/>
        <rect x="26" y="7" width="12" height="8" rx="3" fill="#c48a4f" stroke="#f7dfa4" stroke-width="1.2"/>
        <rect x="24" y="14" width="16" height="4" rx="2" fill="#e0b858"/>
        <path d="M27 18h10v7c9 3 15 10 15 19 0 9-9 13-20 13s-20-4-20-13c0-9 6-16 15-19v-7Z" fill="rgba(255,235,242,0.22)" stroke="#ffe2ec" stroke-width="1.8"/>
        <path d="M15 39c0-3 6-4 17-4s17 1 17 4c0 9-7 15-17 15s-17-6-17-15Z" fill="url(#rf_${t})"/>
        <ellipse cx="32" cy="37" rx="15" ry="3.2" fill="#ff96ae" opacity="0.85"/>
        <circle cx="26" cy="45" r="2.2" fill="#fff2f6" opacity="0.8"/>
        <circle cx="37" cy="49" r="1.6" fill="#fff2f6" opacity="0.7"/>
        <path d="M19 36c1-6 4-10 8-12" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" opacity="0.75"/>
      </svg>`;case"sapphire_prism":return`<svg class="item-svg" viewBox="0 0 64 64" aria-hidden="true">
        <defs>
          <linearGradient id="sp_${t}" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#c4ecff"/>
            <stop offset="48%" stop-color="#2e9aff"/>
            <stop offset="100%" stop-color="#123d8a"/>
          </linearGradient>
        </defs>
        <ellipse cx="32" cy="57" rx="15" ry="4" fill="rgba(0,0,0,0.34)"/>
        <polygon points="32,7 50,24 44,54 20,54 14,24" fill="url(#sp_${t})" stroke="#d9f4ff" stroke-width="1.7" stroke-linejoin="round"/>
        <polygon points="32,7 41,26 32,54 23,26" fill="rgba(255,255,255,0.22)"/>
        <polygon points="32,7 50,24 41,26" fill="rgba(255,255,255,0.35)"/>
        <polygon points="14,24 23,26 32,7" fill="rgba(180,235,255,0.4)"/>
        <path d="M23 26h18" stroke="#fff" stroke-width="1.4" opacity="0.7"/>
        <circle cx="32" cy="22" r="2.2" fill="#fff" opacity="0.9"/>
      </svg>`;case"emerald_cone":return`<svg class="item-svg" viewBox="0 0 64 64" aria-hidden="true">
        <defs>
          <linearGradient id="ec_${t}" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="#a8f5c7"/>
            <stop offset="45%" stop-color="#1ebd68"/>
            <stop offset="100%" stop-color="#0b5c34"/>
          </linearGradient>
        </defs>
        <ellipse cx="32" cy="57" rx="18" ry="4" fill="rgba(0,0,0,0.34)"/>
        <rect x="27" y="7" width="10" height="7" rx="2.5" fill="#b8844c" stroke="#f7dfa4" stroke-width="1.2"/>
        <path d="M26 14h12v10l14 25c2 3.5-.5 6.5-4.5 6.5H16.5c-4 0-6.5-3-4.5-6.5L26 24V14Z" fill="rgba(220,255,235,0.2)" stroke="#c7ffdc" stroke-width="1.8" stroke-linejoin="round"/>
        <path d="M20 35h24l7 15.5c1 2.2-.5 3.5-3 3.5H16c-2.5 0-4-1.3-3-3.5L20 35Z" fill="url(#ec_${t})"/>
        <ellipse cx="32" cy="35" rx="12" ry="2.6" fill="#9ff5c3" opacity="0.9"/>
        <circle cx="28" cy="44" r="2.4" fill="#e6fff0" opacity="0.75"/>
        <circle cx="38" cy="48" r="1.8" fill="#e6fff0" opacity="0.65"/>
        <path d="M27 28l-6 12" stroke="#fff" stroke-width="2.2" stroke-linecap="round" opacity="0.7"/>
      </svg>`;case"golden_hourglass":return`<svg class="item-svg" viewBox="0 0 64 64" aria-hidden="true">
        <defs>
          <linearGradient id="gh_${t}" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stop-color="#fff0ab"/>
            <stop offset="50%" stop-color="#e39d1b"/>
            <stop offset="100%" stop-color="#8c5404"/>
          </linearGradient>
        </defs>
        <ellipse cx="32" cy="57" rx="16" ry="4" fill="rgba(0,0,0,0.34)"/>
        <rect x="16" y="8" width="32" height="5" rx="2.5" fill="url(#gh_${t})" stroke="#fff3c4" stroke-width="1"/>
        <rect x="16" y="51" width="32" height="5" rx="2.5" fill="url(#gh_${t})" stroke="#fff3c4" stroke-width="1"/>
        <path d="M20 13h24c0 9-5 15-10 19 5 4 10 10 10 19H20c0-9 5-15 10-19-5-4-10-10-10-19Z" fill="rgba(255,244,200,0.2)" stroke="#ffe89c" stroke-width="1.8"/>
        <path d="M24 21h16c-1 4-4 7-8 9-4-2-7-5-8-9Z" fill="#ffd447"/>
        <path d="M23 50c1-6 5-9 9-12 4 3 8 6 9 12H23Z" fill="#f5b82e"/>
        <line x1="32" y1="30" x2="32" y2="41" stroke="#ffe887" stroke-width="2" stroke-dasharray="2 2"/>
      </svg>`;case"amethyst_moon":return`<svg class="item-svg" viewBox="0 0 64 64" aria-hidden="true">
        <defs>
          <radialGradient id="am_${t}" cx="35%" cy="35%" r="68%">
            <stop offset="0%" stop-color="#f0d6ff"/>
            <stop offset="52%" stop-color="#a855f7"/>
            <stop offset="100%" stop-color="#4c1d95"/>
          </radialGradient>
        </defs>
        <ellipse cx="32" cy="57" rx="14" ry="4" fill="rgba(0,0,0,0.34)"/>
        <path d="M40 9a22 22 0 1 0 12 36A17 17 0 1 1 40 9Z" fill="url(#am_${t})" stroke="#f2dbff" stroke-width="1.8" stroke-linejoin="round"/>
        <path d="M43 17l1.8 4.4 4.7.4-3.6 3.1 1.1 4.6-4-2.4-4 2.4 1.1-4.6-3.6-3.1 4.7-.4L43 17Z" fill="#ffe89e"/>
        <path d="M24 19a16 16 0 0 0-4 14" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" opacity="0.65"/>
      </svg>`;case"astral_pearl":return`<svg class="item-svg" viewBox="0 0 64 64" aria-hidden="true">
        <defs>
          <radialGradient id="ap_${t}" cx="35%" cy="30%" r="65%">
            <stop offset="0%" stop-color="#ffffff"/>
            <stop offset="58%" stop-color="#dbeafe"/>
            <stop offset="100%" stop-color="#64748b"/>
          </radialGradient>
        </defs>
        <ellipse cx="32" cy="57" rx="15" ry="4" fill="rgba(0,0,0,0.34)"/>
        <circle cx="32" cy="31" r="18" fill="url(#ap_${t})" stroke="#fff" stroke-width="1.5"/>
        <ellipse cx="32" cy="31" rx="26" ry="7.5" fill="none" stroke="#fde047" stroke-width="2.3" transform="rotate(-18 32 31)"/>
        <path d="M20 22a11 11 0 0 1 12-5" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity="0.9"/>
        <circle cx="48" cy="18" r="2.6" fill="#fff7b0"/>
      </svg>`;case"amber_honey":return`<svg class="item-svg" viewBox="0 0 64 64" aria-hidden="true">
        <defs>
          <linearGradient id="ah_${t}" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="#ffd591"/>
            <stop offset="50%" stop-color="#f97316"/>
            <stop offset="100%" stop-color="#9a3412"/>
          </linearGradient>
        </defs>
        <ellipse cx="32" cy="57" rx="16" ry="4" fill="rgba(0,0,0,0.34)"/>
        <rect x="20" y="11" width="24" height="7" rx="3" fill="#a86434" stroke="#fde68a" stroke-width="1.2"/>
        <rect x="14" y="19" width="36" height="35" rx="12" fill="url(#ah_${t})" stroke="#fed7aa" stroke-width="1.8"/>
        <polygon points="32,26 40,31 40,40 32,45 24,40 24,31" fill="none" stroke="#fff3c4" stroke-width="1.7" opacity="0.85"/>
        <path d="M20 28c1-3 3-5 6-5" fill="none" stroke="#fff" stroke-width="2.5" stroke-linecap="round" opacity="0.72"/>
      </svg>`;case"rose_twindrop":return`<svg class="item-svg" viewBox="0 0 64 64" aria-hidden="true">
        <defs>
          <radialGradient id="rt_${t}" cx="36%" cy="34%" r="68%">
            <stop offset="0%" stop-color="#ffd6e8"/>
            <stop offset="55%" stop-color="#ec4899"/>
            <stop offset="100%" stop-color="#831843"/>
          </radialGradient>
        </defs>
        <ellipse cx="32" cy="57" rx="15" ry="4" fill="rgba(0,0,0,0.34)"/>
        <circle cx="32" cy="12" r="5" fill="#fbcfe8" stroke="#fff" stroke-width="1.2"/>
        <path d="M32 53C18 42 12 34 12 25c0-6.5 5-11 11-11 4 0 7.2 2 9 5 1.8-3 5-5 9-5 6 0 11 4.5 11 11 0 9-6 17-20 28Z" fill="url(#rt_${t})" stroke="#ffe4f2" stroke-width="1.8" stroke-linejoin="round"/>
        <path d="M19 25c0-3.5 2.5-6 6-6" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" opacity="0.8"/>
      </svg>`;case"teal_shell":return`<svg class="item-svg" viewBox="0 0 64 64" aria-hidden="true">
        <defs>
          <linearGradient id="ts_${t}" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="#99f6e4"/>
            <stop offset="55%" stop-color="#14b8a6"/>
            <stop offset="100%" stop-color="#115e59"/>
          </linearGradient>
        </defs>
        <ellipse cx="32" cy="57" rx="17" ry="4" fill="rgba(0,0,0,0.34)"/>
        <path d="M10 35C10 19 20 11 32 11s22 8 22 24l-12 18H22L10 35Z" fill="url(#ts_${t})" stroke="#ccfbf1" stroke-width="1.8" stroke-linejoin="round"/>
        <path d="M32 12v40M23 15l5 37M41 15l-5 37" stroke="#e6fffa" stroke-width="1.4" opacity="0.65"/>
        <circle cx="32" cy="34" r="4.5" fill="#fff7d6" opacity="0.9"/>
      </svg>`;case"obsidian_egg":return`<svg class="item-svg" viewBox="0 0 64 64" aria-hidden="true">
        <defs>
          <radialGradient id="oe_${t}" cx="36%" cy="32%" r="68%">
            <stop offset="0%" stop-color="#c7d2fe"/>
            <stop offset="45%" stop-color="#4338ca"/>
            <stop offset="100%" stop-color="#11102a"/>
          </radialGradient>
        </defs>
        <ellipse cx="32" cy="57" rx="14" ry="4" fill="rgba(0,0,0,0.34)"/>
        <path d="M32 8c11 0 18 17 18 30 0 10-8 16-18 16S14 48 14 38C14 25 21 8 32 8Z" fill="url(#oe_${t})" stroke="#e0e7ff" stroke-width="1.8"/>
        <path d="M22 27l5 4 5-5 5 6 5-3" fill="none" stroke="#fde047" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        <circle cx="26" cy="42" r="2" fill="#fde047"/>
        <circle cx="39" cy="39" r="1.6" fill="#fff"/>
      </svg>`;case"crimson_shroom":return`<svg class="item-svg" viewBox="0 0 64 64" aria-hidden="true">
        <defs>
          <radialGradient id="cs_${t}" cx="40%" cy="30%" r="65%">
            <stop offset="0%" stop-color="#ff9999"/>
            <stop offset="55%" stop-color="#dc2626"/>
            <stop offset="100%" stop-color="#7f1d1d"/>
          </radialGradient>
        </defs>
        <ellipse cx="32" cy="57" rx="15" ry="4" fill="rgba(0,0,0,0.34)"/>
        <rect x="24" y="33" width="16" height="22" rx="6" fill="#f5e6d3" stroke="#e5cdb0" stroke-width="1.5"/>
        <path d="M10 34C10 17 20 10 32 10s22 7 22 24H10Z" fill="url(#cs_${t})" stroke="#fee2e2" stroke-width="1.8" stroke-linejoin="round"/>
        <circle cx="23" cy="23" r="4" fill="#fff5e6" opacity="0.92"/>
        <circle cx="38" cy="19" r="3.2" fill="#fff5e6" opacity="0.92"/>
        <circle cx="43" cy="29" r="2.6" fill="#fff5e6" opacity="0.85"/>
        <circle cx="17" cy="30" r="2" fill="#fff5e6" opacity="0.8"/>
      </svg>`;case"jade_scroll":return`<svg class="item-svg" viewBox="0 0 64 64" aria-hidden="true">
        <defs>
          <linearGradient id="js_${t}" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#a7f3d0"/>
            <stop offset="55%" stop-color="#059669"/>
            <stop offset="100%" stop-color="#064e3b"/>
          </linearGradient>
        </defs>
        <ellipse cx="32" cy="57" rx="16" ry="4" fill="rgba(0,0,0,0.34)"/>
        <g transform="rotate(-14 32 32)">
          <rect x="20" y="9" width="24" height="46" rx="6" fill="url(#js_${t})" stroke="#d1fae5" stroke-width="1.7"/>
          <rect x="17" y="9" width="30" height="7" rx="3.5" fill="#d4af37" stroke="#fef08a" stroke-width="1.2"/>
          <rect x="17" y="48" width="30" height="7" rx="3.5" fill="#d4af37" stroke="#fef08a" stroke-width="1.2"/>
          <rect x="19" y="29" width="26" height="6" rx="2" fill="#f59e0b" stroke="#fef3c7" stroke-width="1"/>
          <circle cx="32" cy="32" r="5" fill="#ef4444" stroke="#fde68a" stroke-width="1.4"/>
        </g>
      </svg>`;case"cobalt_astrolabe":return`<svg class="item-svg" viewBox="0 0 64 64" aria-hidden="true">
        <defs>
          <radialGradient id="ca_${t}" cx="38%" cy="32%" r="65%">
            <stop offset="0%" stop-color="#bfdbfe"/>
            <stop offset="55%" stop-color="#2563eb"/>
            <stop offset="100%" stop-color="#1e3a8a"/>
          </radialGradient>
        </defs>
        <ellipse cx="32" cy="57" rx="15" ry="4" fill="rgba(0,0,0,0.34)"/>
        <circle cx="32" cy="31" r="19" fill="none" stroke="#eab308" stroke-width="3.2"/>
        <ellipse cx="32" cy="31" rx="22" ry="9" fill="none" stroke="#fde047" stroke-width="2" transform="rotate(-24 32 31)"/>
        <ellipse cx="32" cy="31" rx="22" ry="9" fill="none" stroke="#fde047" stroke-width="2" transform="rotate(34 32 31)"/>
        <circle cx="32" cy="31" r="10.5" fill="url(#ca_${t})" stroke="#dbeafe" stroke-width="1.5"/>
        <circle cx="29" cy="28" r="2.6" fill="#fff" opacity="0.85"/>
        <path d="M24 52h16M32 50v4" stroke="#facc15" stroke-width="3" stroke-linecap="round"/>
      </svg>`;case"sun_chalice":return`<svg class="item-svg" viewBox="0 0 64 64" aria-hidden="true">
        <defs>
          <linearGradient id="sc_${t}" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stop-color="#fef08a"/>
            <stop offset="50%" stop-color="#eab308"/>
            <stop offset="100%" stop-color="#a16207"/>
          </linearGradient>
        </defs>
        <ellipse cx="32" cy="57" rx="15" ry="4" fill="rgba(0,0,0,0.34)"/>
        <path d="M16 14h32c0 13-6 21-16 21S16 27 16 14Z" fill="url(#sc_${t})" stroke="#fef9c3" stroke-width="1.7" stroke-linejoin="round"/>
        <rect x="28" y="34" width="8" height="14" rx="2" fill="url(#sc_${t})"/>
        <ellipse cx="32" cy="51" rx="13" ry="4.5" fill="url(#sc_${t})" stroke="#fef9c3" stroke-width="1.2"/>
        <ellipse cx="32" cy="14" rx="16" ry="3.5" fill="#fef3c7"/>
        <polygon points="32,19 37,25 32,31 27,25" fill="#ef4444" stroke="#fecaca" stroke-width="1.1"/>
      </svg>`;case"violet_skull":return`<svg class="item-svg" viewBox="0 0 64 64" aria-hidden="true">
        <defs>
          <radialGradient id="vs_${t}" cx="38%" cy="30%" r="68%">
            <stop offset="0%" stop-color="#f3e8ff"/>
            <stop offset="50%" stop-color="#9333ea"/>
            <stop offset="100%" stop-color="#3b0764"/>
          </radialGradient>
        </defs>
        <ellipse cx="32" cy="57" rx="14" ry="4" fill="rgba(0,0,0,0.34)"/>
        <path d="M32 9c12 0 20 8.5 20 19 0 7.5-4 13-8 15.5V51a3 3 0 0 1-3 3H23a3 3 0 0 1-3-3v-7.5c-4-2.5-8-8-8-15.5 0-10.5 8-19 20-19Z" fill="url(#vs_${t})" stroke="#e9d5ff" stroke-width="1.7" stroke-linejoin="round"/>
        <ellipse cx="24" cy="30" rx="5.2" ry="6" fill="#1e102e"/>
        <ellipse cx="40" cy="30" rx="5.2" ry="6" fill="#1e102e"/>
        <circle cx="24" cy="29" r="1.8" fill="#fde047"/>
        <circle cx="40" cy="29" r="1.8" fill="#fde047"/>
        <path d="M30 39h4l-2-3.5L30 39Z" fill="#1e102e"/>
        <path d="M26 46v7M32 46v7M38 46v7" stroke="#1e102e" stroke-width="2" stroke-linecap="round"/>
      </svg>`;case"mint_lantern":return`<svg class="item-svg" viewBox="0 0 64 64" aria-hidden="true">
        <defs>
          <radialGradient id="ml_${t}" cx="50%" cy="50%" r="55%">
            <stop offset="0%" stop-color="#f7fee7"/>
            <stop offset="48%" stop-color="#a3e635"/>
            <stop offset="100%" stop-color="#3f6212"/>
          </radialGradient>
        </defs>
        <ellipse cx="32" cy="57" rx="14" ry="4" fill="rgba(0,0,0,0.34)"/>
        <path d="M24 14a8 8 0 0 1 16 0" fill="none" stroke="#a3a3a3" stroke-width="2.4"/>
        <path d="M18 20h28l-3 28H21l-3-28Z" fill="url(#ml_${t})" stroke="#ecfccb" stroke-width="1.8" stroke-linejoin="round"/>
        <rect x="16" y="16" width="32" height="5" rx="2.5" fill="#4b5563" stroke="#d1d5db" stroke-width="1"/>
        <rect x="18" y="48" width="28" height="5" rx="2.5" fill="#4b5563" stroke="#d1d5db" stroke-width="1"/>
        <path d="M32 20v28" stroke="#374151" stroke-width="2"/>
        <circle cx="32" cy="34" r="5" fill="#fffbeb" opacity="0.85"/>
      </svg>`;case"copper_bell":return`<svg class="item-svg" viewBox="0 0 64 64" aria-hidden="true">
        <defs>
          <linearGradient id="cb_${t}" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stop-color="#fde68a"/>
            <stop offset="48%" stop-color="#d97706"/>
            <stop offset="100%" stop-color="#78350f"/>
          </linearGradient>
        </defs>
        <ellipse cx="32" cy="57" rx="17" ry="4" fill="rgba(0,0,0,0.34)"/>
        <circle cx="32" cy="11" r="4.5" fill="none" stroke="#fde68a" stroke-width="2.6"/>
        <path d="M32 14c10 0 15 9 16 24l5 9H11l5-9c1-15 6-24 16-24Z" fill="url(#cb_${t})" stroke="#fef3c7" stroke-width="1.8" stroke-linejoin="round"/>
        <rect x="12" y="44" width="40" height="5" rx="2.5" fill="#f59e0b" stroke="#fef3c7" stroke-width="1"/>
        <circle cx="32" cy="52" r="5" fill="#fbbf24" stroke="#78350f" stroke-width="1.5"/>
        <path d="M23 24c-2 5-3 10-3 15" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" opacity="0.65"/>
      </svg>`;case"frost_lotus":return`<svg class="item-svg" viewBox="0 0 64 64" aria-hidden="true">
        <defs>
          <linearGradient id="fl_${t}" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="#cffafe"/>
            <stop offset="55%" stop-color="#06b6d4"/>
            <stop offset="100%" stop-color="#155e75"/>
          </linearGradient>
        </defs>
        <ellipse cx="32" cy="57" rx="18" ry="4" fill="rgba(0,0,0,0.34)"/>
        <path d="M32 11c6 10 9 20 0 36-9-16-6-26 0-36Z" fill="url(#fl_${t})" stroke="#ecfeff" stroke-width="1.6"/>
        <path d="M16 19c10 6 15 15 16 28-12-4-17-14-16-28Z" fill="url(#fl_${t})" stroke="#ecfeff" stroke-width="1.5"/>
        <path d="M48 19c-10 6-15 15-16 28 12-4 17-14 16-28Z" fill="url(#fl_${t})" stroke="#ecfeff" stroke-width="1.5"/>
        <path d="M8 34c11 0 19 6 24 15-11 2-20-3-24-15Z" fill="#0891b2" stroke="#cffafe" stroke-width="1.4"/>
        <path d="M56 34c-11 0-19 6-24 15 11 2 20-3 24-15Z" fill="#0891b2" stroke="#cffafe" stroke-width="1.4"/>
        <circle cx="32" cy="40" r="4" fill="#fef08a" stroke="#fff" stroke-width="1.2"/>
      </svg>`}}function dt(){return`<svg class="item-svg mystery-svg" viewBox="0 0 64 64" aria-hidden="true">
    <path d="M25 14h14v8c8 3 13 9 13 18 0 9-8 14-20 14S12 49 12 40c0-9 5-15 13-18v-8Z" fill="#2e213d" stroke="#8b7aa8" stroke-width="1.5" stroke-dasharray="3 2"/>
    <text x="32" y="42" text-anchor="middle" font-size="22" font-weight="800" fill="#d8c8f0">?</text>
  </svg>`}function ht(e=1){return e>=2?`<span class="ice-overlay ice-heavy" aria-hidden="true"><span class="ice-count">❄️${e}</span></span>`:'<span class="ice-overlay" aria-hidden="true"></span>'}function ut(e){return e>=45?{rank:4,nameJa:"王宮錬金術師の大書庫",nameEn:"Royal Grand Library",accent:"#fde047",nextStars:99}:e>=21?{rank:3,nameJa:"水晶の温室棚",nameEn:"Crystal Conservatory",accent:"#7cd4ff",nextStars:45}:e>=6?{rank:2,nameJa:"星見の真鍮アトリエ",nameEn:"Brass Stargazer Loft",accent:"#f5b82e",nextStars:21}:{rank:1,nameJa:"見習い魔女の木製棚",nameEn:"Apprentice Timber Shelf",accent:"#f59e0b",nextStars:6}}const Ze="alchemist_shelf_save_v1";function pt(){try{const e=localStorage.getItem(Ze);if(e){const o=JSON.parse(e);return{currentStage:Math.max(1,Number(o.currentStage??1)),maxStage:Math.max(1,Number(o.maxStage??1)),starsByStage:o.starsByStage??{},coins:Number(o.coins??80),undoCount:Number(o.undoCount??2),shuffleCount:Number(o.shuffleCount??1),trayTicketCount:Number(o.trayTicketCount??1),difficulty:o.difficulty==="hard"?"hard":"normal",matchCountsByItem:o.matchCountsByItem??{},lang:o.lang==="en"?"en":"ja",muted:!!o.muted}}}catch{}return{currentStage:1,maxStage:1,starsByStage:{},coins:80,undoCount:2,shuffleCount:1,trayTicketCount:1,difficulty:"normal",matchCountsByItem:{},lang:"ja",muted:!1}}let u=pt();I.isMuted=u.muted;function j(){try{localStorage.setItem(Ze,JSON.stringify(u))}catch{}}function yt(){return Object.values(u.starsByStage).reduce((e,o)=>e+o,0)}let ae="home",d=null,he=!1,q=new Set,ie=null,ue=!1,pe=!1,O=!1,le=[];function F(e,o){const t=window.setTimeout(()=>{le=le.filter(s=>s!==t),e()},o);le.push(t)}function Se(){for(const e of le)window.clearTimeout(e);le=[],q.clear(),ie=null,ue=!1,pe=!1,O=!1}const P=document.getElementById("app"),$=(e,o)=>u.lang==="ja"?e:o;function de(e,o=u.difficulty){Se(),I.unlock(),u.currentStage=Math.max(1,e),u.difficulty=o,d=it(u.currentStage,u.difficulty),ae="game",j(),B()}function Oe(e){return e.usedContinue?1:e.difficulty==="hard"?e.maxCombo>=3||e.maxDockUsed<=5?3:2:e.maxCombo>=4||e.maxDockUsed<=5?3:2}function Be(){pe=!0;const e=P.querySelector(".shelf-cabinet");e&&(e.classList.remove("cabinet-punch"),e.offsetWidth,e.classList.add("cabinet-punch")),F(()=>{pe=!1},220)}function Te(){ue=!0;const e=P.querySelector(".alchemy-dock");e&&(e.classList.remove("dock-match-flash"),e.offsetWidth,e.classList.add("dock-match-flash")),F(()=>{ue=!1},280)}function ke(){if(!d||d.status!=="cleared")return;const e=Oe(d),o=u.starsByStage[d.stageNumber]??0;e>o&&(u.starsByStage[d.stageNumber]=e);const t=d.difficulty==="hard"?30:d.isBossStage?20:0;u.coins+=25+e*10+t,d.stageNumber>=u.maxStage&&(u.maxStage=d.stageNumber+1),j(),I.playClear(),ft(),O=!1,F(B,260)}function ze(e,o,t){var l,c;if(!d||d.status!=="playing"){O=!1;return}const s=!o&&Le(d);if(!o&&!s){O=!1;return}s&&!O&&(O=!0,I.playClimaxFanfare(),B());const n=ce(d,!1,!1);if(!n){O=!1,B();return}u.matchCountsByItem[n.blastedType]=(u.matchCountsByItem[n.blastedType]??0)+1;const i=((l=P.querySelector(".alchemy-dock"))==null?void 0:l.getBoundingClientRect())??((c=P.querySelector(".shelf-cabinet"))==null?void 0:c.getBoundingClientRect()),a=n.sources.map(r=>{var f;return(f=P.querySelector(`[data-slot-shelf="${r.shelfIdx}"][data-slot-idx="${r.slotIdx}"]`))==null?void 0:f.getBoundingClientRect()}).filter(r=>!!r);if(i&&a.length>0){const r=K[n.blastedType];qe(i,a,s?"#fde047":r.glow),re(a[0],r.color,r.glow,n.scoreGained,d.combo,s?$("✨ フィニッシュ！","✨ CLIMAX!"):t??$("⚡ 連鎖バースト！","⚡ CHAIN BLAST!"))}else if(i){const r=K[n.blastedType];re(i,r.color,r.glow,n.scoreGained,d.combo,s?$("✨ フィニッシュ！","✨ CLIMAX!"):t??$("⚡ 連鎖バースト！","⚡ CHAIN BLAST!"))}if(I.playChainLightning(e),n.promotedSlots.length>0&&(q=new Set(n.promotedSlots.map(r=>`${r.shelfIdx}_${r.slotIdx}`)),I.playSlideForward(),F(()=>{q.clear()},320)),Be(),Te(),j(),B(),d.status==="cleared"){ke();return}F(()=>{ze(e+1,!1)},240)}function mt(e,o,t){var c;if(!d||d.status!=="playing")return;if(I.unlock(),!ye(d,e,o)){t.classList.remove("invalid-shake"),t.offsetWidth,t.classList.add("invalid-shake"),I.playInvalid();return}const s=t.getBoundingClientRect(),n=_e(d,e,o);if(!n.tapped||!n.pickedItem){I.playInvalid();return}if(n.promotedSlot){const r=`${n.promotedSlot.shelfIdx}_${n.promotedSlot.slotIdx}`;q.add(r),F(()=>{q.delete(r)},320)}ie=n.matchedType?null:n.insertedDockIdx??null,ie!==null&&F(()=>{ie=null},220),B();const i=K[n.pickedItem.type],a=P.querySelector(`[data-dock-idx="${Math.min(d.dockCapacity-1,n.insertedDockIdx??0)}"]`),l=(a==null?void 0:a.getBoundingClientRect())??((c=P.querySelector(".alchemy-dock"))==null?void 0:c.getBoundingClientRect());if(l&&ct(s,l,i.glow),n.matchedType){u.matchCountsByItem[n.matchedType]=(u.matchCountsByItem[n.matchedType]??0)+1,I.playMatch(n.combo??1),(n.unlockedShelfIndices.length>0||n.meltedCount>0)&&F(()=>I.playUnlock(),100),Be(),Te();const r=P.querySelector(`[data-dock-idx="${Math.min(d.dockCapacity-1,Math.max(0,n.matchCenterDockIdx??1))}"]`)??P.querySelector(".alchemy-dock"),f=r==null?void 0:r.getBoundingClientRect();if(f){const L=n.triggeredFever?$("🔥 フィーバー爆発!!","🔥 FEVER BLAST!!"):n.triggeredCatalyst?$("⚡ 触媒チェイン!!","⚡ CATALYST!!"):void 0;re(f,i.color,i.glow,n.scoreGained??100,n.combo??1,L)}if(j(),n.status==="cleared"){ke();return}const b=n.triggeredCatalyst||n.triggeredFever;if(b||Le(d)){const L=n.triggeredFever?$("🔥 フィーバー！","🔥 FEVER!"):$("⚡ 触媒連鎖！","⚡ CATALYST!");F(()=>ze(1,b,L),220)}}else I.playTapToDock(n.sameTypeCountInDock??1),n.promotedSlot&&I.playSlideForward(),j()}function Re(){if(!(!d||d.history.length===0)){if(u.undoCount>0)u.undoCount--;else if(u.coins>=15)u.coins-=15;else return;Ke(d),I.playPickup(),j(),B()}}function gt(){var n;if(!d||d.status!=="playing")return;if(u.trayTicketCount>0)u.trayTicketCount--;else if(u.coins>=25)u.coins-=25;else return;const e=ce(d,!1,!0);if(!e){B();return}u.matchCountsByItem[e.blastedType]=(u.matchCountsByItem[e.blastedType]??0)+1,e.promotedSlots.length>0&&(q=new Set(e.promotedSlots.map(i=>`${i.shelfIdx}_${i.slotIdx}`)),F(()=>{q.clear()},320));const o=(n=P.querySelector(".alchemy-dock"))==null?void 0:n.getBoundingClientRect(),t=e.sources.map(i=>{var a;return(a=P.querySelector(`[data-slot-shelf="${i.shelfIdx}"][data-slot-idx="${i.slotIdx}"]`))==null?void 0:a.getBoundingClientRect()}).filter(i=>!!i);I.playChainLightning(2),Be(),Te(),j(),B();const s=K[e.blastedType];o&&t.length>0&&qe(o,t,s.glow),o&&re(o,s.color,s.glow,e.scoreGained,d.combo,$("🪄 3本消去！","🪄 BLAST!!")),d.status==="cleared"&&ke()}function kt(){var o;if(!d||d.status!=="stuck")return;if(u.trayTicketCount>0)u.trayTicketCount--;else if(u.coins>=25)u.coins-=25;else return;const e=Qe(d);if(e){u.matchCountsByItem[e.blastedType]=(u.matchCountsByItem[e.blastedType]??0)+1,e.promotedSlots.length>0&&(q=new Set(e.promotedSlots.map(n=>`${n.shelfIdx}_${n.slotIdx}`)),F(()=>{q.clear()},320));const t=K[e.blastedType],s=(o=P.querySelector(".alchemy-dock"))==null?void 0:o.getBoundingClientRect();s&&re(s,t.color,t.glow,e.scoreGained,d.combo,$("🪄 枠+1 & 3本消去！","🪄 +1 SLOT & BLAST!"))}I.playUnlock(),j(),B(),d.status==="cleared"&&ke()}function vt(){d&&(u.shuffleCount>0?u.shuffleCount--:u.coins>=30?u.coins-=30:u.coins=0,tt(d,Date.now()),I.playShuffle(),j(),B())}function xt(){var s;if(document.querySelectorAll(".tut-hand").forEach(n=>n.remove()),ae!=="game"||!d||d.stageNumber!==1||d.difficulty!=="normal"||d.status!=="playing"||d.matchesCleared>0)return;let e=null;for(let n=0;n<d.shelves.length&&!e;n++)for(let i=0;i<3&&!(((s=d.shelves[n].front[i])==null?void 0:s.type)==="ruby_flask"&&(e=P.querySelector(`[data-tap-shelf="${n}"][data-tap-slot="${i}"]`),e));i++);if(!e)return;const o=e.getBoundingClientRect(),t=document.createElement("div");t.className="tut-hand",t.textContent="👆",t.style.setProperty("--tx",`${o.left+o.width/2-16}px`),t.style.setProperty("--ty",`${o.top+o.height*.58}px`),document.body.appendChild(t)}function bt(){if(!he)return"";const e=we.map(o=>{const t=K[o],s=u.matchCountsByItem[o]??0;return`<div class="coll-item ${s===0?"locked":""}">
      ${z(o,`col_${o}`)}
      <div>
        <div class="coll-name">${s===0?"？？？":$(t.ja,t.en)}</div>
        <div class="coll-count">${s} ${$("組","sets")}</div>
      </div>
    </div>`}).join("");return`<div class="modal-backdrop" id="coll-close-bg">
    <div class="modal-card">
      <div class="modal-title">${$("秘宝コレクション","Treasury")}</div>
      <div class="collection-grid">${e}</div>
      <button class="play-cta" style="height:46px;font-size:16px" id="coll-close-btn">${$("閉じる","Close")}</button>
    </div>
  </div>`}function Ve(){const e=yt(),o=ut(e),t=Math.min(100,Math.round(e/o.nextStars*100));return`<div class="home-screen">
    <div class="home-topbar">
      <div class="coin-pill">🪙 ${u.coins}　★ ${e}</div>
      <div class="home-top-btns">
        <button class="icon-btn" id="lang-btn">${u.lang==="ja"?"EN":"JP"}</button>
        <button class="icon-btn" id="mute-btn">${I.isMuted?"🔇":"🔊"}</button>
      </div>
    </div>

    <div class="home-hero">
      <div class="hero-title">ALCHEMIST SHELF</div>
      <div class="hero-sub">${$("1タップで集めて3つ揃える錬金パズル","1-Tap Auto-Sort Alchemy Puzzle")}</div>
      <div class="showcase-row">
        ${z("sapphire_prism","h1")}
        ${z("ruby_flask","h2")}
        ${z("golden_hourglass","h3")}
        ${z("emerald_cone","h4")}
      </div>
      <div class="atelier-badge">
        <div class="atelier-head">
          <span>Rank ${o.rank} · ${$(o.nameJa,o.nameEn)}</span>
          <span>★ ${e} / ${o.nextStars}</span>
        </div>
        <div class="progress-bar"><div class="progress-fill" style="width:${t}%"></div></div>
      </div>
    </div>

    <div class="home-actions">
      <div class="stage-select-row">
        <button class="stage-nav-btn" id="stage-prev" ${u.currentStage<=1?"disabled":""}>◀</button>
        <div class="stage-pill">STAGE ${u.currentStage}</div>
        <button class="stage-nav-btn" id="stage-next" ${u.currentStage>=u.maxStage?"disabled":""}>▶</button>
      </div>
      <div class="diff-toggle-row">
        <button class="diff-btn ${u.difficulty==="normal"?"active":""}" id="diff-normal-btn">${$("通常","NORMAL")}</button>
        <button class="diff-btn hard ${u.difficulty==="hard"?"active":""}" id="diff-hard-btn">${$("🔥 激ムズ (6枠)","🔥 HARD (6-Slot)")}</button>
      </div>
      <button class="play-cta" id="play-btn">▶ ${$(`STAGE ${u.currentStage} を遊ぶ`,`PLAY STAGE ${u.currentStage}`)}</button>
      <button class="secondary-cta" id="open-coll-btn">📖 ${$("秘宝コレクション図鑑","Alchemy Collection")}</button>
    </div>
  </div>
  ${bt()}`}function Ct(){if(!d)return Ve();const e=d.shelves.length<=2?"cols-1":d.shelves.length<=8?"cols-2":"cols-3",o=d.shelves.map((r,f)=>{const b=r.backLayers[0],L=b?`<div class="back-layer-peek">${b.map((v,w)=>`<div>${v?r.mysteryBack?dt():z(v.type,`bk_${f}_${w}`):""}</div>`).join("")}</div>`:"",C=r.front.map((v,w)=>{if(!v)return`<div class="slot" data-slot-shelf="${f}" data-slot-idx="${w}"></div>`;const T=q.has(`${f}_${w}`);return`<div class="slot" data-slot-shelf="${f}" data-slot-idx="${w}">
        <button class="item-btn tap-btn ${v.iceLayers>0?"frosted":""} ${T?"slot-pop-in":""}" data-tap-shelf="${f}" data-tap-slot="${w}" aria-label="${K[v.type].ja}">
          ${z(v.type,v.uid)}
          ${v.spark?'<span class="spark-badge" aria-hidden="true">⚡</span>':""}
          ${v.iceLayers>0?ht(v.iceLayers):""}
        </button>
      </div>`}).join("");return`<div class="shelf-box" data-shelf-idx="${f}">
      ${L}
      ${r.backLayers.length>0?`<span class="back-count-pill">+${r.backLayers.length}</span>`:""}
      <div class="shelf-row">${C}</div>
      ${r.chainLocks>0?`<div class="chain-overlay"><span class="lock-badge">🔒 ${r.chainLocks}</span></div>`:""}
    </div>`}).join(""),t=new Map;for(const r of d.dock)t.set(r.type,(t.get(r.type)??0)+1);const s=d.dock.length>=d.dockCapacity-1,n=Array.from({length:d.dockCapacity},(r,f)=>{const b=d.dock[f]??null;return`<div class="dock-slot ${(b?(t.get(b.type)??0)>=2:!1)?"dock-pair-ready":""} ${ie===f?"dock-land-pop":""}" data-dock-idx="${f}">
      ${b?`${z(b.type,`dk_${b.uid}`)}${b.spark?'<span class="spark-badge dock-spark" aria-hidden="true">⚡</span>':""}`:""}
    </div>`}).join(""),i=Oe(d),a=d.difficulty==="hard"?30:d.isBossStage?20:0,l=d.status==="cleared"?`<div class="modal-backdrop">
        <div class="modal-card">
          <div class="modal-title">${$(`STAGE ${d.stageNumber} クリア！`,`STAGE ${d.stageNumber} CLEAR!`)}</div>
          <div class="stars-row">${"★".repeat(i)}${"☆".repeat(3-i)}</div>
          <div class="stats-row">
            <span class="stat-chip">Max ×${Math.max(1,d.maxCombo)}</span>
            <span class="stat-chip">${$(`最大トレイ ${d.maxDockUsed}/${d.dockCapacity}`,`Peak ${d.maxDockUsed}/${d.dockCapacity}`)}</span>
            <span class="stat-chip">🪙 +${25+i*10+a}</span>
          </div>
          <button class="play-cta" id="next-stage-btn">${$("次のステージへ ▶","NEXT STAGE ▶")}</button>
          <button class="secondary-cta" id="modal-home-btn">${$("ホームへ","Home")}</button>
        </div>
      </div>`:"",c=d.status==="stuck"?`<div class="modal-backdrop">
        <div class="modal-card">
          <div class="modal-title">${$("トレイ満杯！","Tray Full!")}</div>
          <div class="hero-sub">${$("3本自動消去でトレイを空けて続けよう","Auto-blast 3 bottles to free space and continue")}</div>
          <button class="play-cta" style="height:50px;font-size:15px" id="stuck-rescue-btn">🪄 ${$("3本消去＋枠拡張で続ける","Blast 3 + Expand")} (${u.trayTicketCount>0?u.trayTicketCount:"🪙25"})</button>
          <button class="secondary-cta" id="stuck-undo-btn" ${d.history.length===0?"disabled":""}>↩ ${$("1手戻す","Undo")}</button>
          <button class="secondary-cta" id="stuck-retry-btn">↻ ${$("最初から","Restart")}</button>
        </div>
      </div>`:"";return`<div class="game-screen">
    <div class="game-topbar">
      <button class="icon-btn" id="home-btn">🏠</button>
      <div class="game-title-pill">
        <span>S${d.stageNumber}${d.difficulty==="hard"?" 🔥":d.isBossStage?" 👑":""}</span>
        <span style="color:var(--gold-soft)">${d.matchesCleared}/${d.totalTriplets}</span>
        ${d.combo>=2?`<span class="combo-pill">×${d.combo}</span>`:""}
      </div>
      <div class="home-top-btns">
        <button class="icon-btn" id="retry-btn">↻</button>
        <button class="icon-btn" id="mute-btn">${I.isMuted?"🔇":"🔊"}</button>
      </div>
    </div>

    <div class="fever-strip">
      <span class="fever-label">🔥 FEVER ${d.feverCharge}/${oe}</span>
      <div class="fever-bar ${d.feverCharge>=oe-1?"hot":""}"><div class="fever-fill" style="width:${Math.round(d.feverCharge/oe*100)}%"></div></div>
      <span class="dock-count-pill ${s?"danger":""}">🧪 ${d.dock.length}/${d.dockCapacity}</span>
    </div>

    <div class="shelf-cabinet ${e} ${pe?"cabinet-punch":""}">${o}</div>

    <div class="alchemy-dock ${s?"dock-danger":""} ${ue?"dock-match-flash":""}" style="--dock-cap:${d.dockCapacity}">
      <div class="dock-slots-row">${n}</div>
    </div>

    <div class="helper-bar">
      <button class="helper-btn" id="undo-btn" ${d.history.length===0?"disabled":""}>
        <span>↩ ${$("戻す","Undo")}</span>
        <span class="helper-count">${u.undoCount>0?u.undoCount:"🪙15"}</span>
      </button>
      <button class="helper-btn magnet-btn" id="magnet-btn">
        <span>🪄 ${$("3本消去","Blast 3")}</span>
        <span class="helper-count">${u.trayTicketCount>0?u.trayTicketCount:"🪙25"}</span>
      </button>
      <button class="helper-btn" id="shuffle-btn">
        <span>🔀 ${$("混ぜる","Shuffle")}</span>
        <span class="helper-count">${u.shuffleCount>0?u.shuffleCount:"🪙30"}</span>
      </button>
    </div>
  </div>
  ${l}
  ${c}
  ${O?`<div class="climax-banner">${$("✨ フィニッシュ！","✨ CLIMAX!!")}</div>`:""}`}function wt(){!d||d.status!=="playing"||P.querySelectorAll("[data-tap-shelf]").forEach(e=>{e.addEventListener("pointerdown",o=>{if(o.button!==0&&o.pointerType==="mouse")return;o.preventDefault();const t=Number(e.dataset.tapShelf),s=Number(e.dataset.tapSlot);mt(t,s,e)})})}function B(){var e,o,t,s,n,i,a,l,c,r,f,b,L,C,v,w,T,g,h,k,M;if(document.querySelectorAll(".tut-hand").forEach(A=>A.remove()),ae==="home"){P.innerHTML=Ve(),(e=document.getElementById("lang-btn"))==null||e.addEventListener("click",()=>{u.lang=u.lang==="ja"?"en":"ja",j(),B()}),(o=document.getElementById("mute-btn"))==null||o.addEventListener("click",()=>{u.muted=I.toggleMute(),j(),B()}),(t=document.getElementById("stage-prev"))==null||t.addEventListener("click",()=>{u.currentStage=Math.max(1,u.currentStage-1),j(),B()}),(s=document.getElementById("stage-next"))==null||s.addEventListener("click",()=>{u.currentStage=Math.min(u.maxStage,u.currentStage+1),j(),B()}),(n=document.getElementById("diff-normal-btn"))==null||n.addEventListener("click",()=>{u.difficulty="normal",j(),B()}),(i=document.getElementById("diff-hard-btn"))==null||i.addEventListener("click",()=>{u.difficulty="hard",j(),B()}),(a=document.getElementById("play-btn"))==null||a.addEventListener("click",()=>de(u.currentStage)),(l=document.getElementById("open-coll-btn"))==null||l.addEventListener("click",()=>{he=!0,B()}),(c=document.getElementById("coll-close-btn"))==null||c.addEventListener("click",()=>{he=!1,B()}),(r=document.getElementById("coll-close-bg"))==null||r.addEventListener("click",A=>{A.target.id==="coll-close-bg"&&(he=!1,B())});return}P.innerHTML=Ct(),(f=document.getElementById("home-btn"))==null||f.addEventListener("click",()=>{Se(),ae="home",B()}),(b=document.getElementById("modal-home-btn"))==null||b.addEventListener("click",()=>{Se(),ae="home",B()}),(L=document.getElementById("retry-btn"))==null||L.addEventListener("click",()=>de(u.currentStage)),(C=document.getElementById("stuck-retry-btn"))==null||C.addEventListener("click",()=>de(u.currentStage)),(v=document.getElementById("mute-btn"))==null||v.addEventListener("click",()=>{u.muted=I.toggleMute(),j(),B()}),(w=document.getElementById("undo-btn"))==null||w.addEventListener("click",Re),(T=document.getElementById("stuck-undo-btn"))==null||T.addEventListener("click",Re),(g=document.getElementById("magnet-btn"))==null||g.addEventListener("click",gt),(h=document.getElementById("stuck-rescue-btn"))==null||h.addEventListener("click",kt),(k=document.getElementById("shuffle-btn"))==null||k.addEventListener("click",vt),(M=document.getElementById("next-stage-btn"))==null||M.addEventListener("click",()=>{de(u.currentStage+1)}),wt(),xt()}lt();rt();B();
