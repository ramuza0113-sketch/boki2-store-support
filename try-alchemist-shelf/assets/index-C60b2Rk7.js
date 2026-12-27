var ge=Object.defineProperty;var ve=(e,t,s)=>t in e?ge(e,t,{enumerable:!0,configurable:!0,writable:!0,value:s}):e[t]=s;var J=(e,t,s)=>ve(e,typeof t!="symbol"?t+"":t,s);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const l of document.querySelectorAll('link[rel="modulepreload"]'))n(l);new MutationObserver(l=>{for(const o of l)if(o.type==="childList")for(const i of o.addedNodes)i.tagName==="LINK"&&i.rel==="modulepreload"&&n(i)}).observe(document,{childList:!0,subtree:!0});function s(l){const o={};return l.integrity&&(o.integrity=l.integrity),l.referrerPolicy&&(o.referrerPolicy=l.referrerPolicy),l.crossOrigin==="use-credentials"?o.credentials="include":l.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function n(l){if(l.ep)return;l.ep=!0;const o=s(l);fetch(l.href,o)}})();const Q=[523.25,587.33,659.25,783.99,880,1046.5,1174.66,1318.51];class xe{constructor(){J(this,"ctx",null);J(this,"isMuted",!1)}unlock(){try{if(!this.ctx){const t=window.AudioContext||window.webkitAudioContext;this.ctx=new t}this.ctx.state==="suspended"&&this.ctx.resume()}catch{}}toggleMute(){return this.isMuted=!this.isMuted,this.isMuted}getCtx(){return this.isMuted||(this.ctx||this.unlock(),!this.ctx||this.ctx.state==="suspended")?null:this.ctx}tone(t,s,n,l,o=0,i){const f=this.getCtx();if(!f)return;const r=f.currentTime+o,a=f.createOscillator(),d=f.createGain();a.type=n,a.frequency.setValueAtTime(t,r),i&&a.frequency.exponentialRampToValueAtTime(i,r+s),d.gain.setValueAtTime(1e-4,r),d.gain.linearRampToValueAtTime(l,r+.012),d.gain.exponentialRampToValueAtTime(1e-4,r+s),a.connect(d),d.connect(f.destination),a.start(r),a.stop(r+s+.02)}playPickup(){this.tone(880,.08,"sine",.08,0,1180),this.tone(1760,.05,"triangle",.03,.01)}playPlace(){this.tone(240,.09,"triangle",.14,0,130),this.tone(1280,.07,"sine",.05,.015,1020)}playInvalid(){this.tone(180,.12,"sawtooth",.05,0,130)}playMatch(t){var l;const s=Math.min(Q.length-1,Math.max(0,t-1)),n=Q[s];this.tone(n,.34,"sine",.14,0),this.tone(n*1.25,.32,"triangle",.09,.055),this.tone(n*1.5,.42,"sine",.12,.11),this.tone(n*2,.25,"sine",.06,.16);try{(l=navigator.vibrate)==null||l.call(navigator,t>=2?[18,20,26]:16)}catch{}}playUnlock(){this.tone(660,.14,"triangle",.09,0,990),this.tone(1320,.22,"sine",.08,.06,1760)}playShuffle(){for(let t=0;t<4;t++)this.tone(420+t*110,.08,"sine",.06,t*.045,620+t*140)}playClear(){var s;[523.25,659.25,783.99,1046.5,1318.51].forEach((n,l)=>this.tone(n,.55,"sine",.12,l*.075));try{(s=navigator.vibrate)==null||s.call(navigator,[25,30,45])}catch{}}}const $=new xe;function ee(e){return[e[0]?{...e[0]}:null,e[1]?{...e[1]}:null,e[2]?{...e[2]}:null]}function ce(e){return{id:e.id,front:ee(e.front),backLayers:e.backLayers.map(ee),chainLocks:e.chainLocks,mysteryBack:e.mysteryBack}}function j(e){return{...e,shelves:e.shelves.map(ce),traySlots:e.traySlots.map(t=>t?{...t}:null),history:[]}}function ke(e){return{shelves:e.shelves.map(ce),traySlots:e.traySlots.map(t=>t?{...t}:null),moves:e.moves,matchesCleared:e.matchesCleared,combo:e.combo,maxCombo:e.maxCombo,lastMatchAtMove:e.lastMatchAtMove,score:e.score,status:e.status}}function Se(e,t,s){const n=e.shelves[t];if(!n||n.chainLocks>0)return!1;const l=n.front[s];return!!(l&&l.iceLayers===0)}function be(e,t){return!!e.traySlots[t]}function K(e,t){return t.zone==="shelf"?Se(e,t.shelfIdx,t.slotIdx):be(e,t.trayIdx)}function E(e){if(e.chainLocks>0)return-1;for(let t=0;t<3;t++)if(e.front[t]===null)return t;return-1}function Ie(e){return e[0]===null&&e[1]===null&&e[2]===null}function Z(e){const t=e[0],s=e[1],n=e[2];return!t||!s||!n||t.iceLayers>0||s.iceLayers>0||n.iceLayers>0?null:t.type===s.type&&s.type===n.type?t.type:null}function fe(e){let t=0;for(const s of e.shelves)if(!(s.chainLocks>0))for(let n=0;n<3;n++)s.front[n]===null&&t++;for(const s of e.traySlots)s===null&&t++;return t}function Me(e){if(fe(e)===0)return!1;for(let t=0;t<e.shelves.length;t++){const s=e.shelves[t];if(!(s.chainLocks>0)){for(let n=0;n<3;n++)if(s.front[n]&&s.front[n].iceLayers===0)return!0}}for(const t of e.traySlots)if(t!==null)return!0;return!1}function U(e){const t=e.shelves.map(n=>{const l=n.front.map(o=>o?`${o.type[0]}${o.type[1]}${o.iceLayers}`:"_").sort().join("");return`${n.chainLocks}:${n.backLayers.length}:${l}`}),s=e.traySlots.map(n=>n?n.type:"_").sort().join(",");return`${t.join("|")}#${s}`}function $e(e,t=220){const s=fe(e);if(s===0)return!1;if(s>=3)return!0;const n=new Set([U(e)]),l=[j(e)];let o=0;for(;o<l.length&&n.size<t;){const i=l[o++],f=[];for(let r=0;r<i.shelves.length;r++){const a=i.shelves[r];if(!(a.chainLocks>0))for(let d=0;d<3;d++)a.front[d]&&a.front[d].iceLayers===0&&f.push({zone:"shelf",shelfIdx:r,slotIdx:d})}for(let r=0;r<i.traySlots.length;r++)i.traySlots[r]&&f.push({zone:"tray",trayIdx:r});for(const r of f){for(let a=0;a<i.shelves.length;a++){if(r.zone==="shelf"&&r.shelfIdx===a||E(i.shelves[a])===-1)continue;const d=j(i),p=V(d,r,{zone:"shelf",shelfIdx:a},!1);if(p.matchedShelfIdx!==void 0||p.promotedShelfIndices.length>0)return!0;const y=U(d);n.has(y)||(n.add(y),l.push(d))}for(let a=0;a<i.traySlots.length;a++){if(r.zone==="tray"||i.traySlots[a]!==null)continue;const d=j(i);if(V(d,r,{zone:"tray",trayIdx:a},!1).promotedShelfIndices.length>0)return!0;const y=U(d);n.has(y)||(n.add(y),l.push(d))}}}return n.size>=t}function V(e,t,s,n){if(e.status!=="playing"||!K(e,t))return{moved:!1,promotedShelfIndices:[],unlockedShelfIndices:[],meltedCount:0,status:e.status};let l=-1;if(s.zone==="shelf"){if(t.zone==="shelf"&&t.shelfIdx===s.shelfIdx)return{moved:!1,promotedShelfIndices:[],unlockedShelfIndices:[],meltedCount:0,status:e.status};const y=e.shelves[s.shelfIdx];if(!y||y.chainLocks>0)return{moved:!1,promotedShelfIndices:[],unlockedShelfIndices:[],meltedCount:0,status:e.status};if(s.slotIdx!==void 0&&y.front[s.slotIdx]===null?l=s.slotIdx:l=E(y),l===-1)return{moved:!1,promotedShelfIndices:[],unlockedShelfIndices:[],meltedCount:0,status:e.status}}else{if(t.zone==="tray"&&t.trayIdx===s.trayIdx)return{moved:!1,promotedShelfIndices:[],unlockedShelfIndices:[],meltedCount:0,status:e.status};if(s.trayIdx<0||s.trayIdx>=e.traySlots.length||e.traySlots[s.trayIdx]!==null)return{moved:!1,promotedShelfIndices:[],unlockedShelfIndices:[],meltedCount:0,status:e.status}}const o=t.zone==="shelf"?e.shelves[t.shelfIdx].front[t.slotIdx]:e.traySlots[t.trayIdx];t.zone==="shelf"?e.shelves[t.shelfIdx].front[t.slotIdx]=null:e.traySlots[t.trayIdx]=null,s.zone==="shelf"?e.shelves[s.shelfIdx].front[l]=o:e.traySlots[s.trayIdx]=o,e.moves+=1;const i=[],f=[];let r=0;if(t.zone==="shelf"){const y=e.shelves[t.shelfIdx];Ie(y.front)&&y.backLayers.length>0&&(y.front=y.backLayers.shift(),i.push(t.shelfIdx))}let a,d,p;if(s.zone==="shelf"){const y=e.shelves[s.shelfIdx],M=Z(y.front);if(M){a=s.shelfIdx,d=M,y.front=[null,null,null],e.matchesCleared+=1;const u=e.lastMatchAtMove>0&&e.moves-e.lastMatchAtMove<=4;e.combo=u?e.combo+1:1,e.maxCombo=Math.max(e.maxCombo,e.combo),e.lastMatchAtMove=e.moves,p=100*e.combo,e.score+=p;for(let h=0;h<e.shelves.length;h++){const x=e.shelves[h];x.chainLocks>0&&(x.chainLocks-=1,x.chainLocks===0&&f.push(h));for(let S=0;S<3;S++){const T=x.front[S];T&&T.iceLayers>0&&(T.iceLayers-=1,r++)}}y.backLayers.length>0&&(y.front=y.backLayers.shift(),i.push(s.shelfIdx))}}return e.matchesCleared>=e.totalTriplets?e.status="cleared":n&&(!Me(e)||!$e(e))&&(e.status="stuck"),{moved:!0,toShelfIdx:s.zone==="shelf"?s.shelfIdx:void 0,toSlotIdx:s.zone==="shelf"?l:void 0,toTrayIdx:s.zone==="tray"?s.trayIdx:void 0,matchedShelfIdx:a,matchedType:d,combo:e.combo,scoreGained:p,promotedShelfIndices:i,unlockedShelfIndices:f,meltedCount:r,status:e.status}}function de(e,t,s){if(e.status!=="playing"||!K(e,t))return{moved:!1,promotedShelfIndices:[],unlockedShelfIndices:[],meltedCount:0,status:e.status};const n=ke(e),l=V(e,t,s,!0);return l.moved&&(e.history.push(n),e.history.length>30&&e.history.shift()),l}function Le(e){const t=e.history.pop();return t?(e.shelves=t.shelves,e.traySlots=t.traySlots,e.moves=t.moves,e.matchesCleared=t.matchesCleared,e.combo=t.combo,e.maxCombo=t.maxCombo,e.lastMatchAtMove=t.lastMatchAtMove,e.score=t.score,e.status="playing",!0):!1}function we(e){return e.unlockedExtraTray?!1:(e.unlockedExtraTray=!0,e.traySlots.push(null),e.status==="stuck"&&(e.status="playing"),!0)}function Ce(e){return e.s=e.s*1664525+1013904223>>>0,e.s/4294967296}function Ee(e,t=Date.now()){const s={s:t>>>0||42},n=[];for(const r of e.shelves){r.chainLocks>0&&(r.chainLocks=Math.max(0,r.chainLocks-1));for(let a=0;a<3;a++)if(r.front[a]){const d=r.front[a];d.iceLayers>0&&(d.iceLayers=Math.max(0,d.iceLayers-1)),n.push(d),r.front[a]=null}for(const a of r.backLayers)for(let d=0;d<3;d++)a[d]&&(n.push(a[d]),a[d]=null)}for(let r=0;r<e.traySlots.length;r++)e.traySlots[r]&&(n.push(e.traySlots[r]),e.traySlots[r]=null);for(let r=n.length-1;r>0;r--){const a=Math.floor(Ce(s)*(r+1));[n[r],n[a]]=[n[a],n[r]]}for(const r of e.shelves)for(const a of r.backLayers)for(let d=0;d<3&&n.length>0;d++)a[d]=n.pop();const l=e.shelves.filter(r=>r.chainLocks===0),o=l.length>0?l:e.shelves;let i=o.length*3-2,f=0;for(let r=0;r<3&&n.length>0;r++)for(const a of o){if(n.length===0||f>=i)break;if(a.front[r]===null){const d=n.pop();a.front[r]=d,f++}}for(let r=0;r<e.traySlots.length&&n.length>0;r++)e.traySlots[r]===null&&(e.traySlots[r]=n.pop());for(const r of e.shelves)for(let a=0;a<3&&n.length>0;a++)r.front[a]===null&&(r.front[a]=n.pop());for(let r=0;r<e.shelves.length;r++){const a=e.shelves[r];if(Z(a.front)){const d=e.shelves.find((p,y)=>y!==r&&p.front.some(M=>M&&M.type!==a.front[0].type));if(d){const p=d.front.findIndex(M=>M&&M.type!==a.front[0].type),y=a.front[2];a.front[2]=d.front[p],d.front[p]=y}}}e.history=[],e.combo=0,e.status=e.matchesCleared>=e.totalTriplets?"cleared":"playing"}function _e(e){const t=e.front.map(s=>s?`${s.type}:${s.iceLayers}`:"_").sort().join(",");return`${e.chainLocks}|${e.backLayers.length}|${t}`}function te(e){const t=e.shelves.map(_e).sort().join(";"),s=e.traySlots.map(n=>n?n.type:"_").sort().join(",");return`${e.matchesCleared}#${t}#${s}`}function se(e){let t=e.matchesCleared*1e3,s=0;for(const n of e.shelves){if(n.chainLocks>0){t-=n.chainLocks*18;continue}const l=new Map;let o=0;for(const i of n.front)i?(o++,l.set(i.type,(l.get(i.type)??0)+1),i.iceLayers>0&&(t-=i.iceLayers*12)):s++;for(const i of l.values())i===2?t+=28:i===3&&(t+=90);o===0&&(t+=10),t-=n.backLayers.length*4}return t+=Math.min(s,6)*14,t}function Te(e,t=2200,s=!1){const n=j(e);s||(n.traySlots=[]);for(const i of n.shelves)if(Z(i.front))return!1;const l=new Set([te(n)]),o=[{board:n,h:se(n)}];for(;o.length>0&&l.size<t;){let i=0;for(let a=1;a<o.length;a++)o[a].h>o[i].h&&(i=a);const f=o.splice(i,1)[0].board;if(f.status==="cleared"||f.matchesCleared>=f.totalTriplets)return!0;const r=f.shelves.length;for(let a=0;a<r;a++){const d=f.shelves[a];if(d.chainLocks>0)continue;const p=new Set;for(let y=0;y<3;y++){const M=d.front[y];if(!(!M||M.iceLayers>0)&&!p.has(M.type)){p.add(M.type);for(let u=0;u<r;u++){if(u===a||E(f.shelves[u])===-1)continue;const h=j(f);if(!de(h,{zone:"shelf",shelfIdx:a,slotIdx:y},{zone:"shelf",shelfIdx:u}).moved)continue;if(h.status==="cleared")return!0;if(h.status==="stuck")continue;const S=te(h);l.has(S)||(l.add(S),o.push({board:h,h:se(h)}))}}}}o.length>180&&(o.sort((a,d)=>d.h-a.h),o.length=90)}return!1}const W=["ruby_flask","sapphire_prism","emerald_cone","golden_hourglass","amethyst_moon","astral_pearl","amber_honey","rose_twindrop","teal_shell","obsidian_egg"],O={ruby_flask:{id:"ruby_flask",ja:"紅蓮の丸瓶",en:"Ruby Flask",color:"#ff476c",glow:"#ff9eb2"},sapphire_prism:{id:"sapphire_prism",ja:"蒼氷の結晶",en:"Sapphire Prism",color:"#39a7ff",glow:"#b5e2ff"},emerald_cone:{id:"emerald_cone",ja:"翠露のフラスコ",en:"Emerald Cone",color:"#2ecc71",glow:"#a9f5c8"},golden_hourglass:{id:"golden_hourglass",ja:"黄金の砂時計",en:"Gold Hourglass",color:"#f5b82e",glow:"#ffeaa0"},amethyst_moon:{id:"amethyst_moon",ja:"紫月の雫石",en:"Amethyst Moon",color:"#a855f7",glow:"#e0c0ff"},astral_pearl:{id:"astral_pearl",ja:"星詠みの真珠",en:"Astral Pearl",color:"#e2e8f0",glow:"#fff8dc"},amber_honey:{id:"amber_honey",ja:"琥珀の蜜壺",en:"Amber Honey",color:"#f97316",glow:"#fed7aa"},rose_twindrop:{id:"rose_twindrop",ja:"薔薇の香水瓶",en:"Rose Twindrop",color:"#f472b6",glow:"#fbcfe8"},teal_shell:{id:"teal_shell",ja:"碧海の貝瓶",en:"Teal Shell",color:"#14b8a6",glow:"#99f6e4"},obsidian_egg:{id:"obsidian_egg",ja:"黒曜の星卵",en:"Obsidian Egg",color:"#6366f1",glow:"#c7d2fe"}};function he(e){return e.s=e.s*1664525+1013904223>>>0,e.s/4294967296}function ne(e,t){for(let s=e.length-1;s>0;s--){const n=Math.floor(he(t)*(s+1));[e[s],e[n]]=[e[n],e[s]]}}let Be=1;function z(e,t=0){return{uid:`it_${Be++}`,type:e,iceLayers:t}}function ze(e){const t=Math.max(1,Math.floor(e));if(t===1)return{stageNumber:1,shelfCount:2,itemTypes:1,triplets:1,backLayersPerShelf:0,lockedShelves:0,frostedItems:0,mysteryShelves:0,traySlots:0};if(t===2)return{stageNumber:2,shelfCount:3,itemTypes:3,triplets:3,backLayersPerShelf:1,lockedShelves:0,frostedItems:0,mysteryShelves:0,traySlots:1};if(t===3)return{stageNumber:3,shelfCount:4,itemTypes:4,triplets:4,backLayersPerShelf:1,lockedShelves:0,frostedItems:0,mysteryShelves:0,traySlots:1};if(t<=5)return{stageNumber:t,shelfCount:6,itemTypes:4,triplets:6,backLayersPerShelf:1,lockedShelves:0,frostedItems:0,mysteryShelves:0,traySlots:1};if(t<=9)return{stageNumber:t,shelfCount:6,itemTypes:5,triplets:7,backLayersPerShelf:1,lockedShelves:1,frostedItems:0,mysteryShelves:0,traySlots:1};if(t<=14)return{stageNumber:t,shelfCount:8,itemTypes:6,triplets:9,backLayersPerShelf:1,lockedShelves:1,frostedItems:1,mysteryShelves:0,traySlots:1};if(t<=20)return{stageNumber:t,shelfCount:8,itemTypes:7,triplets:11,backLayersPerShelf:2,lockedShelves:1,frostedItems:2,mysteryShelves:1,traySlots:1};const s=Math.min(3,Math.floor((t-20)/12));return{stageNumber:t,shelfCount:9,itemTypes:Math.min(10,7+s),triplets:Math.min(16,12+s),backLayersPerShelf:2,lockedShelves:1,frostedItems:Math.min(3,1+s),mysteryShelves:Math.min(2,1+Math.floor(s/2)),traySlots:1}}function oe(e,t){const s={s:t>>>0},n=W.slice(0,Math.min(W.length,Math.max(1,e.itemTypes))),l=[];for(let u=0;u<e.triplets;u++){const h=n[u%n.length];l.push(z(h),z(h),z(h))}ne(l,s);const o=Array.from({length:e.shelfCount},(u,h)=>({id:`shelf_${h}`,front:[null,null,null],backLayers:[],chainLocks:0,mysteryBack:!1})),i=l.length,f=Math.max(1,Math.min(i,e.shelfCount*3-Math.max(3,Math.ceil(e.shelfCount*.5)))),r=Math.max(0,i-f);let a=0;for(let u=0;u<e.backLayersPerShelf&&a<r;u++)for(let h=0;h<e.shelfCount&&a<r;h++){const x=[null,null,null];for(let S=0;S<3&&a<r;S++)x[S]=l.pop(),a++;(x[0]||x[1]||x[2])&&o[h].backLayers.push(x)}const d=o.map((u,h)=>h);ne(d,s);let p=0;for(let u=0;u<3&&l.length>0;u++)for(const h of d){if(l.length===0)break;o[h].front[u]=l.pop(),p++}for(let u=0;u<o.length;u++)if(Z(o[u].front))for(let h=0;h<o.length;h++){if(h===u)continue;const x=o[h].front.findIndex(S=>S&&S.type!==o[u].front[0].type);if(x!==-1){const S=o[u].front[2];o[u].front[2]=o[h].front[x],o[h].front[x]=S;break}}const y=[];if(e.lockedShelves>0){const u=o.map((h,x)=>({s:h,i:x,filled:h.front.filter(Boolean).length})).filter(h=>h.filled>=2);if(u.length>0){const h=u[Math.floor(he(s)*u.length)].i;o[h].chainLocks=e.stageNumber>=12?2:1,y.push(h)}}if(e.frostedItems>0){let u=0;for(let h=0;h<o.length&&u<e.frostedItems;h++)if(!y.includes(h))for(let x=0;x<3&&u<e.frostedItems;x++){const S=o[h].front[x];S&&S.iceLayers===0&&(S.iceLayers=1,u++)}}if(e.mysteryShelves>0){let u=0;for(const h of o){if(u>=e.mysteryShelves)break;h.backLayers.length>0&&(h.mysteryBack=!0,u++)}}let M=0;for(const u of o)if(!(u.chainLocks>0))for(const h of u.front)h===null&&M++;if(M===0&&p>0){o[0].chainLocks=0;const u=o[0].front[2];o[0].front[2]=null,u&&o[0].backLayers.push([u,null,null])}return{stageNumber:e.stageNumber,shelves:o,traySlots:Array.from({length:e.traySlots},()=>null),moves:0,matchesCleared:0,totalTriplets:e.triplets,combo:0,maxCombo:0,lastMatchAtMove:0,score:0,status:"playing",history:[],unlockedExtraTray:!1}}function Ae(e){const t=Math.max(1,Math.floor(e));if(t===1)return{stageNumber:1,shelves:[{id:"shelf_0",front:[z("ruby_flask"),z("ruby_flask"),null],backLayers:[],chainLocks:0},{id:"shelf_1",front:[null,z("ruby_flask"),null],backLayers:[],chainLocks:0}],traySlots:[],moves:0,matchesCleared:0,totalTriplets:1,combo:0,maxCombo:0,lastMatchAtMove:0,score:0,status:"playing",history:[],unlockedExtraTray:!1};const s=ze(t),n=t*7919+20261227;for(let o=0;o<36;o++){const i=oe(s,n+o*997);if(Te(i,2200,!1))return i}const l={...s,lockedShelves:0,frostedItems:0,backLayersPerShelf:1};return oe(l,n+55555)}function Pe(){const e=document.getElementById("bg-canvas");if(!e)return;const t=e.getContext("2d");if(!t)return;let s=0,n=0;const l=Array.from({length:28},()=>({x:Math.random(),y:Math.random(),r:1.2+Math.random()*2.2,vx:(Math.random()-.5)*.008,vy:-.006-Math.random()*.012,phase:Math.random()*Math.PI*2})),o=()=>{const f=Math.min(window.devicePixelRatio||1,2);s=window.innerWidth,n=window.innerHeight,e.width=Math.floor(s*f),e.height=Math.floor(n*f),t.setTransform(f,0,0,f,0,0)};o(),window.addEventListener("resize",o,{passive:!0});const i=f=>{const r=f*.001;t.clearRect(0,0,s,n);for(const a of l){a.x+=a.vx*.016,a.y+=a.vy*.016,a.y<-.04&&(a.y=1.04,a.x=Math.random()),a.x<-.04&&(a.x=1.04),a.x>1.04&&(a.x=-.04);const d=.2+.35*(.5+.5*Math.sin(r*1.8+a.phase));t.fillStyle=`rgba(255, 224, 148, ${d.toFixed(3)})`,t.beginPath(),t.arc(a.x*s,a.y*n,a.r,0,Math.PI*2),t.fill()}requestAnimationFrame(i)};requestAnimationFrame(i)}let _=null,g=null,G=null,X=0;const B=[],P=[],N=[];function le(){if(!_)return;const e=Math.min(window.devicePixelRatio||1,2);_.width=Math.floor(window.innerWidth*e),_.height=Math.floor(window.innerHeight*e),g==null||g.setTransform(e,0,0,e,0,0)}function Ne(){_=document.getElementById("fx-canvas"),_&&(g=_.getContext("2d"),le(),window.addEventListener("resize",le,{passive:!0}))}function ue(e){if(!g||!_){G=null;return}const t=Math.min(.05,Math.max(.001,(e-X)/1e3));X=e,g.clearRect(0,0,window.innerWidth,window.innerHeight);for(let s=P.length-1;s>=0;s--){const n=P[s];if(n.life+=t,n.life>=n.maxLife){P.splice(s,1);continue}const l=n.life/n.maxLife,o=n.r0+(n.r1-n.r0)*(1-(1-l)*(1-l));g.save(),g.globalAlpha=(1-l)*.85,g.strokeStyle=n.color,g.lineWidth=4*(1-l)+1,g.beginPath(),g.arc(n.x,n.y,o,0,Math.PI*2),g.stroke(),g.restore()}for(let s=B.length-1;s>=0;s--){const n=B[s];if(n.life+=t,n.life>=n.maxLife){B.splice(s,1);continue}n.x+=n.vx*t,n.y+=n.vy*t,n.vy+=260*t;const l=1-n.life/n.maxLife;g.save(),g.globalAlpha=l,g.fillStyle=n.color,g.beginPath(),g.arc(n.x,n.y,n.size*(.4+.6*l),0,Math.PI*2),g.fill(),g.restore()}for(let s=N.length-1;s>=0;s--){const n=N[s];if(n.life+=t,n.life>=n.maxLife){N.splice(s,1);continue}n.y+=n.vy*t;const l=1-Math.pow(n.life/n.maxLife,2);g.save(),g.globalAlpha=l,g.font=`900 ${n.size}px system-ui, -apple-system, sans-serif`,g.textAlign="center",g.lineWidth=5,g.strokeStyle="rgba(28, 16, 12, 0.9)",g.strokeText(n.text,n.x,n.y),g.fillStyle=n.color,g.fillText(n.text,n.x,n.y),g.restore()}B.length>0||P.length>0||N.length>0?G=requestAnimationFrame(ue):G=null}function me(){G===null&&(X=performance.now(),G=requestAnimationFrame(ue))}function je(e,t,s,n,l){const o=e.left+e.width/2,i=e.top+e.height/2;P.push({x:o,y:i,r0:16,r1:Math.max(e.width*.65,84),color:s,life:0,maxLife:.42});for(let f=0;f<24;f++){const r=Math.PI*2*f/24+(Math.random()-.5)*.28,a=85+Math.random()*175;B.push({x:o+(Math.random()-.5)*38,y:i+(Math.random()-.5)*14,vx:Math.cos(r)*a,vy:Math.sin(r)*a-90,size:3.5+Math.random()*4.5,color:f%3===0?"#fff6c4":f%2===0?s:t,life:0,maxLife:.48+Math.random()*.26})}N.push({x:o,y:i-8,vy:-62,text:l>=2?`COMBO ×${l}!`:`+${n}`,color:l>=2?"#ffe680":"#fff7d6",size:l>=2?22:19,life:0,maxLife:.78}),me()}function Ge(){const e=window.innerWidth,t=["#ffd43b","#ff6b8b","#7cd4ff","#69db7c","#d0bfff","#fff3c4"];for(let s=0;s<65;s++)B.push({x:e*.5+(Math.random()-.5)*120,y:window.innerHeight*.36,vx:(Math.random()-.5)*360,vy:-220-Math.random()*190,size:4+Math.random()*4,color:t[s%t.length],life:0,maxLife:1+Math.random()*.6});me()}function w(e,t=""){const s=`${e}_${t}`.replace(/[^a-zA-Z0-9_]/g,"");switch(e){case"ruby_flask":return`<svg class="item-svg" viewBox="0 0 64 64" aria-hidden="true">
        <defs>
          <radialGradient id="rf_${s}" cx="38%" cy="38%" r="62%">
            <stop offset="0%" stop-color="#ff9fb4"/>
            <stop offset="55%" stop-color="#e62b57"/>
            <stop offset="100%" stop-color="#7d0b28"/>
          </radialGradient>
        </defs>
        <ellipse cx="32" cy="57" rx="16" ry="4" fill="rgba(0,0,0,0.34)"/>
        <rect x="26" y="7" width="12" height="8" rx="3" fill="#c48a4f" stroke="#f7dfa4" stroke-width="1.2"/>
        <rect x="24" y="14" width="16" height="4" rx="2" fill="#e0b858"/>
        <path d="M27 18h10v7c9 3 15 10 15 19 0 9-9 13-20 13s-20-4-20-13c0-9 6-16 15-19v-7Z" fill="rgba(255,235,242,0.22)" stroke="#ffe2ec" stroke-width="1.8"/>
        <path d="M15 39c0-3 6-4 17-4s17 1 17 4c0 9-7 15-17 15s-17-6-17-15Z" fill="url(#rf_${s})"/>
        <ellipse cx="32" cy="37" rx="15" ry="3.2" fill="#ff96ae" opacity="0.85"/>
        <circle cx="26" cy="45" r="2.2" fill="#fff2f6" opacity="0.8"/>
        <circle cx="37" cy="49" r="1.6" fill="#fff2f6" opacity="0.7"/>
        <path d="M19 36c1-6 4-10 8-12" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" opacity="0.75"/>
      </svg>`;case"sapphire_prism":return`<svg class="item-svg" viewBox="0 0 64 64" aria-hidden="true">
        <defs>
          <linearGradient id="sp_${s}" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#c4ecff"/>
            <stop offset="48%" stop-color="#2e9aff"/>
            <stop offset="100%" stop-color="#123d8a"/>
          </linearGradient>
        </defs>
        <ellipse cx="32" cy="57" rx="15" ry="4" fill="rgba(0,0,0,0.34)"/>
        <polygon points="32,7 50,24 44,54 20,54 14,24" fill="url(#sp_${s})" stroke="#d9f4ff" stroke-width="1.7" stroke-linejoin="round"/>
        <polygon points="32,7 41,26 32,54 23,26" fill="rgba(255,255,255,0.22)"/>
        <polygon points="32,7 50,24 41,26" fill="rgba(255,255,255,0.35)"/>
        <polygon points="14,24 23,26 32,7" fill="rgba(180,235,255,0.4)"/>
        <path d="M23 26h18" stroke="#fff" stroke-width="1.4" opacity="0.7"/>
        <circle cx="32" cy="22" r="2.2" fill="#fff" opacity="0.9"/>
      </svg>`;case"emerald_cone":return`<svg class="item-svg" viewBox="0 0 64 64" aria-hidden="true">
        <defs>
          <linearGradient id="ec_${s}" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="#a8f5c7"/>
            <stop offset="45%" stop-color="#1ebd68"/>
            <stop offset="100%" stop-color="#0b5c34"/>
          </linearGradient>
        </defs>
        <ellipse cx="32" cy="57" rx="18" ry="4" fill="rgba(0,0,0,0.34)"/>
        <rect x="27" y="7" width="10" height="7" rx="2.5" fill="#b8844c" stroke="#f7dfa4" stroke-width="1.2"/>
        <path d="M26 14h12v10l14 25c2 3.5-.5 6.5-4.5 6.5H16.5c-4 0-6.5-3-4.5-6.5L26 24V14Z" fill="rgba(220,255,235,0.2)" stroke="#c7ffdc" stroke-width="1.8" stroke-linejoin="round"/>
        <path d="M20 35h24l7 15.5c1 2.2-.5 3.5-3 3.5H16c-2.5 0-4-1.3-3-3.5L20 35Z" fill="url(#ec_${s})"/>
        <ellipse cx="32" cy="35" rx="12" ry="2.6" fill="#9ff5c3" opacity="0.9"/>
        <circle cx="28" cy="44" r="2.4" fill="#e6fff0" opacity="0.75"/>
        <circle cx="38" cy="48" r="1.8" fill="#e6fff0" opacity="0.65"/>
        <path d="M27 28l-6 12" stroke="#fff" stroke-width="2.2" stroke-linecap="round" opacity="0.7"/>
      </svg>`;case"golden_hourglass":return`<svg class="item-svg" viewBox="0 0 64 64" aria-hidden="true">
        <defs>
          <linearGradient id="gh_${s}" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stop-color="#fff0ab"/>
            <stop offset="50%" stop-color="#e39d1b"/>
            <stop offset="100%" stop-color="#8c5404"/>
          </linearGradient>
        </defs>
        <ellipse cx="32" cy="57" rx="16" ry="4" fill="rgba(0,0,0,0.34)"/>
        <rect x="16" y="8" width="32" height="5" rx="2.5" fill="url(#gh_${s})" stroke="#fff3c4" stroke-width="1"/>
        <rect x="16" y="51" width="32" height="5" rx="2.5" fill="url(#gh_${s})" stroke="#fff3c4" stroke-width="1"/>
        <path d="M20 13h24c0 9-5 15-10 19 5 4 10 10 10 19H20c0-9 5-15 10-19-5-4-10-10-10-19Z" fill="rgba(255,244,200,0.2)" stroke="#ffe89c" stroke-width="1.8"/>
        <path d="M24 21h16c-1 4-4 7-8 9-4-2-7-5-8-9Z" fill="#ffd447"/>
        <path d="M23 50c1-6 5-9 9-12 4 3 8 6 9 12H23Z" fill="#f5b82e"/>
        <line x1="32" y1="30" x2="32" y2="41" stroke="#ffe887" stroke-width="2" stroke-dasharray="2 2"/>
      </svg>`;case"amethyst_moon":return`<svg class="item-svg" viewBox="0 0 64 64" aria-hidden="true">
        <defs>
          <radialGradient id="am_${s}" cx="35%" cy="35%" r="68%">
            <stop offset="0%" stop-color="#f0d6ff"/>
            <stop offset="52%" stop-color="#a855f7"/>
            <stop offset="100%" stop-color="#4c1d95"/>
          </radialGradient>
        </defs>
        <ellipse cx="32" cy="57" rx="14" ry="4" fill="rgba(0,0,0,0.34)"/>
        <path d="M40 9a22 22 0 1 0 12 36A17 17 0 1 1 40 9Z" fill="url(#am_${s})" stroke="#f2dbff" stroke-width="1.8" stroke-linejoin="round"/>
        <path d="M43 17l1.8 4.4 4.7.4-3.6 3.1 1.1 4.6-4-2.4-4 2.4 1.1-4.6-3.6-3.1 4.7-.4L43 17Z" fill="#ffe89e"/>
        <path d="M24 19a16 16 0 0 0-4 14" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" opacity="0.65"/>
      </svg>`;case"astral_pearl":return`<svg class="item-svg" viewBox="0 0 64 64" aria-hidden="true">
        <defs>
          <radialGradient id="ap_${s}" cx="35%" cy="30%" r="65%">
            <stop offset="0%" stop-color="#ffffff"/>
            <stop offset="58%" stop-color="#dbeafe"/>
            <stop offset="100%" stop-color="#64748b"/>
          </radialGradient>
        </defs>
        <ellipse cx="32" cy="57" rx="15" ry="4" fill="rgba(0,0,0,0.34)"/>
        <circle cx="32" cy="31" r="18" fill="url(#ap_${s})" stroke="#fff" stroke-width="1.5"/>
        <ellipse cx="32" cy="31" rx="26" ry="7.5" fill="none" stroke="#fde047" stroke-width="2.3" transform="rotate(-18 32 31)"/>
        <path d="M20 22a11 11 0 0 1 12-5" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity="0.9"/>
        <circle cx="48" cy="18" r="2.6" fill="#fff7b0"/>
      </svg>`;case"amber_honey":return`<svg class="item-svg" viewBox="0 0 64 64" aria-hidden="true">
        <defs>
          <linearGradient id="ah_${s}" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="#ffd591"/>
            <stop offset="50%" stop-color="#f97316"/>
            <stop offset="100%" stop-color="#9a3412"/>
          </linearGradient>
        </defs>
        <ellipse cx="32" cy="57" rx="16" ry="4" fill="rgba(0,0,0,0.34)"/>
        <rect x="20" y="11" width="24" height="7" rx="3" fill="#a86434" stroke="#fde68a" stroke-width="1.2"/>
        <rect x="14" y="19" width="36" height="35" rx="12" fill="url(#ah_${s})" stroke="#fed7aa" stroke-width="1.8"/>
        <polygon points="32,26 40,31 40,40 32,45 24,40 24,31" fill="none" stroke="#fff3c4" stroke-width="1.7" opacity="0.85"/>
        <path d="M20 28c1-3 3-5 6-5" fill="none" stroke="#fff" stroke-width="2.5" stroke-linecap="round" opacity="0.72"/>
      </svg>`;case"rose_twindrop":return`<svg class="item-svg" viewBox="0 0 64 64" aria-hidden="true">
        <defs>
          <radialGradient id="rt_${s}" cx="36%" cy="34%" r="68%">
            <stop offset="0%" stop-color="#ffd6e8"/>
            <stop offset="55%" stop-color="#ec4899"/>
            <stop offset="100%" stop-color="#831843"/>
          </radialGradient>
        </defs>
        <ellipse cx="32" cy="57" rx="15" ry="4" fill="rgba(0,0,0,0.34)"/>
        <circle cx="32" cy="12" r="5" fill="#fbcfe8" stroke="#fff" stroke-width="1.2"/>
        <path d="M32 53C18 42 12 34 12 25c0-6.5 5-11 11-11 4 0 7.2 2 9 5 1.8-3 5-5 9-5 6 0 11 4.5 11 11 0 9-6 17-20 28Z" fill="url(#rt_${s})" stroke="#ffe4f2" stroke-width="1.8" stroke-linejoin="round"/>
        <path d="M19 25c0-3.5 2.5-6 6-6" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" opacity="0.8"/>
      </svg>`;case"teal_shell":return`<svg class="item-svg" viewBox="0 0 64 64" aria-hidden="true">
        <defs>
          <linearGradient id="ts_${s}" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="#99f6e4"/>
            <stop offset="55%" stop-color="#14b8a6"/>
            <stop offset="100%" stop-color="#115e59"/>
          </linearGradient>
        </defs>
        <ellipse cx="32" cy="57" rx="17" ry="4" fill="rgba(0,0,0,0.34)"/>
        <path d="M10 35C10 19 20 11 32 11s22 8 22 24l-12 18H22L10 35Z" fill="url(#ts_${s})" stroke="#ccfbf1" stroke-width="1.8" stroke-linejoin="round"/>
        <path d="M32 12v40M23 15l5 37M41 15l-5 37" stroke="#e6fffa" stroke-width="1.4" opacity="0.65"/>
        <circle cx="32" cy="34" r="4.5" fill="#fff7d6" opacity="0.9"/>
      </svg>`;case"obsidian_egg":return`<svg class="item-svg" viewBox="0 0 64 64" aria-hidden="true">
        <defs>
          <radialGradient id="oe_${s}" cx="36%" cy="32%" r="68%">
            <stop offset="0%" stop-color="#c7d2fe"/>
            <stop offset="45%" stop-color="#4338ca"/>
            <stop offset="100%" stop-color="#11102a"/>
          </radialGradient>
        </defs>
        <ellipse cx="32" cy="57" rx="14" ry="4" fill="rgba(0,0,0,0.34)"/>
        <path d="M32 8c11 0 18 17 18 30 0 10-8 16-18 16S14 48 14 38C14 25 21 8 32 8Z" fill="url(#oe_${s})" stroke="#e0e7ff" stroke-width="1.8"/>
        <path d="M22 27l5 4 5-5 5 6 5-3" fill="none" stroke="#fde047" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        <circle cx="26" cy="42" r="2" fill="#fde047"/>
        <circle cx="39" cy="39" r="1.6" fill="#fff"/>
      </svg>`}}function He(){return`<svg class="item-svg mystery-svg" viewBox="0 0 64 64" aria-hidden="true">
    <path d="M25 14h14v8c8 3 13 9 13 18 0 9-8 14-20 14S12 49 12 40c0-9 5-15 13-18v-8Z" fill="#2e213d" stroke="#8b7aa8" stroke-width="1.5" stroke-dasharray="3 2"/>
    <text x="32" y="42" text-anchor="middle" font-size="22" font-weight="800" fill="#d8c8f0">?</text>
  </svg>`}function Re(){return'<span class="ice-overlay" aria-hidden="true"></span>'}function qe(e){return e>=45?{rank:4,nameJa:"王宮錬金術師の大書庫",nameEn:"Royal Grand Library",accent:"#fde047",nextStars:99}:e>=21?{rank:3,nameJa:"水晶の温室棚",nameEn:"Crystal Conservatory",accent:"#7cd4ff",nextStars:45}:e>=6?{rank:2,nameJa:"星見の真鍮アトリエ",nameEn:"Brass Stargazer Loft",accent:"#f5b82e",nextStars:21}:{rank:1,nameJa:"見習い魔女の木製棚",nameEn:"Apprentice Timber Shelf",accent:"#f59e0b",nextStars:6}}const ye="alchemist_shelf_save_v1";function Oe(){try{const e=localStorage.getItem(ye);if(e){const t=JSON.parse(e);return{currentStage:Math.max(1,Number(t.currentStage??1)),maxStage:Math.max(1,Number(t.maxStage??1)),starsByStage:t.starsByStage??{},coins:Number(t.coins??120),undoCount:Number(t.undoCount??3),shuffleCount:Number(t.shuffleCount??2),matchCountsByItem:t.matchCountsByItem??{},lang:t.lang==="en"?"en":"ja",muted:!!t.muted}}}catch{}return{currentStage:1,maxStage:1,starsByStage:{},coins:120,undoCount:3,shuffleCount:2,matchCountsByItem:{},lang:"ja",muted:!1}}let m=Oe();$.isMuted=m.muted;function L(){try{localStorage.setItem(ye,JSON.stringify(m))}catch{}}function Fe(){return Object.values(m.starsByStage).reduce((e,t)=>e+t,0)}let H="home",c=null,v=null,q=!1,F=null,b=null;const C=document.getElementById("app"),I=(e,t)=>m.lang==="ja"?e:t;function R(e){$.unlock(),m.currentStage=Math.max(1,e),c=Ae(m.currentStage),v=null,F=null,H="game",L(),k()}function D(e,t){return!e||e.zone!==t.zone?!1:e.zone==="shelf"&&t.zone==="shelf"?e.shelfIdx===t.shelfIdx&&e.slotIdx===t.slotIdx:e.zone==="tray"&&t.zone==="tray"?e.trayIdx===t.trayIdx:!1}function A(e,t){if(!c)return;const s=de(c,e,t);if(v=null,!s.moved){$.playInvalid(),k();return}if($.playPlace(),s.matchedShelfIdx!==void 0&&s.matchedType){F=s.matchedShelfIdx;const n=O[s.matchedType];m.matchCountsByItem[s.matchedType]=(m.matchCountsByItem[s.matchedType]??0)+1,$.playMatch(s.combo??1),(s.unlockedShelfIndices.length>0||s.meltedCount>0)&&window.setTimeout(()=>$.playUnlock(),120);const l=C.querySelector(`[data-shelf-idx="${s.matchedShelfIdx}"]`),o=l==null?void 0:l.getBoundingClientRect();k(),o&&je(o,n.color,n.glow,s.scoreGained??100,s.combo??1),window.setTimeout(()=>{F=null},380)}else k();if(s.status==="cleared"&&c){const n=c.maxCombo>=2||c.moves<=c.totalTriplets*3?3:2,l=m.starsByStage[c.stageNumber]??0;n>l&&(m.starsByStage[c.stageNumber]=n),m.coins+=25+n*10,c.stageNumber>=m.maxStage&&(m.maxStage=c.stageNumber+1),L(),$.playClear(),Ge(),window.setTimeout(k,280)}else L()}function Ze(){if(document.querySelectorAll(".tut-hand").forEach(o=>o.remove()),H!=="game"||!c||c.stageNumber!==1||c.status!=="playing"||c.moves>0)return;const e=C.querySelector('[data-pick-shelf="1"][data-pick-slot="1"]'),t=C.querySelector('[data-shelf-idx="0"]');if(!e||!t)return;const s=e.getBoundingClientRect(),n=t.getBoundingClientRect(),l=document.createElement("div");l.className="tut-hand",l.textContent="👆",l.style.setProperty("--x0",`${s.left+s.width/2-16}px`),l.style.setProperty("--y0",`${s.top+s.height*.45}px`),l.style.setProperty("--x1",`${n.left+n.width*.78-16}px`),l.style.setProperty("--y1",`${n.top+n.height*.45}px`),document.body.appendChild(l)}function Ye(){if(!q)return"";const e=W.map(t=>{const s=O[t],n=m.matchCountsByItem[t]??0;return`<div class="coll-item ${n===0?"locked":""}">
      ${w(t,`col_${t}`)}
      <div>
        <div class="coll-name">${n===0?"？？？":I(s.ja,s.en)}</div>
        <div class="coll-count">${n} ${I("組","sets")}</div>
      </div>
    </div>`}).join("");return`<div class="modal-backdrop" id="coll-close-bg">
    <div class="modal-card">
      <div class="modal-title">${I("秘宝コレクション","Treasury")}</div>
      <div class="collection-grid">${e}</div>
      <button class="play-cta" style="height:46px;font-size:16px" id="coll-close-btn">${I("閉じる","Close")}</button>
    </div>
  </div>`}function pe(){const e=Fe(),t=qe(e),s=Math.min(100,Math.round(e/t.nextStars*100));return`<div class="home-screen">
    <div class="home-topbar">
      <div class="coin-pill">🪙 ${m.coins}　★ ${e}</div>
      <div class="home-top-btns">
        <button class="icon-btn" id="lang-btn">${m.lang==="ja"?"EN":"JP"}</button>
        <button class="icon-btn" id="mute-btn">${$.isMuted?"🔇":"🔊"}</button>
      </div>
    </div>

    <div class="home-hero">
      <div class="hero-title">ALCHEMIST SHELF</div>
      <div class="hero-sub">${I("魔女の整理棚 — 3つ揃えて調合パズル","Cozy 3-Match Alchemy Shelf Puzzle")}</div>
      <div class="showcase-row">
        ${w("sapphire_prism","h1")}
        ${w("ruby_flask","h2")}
        ${w("golden_hourglass","h3")}
        ${w("emerald_cone","h4")}
      </div>
      <div class="atelier-badge">
        <div class="atelier-head">
          <span>Rank ${t.rank} · ${I(t.nameJa,t.nameEn)}</span>
          <span>★ ${e} / ${t.nextStars}</span>
        </div>
        <div class="progress-bar"><div class="progress-fill" style="width:${s}%"></div></div>
      </div>
    </div>

    <div class="home-actions">
      <div class="stage-select-row">
        <button class="stage-nav-btn" id="stage-prev" ${m.currentStage<=1?"disabled":""}>◀</button>
        <div class="stage-pill">STAGE ${m.currentStage}</div>
        <button class="stage-nav-btn" id="stage-next" ${m.currentStage>=m.maxStage?"disabled":""}>▶</button>
      </div>
      <button class="play-cta" id="play-btn">▶ ${I(`STAGE ${m.currentStage} を遊ぶ`,`PLAY STAGE ${m.currentStage}`)}</button>
      <button class="secondary-cta" id="open-coll-btn">📖 ${I("秘宝コレクション図鑑","Alchemy Collection")}</button>
    </div>
  </div>
  ${Ye()}`}function Je(){if(!c)return pe();const e=c.shelves.length<=2?"cols-1":c.shelves.length<=8?"cols-2":"cols-3",t=c.shelves.map((i,f)=>{const r=i.backLayers[0],a=r?`<div class="back-layer-peek">${r.map((p,y)=>`<div>${p?i.mysteryBack?He():w(p.type,`bk_${f}_${y}`):""}</div>`).join("")}</div>`:"",d=i.front.map((p,y)=>{const u=D(v,{zone:"shelf",shelfIdx:f,slotIdx:y});return p?`<div class="slot" data-slot-shelf="${f}" data-slot-idx="${y}">
        <button class="item-btn ${u?"selected":""} ${p.iceLayers>0?"frosted":""}" data-pick-shelf="${f}" data-pick-slot="${y}" aria-label="${O[p.type].ja}">
          ${w(p.type,p.uid)}
          ${p.iceLayers>0?Re():""}
        </button>
      </div>`:`<div class="slot ${v?"empty-hint":""}" data-slot-shelf="${f}" data-slot-idx="${y}" role="button" aria-label="Empty slot"></div>`}).join("");return`<div class="shelf-box ${F===f?"shelf-match-flash":""}" data-shelf-idx="${f}">
      ${a}
      ${i.backLayers.length>0?`<span class="back-count-pill">+${i.backLayers.length}</span>`:""}
      <div class="shelf-row">${d}</div>
      ${i.chainLocks>0?`<div class="chain-overlay"><span class="lock-badge">🔒 ${i.chainLocks}</span></div>`:""}
    </div>`}).join(""),s=c.traySlots.map((i,f)=>{const a=D(v,{zone:"tray",trayIdx:f});return`<div class="tray-slot" data-tray-idx="${f}" role="button" aria-label="${I("仮置き枠","Tray slot")}">
      ${i?`<button class="item-btn ${a?"selected":""}" data-pick-tray="${f}" aria-label="${O[i.type].ja}">${w(i.type,i.uid)}</button>`:""}
    </div>`}).join(""),n=c.maxCombo>=2||c.moves<=c.totalTriplets*3?3:2,l=c.status==="cleared"?`<div class="modal-backdrop">
        <div class="modal-card">
          <div class="modal-title">${I(`STAGE ${c.stageNumber} クリア！`,`STAGE ${c.stageNumber} CLEAR!`)}</div>
          <div class="stars-row">${"★".repeat(n)}${"☆".repeat(3-n)}</div>
          <div class="stats-row">
            <span class="stat-chip">Score ${c.score}</span>
            <span class="stat-chip">Max ×${Math.max(1,c.maxCombo)}</span>
            <span class="stat-chip">🪙 +${25+n*10}</span>
          </div>
          <button class="play-cta" id="next-stage-btn">${I("次のステージへ ▶","NEXT STAGE ▶")}</button>
          <button class="secondary-cta" id="modal-home-btn">${I("ホームへ","Home")}</button>
        </div>
      </div>`:"",o=c.status==="stuck"?`<div class="modal-backdrop">
        <div class="modal-card">
          <div class="modal-title">${I("手詰まり！","No Moves Left!")}</div>
          <div class="hero-sub">${I("アイテムを使って続けられます","Use a helper to keep sorting")}</div>
          <button class="play-cta" style="height:48px;font-size:16px" id="stuck-shuffle-btn">🔀 ${I("シャッフル","Shuffle")} (${m.shuffleCount>0?m.shuffleCount:"🪙30"})</button>
          <button class="secondary-cta" id="stuck-undo-btn" ${c.history.length===0?"disabled":""}>↩ ${I("1手戻す","Undo")}</button>
          <button class="secondary-cta" id="stuck-retry-btn">↻ ${I("最初から","Restart")}</button>
        </div>
      </div>`:"";return`<div class="game-screen">
    <div class="game-topbar">
      <button class="icon-btn" id="home-btn">🏠</button>
      <div class="game-title-pill">
        <span>STAGE ${c.stageNumber}</span>
        <span style="color:var(--gold-soft)">${c.matchesCleared}/${c.totalTriplets}</span>
        ${c.combo>=2?`<span class="combo-pill">×${c.combo}</span>`:""}
      </div>
      <div class="home-top-btns">
        <button class="icon-btn" id="retry-btn">↻</button>
        <button class="icon-btn" id="mute-btn">${$.isMuted?"🔇":"🔊"}</button>
      </div>
    </div>

    <div class="shelf-cabinet ${e}">${t}</div>

    ${c.traySlots.length>0||c.stageNumber>=2?`<div class="bottom-dock">
      <div class="tray-group">
        <span class="tray-label">${I("仮置","Tray")}</span>
        ${s}
        ${c.unlockedExtraTray?"":`<button class="tray-add-btn" id="tray-add-btn" title="${I("仮置き枠+1","Add Tray Slot")}">+</button>`}
      </div>
      <div class="helper-btns">
        <button class="helper-btn" id="undo-btn" ${c.history.length===0?"disabled":""}>
          <span>↩ ${I("戻す","Undo")}</span>
          <span class="helper-count">${m.undoCount>0?m.undoCount:"🪙15"}</span>
        </button>
        <button class="helper-btn" id="shuffle-btn">
          <span>🔀 ${I("混ぜる","Shuffle")}</span>
          <span class="helper-count">${m.shuffleCount>0?m.shuffleCount:"🪙30"}</span>
        </button>
      </div>
    </div>`:""}
  </div>
  ${l}
  ${o}`}function re(){if(!(!c||c.history.length===0)){if(m.undoCount>0)m.undoCount--;else if(m.coins>=15)m.coins-=15;else return;Le(c),v=null,$.playPickup(),L(),k()}}function ae(){c&&(m.shuffleCount>0?m.shuffleCount--:m.coins>=30?m.coins-=30:m.coins=0,Ee(c,Date.now()),v=null,$.playShuffle(),L(),k())}function ie(){C.querySelectorAll(".drop-hover").forEach(e=>e.classList.remove("drop-hover"))}function Ue(){!c||c.status!=="playing"||(C.querySelectorAll("[data-shelf-idx]").forEach(e=>{e.addEventListener("click",t=>{if(!v||!c||t.target.closest(".item-btn"))return;const n=Number(e.dataset.shelfIdx);if(v.zone==="shelf"&&v.shelfIdx===n){v=null,k();return}E(c.shelves[n])!==-1&&A(v,{zone:"shelf",shelfIdx:n})})}),C.querySelectorAll("[data-tray-idx]").forEach(e=>{e.addEventListener("click",t=>{if(!v||!c||t.target.closest(".item-btn"))return;const s=Number(e.dataset.trayIdx);c.traySlots[s]===null&&A(v,{zone:"tray",trayIdx:s})})}),C.querySelectorAll(".item-btn").forEach(e=>{e.addEventListener("pointerdown",s=>{var f;if(!c)return;$.unlock();const n=e.dataset.pickShelf,l=e.dataset.pickTray,o=n!==void 0?{zone:"shelf",shelfIdx:Number(n),slotIdx:Number(e.dataset.pickSlot)}:{zone:"tray",trayIdx:Number(l)};if(!K(c,o)){if(v&&o.zone==="shelf"&&!(v.zone==="shelf"&&v.shelfIdx===o.shelfIdx)&&E(c.shelves[o.shelfIdx])!==-1){A(v,{zone:"shelf",shelfIdx:o.shelfIdx});return}$.playInvalid();return}const i=o.zone==="shelf"?c.shelves[o.shelfIdx].front[o.slotIdx]:c.traySlots[o.trayIdx];b={from:o,item:i,startX:s.clientX,startY:s.clientY,active:!1,ghostEl:null,hoverTarget:null},(f=e.setPointerCapture)==null||f.call(e,s.pointerId)}),e.addEventListener("pointermove",s=>{if(!b||!c)return;const n=s.clientX-b.startX,l=s.clientY-b.startY;if(!b.active&&Math.hypot(n,l)>=8){b.active=!0,e.classList.add("dragging-src"),$.playPickup();const r=document.createElement("div");r.className="drag-ghost",r.innerHTML=w(b.item.type,"ghost"),document.body.appendChild(r),b.ghostEl=r}if(!b.active||!b.ghostEl)return;b.ghostEl.style.left=`${s.clientX}px`,b.ghostEl.style.top=`${s.clientY}px`,ie(),b.hoverTarget=null;const o=document.elementFromPoint(s.clientX,s.clientY-12),i=o==null?void 0:o.closest("[data-shelf-idx]"),f=o==null?void 0:o.closest("[data-tray-idx]");if(i){const r=Number(i.dataset.shelfIdx);!(b.from.zone==="shelf"&&b.from.shelfIdx===r)&&E(c.shelves[r])!==-1&&(i.classList.add("drop-hover"),b.hoverTarget={zone:"shelf",shelfIdx:r})}else if(f){const r=Number(f.dataset.trayIdx);c.traySlots[r]===null&&!(b.from.zone==="tray"&&b.from.trayIdx===r)&&(f.classList.add("drop-hover"),b.hoverTarget={zone:"tray",trayIdx:r})}});const t=()=>{var n;if(!b||!c)return;const s=b;if(b=null,ie(),e.classList.remove("dragging-src"),(n=s.ghostEl)==null||n.remove(),s.active){s.hoverTarget?A(s.from,s.hoverTarget):k();return}v?D(v,s.from)?(v=null,k()):s.from.zone==="shelf"&&!(v.zone==="shelf"&&v.shelfIdx===s.from.shelfIdx)&&E(c.shelves[s.from.shelfIdx])!==-1?A(v,{zone:"shelf",shelfIdx:s.from.shelfIdx}):(v=s.from,$.playPickup(),k()):(v=s.from,$.playPickup(),k())};e.addEventListener("pointerup",t),e.addEventListener("pointercancel",t)}))}function k(){var e,t,s,n,l,o,i,f,r,a,d,p,y,M,u,h,x,S,T;if(document.querySelectorAll(".tut-hand").forEach(Y=>Y.remove()),H==="home"){C.innerHTML=pe(),(e=document.getElementById("lang-btn"))==null||e.addEventListener("click",()=>{m.lang=m.lang==="ja"?"en":"ja",L(),k()}),(t=document.getElementById("mute-btn"))==null||t.addEventListener("click",()=>{m.muted=$.toggleMute(),L(),k()}),(s=document.getElementById("stage-prev"))==null||s.addEventListener("click",()=>{m.currentStage=Math.max(1,m.currentStage-1),L(),k()}),(n=document.getElementById("stage-next"))==null||n.addEventListener("click",()=>{m.currentStage=Math.min(m.maxStage,m.currentStage+1),L(),k()}),(l=document.getElementById("play-btn"))==null||l.addEventListener("click",()=>R(m.currentStage)),(o=document.getElementById("open-coll-btn"))==null||o.addEventListener("click",()=>{q=!0,k()}),(i=document.getElementById("coll-close-btn"))==null||i.addEventListener("click",()=>{q=!1,k()}),(f=document.getElementById("coll-close-bg"))==null||f.addEventListener("click",Y=>{Y.target.id==="coll-close-bg"&&(q=!1,k())});return}C.innerHTML=Je(),(r=document.getElementById("home-btn"))==null||r.addEventListener("click",()=>{H="home",k()}),(a=document.getElementById("modal-home-btn"))==null||a.addEventListener("click",()=>{H="home",k()}),(d=document.getElementById("retry-btn"))==null||d.addEventListener("click",()=>R(m.currentStage)),(p=document.getElementById("stuck-retry-btn"))==null||p.addEventListener("click",()=>R(m.currentStage)),(y=document.getElementById("mute-btn"))==null||y.addEventListener("click",()=>{m.muted=$.toggleMute(),L(),k()}),(M=document.getElementById("undo-btn"))==null||M.addEventListener("click",re),(u=document.getElementById("stuck-undo-btn"))==null||u.addEventListener("click",re),(h=document.getElementById("shuffle-btn"))==null||h.addEventListener("click",ae),(x=document.getElementById("stuck-shuffle-btn"))==null||x.addEventListener("click",ae),(S=document.getElementById("tray-add-btn"))==null||S.addEventListener("click",()=>{!c||c.unlockedExtraTray||(we(c),$.playUnlock(),k())}),(T=document.getElementById("next-stage-btn"))==null||T.addEventListener("click",()=>{R(m.currentStage+1)}),Ue(),Ze()}Pe();Ne();k();
