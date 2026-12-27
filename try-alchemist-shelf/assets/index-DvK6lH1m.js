var je=Object.defineProperty;var Ge=(e,o,t)=>o in e?je(e,o,{enumerable:!0,configurable:!0,writable:!0,value:t}):e[o]=t;var X=(e,o,t)=>Ge(e,typeof o!="symbol"?o+"":o,t);(function(){const o=document.createElement("link").relList;if(o&&o.supports&&o.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))s(n);new MutationObserver(n=>{for(const l of n)if(l.type==="childList")for(const i of l.addedNodes)i.tagName==="LINK"&&i.rel==="modulepreload"&&s(i)}).observe(document,{childList:!0,subtree:!0});function t(n){const l={};return n.integrity&&(l.integrity=n.integrity),n.referrerPolicy&&(l.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?l.credentials="include":n.crossOrigin==="anonymous"?l.credentials="omit":l.credentials="same-origin",l}function s(n){if(n.ep)return;n.ep=!0;const l=t(n);fetch(n.href,l)}})();const xe=[523.25,587.33,659.25,783.99,880,1046.5,1174.66,1318.51,1567.98,1760];class Ne{constructor(){X(this,"ctx",null);X(this,"noiseBuf",null);X(this,"isMuted",!1)}unlock(){try{if(!this.ctx){const o=window.AudioContext||window.webkitAudioContext;this.ctx=new o}if(this.ctx.state==="suspended"&&this.ctx.resume(),!this.noiseBuf&&this.ctx){const o=Math.floor(this.ctx.sampleRate*.4),t=this.ctx.createBuffer(1,o,this.ctx.sampleRate),s=t.getChannelData(0);for(let n=0;n<o;n++)s[n]=Math.random()*2-1;this.noiseBuf=t}}catch{}}toggleMute(){return this.isMuted=!this.isMuted,this.isMuted}getCtx(){return this.isMuted||(this.ctx||this.unlock(),!this.ctx||this.ctx.state==="suspended")?null:this.ctx}tone(o,t,s,n,l=0,i){const c=this.getCtx();if(!c)return;const r=c.currentTime+l,a=c.createOscillator(),f=c.createGain();a.type=s,a.frequency.setValueAtTime(o,r),i&&a.frequency.exponentialRampToValueAtTime(Math.max(20,i),r+t),f.gain.setValueAtTime(1e-4,r),f.gain.linearRampToValueAtTime(n,r+.01),f.gain.exponentialRampToValueAtTime(1e-4,r+t),a.connect(f),f.connect(c.destination),a.start(r),a.stop(r+t+.025)}noiseBurst(o,t,s,n,l=0){const i=this.getCtx();if(!i||!this.noiseBuf)return;const c=i.currentTime+l,r=i.createBufferSource();r.buffer=this.noiseBuf;const a=i.createBiquadFilter();a.type="bandpass",a.frequency.setValueAtTime(o,c),a.Q.setValueAtTime(t,c);const f=i.createGain();f.gain.setValueAtTime(1e-4,c),f.gain.linearRampToValueAtTime(n,c+.008),f.gain.exponentialRampToValueAtTime(1e-4,c+s),r.connect(a),a.connect(f),f.connect(i.destination),r.start(c),r.stop(c+s+.02)}playPickup(){this.tone(920,.075,"sine",.09,0,1280),this.tone(1840,.05,"triangle",.035,.01)}playTapToDock(o){var t;if(o>=2){this.tone(880,.11,"sine",.13,0,1175),this.tone(1320,.09,"triangle",.07,.025,1760);try{(t=navigator.vibrate)==null||t.call(navigator,12)}catch{}}else this.tone(660,.085,"sine",.1,0,880),this.tone(1320,.05,"triangle",.04,.012)}playPlace(){this.tone(240,.095,"triangle",.16,0,118),this.tone(1340,.065,"sine",.055,.014,1080),this.noiseBurst(900,2.2,.04,.035,.005)}playSlideForward(){this.noiseBurst(680,1.4,.11,.045,0),this.tone(320,.09,"triangle",.06,.03,510)}playInvalid(){this.tone(180,.12,"sawtooth",.05,0,128)}playClink(){this.tone(2100,.08,"sine",.09,0,2500),this.tone(3150,.06,"triangle",.05,.01)}playMatch(o){var n;const t=Math.min(xe.length-1,Math.max(0,o-1)),s=xe[t];this.tone(118,.17,"sine",.22,0,42),this.noiseBurst(3200,1.2,.16,.075,0),this.tone(s,.36,"sine",.15,.01),this.tone(s*1.25,.34,"triangle",.1,.045),this.tone(s*1.5,.42,"sine",.13,.085),this.tone(s*2,.3,"sine",.08,.13),o>=2&&this.tone(s*2.5,.26,"sine",.06,.17);try{(n=navigator.vibrate)==null||n.call(navigator,o>=3?[18,16,26,16,32]:o>=2?[18,18,28]:20)}catch{}}playChainLightning(o=1){var s;const t=360+o*95;this.noiseBurst(4200,.9,.22,.12,0),this.tone(140,.22,"sawtooth",.11,0,48),this.tone(t,.18,"triangle",.13,.02,t*1.9),this.tone(t*1.5,.26,"sine",.12,.06,t*2.4);try{(s=navigator.vibrate)==null||s.call(navigator,[22,18,35])}catch{}}playUnlock(){this.noiseBurst(2600,2.5,.12,.06,0),this.tone(660,.14,"triangle",.1,0,990),this.tone(1320,.24,"sine",.09,.06,1760)}playShuffle(){for(let o=0;o<4;o++)this.tone(420+o*110,.08,"sine",.07,o*.045,620+o*140)}playClimaxFanfare(){[523.25,659.25,783.99,1046.5,1318.51,1567.98].forEach((t,s)=>this.tone(t,.28,"triangle",.1,s*.045)),this.noiseBurst(3800,1.5,.24,.06,.12)}playClear(){var t;[523.25,659.25,783.99,1046.5,1318.51,1567.98].forEach((s,n)=>{this.tone(s,.56,"sine",.13,n*.065),this.tone(s*2,.32,"triangle",.04,n*.065+.02)});try{(t=navigator.vibrate)==null||t.call(navigator,[25,25,45,20,55])}catch{}}}const S=new Ne;function be(e){return[e[0]?{...e[0]}:null,e[1]?{...e[1]}:null,e[2]?{...e[2]}:null]}function $e(e){return{id:e.id,front:be(e.front),backLayers:e.backLayers.map(be),chainLocks:e.chainLocks,mysteryBack:e.mysteryBack}}function de(e){return{...e,shelves:e.shelves.map($e),dock:e.dock.map(o=>({...o})),history:[]}}function Re(e){return{shelves:e.shelves.map($e),dock:e.dock.map(o=>({...o})),dockCapacity:e.dockCapacity,moves:e.moves,matchesCleared:e.matchesCleared,combo:e.combo,maxCombo:e.maxCombo,feverCharge:e.feverCharge,lastMatchAtMove:e.lastMatchAtMove,score:e.score,maxDockUsed:e.maxDockUsed,status:e.status}}function he(e){return e[0]===null&&e[1]===null&&e[2]===null}function se(e,o,t){if(e.status!=="playing"||e.dock.length>=e.dockCapacity)return!1;const s=e.shelves[o];if(!s||s.chainLocks>0)return!1;const n=s.front[t];return!!(n&&n.iceLayers===0)}function oe(e){if(e.dock.length>=e.dockCapacity)return!1;for(let o=0;o<e.shelves.length;o++){const t=e.shelves[o];if(!(t.chainLocks>0)){for(let s=0;s<3;s++)if(t.front[s]&&t.front[s].iceLayers===0)return!0}}return!1}function ne(e,o){if(e.front[o]!==null||e.backLayers.length===0)return!1;const t=[];for(let s=0;s<e.backLayers.length;s++){const n=e.backLayers[s][o];n&&(t.push(n),e.backLayers[s][o]=null)}if(t.length===0)return e.backLayers=e.backLayers.filter(s=>!he(s)),!1;e.front[o]=t.shift();for(let s=0;s<t.length;s++){for(;e.backLayers.length<=s;)e.backLayers.push([null,null,null]);e.backLayers[s][o]=t[s]}return e.backLayers=e.backLayers.filter(s=>!he(s)),!0}function Pe(e){const o=new Map;for(const s of e.dock)o.set(s.type,(o.get(s.type)??0)+1);for(const s of e.shelves)if(!(s.chainLocks>0))for(const n of s.front)n&&n.iceLayers===0&&o.set(n.type,(o.get(n.type)??0)+1);let t=0;for(const s of o.values())s>=3&&t++;return t}function ye(e){if(e.stageNumber<2||e.status!=="playing")return!1;const o=e.totalTriplets-e.matchesCleared;if(o<1||o>2)return!1;for(const t of e.shelves){if(t.backLayers.length>0||t.chainLocks>0)return!1;for(const s of t.front)if(s&&s.iceLayers>0)return!1}return!0}function ge(e,o,t,s=!0){if(!se(e,o,t))return{tapped:!1,unlockedShelfIndices:[],meltedCount:0,triggeredCatalyst:!1,triggeredFever:!1,status:e.status};if(s){const k=Re(e);e.history.push(k),e.history.length>30&&e.history.shift()}const n=e.shelves[o],l=n.front[t];n.front[t]=null;const i=ne(n,t);let c=-1;for(let k=0;k<e.dock.length;k++)e.dock[k].type===l.type&&(c=k);const r=c!==-1?c+1:e.dock.length;e.dock.splice(r,0,l),e.moves+=1;let a=0,f=-1;for(let k=0;k<e.dock.length;k++)e.dock[k].type===l.type&&(f===-1&&(f=k),a++);let b,v,d,u=!1,m=!1;const y=[];let x=0;if(a>=3){const k=[],w=[];let L=0;for(const _ of e.dock)_.type===l.type&&L<3?(k.push(_),L++):w.push(_);e.dock=w,b=l.type,v=f+1,u=k.some(_=>!!_.spark),e.matchesCleared+=1;const A=e.lastMatchAtMove>0&&e.moves-e.lastMatchAtMove<=4;e.combo=A?e.combo+1:1,e.maxCombo=Math.max(e.maxCombo,e.combo),e.lastMatchAtMove=e.moves,d=100*e.combo,e.score+=d,e.feverCharge=e.combo>=2?Math.min(3,e.feverCharge+1):1,e.feverCharge>=3&&(m=!0,e.feverCharge=0);for(let _=0;_<e.shelves.length;_++){const Y=e.shelves[_];Y.chainLocks>0&&(Y.chainLocks-=1,Y.chainLocks===0&&y.push(_));for(let re=0;re<3;re++){const ce=Y.front[re];ce&&ce.iceLayers>0&&(ce.iceLayers-=1,x++)}}}return e.maxDockUsed=Math.max(e.maxDockUsed,e.dock.length),e.matchesCleared>=e.totalTriplets?e.status="cleared":!u&&!m&&!ye(e)&&(e.dock.length>=e.dockCapacity||!oe(e))&&(e.status="stuck"),{tapped:!0,pickedItem:l,insertedDockIdx:r,sameTypeCountInDock:a,promotedSlot:i?{shelfIdx:o,slotIdx:t}:void 0,matchedType:b,matchCenterDockIdx:v,combo:e.combo,scoreGained:d,unlockedShelfIndices:y,meltedCount:x,triggeredCatalyst:u,triggeredFever:m,status:e.status}}function ae(e,o=!1){var u,m;if(e.status!=="playing"&&!(o&&e.status==="stuck"))return null;const t=new Map,s=(y,x)=>{if(!y)return;const k=t.get(y.type)??{total:0,dockHits:0,iceHits:0,frontHits:0};k.total+=1,x==="dock"&&(k.dockHits+=1),x==="front"&&(k.frontHits+=1),y.iceLayers>0&&(k.iceHits+=1),t.set(y.type,k)};for(const y of e.dock)s(y,"dock");for(const y of e.shelves){for(const x of y.front)s(x,"front");for(const x of y.backLayers)for(const k of x)s(k,"back")}let n=null,l=-1;for(const[y,x]of t.entries()){if(x.total<3)continue;const k=x.dockHits*100+x.iceHits*20+x.frontHits*5;k>l&&(l=k,n=y)}if(!n)return null;let i=0,c=0;const r=[],a=[],f=[];for(const y of e.dock)y.type===n&&i<3?(i++,c++):f.push(y);e.dock=f;for(let y=0;y<e.shelves.length&&i<3;y++){const x=e.shelves[y];for(let k=0;k<3&&i<3;k++)((u=x.front[k])==null?void 0:u.type)===n&&(x.front[k]=null,i++,r.push({shelfIdx:y,slotIdx:k,fromBack:!1}),ne(x,k)&&a.push({shelfIdx:y,slotIdx:k}))}for(let y=0;y<e.shelves.length&&i<3;y++){const x=e.shelves[y];for(let k=0;k<x.backLayers.length&&i<3;k++){const w=x.backLayers[k];for(let L=0;L<3&&i<3;L++)((m=w[L])==null?void 0:m.type)===n&&(w[L]=null,i++,r.push({shelfIdx:y,slotIdx:L,fromBack:!0}))}x.backLayers=x.backLayers.filter(k=>!he(k))}e.matchesCleared+=1,e.combo+=1,e.maxCombo=Math.max(e.maxCombo,e.combo),e.lastMatchAtMove=e.moves;const b=150*e.combo;e.score+=b;const v=[];let d=0;for(let y=0;y<e.shelves.length;y++){const x=e.shelves[y];x.chainLocks>0&&(x.chainLocks-=1,x.chainLocks===0&&v.push(y));for(let k=0;k<3;k++){const w=x.front[k];w&&w.iceLayers>0&&(w.iceLayers-=1,d++)}}return e.matchesCleared>=e.totalTriplets?e.status="cleared":e.dock.length<e.dockCapacity&&oe(e)?e.status="playing":e.status="stuck",{blastedType:n,removedFromDock:c,sources:r,promotedSlots:a,unlockedShelfIndices:v,meltedCount:d,scoreGained:b}}function He(e){const o=e.history.pop();return o?(e.shelves=o.shelves,e.dock=o.dock,e.dockCapacity=Math.max(e.dockCapacity,o.dockCapacity),e.moves=o.moves,e.matchesCleared=o.matchesCleared,e.combo=o.combo,e.maxCombo=o.maxCombo,e.feverCharge=o.feverCharge,e.lastMatchAtMove=o.lastMatchAtMove,e.score=o.score,e.maxDockUsed=o.maxDockUsed,e.status="playing",!0):!1}function Fe(e){e.usedContinue=!0,e.dockCapacity<8&&(e.dockCapacity=8);const o=ae(e,!0);return e.matchesCleared>=e.totalTriplets?e.status="cleared":e.dock.length<e.dockCapacity&&oe(e)&&(e.status="playing"),o}function De(e){return e.s=e.s*1664525+1013904223>>>0,e.s/4294967296}function qe(e,o=Date.now()){const t={s:o>>>0||42},s=[];for(const i of e.shelves){i.chainLocks>0&&(i.chainLocks=Math.max(0,i.chainLocks-1));for(let c=0;c<3;c++){const r=i.front[c];r&&(r.iceLayers>0&&(r.iceLayers=Math.max(0,r.iceLayers-1)),s.push(r))}for(const c of i.backLayers)for(let r=0;r<3;r++)c[r]&&s.push(c[r])}for(let i=s.length-1;i>0;i--){const c=Math.floor(De(t)*(i+1));[s[i],s[c]]=[s[c],s[i]]}const n=[];for(let i=0;i<e.shelves.length;i++){const c=e.shelves[i];if(!(c.chainLocks>0))for(let r=0;r<3;r++)c.front[r]&&n.push({si:i,fi:r})}let l=0;if(e.dock.length>0&&n.length>0){const i=e.dock[0].type,c=Math.min(2,3-e.dock.filter(r=>r.type===i).length);for(let r=s.length-1;r>=0&&l<c;r--)if(s[r].type===i){const[a]=s.splice(r,1),f=n[l++];e.shelves[f.si].front[f.fi]=a}}for(let i=0;i<e.shelves.length;i++){const c=e.shelves[i];for(let r=0;r<3;r++)c.front[r]&&n.findIndex((a,f)=>f<l&&a.si===i&&a.fi===r)===-1&&s.length>0&&(c.front[r]=s.pop())}for(const i of e.shelves){for(const c of i.backLayers)for(let r=0;r<3;r++)c[r]&&s.length>0&&(c[r]=s.pop());for(let c=0;c<3;c++)i.front[c]===null&&ne(i,c)}e.history=[],e.combo=0,e.matchesCleared>=e.totalTriplets?e.status="cleared":e.dock.length<e.dockCapacity&&oe(e)?e.status="playing":e.status="stuck"}function Oe(e){const o=e.front.map(t=>t?`${t.type}:${t.iceLayers}`:"_").join(",");return`${e.chainLocks}|${e.backLayers.length}|${o}`}function Ce(e){const o=e.dock.map(s=>s.type).sort().join(","),t=e.shelves.map(Oe).join(";");return`${e.matchesCleared}#${o}#${t}`}function Me(e){let o=e.matchesCleared*1200;o-=e.dock.length*55;const t=new Map;for(const s of e.dock)t.set(s.type,(t.get(s.type)??0)+1);for(const s of t.values())s===2&&(o+=45);for(const s of e.shelves){if(s.chainLocks>0){o-=s.chainLocks*25;continue}for(const n of s.front)n&&n.iceLayers>0&&(o-=n.iceLayers*15)}return o}function Se(e,o=1600){var l;const t=de(e),s=new Set([Ce(t)]),n=[{board:t,h:Me(t)}];for(;n.length>0&&s.size<o;){let i=0;for(let v=1;v<n.length;v++)n[v].h>n[i].h&&(i=v);const c=n.splice(i,1)[0].board;if(c.status==="cleared"||c.matchesCleared>=c.totalTriplets)return!0;const r=new Map;for(const v of c.dock)r.set(v.type,(r.get(v.type)??0)+1);let a=null;const f=new Map;for(let v=0;v<c.shelves.length;v++){const d=c.shelves[v];if(!(d.chainLocks>0))for(let u=0;u<3;u++){if(!se(c,v,u))continue;const m=d.front[u],y=d.backLayers.length;if((r.get(m.type)??0)===2){(!a||y>a.depth)&&(a={si:v,fi:u,depth:y});continue}const k=(l=d.backLayers[0])!=null&&l[u]?1:0,w=`${m.type}:${k}`,L=f.get(w);(!L||y>L.depth)&&f.set(w,{si:v,fi:u,depth:y})}}const b=a?[a]:Array.from(f.values());for(const v of b){const d=de(c),u=ge(d,v.si,v.fi,!1);if(!u.tapped)continue;if((u.triggeredCatalyst||u.triggeredFever)&&ae(d),d.status==="cleared"||d.matchesCleared>=d.totalTriplets)return!0;if(d.status==="stuck")continue;const m=Ce(d);s.has(m)||(s.add(m),n.push({board:d,h:Me(d)}))}n.length>160&&(n.sort((v,d)=>d.h-v.h),n.length=80)}return!1}const ue=["ruby_flask","sapphire_prism","emerald_cone","golden_hourglass","amethyst_moon","astral_pearl","amber_honey","rose_twindrop","teal_shell","obsidian_egg","crimson_shroom","jade_scroll"],F={ruby_flask:{id:"ruby_flask",ja:"紅蓮の丸瓶",en:"Ruby Flask",color:"#ff476c",glow:"#ff9eb2"},sapphire_prism:{id:"sapphire_prism",ja:"蒼氷の結晶",en:"Sapphire Prism",color:"#39a7ff",glow:"#b5e2ff"},emerald_cone:{id:"emerald_cone",ja:"翠露のフラスコ",en:"Emerald Cone",color:"#2ecc71",glow:"#a9f5c8"},golden_hourglass:{id:"golden_hourglass",ja:"黄金の砂時計",en:"Gold Hourglass",color:"#f5b82e",glow:"#ffeaa0"},amethyst_moon:{id:"amethyst_moon",ja:"紫月の雫石",en:"Amethyst Moon",color:"#a855f7",glow:"#e0c0ff"},astral_pearl:{id:"astral_pearl",ja:"星詠みの真珠",en:"Astral Pearl",color:"#e2e8f0",glow:"#fff8dc"},amber_honey:{id:"amber_honey",ja:"琥珀の蜜壺",en:"Amber Honey",color:"#f97316",glow:"#fed7aa"},rose_twindrop:{id:"rose_twindrop",ja:"薔薇の香水瓶",en:"Rose Twindrop",color:"#f472b6",glow:"#fbcfe8"},teal_shell:{id:"teal_shell",ja:"碧海の貝瓶",en:"Teal Shell",color:"#14b8a6",glow:"#99f6e4"},obsidian_egg:{id:"obsidian_egg",ja:"黒曜の星卵",en:"Obsidian Egg",color:"#6366f1",glow:"#c7d2fe"},crimson_shroom:{id:"crimson_shroom",ja:"紅茸の標本瓶",en:"Crimson Shroom",color:"#ef4444",glow:"#fecaca"},jade_scroll:{id:"jade_scroll",ja:"翡翠の巻物",en:"Jade Scroll",color:"#10b981",glow:"#a7f3d0"}};function z(e){return e.s=e.s*1664525+1013904223>>>0,e.s/4294967296}function N(e,o){for(let t=e.length-1;t>0;t--){const s=Math.floor(z(o)*(t+1));[e[t],e[s]]=[e[s],e[t]]}}let ze=1;function T(e,o=0){return{uid:`it_${ze++}`,type:e,iceLayers:o}}function Ue(e,o="normal"){const t=Math.max(1,Math.floor(e)),s=t>=5&&t%5===0,n=o==="hard";if(t===1&&!n)return{stageNumber:1,difficulty:"normal",isBossStage:!1,shelfCount:4,itemTypes:4,triplets:4,lockedShelves:0,frostedItems:0,mysteryShelves:0,interleaveSteps:0};if(t===2&&!n)return{stageNumber:2,difficulty:"normal",isBossStage:!1,shelfCount:4,itemTypes:5,triplets:6,lockedShelves:0,frostedItems:0,mysteryShelves:0,interleaveSteps:5};if(t===3&&!n)return{stageNumber:3,difficulty:"normal",isBossStage:!1,shelfCount:6,itemTypes:7,triplets:9,lockedShelves:0,frostedItems:0,mysteryShelves:0,interleaveSteps:8};if(t<=5&&!n)return{stageNumber:t,difficulty:"normal",isBossStage:s,shelfCount:6,itemTypes:8,triplets:12,lockedShelves:s?1:0,frostedItems:0,mysteryShelves:0,interleaveSteps:10};if(n){const i=Math.min(4,Math.floor((t-1)/5)),c=t<=3?6:t<=7?8:9;return{stageNumber:t,difficulty:"hard",isBossStage:s,shelfCount:c,itemTypes:Math.min(12,10+Math.floor(i/2)),triplets:Math.min(27,15+i*3),lockedShelves:t>=6?2:1,frostedItems:Math.min(4,2+Math.floor(i/2)),mysteryShelves:t>=5?i>=3?2:1:0,interleaveSteps:16+i*3}}if(t<=9)return{stageNumber:t,difficulty:"normal",isBossStage:s,shelfCount:6,itemTypes:9,triplets:14,lockedShelves:1,frostedItems:2,mysteryShelves:0,interleaveSteps:12};if(t<=14)return{stageNumber:t,difficulty:"normal",isBossStage:s,shelfCount:8,itemTypes:10,triplets:18,lockedShelves:1,frostedItems:2,mysteryShelves:1,interleaveSteps:14};const l=Math.min(3,Math.floor((t-15)/10));return{stageNumber:t,difficulty:"normal",isBossStage:s,shelfCount:9,itemTypes:Math.min(12,11+Math.floor(l/2)),triplets:Math.min(27,21+l*2),lockedShelves:s?2:1,frostedItems:Math.min(3,2+Math.floor(l/2)),mysteryShelves:Math.min(2,1+Math.floor(l/2)),interleaveSteps:16+l*3}}function fe(e,o){const t={s:o>>>0},n=[...ue.slice(0,Math.min(ue.length,Math.max(1,e.itemTypes)))];N(n,t);const l=[];for(let d=0;d<e.triplets;d++)l.push(n[d%n.length]);N(l,t);const i=[];for(const d of l)i.push(T(d),T(d),T(d));const c=e.shelfCount*3,r=Math.max(1,Math.ceil(i.length/c)),a=[];for(let d=0;d<r;d++){const u=i.slice(d*c,(d+1)*c);N(u,t),a.push(u)}if(r>=2&&e.interleaveSteps>0)for(let d=0;d<e.interleaveSteps;d++){const u=Math.floor(z(t)*(r-1)),m=u+1;if(a[u].length===0||a[m].length===0)continue;const y=Math.floor(z(t)*a[u].length),x=Math.floor(z(t)*a[m].length),k=a[u][y];a[u][y]=a[m][x],a[m][x]=k}const f=Array.from({length:e.shelfCount},(d,u)=>({id:`shelf_${u}`,front:[null,null,null],backLayers:[],chainLocks:0,mysteryBack:!1}));for(let d=0;d<r;d++){const u=a[d];for(let m=0;m<u.length;m++){const y=Math.floor(m/3),x=m%3;if(d===0)f[y].front[x]=u[m];else{for(;f[y].backLayers.length<d;)f[y].backLayers.push([null,null,null]);f[y].backLayers[d-1][x]=u[m]}}}for(const d of f)for(let u=0;u<3;u++)d.front[u]===null&&ne(d,u);const b=()=>{const d=new Map;for(const u of f)for(const m of u.front)m&&d.set(m.type,(d.get(m.type)??0)+1);return d};let v=null;for(const[d,u]of b().entries())if(u>=3){v=d;break}if(!v){let d=null,u=-1;for(const[m,y]of b().entries())y>u&&(u=y,d=m);if(d){for(;(b().get(d)??0)<3;){let m=!1;for(let y=0;y<f.length&&!m;y++)for(let x=0;x<f[y].backLayers.length&&!m;x++)for(let k=0;k<3&&!m;k++){const w=f[y].backLayers[x][k];if(!(!w||w.type!==d))for(let L=0;L<f.length&&!m;L++)for(let A=0;A<3&&!m;A++){const _=f[L].front[A];!_||_.type===d||(f[L].front[A]=w,f[y].backLayers[x][k]=_,m=!0)}}if(!m)break}(b().get(d)??0)>=3&&(v=d)}}if(e.lockedShelves>0){const d=f.map((u,m)=>({s:u,i:m})).filter(({s:u})=>!v||!u.front.some(m=>(m==null?void 0:m.type)===v));N(d,t);for(let u=0;u<Math.min(e.lockedShelves,d.length);u++)d[u].s.chainLocks=e.isBossStage||e.difficulty==="hard"?2:1}if(e.frostedItems>0){const d=[];for(const u of f)if(!(u.chainLocks>0))for(const m of u.front)m&&m.iceLayers===0&&m.type!==v&&d.push(m);N(d,t);for(let u=0;u<Math.min(e.frostedItems,d.length);u++)d[u].iceLayers=1}if(e.mysteryShelves>0){let d=0;const u=f.filter(m=>m.backLayers.length>0);N(u,t);for(const m of u){if(d>=e.mysteryShelves)break;m.mysteryBack=!0,d++}}if(e.stageNumber>=2){const d=e.stageNumber>=6||e.difficulty==="hard"?2:1,u=[];for(const y of f){for(const x of y.front)x&&x.iceLayers===0&&u.push(x);for(const x of y.backLayers)for(const k of x)k&&u.push(k)}N(u,t);const m=new Set;for(const y of u){if(m.size>=d)break;m.has(y.type)||(y.spark=!0,m.add(y.type))}}return{stageNumber:e.stageNumber,difficulty:e.difficulty,isBossStage:e.isBossStage,shelves:f,dock:[],dockCapacity:7,moves:0,matchesCleared:0,totalTriplets:e.triplets,combo:0,maxCombo:0,feverCharge:0,lastMatchAtMove:0,score:0,maxDockUsed:0,usedContinue:!1,status:"playing",history:[]}}function Ze(e,o=12,t=999){const s={s:t>>>0};let n=0;for(let l=0;l<o;l++){const i=de(e);let c=0;for(;i.status==="playing"&&c<100;){c++;const r=[];for(let f=0;f<i.shelves.length;f++)for(let b=0;b<3;b++)se(i,f,b)&&r.push({si:f,fi:b});if(r.length===0)break;const a=r[Math.floor(z(s)*r.length)];ge(i,a.si,a.fi,!1)}i.status==="cleared"&&n++}return n/o}function Ve(e,o="normal"){const t=Math.max(1,Math.floor(e));if(t===1&&o==="normal")return{stageNumber:1,difficulty:"normal",isBossStage:!1,shelves:[{id:"shelf_0",front:[T("ruby_flask"),T("sapphire_prism"),T("emerald_cone")],backLayers:[],chainLocks:0},{id:"shelf_1",front:[T("golden_hourglass"),T("ruby_flask"),T("sapphire_prism")],backLayers:[],chainLocks:0},{id:"shelf_2",front:[T("emerald_cone"),T("golden_hourglass"),T("ruby_flask")],backLayers:[],chainLocks:0},{id:"shelf_3",front:[T("sapphire_prism"),T("emerald_cone"),T("golden_hourglass")],backLayers:[],chainLocks:0}],dock:[],dockCapacity:7,moves:0,matchesCleared:0,totalTriplets:4,combo:0,maxCombo:0,feverCharge:0,lastMatchAtMove:0,score:0,maxDockUsed:0,usedContinue:!1,status:"playing",history:[]};const s=Ue(t,o),n=t*10007+(o==="hard"?888881:20261227);let l=null,i=2;for(let r=0;r<28;r++){const a=fe(s,n+r*997);if(Pe(a)<1||!Se(a,1600))continue;const f=t<=2&&o==="normal"?0:Ze(a,10,n+r*31);if(f<i&&(i=f,l=a),r>=3&&l&&i<=.1)break}if(l)return l;const c={...s,lockedShelves:0,frostedItems:0,interleaveSteps:Math.max(0,Math.floor(s.interleaveSteps/2))};for(let r=0;r<20;r++){const a=fe(c,n+55555+r*131);if(Se(a,1600))return a}return fe(c,n+99999)}function We(){const e=document.getElementById("bg-canvas");if(!e)return;const o=e.getContext("2d");if(!o)return;let t=0,s=0;const n=Array.from({length:28},()=>({x:Math.random(),y:Math.random(),r:1.2+Math.random()*2.2,vx:(Math.random()-.5)*.008,vy:-.006-Math.random()*.012,phase:Math.random()*Math.PI*2})),l=()=>{const c=Math.min(window.devicePixelRatio||1,2);t=window.innerWidth,s=window.innerHeight,e.width=Math.floor(t*c),e.height=Math.floor(s*c),o.setTransform(c,0,0,c,0,0)};l(),window.addEventListener("resize",l,{passive:!0});const i=c=>{const r=c*.001;o.clearRect(0,0,t,s);for(const a of n){a.x+=a.vx*.016,a.y+=a.vy*.016,a.y<-.04&&(a.y=1.04,a.x=Math.random()),a.x<-.04&&(a.x=1.04),a.x>1.04&&(a.x=-.04);const f=.2+.35*(.5+.5*Math.sin(r*1.8+a.phase));o.fillStyle=`rgba(255, 224, 148, ${f.toFixed(3)})`,o.beginPath(),o.arc(a.x*t,a.y*s,a.r,0,Math.PI*2),o.fill()}requestAnimationFrame(i)};requestAnimationFrame(i)}let H=null,g=null,U=null,pe=0;const R=[],P=[],D=[],q=[],O=[];function we(){if(!H)return;const e=Math.min(window.devicePixelRatio||1,2);H.width=Math.floor(window.innerWidth*e),H.height=Math.floor(window.innerHeight*e),g==null||g.setTransform(e,0,0,e,0,0)}function Je(){H=document.getElementById("fx-canvas"),H&&(g=H.getContext("2d"),we(),window.addEventListener("resize",we,{passive:!0}))}function Be(e){if(!g||!H){U=null;return}const o=Math.min(.05,Math.max(.001,(e-pe)/1e3));pe=e,g.clearRect(0,0,window.innerWidth,window.innerHeight);for(let t=P.length-1;t>=0;t--){const s=P[t];if(s.delay>0){s.delay-=o;continue}if(s.life+=o,s.life>=s.maxLife){P.splice(t,1);continue}const n=s.life/s.maxLife,l=s.r0+(s.r1-s.r0)*(1-(1-n)*(1-n));g.save(),g.globalAlpha=(1-n)*.9,g.strokeStyle=s.color,g.lineWidth=5*(1-n)+1,g.beginPath(),g.arc(s.x,s.y,l,0,Math.PI*2),g.stroke(),g.restore()}for(let t=O.length-1;t>=0;t--){const s=O[t];if(s.life+=o,s.life>=s.maxLife){O.splice(t,1);continue}const n=s.life/s.maxLife,l=(s.x0+s.x1)/2,i=Math.min(s.y0,s.y1)-42,c=(1-n)*(1-n)*s.x0+2*(1-n)*n*l+n*n*s.x1,r=(1-n)*(1-n)*s.y0+2*(1-n)*n*i+n*n*s.y1;g.save(),g.globalAlpha=1-n*.4,g.fillStyle=s.color,g.shadowBlur=14,g.shadowColor=s.color,g.beginPath(),g.arc(c,r,8*(1-n*.35),0,Math.PI*2),g.fill(),g.restore()}for(let t=q.length-1;t>=0;t--){const s=q[t];if(s.life+=o,s.life>=s.maxLife){q.splice(t,1);continue}const n=1-s.life/s.maxLife;g.save(),g.globalAlpha=n,g.strokeStyle=s.color,g.shadowBlur=18,g.shadowColor=s.color,g.lineWidth=5*n+1,g.lineCap="round",g.lineJoin="round",g.beginPath(),s.points.forEach((l,i)=>{i===0?g.moveTo(l.x,l.y):g.lineTo(l.x,l.y)}),g.stroke(),g.strokeStyle="#ffffff",g.lineWidth=2*n,g.stroke(),g.restore()}for(let t=R.length-1;t>=0;t--){const s=R[t];if(s.life+=o,s.life>=s.maxLife){R.splice(t,1);continue}s.x+=s.vx*o,s.y+=s.vy*o,s.vy+=(s.gravity??260)*o;const n=1-s.life/s.maxLife;g.save(),g.globalAlpha=n,g.fillStyle=s.color;const l=s.size*(.45+.55*n);s.diamond?(g.translate(s.x,s.y),g.rotate(s.life*6),g.beginPath(),g.moveTo(0,-l*1.5),g.lineTo(l*.7,0),g.lineTo(0,l*1.5),g.lineTo(-l*.7,0),g.closePath(),g.fill()):(g.beginPath(),g.arc(s.x,s.y,l,0,Math.PI*2),g.fill()),g.restore()}for(let t=D.length-1;t>=0;t--){const s=D[t];if(s.life+=o,s.life>=s.maxLife){D.splice(t,1);continue}s.y+=s.vy*o;const n=s.life/s.maxLife,l=n<.16?.6+n/.16*.55:1.15-Math.min(.15,(n-.16)*.3),i=1-Math.pow(n,2.2);g.save(),g.globalAlpha=i,g.translate(s.x,s.y),g.scale(l,l),g.font=`900 ${s.size}px system-ui, -apple-system, sans-serif`,g.textAlign="center",g.lineWidth=5,g.strokeStyle="rgba(26, 13, 10, 0.94)",g.strokeText(s.text,0,0),g.fillStyle=s.color,g.fillText(s.text,0,0),g.restore()}R.length>0||P.length>0||D.length>0||q.length>0||O.length>0?U=requestAnimationFrame(Be):U=null}function ie(){U===null&&(pe=performance.now(),U=requestAnimationFrame(Be))}function Ye(e,o,t){O.push({x0:e.left+e.width/2,y0:e.top+e.height/2,x1:o.left+o.width/2,y1:o.top+o.height/2,color:t,life:0,maxLife:.14}),ie()}function J(e,o,t,s,n,l){const i=e.left+e.width/2,c=e.top+e.height/2;P.push({x:i,y:c,r0:14,r1:Math.max(e.width*.72,92),color:t,life:0,maxLife:.42,delay:0}),P.push({x:i,y:c,r0:8,r1:Math.max(e.width*.92,118),color:"#ffe88a",life:0,maxLife:.5,delay:.06});for(let a=0;a<42;a++){const f=Math.PI*2*a/42+(Math.random()-.5)*.25,b=95+Math.random()*230,v=a%5===0;R.push({x:i+(Math.random()-.5)*44,y:c+(Math.random()-.5)*18,vx:Math.cos(f)*b,vy:Math.sin(f)*b-(v?140:95),size:v?5+Math.random()*3.5:3.2+Math.random()*4.5,color:a%3===0?"#fff6c4":a%2===0?t:o,life:0,maxLife:.5+Math.random()*.34,diamond:a%4===1,gravity:v?-90:280})}const r=l??(n>=4?`×${n} AMAZING!!`:n===3?"×3 AWESOME!":n===2?"COMBO ×2!":`+${s}`);D.push({x:i,y:c-10,vy:-68,text:r,color:l?"#fff4a8":n>=2?"#ffe26a":"#fff8dc",size:l?23:n>=2?22:19,life:0,maxLife:.88}),ie()}function Te(e,o,t="#ffe875"){const s=e.left+e.width/2,n=e.top+e.height/2;for(const l of o){const i=l.left+l.width/2,c=l.top+l.height/2,r=[{x:s,y:n}],a=6;for(let f=1;f<a;f++){const b=f/a;r.push({x:s+(i-s)*b+(Math.random()-.5)*34,y:n+(c-n)*b+(Math.random()-.5)*34})}r.push({x:i,y:c}),q.push({points:r,color:t,life:0,maxLife:.28}),P.push({x:i,y:c,r0:10,r1:68,color:t,life:0,maxLife:.34,delay:.04});for(let f=0;f<16;f++){const b=Math.random()*Math.PI*2,v=70+Math.random()*160;R.push({x:i,y:c,vx:Math.cos(b)*v,vy:Math.sin(b)*v-60,size:3.5+Math.random()*3.5,color:f%2===0?"#ffffff":t,life:0,maxLife:.42,diamond:!0})}}ie()}function Xe(){const e=window.innerWidth,o=["#ffd43b","#ff6b8b","#7cd4ff","#69db7c","#d0bfff","#fff3c4"];for(let t=0;t<85;t++)R.push({x:e*.5+(Math.random()-.5)*140,y:window.innerHeight*.35,vx:(Math.random()-.5)*420,vy:-240-Math.random()*210,size:4+Math.random()*4.5,color:o[t%o.length],life:0,maxLife:1.05+Math.random()*.65,diamond:t%3===0});ie()}function G(e,o=""){const t=`${e}_${o}`.replace(/[^a-zA-Z0-9_]/g,"");switch(e){case"ruby_flask":return`<svg class="item-svg" viewBox="0 0 64 64" aria-hidden="true">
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
      </svg>`}}function Ke(){return`<svg class="item-svg mystery-svg" viewBox="0 0 64 64" aria-hidden="true">
    <path d="M25 14h14v8c8 3 13 9 13 18 0 9-8 14-20 14S12 49 12 40c0-9 5-15 13-18v-8Z" fill="#2e213d" stroke="#8b7aa8" stroke-width="1.5" stroke-dasharray="3 2"/>
    <text x="32" y="42" text-anchor="middle" font-size="22" font-weight="800" fill="#d8c8f0">?</text>
  </svg>`}function Qe(){return'<span class="ice-overlay" aria-hidden="true"></span>'}function et(e){return e>=45?{rank:4,nameJa:"王宮錬金術師の大書庫",nameEn:"Royal Grand Library",accent:"#fde047",nextStars:99}:e>=21?{rank:3,nameJa:"水晶の温室棚",nameEn:"Crystal Conservatory",accent:"#7cd4ff",nextStars:45}:e>=6?{rank:2,nameJa:"星見の真鍮アトリエ",nameEn:"Brass Stargazer Loft",accent:"#f5b82e",nextStars:21}:{rank:1,nameJa:"見習い魔女の木製棚",nameEn:"Apprentice Timber Shelf",accent:"#f59e0b",nextStars:6}}const _e="alchemist_shelf_save_v1";function tt(){try{const e=localStorage.getItem(_e);if(e){const o=JSON.parse(e);return{currentStage:Math.max(1,Number(o.currentStage??1)),maxStage:Math.max(1,Number(o.maxStage??1)),starsByStage:o.starsByStage??{},coins:Number(o.coins??120),undoCount:Number(o.undoCount??3),shuffleCount:Number(o.shuffleCount??2),trayTicketCount:Number(o.trayTicketCount??2),difficulty:o.difficulty==="hard"?"hard":"normal",matchCountsByItem:o.matchCountsByItem??{},lang:o.lang==="en"?"en":"ja",muted:!!o.muted}}}catch{}return{currentStage:1,maxStage:1,starsByStage:{},coins:120,undoCount:3,shuffleCount:2,trayTicketCount:2,difficulty:"normal",matchCountsByItem:{},lang:"ja",muted:!1}}let p=tt();S.isMuted=p.muted;function $(){try{localStorage.setItem(_e,JSON.stringify(p))}catch{}}function st(){return Object.values(p.starsByStage).reduce((e,o)=>e+o,0)}let Z="home",h=null,Q=!1,E=new Set,V=null,ee=!1,te=!1,j=!1,W=[];function I(e,o){const t=window.setTimeout(()=>{W=W.filter(s=>s!==t),e()},o);W.push(t)}function me(){for(const e of W)window.clearTimeout(e);W=[],E.clear(),V=null,ee=!1,te=!1,j=!1}const B=document.getElementById("app"),C=(e,o)=>p.lang==="ja"?e:o;function K(e,o=p.difficulty){me(),S.unlock(),p.currentStage=Math.max(1,e),p.difficulty=o,h=Ve(p.currentStage,p.difficulty),Z="game",$(),M()}function Ie(e){return e.usedContinue?1:e.stageNumber===1||e.maxCombo>=3||e.maxDockUsed<=5?3:2}function ke(){te=!0;const e=B.querySelector(".shelf-cabinet");e&&(e.classList.remove("cabinet-punch"),e.offsetWidth,e.classList.add("cabinet-punch")),I(()=>{te=!1},220)}function ve(){ee=!0;const e=B.querySelector(".alchemy-dock");e&&(e.classList.remove("dock-match-flash"),e.offsetWidth,e.classList.add("dock-match-flash")),I(()=>{ee=!1},280)}function le(){if(!h||h.status!=="cleared")return;const e=Ie(h),o=p.starsByStage[h.stageNumber]??0;e>o&&(p.starsByStage[h.stageNumber]=e);const t=h.difficulty==="hard"?30:h.isBossStage?20:0;p.coins+=25+e*10+t,h.stageNumber>=p.maxStage&&(p.maxStage=h.stageNumber+1),$(),S.playClear(),Xe(),j=!1,I(M,260)}function Ae(e,o,t){var c,r;if(!h||h.status!=="playing"){j=!1;return}const s=!o&&ye(h);if(!o&&!s){j=!1;return}s&&!j&&(j=!0,S.playClimaxFanfare(),M());const n=ae(h);if(!n){j=!1,M();return}p.matchCountsByItem[n.blastedType]=(p.matchCountsByItem[n.blastedType]??0)+1;const l=((c=B.querySelector(".alchemy-dock"))==null?void 0:c.getBoundingClientRect())??((r=B.querySelector(".shelf-cabinet"))==null?void 0:r.getBoundingClientRect()),i=n.sources.map(a=>{var f;return(f=B.querySelector(`[data-slot-shelf="${a.shelfIdx}"][data-slot-idx="${a.slotIdx}"]`))==null?void 0:f.getBoundingClientRect()}).filter(a=>!!a);if(l&&i.length>0){const a=F[n.blastedType];Te(l,i,s?"#fde047":a.glow),J(i[0],a.color,a.glow,n.scoreGained,h.combo,s?C("✨ フィニッシュ！","✨ CLIMAX!"):t??C("⚡ 連鎖バースト！","⚡ CHAIN BLAST!"))}else if(l){const a=F[n.blastedType];J(l,a.color,a.glow,n.scoreGained,h.combo,s?C("✨ フィニッシュ！","✨ CLIMAX!"):t??C("⚡ 連鎖バースト！","⚡ CHAIN BLAST!"))}if(S.playChainLightning(e),n.promotedSlots.length>0&&(E=new Set(n.promotedSlots.map(a=>`${a.shelfIdx}_${a.slotIdx}`)),S.playSlideForward(),I(()=>{E.clear()},320)),ke(),ve(),$(),M(),h.status==="cleared"){le();return}I(()=>{Ae(e+1,!1)},240)}function ot(e,o,t){var r;if(!h||h.status!=="playing")return;if(S.unlock(),!se(h,e,o)){t.classList.remove("invalid-shake"),t.offsetWidth,t.classList.add("invalid-shake"),S.playInvalid();return}const s=t.getBoundingClientRect(),n=ge(h,e,o);if(!n.tapped||!n.pickedItem){S.playInvalid();return}if(n.promotedSlot){const a=`${n.promotedSlot.shelfIdx}_${n.promotedSlot.slotIdx}`;E.add(a),I(()=>{E.delete(a)},320)}V=n.matchedType?null:n.insertedDockIdx??null,V!==null&&I(()=>{V=null},220),M();const l=F[n.pickedItem.type],i=B.querySelector(`[data-dock-idx="${Math.min(h.dockCapacity-1,n.insertedDockIdx??0)}"]`),c=(i==null?void 0:i.getBoundingClientRect())??((r=B.querySelector(".alchemy-dock"))==null?void 0:r.getBoundingClientRect());if(c&&Ye(s,c,l.glow),n.matchedType){p.matchCountsByItem[n.matchedType]=(p.matchCountsByItem[n.matchedType]??0)+1,S.playMatch(n.combo??1),(n.unlockedShelfIndices.length>0||n.meltedCount>0)&&I(()=>S.playUnlock(),100),ke(),ve();const a=B.querySelector(`[data-dock-idx="${Math.min(h.dockCapacity-1,Math.max(0,n.matchCenterDockIdx??1))}"]`)??B.querySelector(".alchemy-dock"),f=a==null?void 0:a.getBoundingClientRect();if(f){const v=n.triggeredFever?C("🔥 フィーバー爆発!!","🔥 FEVER BLAST!!"):n.triggeredCatalyst?C("⚡ 触媒チェイン!!","⚡ CATALYST!!"):void 0;J(f,l.color,l.glow,n.scoreGained??100,n.combo??1,v)}if($(),n.status==="cleared"){le();return}const b=n.triggeredCatalyst||n.triggeredFever;if(b||ye(h)){const v=n.triggeredFever?C("🔥 フィーバー！","🔥 FEVER!"):C("⚡ 触媒連鎖！","⚡ CATALYST!");I(()=>Ae(1,b,v),220)}}else S.playTapToDock(n.sameTypeCountInDock??1),n.promotedSlot&&S.playSlideForward(),$()}function Le(){if(!(!h||h.history.length===0)){if(p.undoCount>0)p.undoCount--;else if(p.coins>=15)p.coins-=15;else return;He(h),S.playPickup(),$(),M()}}function nt(){var n;if(!h||h.status!=="playing")return;if(p.trayTicketCount>0)p.trayTicketCount--;else if(p.coins>=25)p.coins-=25;else return;const e=ae(h,!1);if(!e){M();return}p.matchCountsByItem[e.blastedType]=(p.matchCountsByItem[e.blastedType]??0)+1,e.promotedSlots.length>0&&(E=new Set(e.promotedSlots.map(l=>`${l.shelfIdx}_${l.slotIdx}`)),I(()=>{E.clear()},320));const o=(n=B.querySelector(".alchemy-dock"))==null?void 0:n.getBoundingClientRect(),t=e.sources.map(l=>{var i;return(i=B.querySelector(`[data-slot-shelf="${l.shelfIdx}"][data-slot-idx="${l.slotIdx}"]`))==null?void 0:i.getBoundingClientRect()}).filter(l=>!!l);S.playChainLightning(2),ke(),ve(),$(),M();const s=F[e.blastedType];o&&t.length>0&&Te(o,t,s.glow),o&&J(o,s.color,s.glow,e.scoreGained,h.combo,C("🪄 3本消去！","🪄 BLAST!!")),h.status==="cleared"&&le()}function at(){var o;if(!h||h.status!=="stuck")return;if(p.trayTicketCount>0)p.trayTicketCount--;else if(p.coins>=25)p.coins-=25;else return;const e=Fe(h);if(e){p.matchCountsByItem[e.blastedType]=(p.matchCountsByItem[e.blastedType]??0)+1,e.promotedSlots.length>0&&(E=new Set(e.promotedSlots.map(n=>`${n.shelfIdx}_${n.slotIdx}`)),I(()=>{E.clear()},320));const t=F[e.blastedType],s=(o=B.querySelector(".alchemy-dock"))==null?void 0:o.getBoundingClientRect();s&&J(s,t.color,t.glow,e.scoreGained,h.combo,C("🪄 枠+1 & 3本消去！","🪄 +1 SLOT & BLAST!"))}S.playUnlock(),$(),M(),h.status==="cleared"&&le()}function it(){h&&(p.shuffleCount>0?p.shuffleCount--:p.coins>=30?p.coins-=30:p.coins=0,qe(h,Date.now()),S.playShuffle(),$(),M())}function lt(){var s;if(document.querySelectorAll(".tut-hand").forEach(n=>n.remove()),Z!=="game"||!h||h.stageNumber!==1||h.difficulty!=="normal"||h.status!=="playing"||h.matchesCleared>0)return;let e=null;for(let n=0;n<h.shelves.length&&!e;n++)for(let l=0;l<3&&!(((s=h.shelves[n].front[l])==null?void 0:s.type)==="ruby_flask"&&(e=B.querySelector(`[data-tap-shelf="${n}"][data-tap-slot="${l}"]`),e));l++);if(!e)return;const o=e.getBoundingClientRect(),t=document.createElement("div");t.className="tut-hand",t.textContent="👆",t.style.setProperty("--tx",`${o.left+o.width/2-16}px`),t.style.setProperty("--ty",`${o.top+o.height*.58}px`),document.body.appendChild(t)}function rt(){if(!Q)return"";const e=ue.map(o=>{const t=F[o],s=p.matchCountsByItem[o]??0;return`<div class="coll-item ${s===0?"locked":""}">
      ${G(o,`col_${o}`)}
      <div>
        <div class="coll-name">${s===0?"？？？":C(t.ja,t.en)}</div>
        <div class="coll-count">${s} ${C("組","sets")}</div>
      </div>
    </div>`}).join("");return`<div class="modal-backdrop" id="coll-close-bg">
    <div class="modal-card">
      <div class="modal-title">${C("秘宝コレクション","Treasury")}</div>
      <div class="collection-grid">${e}</div>
      <button class="play-cta" style="height:46px;font-size:16px" id="coll-close-btn">${C("閉じる","Close")}</button>
    </div>
  </div>`}function Ee(){const e=st(),o=et(e),t=Math.min(100,Math.round(e/o.nextStars*100));return`<div class="home-screen">
    <div class="home-topbar">
      <div class="coin-pill">🪙 ${p.coins}　★ ${e}</div>
      <div class="home-top-btns">
        <button class="icon-btn" id="lang-btn">${p.lang==="ja"?"EN":"JP"}</button>
        <button class="icon-btn" id="mute-btn">${S.isMuted?"🔇":"🔊"}</button>
      </div>
    </div>

    <div class="home-hero">
      <div class="hero-title">ALCHEMIST SHELF</div>
      <div class="hero-sub">${C("1タップで集めて3つ揃える錬金パズル","1-Tap Auto-Sort Alchemy Puzzle")}</div>
      <div class="showcase-row">
        ${G("sapphire_prism","h1")}
        ${G("ruby_flask","h2")}
        ${G("golden_hourglass","h3")}
        ${G("emerald_cone","h4")}
      </div>
      <div class="atelier-badge">
        <div class="atelier-head">
          <span>Rank ${o.rank} · ${C(o.nameJa,o.nameEn)}</span>
          <span>★ ${e} / ${o.nextStars}</span>
        </div>
        <div class="progress-bar"><div class="progress-fill" style="width:${t}%"></div></div>
      </div>
    </div>

    <div class="home-actions">
      <div class="stage-select-row">
        <button class="stage-nav-btn" id="stage-prev" ${p.currentStage<=1?"disabled":""}>◀</button>
        <div class="stage-pill">STAGE ${p.currentStage}</div>
        <button class="stage-nav-btn" id="stage-next" ${p.currentStage>=p.maxStage?"disabled":""}>▶</button>
      </div>
      <div class="diff-toggle-row">
        <button class="diff-btn ${p.difficulty==="normal"?"active":""}" id="diff-normal-btn">${C("通常","NORMAL")}</button>
        <button class="diff-btn hard ${p.difficulty==="hard"?"active":""}" id="diff-hard-btn">${C("🔥 激ムズ","🔥 HARD")}</button>
      </div>
      <button class="play-cta" id="play-btn">▶ ${C(`STAGE ${p.currentStage} を遊ぶ`,`PLAY STAGE ${p.currentStage}`)}</button>
      <button class="secondary-cta" id="open-coll-btn">📖 ${C("秘宝コレクション図鑑","Alchemy Collection")}</button>
    </div>
  </div>
  ${rt()}`}function ct(){if(!h)return Ee();const e=h.shelves.length<=2?"cols-1":h.shelves.length<=8?"cols-2":"cols-3",o=h.shelves.map((a,f)=>{const b=a.backLayers[0],v=b?`<div class="back-layer-peek">${b.map((u,m)=>`<div>${u?a.mysteryBack?Ke():G(u.type,`bk_${f}_${m}`):""}</div>`).join("")}</div>`:"",d=a.front.map((u,m)=>{if(!u)return`<div class="slot" data-slot-shelf="${f}" data-slot-idx="${m}"></div>`;const y=E.has(`${f}_${m}`);return`<div class="slot" data-slot-shelf="${f}" data-slot-idx="${m}">
        <button class="item-btn tap-btn ${u.iceLayers>0?"frosted":""} ${y?"slot-pop-in":""}" data-tap-shelf="${f}" data-tap-slot="${m}" aria-label="${F[u.type].ja}">
          ${G(u.type,u.uid)}
          ${u.spark?'<span class="spark-badge" aria-hidden="true">⚡</span>':""}
          ${u.iceLayers>0?Qe():""}
        </button>
      </div>`}).join("");return`<div class="shelf-box" data-shelf-idx="${f}">
      ${v}
      ${a.backLayers.length>0?`<span class="back-count-pill">+${a.backLayers.length}</span>`:""}
      <div class="shelf-row">${d}</div>
      ${a.chainLocks>0?`<div class="chain-overlay"><span class="lock-badge">🔒 ${a.chainLocks}</span></div>`:""}
    </div>`}).join(""),t=new Map;for(const a of h.dock)t.set(a.type,(t.get(a.type)??0)+1);const s=h.dock.length>=h.dockCapacity-1,n=Array.from({length:h.dockCapacity},(a,f)=>{const b=h.dock[f]??null;return`<div class="dock-slot ${(b?(t.get(b.type)??0)>=2:!1)?"dock-pair-ready":""} ${V===f?"dock-land-pop":""}" data-dock-idx="${f}">
      ${b?`${G(b.type,`dk_${b.uid}`)}${b.spark?'<span class="spark-badge dock-spark" aria-hidden="true">⚡</span>':""}`:""}
    </div>`}).join(""),l=Ie(h),i=h.difficulty==="hard"?30:h.isBossStage?20:0,c=h.status==="cleared"?`<div class="modal-backdrop">
        <div class="modal-card">
          <div class="modal-title">${C(`STAGE ${h.stageNumber} クリア！`,`STAGE ${h.stageNumber} CLEAR!`)}</div>
          <div class="stars-row">${"★".repeat(l)}${"☆".repeat(3-l)}</div>
          <div class="stats-row">
            <span class="stat-chip">Max ×${Math.max(1,h.maxCombo)}</span>
            <span class="stat-chip">${C(`最大トレイ ${h.maxDockUsed}/${h.dockCapacity}`,`Peak ${h.maxDockUsed}/${h.dockCapacity}`)}</span>
            <span class="stat-chip">🪙 +${25+l*10+i}</span>
          </div>
          <button class="play-cta" id="next-stage-btn">${C("次のステージへ ▶","NEXT STAGE ▶")}</button>
          <button class="secondary-cta" id="modal-home-btn">${C("ホームへ","Home")}</button>
        </div>
      </div>`:"",r=h.status==="stuck"?`<div class="modal-backdrop">
        <div class="modal-card">
          <div class="modal-title">${C("トレイ満杯！","Tray Full!")}</div>
          <div class="hero-sub">${C("3本自動消去でトレイを空けて続けよう","Auto-blast 3 bottles to free space and continue")}</div>
          <button class="play-cta" style="height:50px;font-size:15px" id="stuck-rescue-btn">🪄 ${C("3本消去＋枠拡張で続ける","Blast 3 + Expand")} (${p.trayTicketCount>0?p.trayTicketCount:"🪙25"})</button>
          <button class="secondary-cta" id="stuck-undo-btn" ${h.history.length===0?"disabled":""}>↩ ${C("1手戻す","Undo")}</button>
          <button class="secondary-cta" id="stuck-retry-btn">↻ ${C("最初から","Restart")}</button>
        </div>
      </div>`:"";return`<div class="game-screen">
    <div class="game-topbar">
      <button class="icon-btn" id="home-btn">🏠</button>
      <div class="game-title-pill">
        <span>S${h.stageNumber}${h.difficulty==="hard"?" 🔥":h.isBossStage?" 👑":""}</span>
        <span style="color:var(--gold-soft)">${h.matchesCleared}/${h.totalTriplets}</span>
        ${h.combo>=2?`<span class="combo-pill">×${h.combo}</span>`:""}
      </div>
      <div class="home-top-btns">
        <button class="icon-btn" id="retry-btn">↻</button>
        <button class="icon-btn" id="mute-btn">${S.isMuted?"🔇":"🔊"}</button>
      </div>
    </div>

    <div class="fever-strip">
      <span class="fever-label">🔥 FEVER ${h.feverCharge}/3</span>
      <div class="fever-bar ${h.feverCharge>=2?"hot":""}"><div class="fever-fill" style="width:${Math.round(h.feverCharge/3*100)}%"></div></div>
      <span class="dock-count-pill ${s?"danger":""}">🧪 ${h.dock.length}/${h.dockCapacity}</span>
    </div>

    <div class="shelf-cabinet ${e} ${te?"cabinet-punch":""}">${o}</div>

    <div class="alchemy-dock ${s?"dock-danger":""} ${ee?"dock-match-flash":""}" style="--dock-cap:${h.dockCapacity}">
      <div class="dock-slots-row">${n}</div>
    </div>

    <div class="helper-bar">
      <button class="helper-btn" id="undo-btn" ${h.history.length===0?"disabled":""}>
        <span>↩ ${C("戻す","Undo")}</span>
        <span class="helper-count">${p.undoCount>0?p.undoCount:"🪙15"}</span>
      </button>
      <button class="helper-btn magnet-btn" id="magnet-btn">
        <span>🪄 ${C("3本消去","Blast 3")}</span>
        <span class="helper-count">${p.trayTicketCount>0?p.trayTicketCount:"🪙25"}</span>
      </button>
      <button class="helper-btn" id="shuffle-btn">
        <span>🔀 ${C("混ぜる","Shuffle")}</span>
        <span class="helper-count">${p.shuffleCount>0?p.shuffleCount:"🪙30"}</span>
      </button>
    </div>
  </div>
  ${c}
  ${r}
  ${j?`<div class="climax-banner">${C("✨ フィニッシュ！","✨ CLIMAX!!")}</div>`:""}`}function ft(){!h||h.status!=="playing"||B.querySelectorAll("[data-tap-shelf]").forEach(e=>{e.addEventListener("pointerdown",o=>{if(o.button!==0&&o.pointerType==="mouse")return;o.preventDefault();const t=Number(e.dataset.tapShelf),s=Number(e.dataset.tapSlot);ot(t,s,e)})})}function M(){var e,o,t,s,n,l,i,c,r,a,f,b,v,d,u,m,y,x,k,w,L;if(document.querySelectorAll(".tut-hand").forEach(A=>A.remove()),Z==="home"){B.innerHTML=Ee(),(e=document.getElementById("lang-btn"))==null||e.addEventListener("click",()=>{p.lang=p.lang==="ja"?"en":"ja",$(),M()}),(o=document.getElementById("mute-btn"))==null||o.addEventListener("click",()=>{p.muted=S.toggleMute(),$(),M()}),(t=document.getElementById("stage-prev"))==null||t.addEventListener("click",()=>{p.currentStage=Math.max(1,p.currentStage-1),$(),M()}),(s=document.getElementById("stage-next"))==null||s.addEventListener("click",()=>{p.currentStage=Math.min(p.maxStage,p.currentStage+1),$(),M()}),(n=document.getElementById("diff-normal-btn"))==null||n.addEventListener("click",()=>{p.difficulty="normal",$(),M()}),(l=document.getElementById("diff-hard-btn"))==null||l.addEventListener("click",()=>{p.difficulty="hard",$(),M()}),(i=document.getElementById("play-btn"))==null||i.addEventListener("click",()=>K(p.currentStage)),(c=document.getElementById("open-coll-btn"))==null||c.addEventListener("click",()=>{Q=!0,M()}),(r=document.getElementById("coll-close-btn"))==null||r.addEventListener("click",()=>{Q=!1,M()}),(a=document.getElementById("coll-close-bg"))==null||a.addEventListener("click",A=>{A.target.id==="coll-close-bg"&&(Q=!1,M())});return}B.innerHTML=ct(),(f=document.getElementById("home-btn"))==null||f.addEventListener("click",()=>{me(),Z="home",M()}),(b=document.getElementById("modal-home-btn"))==null||b.addEventListener("click",()=>{me(),Z="home",M()}),(v=document.getElementById("retry-btn"))==null||v.addEventListener("click",()=>K(p.currentStage)),(d=document.getElementById("stuck-retry-btn"))==null||d.addEventListener("click",()=>K(p.currentStage)),(u=document.getElementById("mute-btn"))==null||u.addEventListener("click",()=>{p.muted=S.toggleMute(),$(),M()}),(m=document.getElementById("undo-btn"))==null||m.addEventListener("click",Le),(y=document.getElementById("stuck-undo-btn"))==null||y.addEventListener("click",Le),(x=document.getElementById("magnet-btn"))==null||x.addEventListener("click",nt),(k=document.getElementById("stuck-rescue-btn"))==null||k.addEventListener("click",at),(w=document.getElementById("shuffle-btn"))==null||w.addEventListener("click",it),(L=document.getElementById("next-stage-btn"))==null||L.addEventListener("click",()=>{K(p.currentStage+1)}),ft(),lt()}We();Je();M();
