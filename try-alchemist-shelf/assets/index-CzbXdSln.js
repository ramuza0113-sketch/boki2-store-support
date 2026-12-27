var it=Object.defineProperty;var nt=(e,s,t)=>s in e?it(e,s,{enumerable:!0,configurable:!0,writable:!0,value:t}):e[s]=t;var q=(e,s,t)=>nt(e,typeof s!="symbol"?s+"":s,t);(function(){const s=document.createElement("link").relList;if(s&&s.supports&&s.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))o(i);new MutationObserver(i=>{for(const a of i)if(a.type==="childList")for(const l of a.addedNodes)l.tagName==="LINK"&&l.rel==="modulepreload"&&o(l)}).observe(document,{childList:!0,subtree:!0});function t(i){const a={};return i.integrity&&(a.integrity=i.integrity),i.referrerPolicy&&(a.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?a.credentials="include":i.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function o(i){if(i.ep)return;i.ep=!0;const a=t(i);fetch(i.href,a)}})();const ae=[523.25,587.33,659.25,783.99,880,1046.5,1174.66,1318.51,1567.98,1760];class rt{constructor(){q(this,"ctx",null);q(this,"noiseBuf",null);q(this,"lastBounceAt",0);q(this,"isMuted",!1)}unlock(){try{if(!this.ctx){const s=window.AudioContext||window.webkitAudioContext;this.ctx=new s}if(this.ctx.state==="suspended"&&this.ctx.resume(),!this.noiseBuf&&this.ctx){const s=Math.floor(this.ctx.sampleRate*.4),t=this.ctx.createBuffer(1,s,this.ctx.sampleRate),o=t.getChannelData(0);for(let i=0;i<s;i++)o[i]=Math.random()*2-1;this.noiseBuf=t}}catch{}}toggleMute(){return this.isMuted=!this.isMuted,this.isMuted}getCtx(){return this.isMuted||(this.ctx||this.unlock(),!this.ctx||this.ctx.state==="suspended")?null:this.ctx}tone(s,t,o,i,a=0,l){const n=this.getCtx();if(!n)return;const g=n.currentTime+a,f=n.createOscillator(),h=n.createGain();f.type=o,f.frequency.setValueAtTime(s,g),l&&f.frequency.exponentialRampToValueAtTime(Math.max(20,l),g+t),h.gain.setValueAtTime(1e-4,g),h.gain.linearRampToValueAtTime(i,g+.01),h.gain.exponentialRampToValueAtTime(1e-4,g+t),f.connect(h),h.connect(n.destination),f.start(g),f.stop(g+t+.025)}noiseBurst(s,t,o,i,a=0){const l=this.getCtx();if(!l||!this.noiseBuf)return;const n=l.currentTime+a,g=l.createBufferSource();g.buffer=this.noiseBuf;const f=l.createBiquadFilter();f.type="bandpass",f.frequency.setValueAtTime(s,n),f.Q.setValueAtTime(t,n);const h=l.createGain();h.gain.setValueAtTime(1e-4,n),h.gain.linearRampToValueAtTime(i,n+.008),h.gain.exponentialRampToValueAtTime(1e-4,n+o),g.connect(f),f.connect(h),h.connect(l.destination),g.start(n),g.stop(n+o+.02)}playPickup(){this.tone(920,.075,"sine",.09,0,1280),this.tone(1840,.05,"triangle",.035,.01)}playTapToDock(s){var t;if(s>=2){this.tone(880,.11,"sine",.13,0,1175),this.tone(1320,.09,"triangle",.07,.025,1760);try{(t=navigator.vibrate)==null||t.call(navigator,12)}catch{}}else this.tone(660,.085,"sine",.1,0,880),this.tone(1320,.05,"triangle",.04,.012)}playPlace(){this.tone(240,.095,"triangle",.16,0,118),this.tone(1340,.065,"sine",.055,.014,1080),this.noiseBurst(900,2.2,.04,.035,.005)}playSlideForward(){this.noiseBurst(680,1.4,.11,.045,0),this.tone(320,.09,"triangle",.06,.03,510)}playInvalid(){this.tone(180,.12,"sawtooth",.05,0,128)}playClink(){this.tone(2100,.08,"sine",.09,0,2500),this.tone(3150,.06,"triangle",.05,.01)}playMatch(s){var i;const t=Math.min(ae.length-1,Math.max(0,s-1)),o=ae[t];this.tone(118,.17,"sine",.22,0,42),this.noiseBurst(3200,1.2,.16,.075,0),this.tone(o,.36,"sine",.15,.01),this.tone(o*1.25,.34,"triangle",.1,.045),this.tone(o*1.5,.42,"sine",.13,.085),this.tone(o*2,.3,"sine",.08,.13),s>=2&&this.tone(o*2.5,.26,"sine",.06,.17);try{(i=navigator.vibrate)==null||i.call(navigator,s>=3?[18,16,26,16,32]:s>=2?[18,18,28]:20)}catch{}}playChainLightning(s=1){var o;const t=360+s*95;this.noiseBurst(4200,.9,.22,.12,0),this.tone(140,.22,"sawtooth",.11,0,48),this.tone(t,.18,"triangle",.13,.02,t*1.9),this.tone(t*1.5,.26,"sine",.12,.06,t*2.4);try{(o=navigator.vibrate)==null||o.call(navigator,[22,18,35])}catch{}}playUnlock(){this.noiseBurst(2600,2.5,.12,.06,0),this.tone(660,.14,"triangle",.1,0,990),this.tone(1320,.24,"sine",.09,.06,1760)}playShuffle(){for(let s=0;s<4;s++)this.tone(420+s*110,.08,"sine",.07,s*.045,620+s*140)}playClimaxFanfare(){[523.25,659.25,783.99,1046.5,1318.51,1567.98].forEach((t,o)=>this.tone(t,.28,"triangle",.1,o*.045)),this.noiseBurst(3800,1.5,.24,.06,.12)}playDrop(){this.tone(380,.085,"sine",.075,0,210),this.noiseBurst(1100,1.8,.055,.025,0)}playBounce(s){const t=performance.now();if(t-this.lastBounceAt<45)return;const o=Math.max(0,Math.min(1,(s-55)/320));o<=.02||(this.lastBounceAt=t,this.tone(720+o*420,.045,"triangle",.04*o,0,520+o*240))}playEvolution(s,t){var a;const o=Math.min(ae.length-1,Math.max(0,s-1+Math.max(0,t-1))),i=ae[o];this.tone(110,.16,"sine",.22,0,44),this.noiseBurst(2800+s*160,1.4,.14,.065,0),this.tone(i,.34,"sine",.15,.01),this.tone(i*1.25,.3,"triangle",.1,.04),this.tone(i*1.5,.38,"sine",.12,.075),(s>=7||t>=2)&&this.tone(i*2,.32,"sine",.085,.11),s>=11&&this.playClimaxFanfare();try{(a=navigator.vibrate)==null||a.call(navigator,t>=3||s>=8?[20,16,30]:t>=2?[16,14,22]:16)}catch{}}playOrderComplete(){var t;[659.25,783.99,1046.5,1318.51].forEach((o,i)=>{this.tone(o,.26,"triangle",.11,i*.05),this.tone(o*2,.18,"sine",.035,i*.05+.015)});try{(t=navigator.vibrate)==null||t.call(navigator,[18,16,26])}catch{}}playClear(){var t;[523.25,659.25,783.99,1046.5,1318.51,1567.98].forEach((o,i)=>{this.tone(o,.56,"sine",.13,i*.065),this.tone(o*2,.32,"triangle",.04,i*.065+.02)});try{(t=navigator.vibrate)==null||t.call(navigator,[25,25,45,20,55])}catch{}}}const C=new rt,oe={ruby_flask:{id:"ruby_flask",ja:"紅蓮の丸瓶",en:"Ruby Flask",color:"#ff476c",glow:"#ff9eb2"},sapphire_prism:{id:"sapphire_prism",ja:"蒼氷の結晶",en:"Sapphire Prism",color:"#39a7ff",glow:"#b5e2ff"},emerald_cone:{id:"emerald_cone",ja:"翠露のフラスコ",en:"Emerald Cone",color:"#2ecc71",glow:"#a9f5c8"},golden_hourglass:{id:"golden_hourglass",ja:"黄金の砂時計",en:"Gold Hourglass",color:"#f5b82e",glow:"#ffeaa0"},amethyst_moon:{id:"amethyst_moon",ja:"紫月の雫石",en:"Amethyst Moon",color:"#a855f7",glow:"#e0c0ff"},astral_pearl:{id:"astral_pearl",ja:"星詠みの真珠",en:"Astral Pearl",color:"#e2e8f0",glow:"#fff8dc"},amber_honey:{id:"amber_honey",ja:"琥珀の蜜壺",en:"Amber Honey",color:"#f97316",glow:"#fed7aa"},rose_twindrop:{id:"rose_twindrop",ja:"薔薇の香水瓶",en:"Rose Twindrop",color:"#f472b6",glow:"#fbcfe8"},teal_shell:{id:"teal_shell",ja:"碧海の貝瓶",en:"Teal Shell",color:"#14b8a6",glow:"#99f6e4"},obsidian_egg:{id:"obsidian_egg",ja:"黒曜の星卵",en:"Obsidian Egg",color:"#6366f1",glow:"#c7d2fe"},crimson_shroom:{id:"crimson_shroom",ja:"紅茸の標本瓶",en:"Crimson Shroom",color:"#ef4444",glow:"#fecaca"},jade_scroll:{id:"jade_scroll",ja:"翡翠の巻物",en:"Jade Scroll",color:"#10b981",glow:"#a7f3d0"},cobalt_astrolabe:{id:"cobalt_astrolabe",ja:"蒼天の天球儀",en:"Cobalt Astrolabe",color:"#2563eb",glow:"#93c5fd"},sun_chalice:{id:"sun_chalice",ja:"太陽の賢者杯",en:"Solar Chalice",color:"#eab308",glow:"#fef08a"},violet_skull:{id:"violet_skull",ja:"紫水晶の髑髏",en:"Violet Skull",color:"#9333ea",glow:"#e9d5ff"},mint_lantern:{id:"mint_lantern",ja:"蛍火のランタン",en:"Mint Lantern",color:"#84cc16",glow:"#d9f99d"},copper_bell:{id:"copper_bell",ja:"魔導の銅鈴",en:"Copper Bell",color:"#d97706",glow:"#fde68a"},frost_lotus:{id:"frost_lotus",ja:"氷華の結晶蓮",en:"Frost Lotus",color:"#06b6d4",glow:"#a5f3fc"}},E=["crimson_shroom","amber_honey","emerald_cone","ruby_flask","sapphire_prism","rose_twindrop","amethyst_moon","golden_hourglass","violet_skull","cobalt_astrolabe","sun_chalice"],Be=[16,22,29,36,44,53,63,74,86,99,113],at=[2,6,12,22,38,64,105,170,275,440,720],lt=1380,Fe=8,Ze=[.28,.26,.22,.15,.09],ct={shake:20,dissolve:25,rainbow:40};function D(e){return e.rngState=e.rngState*1664525+1013904223>>>0,e.rngState/4294967296}function be(e){const s=D(e);if(e.dropsCount<4)return Math.min(3,Math.floor(s*4));let t=0;for(let o=0;o<Ze.length;o++)if(t+=Ze[o],s<=t)return o;return 0}function Ue(e){let s=4;if(e===1)s=4;else if(e===2)s=5;else if(e===3)s=5;else if(e===4)s=6;else{const t=[5,6,7,6,7,8];s=t[(e-5)%t.length]}return{orderIndex:e,targetTier:s,rewardScore:180+s*85,rewardCoins:12+s*4}}function ft(e="normal",s=Date.now()){const t={width:336,height:436,dangerY:e==="hard"?92:70,dropY:30,cornerRadius:36,difficulty:e,orbs:[],nextOrbId:1,rngState:s>>>0||20261227,currentDropTier:0,currentDropFrosted:!1,currentDropRainbow:!1,nextDropTier:1,dropsCount:0,aimX:168,dropCooldown:0,score:0,combo:0,maxCombo:0,comboTimer:0,highestTierReached:0,order:Ue(1),ordersCompleted:0,skillUses:{shake:0,dissolve:0,rainbow:0},dangerTimer:0,usedContinue:!1,status:"playing"};return t.currentDropTier=be(t),t.nextDropTier=be(t),t.highestTierReached=Math.max(t.currentDropTier,t.nextDropTier),t}function Ee(e){return e.currentDropRainbow?24:Be[e.currentDropTier]}function Q(e,s){const t=Ee(e);e.aimX=Math.max(t+2,Math.min(e.width-t-2,s))}function dt(e){if(e.status!=="playing"||e.dropCooldown>0)return null;const s=Ee(e),t=Math.max(s+2,Math.min(e.width-s-2,e.aimX)),o={id:e.nextOrbId++,tier:e.currentDropRainbow?0:e.currentDropTier,x:t,y:e.dropY,vx:(D(e)-.5)*8,vy:90,angle:0,vAngle:(D(e)-.5)*.6,radius:s,spawnAge:0,hasCollided:!1,frosted:e.currentDropFrosted,rainbow:e.currentDropRainbow};return e.orbs.push(o),e.dropsCount+=1,e.dropCooldown=.38,e.currentDropTier=e.nextDropTier,e.nextDropTier=be(e),e.currentDropRainbow=!1,e.currentDropFrosted=e.difficulty==="hard"&&e.dropsCount>0&&e.dropsCount%5===0,Q(e,e.aimX),o}function le(e,s){let t=0;const o=e.radius,i=s.width,a=s.height,l=s.cornerRadius;if(e.x<o?(e.x=o,e.vx<0&&(t=Math.max(t,-e.vx),e.vx=-e.vx*.22,e.vAngle=e.vy/o*.5),e.hasCollided=!0):e.x>i-o&&(e.x=i-o,e.vx>0&&(t=Math.max(t,e.vx),e.vx=-e.vx*.22,e.vAngle=-e.vy/o*.5),e.hasCollided=!0),e.y>a-o&&(e.y=a-o,e.vy>0&&(t=Math.max(t,e.vy),e.vy=-e.vy*.2),e.vx*=.96,e.vAngle=e.vx/o,e.hasCollided=!0),l>o){const n=l-o;if(e.x<l&&e.y>a-l){const g=e.x-l,f=e.y-(a-l),h=Math.hypot(g,f);if(h>n&&h>1e-4){const c=g/h,m=f/h;e.x=l+c*n,e.y=a-l+m*n;const u=e.vx*c+e.vy*m;u>0&&(t=Math.max(t,u),e.vx-=1.2*u*c,e.vy-=1.2*u*m,e.vAngle=e.vx/o),e.hasCollided=!0}}if(e.x>i-l&&e.y>a-l){const g=e.x-(i-l),f=e.y-(a-l),h=Math.hypot(g,f);if(h>n&&h>1e-4){const c=g/h,m=f/h;e.x=i-l+c*n,e.y=a-l+m*n;const u=e.vx*c+e.vy*m;u>0&&(t=Math.max(t,u),e.vx-=1.2*u*c,e.vy-=1.2*u*m,e.vAngle=e.vx/o),e.hasCollided=!0}}}return t}function ht(e,s){const t={merges:[],maxBounceSpeed:0,triggeredGameOver:!1};if(e.status!=="playing")return t;const o=Math.min(.033,Math.max(.001,s));e.dropCooldown=Math.max(0,e.dropCooldown-o),e.comboTimer>0&&(e.comboTimer=Math.max(0,e.comboTimer-o),e.comboTimer===0&&(e.combo=0));const i=o/Fe;for(let l=0;l<Fe;l++){const n=e.orbs;for(let h=0;h<n.length;h++){const c=n[h];c.vy+=lt*i,c.vx*=.999,c.vy*=.999,c.x+=c.vx*i,c.y+=c.vy*i,c.angle+=c.vAngle*i,c.vAngle*=.992,c.spawnAge+=i;const m=le(c,e);m>t.maxBounceSpeed&&(t.maxBounceSpeed=m)}const g=new Set,f=[];for(let h=0;h<n.length;h++){const c=n[h];if(!g.has(c.id))for(let m=h+1;m<n.length;m++){const u=n[m];if(g.has(u.id))continue;const k=u.x-c.x,w=u.y-c.y,v=c.radius+u.radius,b=k*k+w*w;if(b>=v*v)continue;c.hasCollided=!0,u.hasCollided=!0;const M=c.rainbow&&!u.rainbow&&!u.frosted&&u.tier<10||u.rainbow&&!c.rainbow&&!c.frosted&&c.tier<10,$=!c.rainbow&&!u.rainbow&&!c.frosted&&!u.frosted&&c.tier===u.tier;if(M||$){g.add(c.id),g.add(u.id),f.push([c,u]);break}const T=Math.sqrt(b)||.001,B=k/T,Z=w/T,Ge=v-T,I=c.radius*c.radius,P=u.radius*u.radius,ie=1/(I+P),Oe=Ge*.84*(P*ie),je=Ge*.84*(I*ie);c.x-=B*Oe,c.y-=Z*Oe,u.x+=B*je,u.y+=Z*je;const He=u.vx-c.vx,We=u.vy-c.vy,ne=He*B+We*Z;if(ne<0){const re=-1.22*ne*(I*P*ie);c.vx-=re/I*B,c.vy-=re/I*Z,u.vx+=re/P*B,u.vy+=re/P*Z;const me=-Z,ye=B,X=-(He*me+We*ye)*.14*(I*P*ie);c.vx-=X/I*me,c.vy-=X/I*ye,u.vx+=X/P*me,u.vy+=X/P*ye,c.vAngle+=X/(I*c.radius)*1.4,u.vAngle-=X/(P*u.radius)*1.4,-ne>t.maxBounceSpeed&&(t.maxBounceSpeed=-ne)}le(c,e),le(u,e)}}if(f.length>0){e.orbs=e.orbs.filter(h=>!g.has(h.id));for(const[h,c]of f){const m=(h.x+c.x)*.5,u=(h.y+c.y)*.5,k=h.rainbow?c.tier:(c.rainbow,h.tier);e.combo=e.comboTimer>0?e.combo+1:1,e.maxCombo=Math.max(e.maxCombo,e.combo),e.comboTimer=1.4;const w=(e.difficulty==="hard"?1.5:1)*(1+(e.combo-1)*.35);let v=0;for(const b of e.orbs){const M=b.x-m,$=b.y-u,T=Math.hypot(M,$);if(b.frosted&&T<=155&&(b.frosted=!1,v++),T>1&&T<=150){const B=(1-T/150)*(k>=10?220:120);b.vx+=M/T*B,b.vy+=$/T*B-B*.25}}if(k>=10){const b=Math.round(3e3*w);e.score+=b;const M={x:m,y:u,newTier:11,scoreGained:b,combo:e.combo,thawedCount:v};t.merges.push(M)}else{const b=k+1,M=Be[b],$={id:e.nextOrbId++,tier:b,x:Math.max(M+2,Math.min(e.width-M-2,m)),y:Math.max(M+2,Math.min(e.height-M-2,u)),vx:(h.vx+c.vx)*.4,vy:Math.min(0,(h.vy+c.vy)*.35)-55,angle:(h.angle+c.angle)*.5,vAngle:0,radius:M,spawnAge:0,hasCollided:!0,frosted:!1,rainbow:!1};le($,e),e.orbs.push($),e.highestTierReached=Math.max(e.highestTierReached,b);const T=Math.round(at[b]*w);e.score+=T;const B={x:$.x,y:$.y,newTier:b,scoreGained:T,combo:e.combo,thawedCount:v};t.merges.push(B)}}}}return e.orbs.some(l=>l.hasCollided&&l.spawnAge>.25&&l.y-l.radius<e.dangerY)?(e.dangerTimer+=o,e.dangerTimer>=2.6&&(e.status="gameover",t.triggeredGameOver=!0)):e.dangerTimer=Math.max(0,e.dangerTimer-o*1.8),t}function Le(e){let s=null;for(const t of e.orbs)t.rainbow||t.frosted||t.tier!==e.order.targetTier||(!s||t.y<s.y)&&(s=t);return s}function ut(e){if(e.status!=="playing")return null;const s=Le(e);if(!s)return null;e.orbs=e.orbs.filter(i=>i.id!==s.id);for(const i of e.orbs){const a=s.x-i.x,l=s.y-i.y,n=Math.hypot(a,l);n>1&&n<140&&(i.vx+=a/n*32,i.vy+=20)}const t=Math.round(e.order.rewardScore*(e.difficulty==="hard"?1.5:1)),o=e.order.rewardCoins;return e.score+=t,e.ordersCompleted+=1,e.order=Ue(e.ordersCompleted+1),{deliveredOrb:s,rewardScore:t,rewardCoins:o}}function N(e,s){return ct[s]+e.skillUses[s]*15}function pt(e){if(e.status!=="playing"||e.orbs.length===0)return!1;for(const s of e.orbs)s.vy-=260+D(e)*80,s.vx+=(D(e)<.5?-1:1)*(150+D(e)*60),s.vAngle+=(D(e)-.5)*6;return e.skillUses.shake+=1,!0}function gt(e){if(e.status!=="playing"||e.orbs.length===0)return null;let s=e.orbs[0];for(let t=1;t<e.orbs.length;t++){const o=e.orbs[t];(o.tier<s.tier||o.tier===s.tier&&o.y<s.y)&&(s=o)}return e.orbs=e.orbs.filter(t=>t.id!==s.id),e.skillUses.dissolve+=1,s}function mt(e){return e.status!=="playing"||e.currentDropRainbow?!1:(e.currentDropRainbow=!0,e.currentDropFrosted=!1,e.skillUses.rainbow+=1,Q(e,e.aimX),!0)}function yt(e){const t=[...e.orbs].sort((i,a)=>{const l=i.tier>8?1:0,n=a.tier>8?1:0;return l!==n?l-n:i.y-a.y}).slice(0,3),o=new Set(t.map(i=>i.id));return e.orbs=e.orbs.filter(i=>!o.has(i.id)),e.dangerTimer=0,e.usedContinue=!0,e.status="playing",t}function vt(){const e=document.getElementById("bg-canvas");if(!e)return;const s=e.getContext("2d");if(!s)return;let t=0,o=0;const i=Array.from({length:28},()=>({x:Math.random(),y:Math.random(),r:1.2+Math.random()*2.2,vx:(Math.random()-.5)*.008,vy:-.006-Math.random()*.012,phase:Math.random()*Math.PI*2})),a=()=>{const n=Math.min(window.devicePixelRatio||1,2);t=window.innerWidth,o=window.innerHeight,e.width=Math.floor(t*n),e.height=Math.floor(o*n),s.setTransform(n,0,0,n,0,0)};a(),window.addEventListener("resize",a,{passive:!0});const l=n=>{const g=n*.001;s.clearRect(0,0,t,o);for(const f of i){f.x+=f.vx*.016,f.y+=f.vy*.016,f.y<-.04&&(f.y=1.04,f.x=Math.random()),f.x<-.04&&(f.x=1.04),f.x>1.04&&(f.x=-.04);const h=.2+.35*(.5+.5*Math.sin(g*1.8+f.phase));s.fillStyle=`rgba(255, 224, 148, ${h.toFixed(3)})`,s.beginPath(),s.arc(f.x*t,f.y*o,f.r,0,Math.PI*2),s.fill()}requestAnimationFrame(l)};requestAnimationFrame(l)}function R(e,s=""){const t=`${e}_${s}`.replace(/[^a-zA-Z0-9_]/g,"");switch(e){case"ruby_flask":return`<svg class="item-svg" viewBox="0 0 64 64" aria-hidden="true">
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
      </svg>`}}const Je=new Map;let Xe=!1;function Ke(){Xe||typeof Image>"u"||(Xe=!0,E.forEach((e,s)=>{const t=R(e,`spr_${s}`).replace("<svg ",'<svg xmlns="http://www.w3.org/2000/svg" width="128" height="128" '),o=new Image;o.src=`data:image/svg+xml;charset=utf-8,${encodeURIComponent(t)}`,Je.set(s,o)}))}function Ae(e,s){const t=e.getBoundingClientRect(),o=Math.max(100,t.width),i=Math.max(100,t.height),g=Math.min((o-10*2)/s.width,(i-8-10)/s.height),f=s.width*g,h=s.height*g,c=(o-f)*.5,m=(i-h)*.5;return{scale:g,offsetX:c,offsetY:m,drawW:f,drawH:h}}function ve(e,s,t){const o=e.getBoundingClientRect(),i=Ae(e,s);return(t-o.left-i.offsetX)/i.scale}function pe(e,s,t,o,i){const a=e.getBoundingClientRect(),l=Ae(e,s),n=a.left+l.offsetX+t*l.scale,g=a.top+l.offsetY+o*l.scale,f=i*l.scale;return new DOMRect(n-f,g-f,f*2,f*2)}function Ne(e,s,t,o){e.beginPath(),e.moveTo(0,0),e.lineTo(s,0),e.lineTo(s,t-o),e.arcTo(s,t,s-o,t,o),e.lineTo(o,t),e.arcTo(0,t,0,t-o,o),e.closePath()}function Ye(e,s,t,o,i,a,l,n,g,f,h=!1){let c=1;if(!h&&l<.18){const v=l/.18;c=v<.65?.55+v/.65*.57:1.12-(v-.65)/.35*.12}if(e.save(),e.translate(s,t),e.scale(c,c),g){const v=f*160%360,b=e.createRadialGradient(-o*.3,-o*.3,o*.1,0,0,o);b.addColorStop(0,"#ffffff"),b.addColorStop(.45,`hsl(${v}, 95%, 72%)`),b.addColorStop(.8,`hsl(${(v+110)%360}, 92%, 58%)`),b.addColorStop(1,`hsl(${(v+220)%360}, 88%, 40%)`),e.shadowBlur=18,e.shadowColor=`hsl(${v}, 100%, 72%)`,e.fillStyle=b,e.beginPath(),e.arc(0,0,o,0,Math.PI*2),e.fill(),e.shadowBlur=0,e.lineWidth=2.6,e.strokeStyle="rgba(255, 255, 255, 0.92)",e.stroke(),e.rotate(f*2.4),e.fillStyle="#ffffff",e.beginPath();for(let M=0;M<8;M++){const $=M*Math.PI/4,T=M%2===0?o*.56:o*.24;M===0?e.moveTo(Math.cos($)*T,Math.sin($)*T):e.lineTo(Math.cos($)*T,Math.sin($)*T)}e.closePath(),e.fill(),e.restore();return}const m=E[Math.min(E.length-1,Math.max(0,i))],u=oe[m],k=e.createRadialGradient(-o*.32,-o*.35,o*.08,0,0,o);k.addColorStop(0,"rgba(255,255,255,0.45)"),k.addColorStop(.32,`${u.glow}aa`),k.addColorStop(.76,`${u.color}cc`),k.addColorStop(1,"rgba(20, 10, 16, 0.78)"),e.fillStyle=k,e.beginPath(),e.arc(0,0,o,0,Math.PI*2),e.fill(),e.lineWidth=Math.max(1.6,Math.min(3.2,o*.055)),e.strokeStyle=n?"rgba(210, 246, 255, 0.96)":`${u.glow}e6`,e.stroke();const w=Je.get(i);if(w&&w.complete&&w.naturalWidth>0){e.save(),e.rotate(a);const v=o*1.64;e.drawImage(w,-v*.5,-v*.5,v,v),e.restore()}if(e.save(),e.strokeStyle="rgba(255,255,255,0.68)",e.lineWidth=Math.max(1.4,o*.065),e.lineCap="round",e.beginPath(),e.arc(0,0,o*.76,Math.PI*1.12,Math.PI*1.48),e.stroke(),e.restore(),o>=29&&!h){e.save();const v=Math.min(12,Math.max(8,o*.18));e.translate(o*.54,o*.54),e.fillStyle="rgba(28, 14, 10, 0.86)",e.strokeStyle="#fde68a",e.lineWidth=1.2,e.beginPath(),e.arc(0,0,v,0,Math.PI*2),e.fill(),e.stroke(),e.fillStyle="#fff3c4",e.font=`900 ${Math.round(v*1.15)}px system-ui, sans-serif`,e.textAlign="center",e.textBaseline="middle",e.fillText(String(i+1),0,.5),e.restore()}n&&(e.save(),e.fillStyle="rgba(170, 232, 255, 0.42)",e.strokeStyle="rgba(230, 250, 255, 0.96)",e.lineWidth=2.4,e.beginPath(),e.arc(0,0,o-1,0,Math.PI*2),e.fill(),e.stroke(),e.font=`${Math.max(12,Math.round(o*.6))}px system-ui, sans-serif`,e.textAlign="center",e.textBaseline="middle",e.fillText("❄️",0,1),e.restore()),e.restore()}function bt(e,s,t){const o=e.getBoundingClientRect(),i=Math.max(100,Math.floor(o.width)),a=Math.max(100,Math.floor(o.height)),l=Math.min(window.devicePixelRatio||1,2);(e.width!==Math.floor(i*l)||e.height!==Math.floor(a*l))&&(e.width=Math.floor(i*l),e.height=Math.floor(a*l));const n=e.getContext("2d");if(!n)return;n.setTransform(l,0,0,l,0,0),n.clearRect(0,0,i,a);const g=Ae(e,s);n.save(),n.translate(g.offsetX,g.offsetY),n.scale(g.scale,g.scale),Ne(n,s.width,s.height,s.cornerRadius);const f=n.createLinearGradient(0,0,0,s.height);f.addColorStop(0,"rgba(30, 18, 22, 0.84)"),f.addColorStop(.75,"rgba(24, 14, 18, 0.92)"),f.addColorStop(1,"rgba(46, 26, 18, 0.96)"),n.fillStyle=f,n.fill(),n.save(),n.clip();const h=n.createRadialGradient(s.width*.5,s.height,20,s.width*.5,s.height,210);h.addColorStop(0,s.difficulty==="hard"?"rgba(244, 63, 94, 0.2)":"rgba(245, 184, 46, 0.18)"),h.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=h,n.fillRect(0,0,s.width,s.height),n.fillStyle="rgba(255,255,255,0.035)",n.fillRect(14,0,18,s.height),n.fillRect(s.width-28,0,10,s.height);const c=s.dangerTimer>.15;if(n.save(),n.setLineDash([7,6]),n.lineDashOffset=-t*(c?34:10),n.lineWidth=c?2.6:1.6,n.strokeStyle=c?`rgba(255, 86, 106, ${.65+Math.sin(t*14)*.3})`:"rgba(245, 198, 92, 0.42)",n.beginPath(),n.moveTo(0,s.dangerY),n.lineTo(s.width,s.dangerY),n.stroke(),n.restore(),c){const u=Math.max(0,2.6-s.dangerTimer).toFixed(1),k=Math.min(1,s.dangerTimer/2.6);n.fillStyle="rgba(220, 38, 38, 0.14)",n.fillRect(0,0,s.width,s.dangerY),n.fillStyle="#ff6b7a",n.fillRect(0,s.dangerY-4,s.width*k,4),n.font="900 13px system-ui, sans-serif",n.textAlign="right",n.fillStyle="#ffd6dc",n.fillText(`⚠ ${u}s`,s.width-8,s.dangerY-8)}if(s.status==="playing"&&s.dropCooldown<=0){const u=Ee(s);let k=s.height;for(const w of s.orbs){const v=Math.abs(w.x-s.aimX);if(v<w.radius+u*.85){const b=w.y-Math.sqrt(Math.max(0,(w.radius+u*.25)**2-v*v));b<k&&(k=b)}}n.save(),n.setLineDash([4,6]),n.lineWidth=2,n.strokeStyle=s.currentDropRainbow?`hsla(${t*160%360}, 100%, 75%, 0.72)`:"rgba(255, 232, 150, 0.45)",n.beginPath(),n.moveTo(s.aimX,s.dropY),n.lineTo(s.aimX,Math.max(s.dropY+u,k)),n.stroke(),n.restore(),Ye(n,s.aimX,s.dropY,u,s.currentDropTier,0,1,s.currentDropFrosted,s.currentDropRainbow,t,!0)}const m=[...s.orbs].sort((u,k)=>u.radius-k.radius);for(const u of m)Ye(n,u.x,u.y,u.radius,u.tier,u.angle,u.spawnAge,u.frosted,u.rainbow,t,!1);n.restore(),Ne(n,s.width,s.height,s.cornerRadius),n.lineWidth=3.2,n.strokeStyle=s.difficulty==="hard"?"rgba(255, 118, 138, 0.78)":"rgba(240, 194, 89, 0.78)",n.stroke(),n.fillStyle="#f0c259",n.fillRect(-4,-2,10,6),n.fillRect(s.width-6,-2,10,6),n.restore()}function Re(e){const s=Math.min(Be.length-1,Math.max(0,e)),t=oe[E[s]];return{color:t.color,glow:t.glow}}let F=null,d=null,ee=null,xe=0;const G=[],O=[],z=[],U=[],ce=[];function qe(){if(!F)return;const e=Math.min(window.devicePixelRatio||1,2);F.width=Math.floor(window.innerWidth*e),F.height=Math.floor(window.innerHeight*e),d==null||d.setTransform(e,0,0,e,0,0)}function xt(){F=document.getElementById("fx-canvas"),F&&(d=F.getContext("2d"),qe(),window.addEventListener("resize",qe,{passive:!0}))}function Qe(e){if(!d||!F){ee=null;return}const s=Math.min(.05,Math.max(.001,(e-xe)/1e3));xe=e,d.clearRect(0,0,window.innerWidth,window.innerHeight);for(let t=O.length-1;t>=0;t--){const o=O[t];if(o.delay>0){o.delay-=s;continue}if(o.life+=s,o.life>=o.maxLife){O.splice(t,1);continue}const i=o.life/o.maxLife,a=o.r0+(o.r1-o.r0)*(1-(1-i)*(1-i));d.save(),d.globalAlpha=(1-i)*.9,d.strokeStyle=o.color,d.lineWidth=5*(1-i)+1,d.beginPath(),d.arc(o.x,o.y,a,0,Math.PI*2),d.stroke(),d.restore()}for(let t=ce.length-1;t>=0;t--){const o=ce[t];if(o.life+=s,o.life>=o.maxLife){ce.splice(t,1);continue}const i=o.life/o.maxLife,a=(o.x0+o.x1)/2,l=Math.min(o.y0,o.y1)-42,n=(1-i)*(1-i)*o.x0+2*(1-i)*i*a+i*i*o.x1,g=(1-i)*(1-i)*o.y0+2*(1-i)*i*l+i*i*o.y1;d.save(),d.globalAlpha=1-i*.4,d.fillStyle=o.color,d.shadowBlur=14,d.shadowColor=o.color,d.beginPath(),d.arc(n,g,8*(1-i*.35),0,Math.PI*2),d.fill(),d.restore()}for(let t=U.length-1;t>=0;t--){const o=U[t];if(o.life+=s,o.life>=o.maxLife){U.splice(t,1);continue}const i=1-o.life/o.maxLife;d.save(),d.globalAlpha=i,d.strokeStyle=o.color,d.shadowBlur=18,d.shadowColor=o.color,d.lineWidth=5*i+1,d.lineCap="round",d.lineJoin="round",d.beginPath(),o.points.forEach((a,l)=>{l===0?d.moveTo(a.x,a.y):d.lineTo(a.x,a.y)}),d.stroke(),d.strokeStyle="#ffffff",d.lineWidth=2*i,d.stroke(),d.restore()}for(let t=G.length-1;t>=0;t--){const o=G[t];if(o.life+=s,o.life>=o.maxLife){G.splice(t,1);continue}o.x+=o.vx*s,o.y+=o.vy*s,o.vy+=(o.gravity??260)*s;const i=1-o.life/o.maxLife;d.save(),d.globalAlpha=i,d.fillStyle=o.color;const a=o.size*(.45+.55*i);o.diamond?(d.translate(o.x,o.y),d.rotate(o.life*6),d.beginPath(),d.moveTo(0,-a*1.5),d.lineTo(a*.7,0),d.lineTo(0,a*1.5),d.lineTo(-a*.7,0),d.closePath(),d.fill()):(d.beginPath(),d.arc(o.x,o.y,a,0,Math.PI*2),d.fill()),d.restore()}for(let t=z.length-1;t>=0;t--){const o=z[t];if(o.life+=s,o.life>=o.maxLife){z.splice(t,1);continue}o.y+=o.vy*s;const i=o.life/o.maxLife,a=i<.16?.6+i/.16*.55:1.15-Math.min(.15,(i-.16)*.3),l=1-Math.pow(i,2.2);d.save(),d.globalAlpha=l,d.translate(o.x,o.y),d.scale(a,a),d.font=`900 ${o.size}px system-ui, -apple-system, sans-serif`,d.textAlign="center",d.lineWidth=5,d.strokeStyle="rgba(26, 13, 10, 0.94)",d.strokeText(o.text,0,0),d.fillStyle=o.color,d.fillText(o.text,0,0),d.restore()}G.length>0||O.length>0||z.length>0||U.length>0||ce.length>0?ee=requestAnimationFrame(Qe):ee=null}function Ie(){ee===null&&(xe=performance.now(),ee=requestAnimationFrame(Qe))}function te(e,s,t,o,i,a){const l=e.left+e.width/2,n=e.top+e.height/2;O.push({x:l,y:n,r0:14,r1:Math.max(e.width*.72,92),color:t,life:0,maxLife:.42,delay:0}),O.push({x:l,y:n,r0:8,r1:Math.max(e.width*.92,118),color:"#ffe88a",life:0,maxLife:.5,delay:.06});for(let f=0;f<42;f++){const h=Math.PI*2*f/42+(Math.random()-.5)*.25,c=95+Math.random()*230,m=f%5===0;G.push({x:l+(Math.random()-.5)*44,y:n+(Math.random()-.5)*18,vx:Math.cos(h)*c,vy:Math.sin(h)*c-(m?140:95),size:m?5+Math.random()*3.5:3.2+Math.random()*4.5,color:f%3===0?"#fff6c4":f%2===0?t:s,life:0,maxLife:.5+Math.random()*.34,diamond:f%4===1,gravity:m?-90:280})}const g=a??(i>=4?`×${i} AMAZING!!`:i===3?"×3 AWESOME!":i===2?"COMBO ×2!":`+${o}`);z.push({x:l,y:n-10,vy:-68,text:g,color:a?"#fff4a8":i>=2?"#ffe26a":"#fff8dc",size:a?23:i>=2?22:19,life:0,maxLife:.88}),Ie()}function kt(e,s,t="#ffe875"){const o=e.left+e.width/2,i=e.top+e.height/2;for(const a of s){const l=a.left+a.width/2,n=a.top+a.height/2,g=[{x:o,y:i}],f=6;for(let h=1;h<f;h++){const c=h/f;g.push({x:o+(l-o)*c+(Math.random()-.5)*34,y:i+(n-i)*c+(Math.random()-.5)*34})}g.push({x:l,y:n}),U.push({points:g,color:t,life:0,maxLife:.28}),O.push({x:l,y:n,r0:10,r1:68,color:t,life:0,maxLife:.34,delay:.04});for(let h=0;h<16;h++){const c=Math.random()*Math.PI*2,m=70+Math.random()*160;G.push({x:l,y:n,vx:Math.cos(c)*m,vy:Math.sin(c)*m-60,size:3.5+Math.random()*3.5,color:h%2===0?"#ffffff":t,life:0,maxLife:.42,diamond:!0})}}Ie()}function Mt(){const e=window.innerWidth,s=["#ffd43b","#ff6b8b","#7cd4ff","#69db7c","#d0bfff","#fff3c4"];for(let t=0;t<85;t++)G.push({x:e*.5+(Math.random()-.5)*140,y:window.innerHeight*.35,vx:(Math.random()-.5)*420,vy:-240-Math.random()*210,size:4+Math.random()*4.5,color:s[t%s.length],life:0,maxLife:1.05+Math.random()*.65,diamond:t%3===0});Ie()}const et="alchemist_drop_save_v1";function Tt(){try{const e=localStorage.getItem(et);if(e){const s=JSON.parse(e);return{bestScore:Math.max(0,Number(s.bestScore??0)),bestHardScore:Math.max(0,Number(s.bestHardScore??0)),highestTierEver:Math.max(0,Number(s.highestTierEver??0)),ordersCompletedTotal:Math.max(0,Number(s.ordersCompletedTotal??0)),coins:Math.max(0,Number(s.coins??120)),difficulty:s.difficulty==="hard"?"hard":"normal",mergeCountsByTier:s.mergeCountsByTier??{},lang:s.lang==="en"?"en":"ja",muted:!!s.muted}}}catch{}return{bestScore:0,bestHardScore:0,highestTierEver:0,ordersCompletedTotal:0,coins:120,difficulty:"normal",mergeCountsByTier:{},lang:"ja",muted:!1}}const p=Tt();C.isMuted=p.muted;function S(){try{localStorage.setItem(et,JSON.stringify(p))}catch{}}const Ve=document.getElementById("app"),y=(e,s)=>p.lang==="ja"?e:s;let se="home",r=null,fe=!1,Y=null,de=0,ze=0,V=!1,he=!1,ke=-1,Me=-1,x=null,Te=null,Ce=null,J=null,_=null,we=null,Se=null,j=null,H=null,W=null,$e=null,ue=null,K=null;function ge(){Y!==null&&(cancelAnimationFrame(Y),Y=null)}function _e(){K&&(K.classList.remove("cauldron-shake"),K.offsetWidth,K.classList.add("cauldron-shake"))}function Pe(){return r?r.difficulty==="hard"?p.bestHardScore:p.bestScore:p.difficulty==="hard"?p.bestHardScore:p.bestScore}function tt(){r&&(r.difficulty==="hard"?r.score>p.bestHardScore&&(p.bestHardScore=r.score):r.score>p.bestScore&&(p.bestScore=r.score),r.highestTierReached>p.highestTierEver&&(p.highestTierEver=r.highestTierReached))}function A(){var e;if(r){if(tt(),Te&&(Te.textContent=r.score.toLocaleString()),Ce&&(Ce.textContent=Pe().toLocaleString()),J&&(r.combo>=2&&r.comboTimer>0?(J.style.display="inline-flex",J.textContent=`${r.combo}${y("連鎖!","×!")}`):J.style.display="none"),we&&ke!==r.nextDropTier){ke=r.nextDropTier;const s=E[r.nextDropTier];we.innerHTML=R(s,`nxt_${r.nextDropTier}`)}if(_){const t=Le(r)!==null;if(_.classList.toggle("order-ready",t),_.disabled=!t||r.status!=="playing",Me!==r.order.orderIndex||t!==((e=_.dataset.ready)==null?void 0:e.includes("1"))){Me=r.order.orderIndex,_.dataset.ready=t?"1":"0";const o=E[r.order.targetTier],i=Math.round(r.order.rewardScore*(r.difficulty==="hard"?1.5:1));_.innerHTML=`
        <span class="order-icon">${R(o,`ord_${r.order.orderIndex}`)}</span>
        <span class="order-text">
          <span class="order-top">${t?y("📦 納品!","📦 SHIP!"):y("依頼","ORDER")} Lv.${r.order.targetTier+1}</span>
          <span class="order-sub">+${i} · 🪙${r.order.rewardCoins}</span>
        </span>`}}if(Se&&(Se.textContent=`🪙 ${p.coins}`),j){const s=N(r,"shake");j.disabled=r.status!=="playing"||p.coins<s||r.orbs.length===0;const t=j.querySelector(".tool-cost");t&&(t.textContent=`🪙${s}`)}if(H){const s=N(r,"dissolve");H.disabled=r.status!=="playing"||p.coins<s||r.orbs.length===0;const t=H.querySelector(".tool-cost");t&&(t.textContent=`🪙${s}`)}if(W){const s=N(r,"rainbow");W.disabled=r.status!=="playing"||p.coins<s||r.currentDropRainbow;const t=W.querySelector(".tool-cost");t&&(t.textContent=r.currentDropRainbow?"READY":`🪙${s}`)}$e&&$e.querySelectorAll(".evo-node").forEach(s=>{const t=Number(s.dataset.tier);s.classList.toggle("reached",t<=r.highestTierReached),s.classList.toggle("current-max",t===r.highestTierReached),s.classList.toggle("order-target",t===r.order.targetTier)})}}function Ct(){var o,i,a;if(!ue||!r||r.status!=="gameover")return;const e=E[Math.min(E.length-1,r.highestTierReached)],s=oe[e],t=!r.usedContinue&&p.coins>=40;ue.innerHTML=`<div class="modal-backdrop">
    <div class="modal-card">
      <div class="modal-title">${y("釜があふれた！","Cauldron Overflow!")}</div>
      <div class="go-relic">${R(e,"go_max")}</div>
      <div class="hero-sub">${y(`最高到達: Lv.${r.highestTierReached+1} ${s.ja}`,`Peak: Lv.${r.highestTierReached+1} ${s.en}`)}</div>
      <div class="stats-row">
        <span class="stat-chip">SCORE ${r.score.toLocaleString()}</span>
        <span class="stat-chip">BEST ${Pe().toLocaleString()}</span>
        <span class="stat-chip">${y(`納品 ${r.ordersCompleted}`,`Orders ${r.ordersCompleted}`)}</span>
      </div>
      ${r.usedContinue?"":`<button class="play-cta" style="height:48px;font-size:15px" id="rescue-btn" ${t?"":"disabled"}>✨ ${y("上3個を消して続行","Clear Top 3 & Continue")} (🪙40)</button>`}
      <button class="${r.usedContinue?"play-cta":"secondary-cta"}" id="go-retry-btn">↻ ${y("もう一度遊ぶ","Play Again")}</button>
      <button class="secondary-cta" id="go-home-btn">${y("ホームへ","Home")}</button>
    </div>
  </div>`,(o=document.getElementById("rescue-btn"))==null||o.addEventListener("click",()=>{if(!r||r.usedContinue||p.coins<40)return;p.coins-=40;const l=yt(r);if(x&&l.length>0)for(const n of l){const{color:g,glow:f}=Re(n.tier),h=pe(x,r,n.x,n.y,n.radius);te(h,g,f,0,1,y("✨ 浄化！","✨ PURIFIED!"))}C.playUnlock(),ue.innerHTML="",S(),A()}),(i=document.getElementById("go-retry-btn"))==null||i.addEventListener("click",()=>De(r.difficulty)),(a=document.getElementById("go-home-btn"))==null||a.addEventListener("click",()=>{ge(),se="home",S(),L()})}function ot(e){if(se!=="game"||!r||!x){Y=null;return}const s=de>0?Math.min(.033,Math.max(.001,(e-de)/1e3)):1/60;if(de=e,ze+=s,r.status==="playing"){const t=ht(r,s);if(t.maxBounceSpeed>65&&C.playBounce(t.maxBounceSpeed),t.merges.length>0){he=!0;for(const o of t.merges){const i=pe(x,r,o.x,o.y,o.newTier>=11?80:30+o.newTier*4);if(o.newTier>=11)p.coins+=50,p.mergeCountsByTier[10]=(p.mergeCountsByTier[10]??0)+1,Mt(),te(i,"#facc15","#fef08a",o.scoreGained,o.combo,y("🌟 超新星!! +🪙50","🌟 SUPERNOVA!! +🪙50")),_e();else{p.mergeCountsByTier[o.newTier]=(p.mergeCountsByTier[o.newTier]??0)+1,o.combo>=3?p.coins+=4:o.newTier>=6&&(p.coins+=6);const{color:a,glow:l}=Re(o.newTier),n=o.thawedCount>0?y("❄️ 解凍連鎖!!","❄️ THAW CHAIN!!"):o.combo>=3?`${o.combo}${y("連鎖!!"," CHAIN!!")}`:o.combo===2?y("2連鎖!","2× CHAIN!"):void 0;te(i,a,l,o.scoreGained,o.combo,n),(o.combo>=2||o.newTier>=7)&&_e()}C.playEvolution(o.newTier,o.combo)}S()}t.triggeredGameOver&&(tt(),S(),C.playInvalid(),A(),Ct())}if(bt(x,r,ze),he||r.comboTimer>0)he=!1,A();else if(_&&r.status==="playing"){const t=Le(r)!==null,o=_.dataset.ready==="1";t!==o&&A()}Y=requestAnimationFrame(ot)}function De(e=p.difficulty){ge(),C.unlock(),Ke(),p.difficulty=e,r=ft(e,Date.now()),ke=-1,Me=-1,de=0,he=!0,se="game",S(),L(),Y=requestAnimationFrame(ot)}function wt(){if(!fe)return"";const e=E.map((s,t)=>{const o=oe[s],i=t<=p.highestTierEver||t<=4,a=p.mergeCountsByTier[t]??0;return`<div class="coll-item ${i?"":"locked"}">
      ${R(s,`bk_${t}`)}
      <div>
        <div class="coll-name">Lv.${t+1} ${i?y(o.ja,o.en):"？？？"}</div>
        <div class="coll-count">${t>=10?y("MAX（2つで超新星）","MAX (2 → Supernova)"):`${a} ${y("回合成","fused")}`}</div>
      </div>
    </div>`}).join("");return`<div class="modal-backdrop" id="book-close-bg">
    <div class="modal-card">
      <div class="modal-title">${y("進化図鑑 (全11段階)","Evolution Codex (11 Tiers)")}</div>
      <div class="collection-grid">${e}</div>
      <button class="play-cta" style="height:46px;font-size:16px" id="book-close-btn">${y("閉じる","Close")}</button>
    </div>
  </div>`}function st(){const e=p.difficulty==="hard"?p.bestHardScore:p.bestScore,s=E[Math.min(E.length-1,p.highestTierEver)],t=oe[s];return`<div class="home-screen">
    <div class="home-topbar">
      <div class="coin-pill">🪙 ${p.coins}　${y("納品","Orders")} ${p.ordersCompletedTotal}</div>
      <div class="home-top-btns">
        <button class="icon-btn" id="lang-btn">${p.lang==="ja"?"EN":"JP"}</button>
        <button class="icon-btn" id="mute-btn">${C.isMuted?"🔇":"🔊"}</button>
      </div>
    </div>

    <div class="home-hero">
      <div class="hero-title">ALCHEMIST DROP</div>
      <div class="hero-sub">${y("魔女の合成釜 — ぶつけて進化させる錬金パズル","2D Physics Alchemy Evolution Merge")}</div>
      <div class="showcase-row">
        ${R("ruby_flask","h1")}
        ${R("rose_twindrop","h2")}
        ${R("sun_chalice","h3")}
        ${R("cobalt_astrolabe","h4")}
      </div>
      <div class="atelier-badge">
        <div class="atelier-head">
          <span>🏆 BEST: ${e.toLocaleString()}</span>
          <span>Lv.${p.highestTierEver+1} ${y(t.ja,t.en)}</span>
        </div>
      </div>
    </div>

    <div class="home-actions">
      <div class="diff-toggle-row">
        <button class="diff-btn ${p.difficulty==="normal"?"active":""}" id="diff-normal-btn">${y("通常釜 (Classic)","CLASSIC")}</button>
        <button class="diff-btn hard ${p.difficulty==="hard"?"active":""}" id="diff-hard-btn">${y("🔥 ハード釜 (1.5× PTS)","🔥 HARD (1.5× PTS)")}</button>
      </div>
      <button class="play-cta" id="play-btn">▶ ${y("調合スタート","START BREWING")}</button>
      <button class="secondary-cta" id="open-book-btn">📖 ${y("進化図鑑 (全11段階)","Evolution Codex (11 Tiers)")}</button>
    </div>
  </div>
  ${wt()}`}function St(){if(!r)return st();const e=E.map((s,t)=>`<div class="evo-node" data-tier="${t}" title="Lv.${t+1}">
      ${R(s,`ev_${t}`)}
      <span class="evo-lv">${t+1}</span>
    </div>`).join("");return`<div class="game-screen drop-screen">
    <div class="drop-topbar">
      <button class="icon-btn" id="home-btn" aria-label="Home">🏠</button>
      <div class="score-block">
        <div class="score-main"><span id="score-val">0</span><span class="combo-pill" id="combo-pill" style="display:none"></span></div>
        <div class="score-best">BEST <span id="best-val">${Pe().toLocaleString()}</span>${r.difficulty==="hard"?" · 🔥1.5×":""}</div>
      </div>
      <div class="next-pill">
        <span class="next-label">NEXT</span>
        <div class="next-box" id="next-box"></div>
      </div>
      <div class="home-top-btns">
        <button class="icon-btn" id="retry-btn" aria-label="Restart">↻</button>
        <button class="icon-btn" id="mute-btn" aria-label="Mute">${C.isMuted?"🔇":"🔊"}</button>
      </div>
    </div>

    <button class="order-btn" id="order-deliver-btn" disabled></button>

    <div class="cauldron-wrap" id="cauldron-wrap">
      <canvas id="cauldron-canvas"></canvas>
    </div>

    <div class="evo-strip" id="evo-strip">${e}</div>

    <div class="tools-bar">
      <div class="coin-pill tool-coin" id="coin-badge">🪙 ${p.coins}</div>
      <button class="tool-btn" id="tool-shake-btn">
        <span>🌪️ ${y("ゆらす","Shake")}</span>
        <span class="tool-cost">🪙20</span>
      </button>
      <button class="tool-btn" id="tool-dissolve-btn">
        <span>🧪 ${y("蒸発","Pop Min")}</span>
        <span class="tool-cost">🪙25</span>
      </button>
      <button class="tool-btn tool-rainbow" id="tool-rainbow-btn">
        <span>🌈 ${y("進化雫","Rainbow")}</span>
        <span class="tool-cost">🪙40</span>
      </button>
    </div>
  </div>
  <div id="modal-layer"></div>`}function $t(){var e,s,t;if(x=document.getElementById("cauldron-canvas"),K=document.getElementById("cauldron-wrap"),Te=document.getElementById("score-val"),Ce=document.getElementById("best-val"),J=document.getElementById("combo-pill"),_=document.getElementById("order-deliver-btn"),we=document.getElementById("next-box"),Se=document.getElementById("coin-badge"),j=document.getElementById("tool-shake-btn"),H=document.getElementById("tool-dissolve-btn"),W=document.getElementById("tool-rainbow-btn"),$e=document.getElementById("evo-strip"),ue=document.getElementById("modal-layer"),(e=document.getElementById("home-btn"))==null||e.addEventListener("click",()=>{ge(),se="home",S(),L()}),(s=document.getElementById("retry-btn"))==null||s.addEventListener("click",()=>De(r.difficulty)),(t=document.getElementById("mute-btn"))==null||t.addEventListener("click",()=>{p.muted=C.toggleMute(),S();const o=document.getElementById("mute-btn");o&&(o.textContent=C.isMuted?"🔇":"🔊")}),_==null||_.addEventListener("click",()=>{if(!r||!x||!_)return;const o=ut(r);if(!o)return;p.coins+=o.rewardCoins,p.ordersCompletedTotal+=1;const i=pe(x,r,o.deliveredOrb.x,o.deliveredOrb.y,o.deliveredOrb.radius),a=_.getBoundingClientRect();kt(a,[i],"#fde047"),te(i,"#eab308","#fef08a",o.rewardScore,2,y(`📦 納品! +🪙${o.rewardCoins}`,`📦 SHIPPED! +🪙${o.rewardCoins}`)),C.playOrderComplete(),S(),A()}),j==null||j.addEventListener("click",()=>{if(!r)return;const o=N(r,"shake");p.coins<o||pt(r)&&(p.coins-=o,_e(),C.playShuffle(),S(),A())}),H==null||H.addEventListener("click",()=>{if(!r||!x)return;const o=N(r,"dissolve");if(p.coins<o)return;const i=gt(r);if(i){p.coins-=o;const{color:a,glow:l}=Re(i.tier),n=pe(x,r,i.x,i.y,i.radius);te(n,a,l,0,1,y("🧪 蒸発！","🧪 POPPED!")),C.playClink(),S(),A()}}),W==null||W.addEventListener("click",()=>{if(!r)return;const o=N(r,"rainbow");p.coins<o||mt(r)&&(p.coins-=o,C.playUnlock(),S(),A())}),x){x.addEventListener("pointerdown",i=>{var a;!r||!x||r.status!=="playing"||(C.unlock(),i.preventDefault(),V=!0,(a=x.setPointerCapture)==null||a.call(x,i.pointerId),Q(r,ve(x,r,i.clientX)))}),x.addEventListener("pointermove",i=>{!r||!x||!V||r.status!=="playing"||(i.preventDefault(),Q(r,ve(x,r,i.clientX)))});const o=i=>{!r||!x||!V||(V=!1,Q(r,ve(x,r,i.clientX)),dt(r)&&(C.playDrop(),A()))};x.addEventListener("pointerup",o),x.addEventListener("pointercancel",()=>{V=!1})}A()}function L(){var e,s,t,o,i,a,l,n;if(se==="home"){ge(),Ve.innerHTML=st(),(e=document.getElementById("lang-btn"))==null||e.addEventListener("click",()=>{p.lang=p.lang==="ja"?"en":"ja",S(),L()}),(s=document.getElementById("mute-btn"))==null||s.addEventListener("click",()=>{p.muted=C.toggleMute(),S(),L()}),(t=document.getElementById("diff-normal-btn"))==null||t.addEventListener("click",()=>{p.difficulty="normal",S(),L()}),(o=document.getElementById("diff-hard-btn"))==null||o.addEventListener("click",()=>{p.difficulty="hard",S(),L()}),(i=document.getElementById("play-btn"))==null||i.addEventListener("click",()=>De(p.difficulty)),(a=document.getElementById("open-book-btn"))==null||a.addEventListener("click",()=>{fe=!0,L()}),(l=document.getElementById("book-close-btn"))==null||l.addEventListener("click",()=>{fe=!1,L()}),(n=document.getElementById("book-close-bg"))==null||n.addEventListener("click",g=>{g.target.id==="book-close-bg"&&(fe=!1,L())});return}Ve.innerHTML=St(),$t()}vt();xt();Ke();L();
