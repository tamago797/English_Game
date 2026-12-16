/* 霍金斯單字救援隊 — 單字射擊 × 單字連連看 × 單字跑酷 × 錯題複習
   單字來源：大考中心字彙表 Level 1–6（7484548.pdf），見 js/words.js
   角色為原創 Q 版重繪，沿用 stranger-english-game 的角色配色與手繪風格。 */
'use strict';

/* ================= 角色（配色沿用 stranger-english-game data.js） ================= */
const CHARACTERS=[
 {id:'mike',name:'Mike',zh:'麥克',hair:'#3a2a1c',skin:'#f2c9a0',shirt:'#7d94a8',style:'sweater'},
 {id:'eleven',name:'Eleven',zh:'伊萊雯',hair:'#5a3a22',skin:'#f6d2ae',shirt:'#b98a9a',style:'dress'},
 {id:'dustin',name:'Dustin',zh:'達斯汀',hair:'#6b4a2a',skin:'#f2c9a0',shirt:'#8fa58a',style:'cap'},
 {id:'lucas',name:'Lucas',zh:'盧卡斯',hair:'#241a12',skin:'#a06a42',shirt:'#a67c5b',style:'band'},
 {id:'will',name:'Will',zh:'威爾',hair:'#7a5a34',skin:'#f6d2ae',shirt:'#c9b458',style:'plaid'},
 {id:'hopper',name:'Hopper',zh:'哈普警長',hair:'#4a3826',skin:'#e8b98c',shirt:'#6d7a5e',style:'hat'},
 {id:'joyce',name:'Joyce',zh:'喬絲',hair:'#4a2e1e',skin:'#f2c9a0',shirt:'#9a6a7a',style:'scarf'},
 {id:'steve',name:'Steve',zh:'史蒂夫',hair:'#3a2a1c',skin:'#f2c9a0',shirt:'#7a8a9a',style:'sailor'},
 {id:'max',name:'Max',zh:'麥絲',hair:'#b45a32',skin:'#f6d2ae',shirt:'#5e7a8a',style:'skate'}];

/* 手繪風 Q 版角色（改編自 stranger-english-game map.js drawChar） */
function drawChar(ctx,c,x,y,s,opts){
 opts=opts||{};const walk=opts.walk||0,flip=!!opts.flip,aim=!!opts.aim;
 ctx.save();ctx.translate(x,y);ctx.scale((flip?-1:1)*s,s);
 const bob=walk?Math.abs(Math.sin(walk))*3:Math.sin(Date.now()/620)*1.2;
 ctx.fillStyle='rgba(0,0,0,.3)';ctx.beginPath();ctx.ellipse(0,2,16,5,0,0,7);ctx.fill();
 const leg=walk?Math.sin(walk)*7:0;
 ctx.strokeStyle='#4a4238';ctx.lineWidth=6;ctx.lineCap='round';
 ctx.beginPath();ctx.moveTo(-5,-16+bob*-.3);ctx.lineTo(-5+leg,-1);ctx.stroke();
 ctx.beginPath();ctx.moveTo(5,-16+bob*-.3);ctx.lineTo(5-leg,-1);ctx.stroke();
 /* 鞋子 */
 ctx.fillStyle='#e8dcc8';
 ctx.beginPath();ctx.ellipse(-5+leg,-1,5,2.6,0,0,7);ctx.fill();
 ctx.beginPath();ctx.ellipse(5-leg,-1,5,2.6,0,0,7);ctx.fill();
 ctx.fillStyle=c.shirt;ctx.beginPath();
 ctx.moveTo(-13,-38-bob);ctx.quadraticCurveTo(0,-44-bob,13,-38-bob);
 ctx.lineTo(11,-14-bob);ctx.quadraticCurveTo(0,-10-bob,-11,-14-bob);ctx.closePath();ctx.fill();
 if(c.style==='plaid'){ctx.strokeStyle='rgba(90,60,40,.5)';ctx.lineWidth=1.6;
  for(let i=-1;i<=1;i++){ctx.beginPath();ctx.moveTo(i*7,-40-bob);ctx.lineTo(i*6,-13-bob);ctx.stroke();}
  ctx.beginPath();ctx.moveTo(-12,-27-bob);ctx.lineTo(12,-27-bob);ctx.stroke();}
 if(c.style==='sweater'){ctx.strokeStyle='rgba(243,234,216,.65)';ctx.lineWidth=2.4;
  ctx.beginPath();ctx.moveTo(-12,-31-bob);ctx.lineTo(12,-31-bob);ctx.stroke();}
 ctx.strokeStyle=c.skin;ctx.lineWidth=5;
 ctx.beginPath();ctx.moveTo(-12,-34-bob);ctx.lineTo(-17,-20-bob-leg*.5);ctx.stroke();
 if(aim){ /* 瞄準手臂：伸向目標 */
  ctx.beginPath();ctx.moveTo(12,-34-bob);ctx.lineTo(27,-38-bob);ctx.stroke();
  ctx.fillStyle='rgba(127,212,255,.9)';ctx.beginPath();ctx.arc(29,-38-bob,3.6,0,7);ctx.fill();
  ctx.fillStyle='rgba(127,212,255,.35)';ctx.beginPath();ctx.arc(29,-38-bob,7.5,0,7);ctx.fill();
 }else{
  ctx.beginPath();ctx.moveTo(12,-34-bob);ctx.lineTo(17,-20-bob+leg*.5);ctx.stroke();}
 if(c.style==='sailor'){ctx.fillStyle='#f3ead8';ctx.beginPath();
  ctx.moveTo(-9,-40-bob);ctx.lineTo(9,-40-bob);ctx.lineTo(0,-30-bob);ctx.closePath();ctx.fill();
  ctx.fillStyle='#b3402f';ctx.fillRect(-2,-34-bob,4,7);}
 if(c.style==='scarf'){ctx.fillStyle='#c9b458';ctx.beginPath();
  ctx.ellipse(0,-41-bob,10,4.4,0,0,7);ctx.fill();
  ctx.fillRect(4,-40-bob,5,13);}
 if(c.style==='skate'){ctx.fillStyle='#b3402f';ctx.beginPath();
  ctx.ellipse(0,3.5,19,3.4,0,0,7);ctx.fill();
  ctx.fillStyle='#f3ead8';ctx.beginPath();
  ctx.arc(-11,7,2.8,0,7);ctx.arc(11,7,2.8,0,7);ctx.fill();}
 ctx.fillStyle=c.skin;ctx.beginPath();ctx.arc(0,-56-bob,17,0,7);ctx.fill();
 ctx.fillStyle=c.hair;ctx.beginPath();ctx.arc(0,-62-bob,17.5,Math.PI*.95,Math.PI*2.05);ctx.fill();
 if(c.id==='eleven'||c.id==='joyce'||c.id==='max'){
  ctx.fillRect(-19,-64-bob,7,30);ctx.fillRect(12,-64-bob,7,30);}
 if(c.id==='steve'){ctx.beginPath();ctx.ellipse(2,-72-bob,15,8,-.18,Math.PI,0);ctx.fill();}
 if(c.style==='cap'){ctx.fillStyle='#b3402f';ctx.beginPath();ctx.arc(0,-66-bob,16,Math.PI,0);ctx.fill();
  ctx.fillRect(2,-68-bob,20,5);}
 if(c.style==='hat'){ctx.fillStyle='#6d5b44';ctx.fillRect(-21,-70-bob,42,5);
  ctx.fillRect(-12,-84-bob,24,15);ctx.fillStyle='#4a3826';ctx.fillRect(-12,-72-bob,24,3.4);}
 if(c.style==='band'){ctx.fillStyle='#b3402f';ctx.fillRect(-17,-70-bob,34,6);}
 ctx.fillStyle='#2e2a26';
 ctx.beginPath();ctx.arc(-6,-55-bob,2,0,7);ctx.arc(6,-55-bob,2,0,7);ctx.fill();
 ctx.strokeStyle='#2e2a26';ctx.lineWidth=1.6;ctx.beginPath();
 ctx.arc(0,-49-bob,4.5,.15*Math.PI,.85*Math.PI);ctx.stroke();
 ctx.fillStyle='rgba(230,140,120,.55)';
 ctx.beginPath();ctx.arc(-11,-50-bob,3.4,0,7);ctx.arc(11,-50-bob,3.4,0,7);ctx.fill();
 ctx.restore();}

/* 魔神仔燈泡靶（花瓣臉，原創手繪風 SVG） */
function orbSVG(locked){
 const petal=locked?'#8a4a3a':'#5a6d88',face=locked?'#e8c9a8':'#93a7c2',eye=locked?'#ff5a3c':'#2c3e59';
 let petals='';
 for(let i=0;i<5;i++){const a=-Math.PI/2+i*(Math.PI*2/5);
  const px=50+Math.cos(a)*30,py=50+Math.sin(a)*30;
  petals+='<ellipse cx="'+px.toFixed(1)+'" cy="'+py.toFixed(1)+'" rx="15" ry="19" fill="'+petal+
   '" transform="rotate('+(a*180/Math.PI+90).toFixed(0)+' '+px.toFixed(1)+' '+py.toFixed(1)+')"/>';}
 let teeth='';
 for(let i=0;i<5;i++){const a=-.9+i*.45;
  teeth+='<line x1="50" y1="50" x2="'+(50+Math.sin(a)*17).toFixed(1)+'" y2="'+(50+Math.cos(a)*19).toFixed(1)+
   '" stroke="#8a4a3a" stroke-width="2.6" stroke-linecap="round"/>';}
 return '<svg viewBox="0 0 100 100" aria-hidden="true">'+petals+
  '<ellipse cx="50" cy="50" rx="21" ry="24" fill="'+face+'"/>'+teeth+
  '<circle cx="42" cy="44" r="3.4" fill="'+eye+'"/><circle cx="58" cy="44" r="3.4" fill="'+eye+'"/></svg>';}

const HEART_SVG='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.5C6 16 3 12.6 3 9.2 3 6.4 5.1 4.5 7.7 4.5c1.7 0 3.3.9 4.3 2.4 1-1.5 2.6-2.4 4.3-2.4 2.6 0 4.7 1.9 4.7 4.7 0 3.4-3 6.8-9 11.3z" fill="currentColor"/></svg>';
const STAR_SVG='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.6l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.5l-5.9 3.1 1.2-6.5L2.5 9.5l6.6-.9z" fill="currentColor"/></svg>';
const SPEAKER_SVG='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6h4l6 5V4L8 9H4z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M17 9c1.4 1.8 1.4 4.2 0 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
const TRASH_SVG='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M9 7V4h6v3M6.5 7l1 13h9l1-13M10 11v6M14 11v6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';

/* ================= 狀態與儲存 ================= */
const STORE_KEY='hawkins-word-rescue-v1';
const LEVELS=['1','2','3','4','5','6'];
function defaultState(){
 const levels={};LEVELS.forEach(l=>levels[l]={correct:0,total:0});
 return {char:'eleven',level:'1',sfx:true,music:false,listen:false,
  levels:levels,bestCombo:0,matchedRounds:0,shootRounds:0,runRounds:0,reviewGraduated:0,wrong:{},
  nickname:'',playerId:'',lbAsked:false,localBest:{shoot:{},match:{},run:{}}};}
function newPlayerId(){
 try{if(window.crypto&&crypto.randomUUID)return crypto.randomUUID();}catch(e){}
 return 'p-'+Date.now().toString(36)+'-'+Math.random().toString(36).slice(2,12);}
let state=defaultState();
try{
 const raw=localStorage.getItem(STORE_KEY);
 if(raw){const saved=JSON.parse(raw);state=Object.assign(defaultState(),saved);
  state.levels=Object.assign(defaultState().levels,saved.levels||{});
  if(!CHARACTERS.some(c=>c.id===state.char))state.char='eleven';
  if(!LEVELS.includes(String(state.level)))state.level='1';state.level=String(state.level);
  if(!state.wrong||typeof state.wrong!=='object')state.wrong={};
  if(typeof state.nickname!=='string')state.nickname='';
  if(typeof state.playerId!=='string'||!state.playerId)state.playerId=newPlayerId();
  if(!state.localBest||typeof state.localBest!=='object')state.localBest={shoot:{},match:{},run:{}};
  if(!state.localBest.shoot)state.localBest.shoot={};
  if(!state.localBest.match)state.localBest.match={};
  if(!state.localBest.run)state.localBest.run={};}
 if(!state.playerId)state.playerId=newPlayerId();
}catch(e){/* localStorage 不可用時以記憶體狀態遊玩 */}
function save(){try{localStorage.setItem(STORE_KEY,JSON.stringify(state));}catch(e){}}

/* ================= 小工具 ================= */
const $=id=>document.getElementById(id);
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
const pick=a=>a[Math.floor(Math.random()*a.length)];
const esc=s=>String(s).replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
function entryOf(level,arr){return {level:String(level),word:arr[0],phonetic:arr[1]||'',pos:arr[2]||'',meaning:arr[3]||''};}
function cleanMeaning(m){return String(m||'').replace(/^\s*\[[^\]]*\]\s*/,'').trim();}
function speakTextOf(word){ /* 取第一個說法：agree(ment)->agree、a/an->a、arm (1)->arm */
 return String(word).split('/')[0].split('(')[0].trim().replace(/[.,!?]+$/,'');}
function normWord(s){return String(s||'').toLowerCase().replace(/[^a-z' ]/g,' ').replace(/\s+/g,' ').trim();}
function fmtTime(sec){return Math.floor(sec/60)+':'+String(sec%60).padStart(2,'0');}
function poolOf(level){return (typeof WORDS!=='undefined'&&WORDS[level])?WORDS[level]:[];}
function randomEntries(level,n,exclude){
 const pool=poolOf(level);const out=[];const seen=new Set(exclude||[]);
 let guard=0;
 while(out.length<n&&guard++<pool.length*4){
  const e=entryOf(level,pick(pool));
  const key=e.word.toLowerCase();
  if(seen.has(key))continue;seen.add(key);out.push(e);}
 return out;}
function makeQuestion(level,answer){
 /* 干擾選項：同等級、單字與中文意思都不與正解重複，避免歧義 */
 const opts=[answer];const seenW=new Set([answer.word.toLowerCase()]);
 const seenM=new Set([cleanMeaning(answer.meaning)]);
 const pool=poolOf(level);let guard=0;
 while(opts.length<3&&guard++<pool.length*4){
  const e=entryOf(level,pick(pool));
  if(seenW.has(e.word.toLowerCase())||seenM.has(cleanMeaning(e.meaning)))continue;
  if(speakTextOf(e.word).toLowerCase()===speakTextOf(answer.word).toLowerCase())continue;
  seenW.add(e.word.toLowerCase());seenM.add(cleanMeaning(e.meaning));opts.push(e);}
 return shuffle(opts);}

/* 錯題本 */
function wrongKey(e){return e.level+':'+e.word.toLowerCase();}
function addWrong(e){
 const k=wrongKey(e);const cur=state.wrong[k];
 if(cur){cur.count=(cur.count||1)+1;cur.last=Date.now();}
 else state.wrong[k]={level:e.level,word:e.word,phonetic:e.phonetic,pos:e.pos,
  meaning:e.meaning,count:1,last:Date.now()};
 save();}
function removeWrong(e){delete state.wrong[wrongKey(e)];save();}
function wrongList(){return Object.values(state.wrong).sort((a,b)=>(b.last||0)-(a.last||0));}
function recordAnswer(level,correct,combo){
 const lv=state.levels[level];if(lv){lv.total++;if(correct)lv.correct++;}
 if(combo>state.bestCombo)state.bestCombo=combo;
 save();}

/* ================= 音效（WebAudio 合成，無外部檔案） ================= */
const Sound={
 ctx:null,musicNodes:null,
 ensure(){if(!this.ctx){try{this.ctx=new (window.AudioContext||window.webkitAudioContext)();}catch(e){}}
  if(this.ctx&&this.ctx.state==='suspended')this.ctx.resume();return this.ctx;},
 tone(freq,dur,type,vol,when,slideTo){
  if(!state.sfx)return;const ctx=this.ensure();if(!ctx)return;
  const t=ctx.currentTime+(when||0);
  const o=ctx.createOscillator(),g=ctx.createGain();
  o.type=type||'sine';o.frequency.setValueAtTime(freq,t);
  if(slideTo)o.frequency.exponentialRampToValueAtTime(slideTo,t+dur);
  g.gain.setValueAtTime(0.0001,t);
  g.gain.exponentialRampToValueAtTime(vol||0.16,t+0.015);
  g.gain.exponentialRampToValueAtTime(0.0001,t+dur);
  o.connect(g).connect(ctx.destination);o.start(t);o.stop(t+dur+0.05);},
 click(){this.tone(520,0.12,'sine',0.10,0,880);},
 shoot(){this.tone(1150,0.18,'sawtooth',0.05,0,240);this.tone(1900,0.12,'sine',0.08,0,700);},
 correct(){[659,784,988,1319].forEach((f,i)=>this.tone(f,0.22,'triangle',0.15,i*0.07));},
 match(){[784,1047].forEach((f,i)=>this.tone(f,0.24,'triangle',0.15,i*0.08));},
 whoosh(){this.tone(420,0.16,'sine',0.07,0,980);},
 crash(){this.tone(180,0.3,'sawtooth',0.07,0,70);this.tone(330,0.32,'sine',0.12,0.05,220);},
 wrong(){this.tone(330,0.32,'sine',0.12,0,220);this.tone(262,0.36,'sine',0.10,0.12,196);},
 fanfare(){[523,659,784,1047,784,1047].forEach((f,i)=>this.tone(f,0.34,'triangle',0.16,i*0.13));},
 setMusic(on){
  const ctx=this.ensure();if(!ctx)return;
  if(on&&!this.musicNodes){
   const master=ctx.createGain();master.gain.value=0.0;master.connect(ctx.destination);
   master.gain.linearRampToValueAtTime(0.045,ctx.currentTime+1.6);
   const chords=[[220,261.6,329.6],[174.6,220,261.6],[130.8,196,261.6],[196,246.9,293.7]];
   const oscs=[];let step=0;
   const playChord=()=>{
    oscs.forEach(o=>{try{o.stop(ctx.currentTime+1.8);}catch(e){}});oscs.length=0;
    chords[step%chords.length].forEach(f=>{
     const o=ctx.createOscillator(),g=ctx.createGain(),fl=ctx.createBiquadFilter();
     o.type='triangle';o.frequency.value=f;fl.type='lowpass';fl.frequency.value=720;
     g.gain.setValueAtTime(0.0001,ctx.currentTime);
     g.gain.exponentialRampToValueAtTime(0.33,ctx.currentTime+1.4);
     g.gain.exponentialRampToValueAtTime(0.0001,ctx.currentTime+4.4);
     o.connect(fl).connect(g).connect(master);o.start();o.stop(ctx.currentTime+4.6);oscs.push(o);});
    step++;};
   playChord();
   const timer=setInterval(playChord,4200);
   this.musicNodes={master:master,timer:timer,oscs:oscs};
  }else if(!on&&this.musicNodes){
   const m=this.musicNodes;this.musicNodes=null;clearInterval(m.timer);
   m.master.gain.linearRampToValueAtTime(0.0001,ctx.currentTime+0.7);
   setTimeout(()=>{try{m.master.disconnect();}catch(e){}},900);}}
};

/* ================= 發音（speechSynthesis，優先女聲） ================= */
function pickVoice(){
 if(!('speechSynthesis' in window))return null;
 const vs=speechSynthesis.getVoices();if(!vs.length)return null;
 const prefer=['Mei-Jia','Meijia','美佳','Samantha','Google US English','Microsoft Aria',
  'Microsoft Jenny','Karen','Moira','Ting-Ting','婷婷','Zira','female'];
 for(const name of prefer){
  const v=vs.find(v=>v.name.toLowerCase().includes(name.toLowerCase())&&/^en/i.test(v.lang))||
          vs.find(v=>v.name.toLowerCase().includes(name.toLowerCase()));
  if(v)return v;}
 return vs.find(v=>/^en[-_]US/i.test(v.lang))||vs.find(v=>/^en/i.test(v.lang))||null;}
function speak(word){
 const text=speakTextOf(word);if(!text)return false;
 if(!('speechSynthesis' in window))return false;
 try{
  speechSynthesis.cancel();
  const u=new SpeechSynthesisUtterance(text);
  u.lang='en-US';u.rate=0.92;u.pitch=1.05;
  const v=pickVoice();if(v)u.voice=v;
  speechSynthesis.speak(u);return true;
 }catch(e){return false;}}
if('speechSynthesis' in window){speechSynthesis.getVoices();
 if(speechSynthesis.onvoiceschanged!==undefined)
  speechSynthesis.onvoiceschanged=()=>speechSynthesis.getVoices();}

/* ================= 畫面切換與彈窗 ================= */
let currentScreen='home';
function showScreen(name){
 currentScreen=name;
 ['home','shoot','match','run','review','board'].forEach(n=>{
  $('screen-'+n).classList.toggle('active',n===name);});
 window.scrollTo({top:0});
 if(name!=='shoot')stopShootLoop();
 if(name!=='match')stopMatchTimer();
 if(name!=='run')stopRunLoop();
 if(name==='home')renderHome();
 if(name==='review')renderReview();
 if(name==='board')renderBoard();}
function showOverlay(title,stars,bodyHTML,actions){
 $('overlayTitle').textContent=title;
 const bulbColors=['#ffb84d','#7fd4ff','#e05a4e','#8fa58a','#f3ead8','#ffb84d','#7fd4ff'];
 $('overlay').querySelector('.overlay-bulbs').innerHTML=
  bulbColors.map((c,i)=>'<i style="background:'+c+';color:'+c+';animation-delay:'+(i*0.14)+'s"></i>').join('');
 $('overlayStars').innerHTML=stars===null?'':[0,1,2].map(i=>
  '<span class="'+(i<stars?'star-on':'star-off')+'" style="animation-delay:'+(i*0.18)+'s">'+STAR_SVG+'</span>').join('');
 $('overlayBody').innerHTML=bodyHTML;
 const box=$('overlayActions');box.innerHTML='';
 actions.forEach(a=>{
  const b=document.createElement('button');b.type='button';
  b.className='btn '+(a.primary?'btn-primary':'btn-ghost');b.textContent=a.label;
  b.onclick=()=>{Sound.click();hideOverlay();if(a.fn)a.fn();};
  box.appendChild(b);});
 $('overlay').hidden=false;
 const first=box.querySelector('.btn-primary')||box.querySelector('.btn');
 if(first)first.focus();}
function hideOverlay(){$('overlay').hidden=true;}
function statBoxes(items){
 return '<div class="ob-stats">'+items.map(it=>
  '<div class="stat-box"><strong>'+esc(it[0])+'</strong><small>'+esc(it[1])+'</small></div>').join('')+'</div>';}

/* ================= 全球排行榜（Cloudflare Workers + D1） =================
   API 位址在 js/config.js 設定；留空或連線失敗時遊戲照常運作，
   只顯示本機最佳成績。計分公式與 worker/src/index.js 必須一致：
   射擊沿用遊戲分數（每題 100+(連擊-1)*20，滿分 1900）；
   跑酷同公式、20 道門全對連擊滿分 5800；
   連連看 = clamp(1200 - 10*秒數 - 60*失誤 + 30*最高連擊, 60, 1380)。 */
const LB_API_BASE=String(window.LEADERBOARD_API_BASE||'').replace(/\/+$/,'');
const boardFilter={mode:'shoot',level:'1',period:'week'};
function runGain(combo){return 100+(combo-1)*20;}
function runMaxScore(correct){return 100*correct+10*correct*(correct-1);}
function runGateDurationMs(gateIdx){ /* 每道門接近時間：3.6s 起、逐漸加速到 2.1s */
 return Math.max(2100,3600-gateIdx*80);}
function matchScoreOf(seconds,mistakes,bestCombo){
 return Math.max(60,Math.min(1380,1200-10*seconds-60*mistakes+30*bestCombo));}
function sanitizeNicknameClient(raw){
 return Array.from(String(raw||'').replace(/[<>&"']/g,'').replace(/\s+/g,' ').trim())
  .slice(0,16).join('');}
function lbNickname(){return state.nickname||heroChar().name;}
function recordLocalBest(result){
 const box=state.localBest[result.mode];const key=String(result.level);
 if(!box[key]||result.score>box[key].score)
  box[key]={score:result.score,correct:result.correct,total:result.total,
   bestCombo:result.bestCombo,durationMs:result.durationMs,mistakes:result.mistakes,at:Date.now()};
 save();}
function lbFetch(path,opts){
 const ctrl=('AbortController' in window)?new AbortController():null;
 const timer=ctrl?setTimeout(()=>ctrl.abort(),7000):null;
 return fetch(LB_API_BASE+path,Object.assign({},opts,ctrl?{signal:ctrl.signal}:{}))
  .then(r=>{if(timer)clearTimeout(timer);
   return r.json().catch(()=>({})).then(j=>{
    if(!r.ok||j.ok===false)throw new Error(j.error||('http_'+r.status));return j;});})
  .catch(e=>{if(timer)clearTimeout(timer);throw e;});}
function submitScore(result){
 return lbFetch('/api/scores',{method:'POST',
  headers:{'Content-Type':'application/json'},
  body:JSON.stringify({playerId:state.playerId,nickname:lbNickname(),
   character:state.char,mode:result.mode,level:Number(result.level),score:result.score,
   correct:result.correct,total:result.total,bestCombo:result.bestCombo,
   durationMs:Math.round(result.durationMs),mistakes:result.mistakes})});}
/* 結算彈窗裡的排行榜區塊：有暱稱自動上傳；沒暱稱只提示一次 */
function lbOverlayHTML(result){
 if(!LB_API_BASE)
  return '<div class="lb-submit"><p class="lb-note">全球排行榜尚未連接，本局成績已存入本機最佳。</p></div>';
 if(state.nickname)
  return '<div class="lb-submit"><p class="lb-note" id="lbSubmitStatus">正在上傳分數到全球排行榜…</p></div>';
 if(state.lbAsked)
  return '<div class="lb-submit"><p class="lb-note">想上榜的話，到首頁「全球排行榜」設定暱稱即可。</p></div>';
 return '<div class="lb-submit"><p class="lb-note">把這局成績送上全球排行榜？</p>'+
  '<div class="nick-row"><input class="nick-input" id="lbNickInput" type="text" maxlength="16" '+
  'placeholder="暱稱（留空用 '+esc(heroChar().name)+'）" aria-label="排行榜暱稱" autocomplete="off">'+
  '<button class="btn btn-primary btn-small" id="lbNickSubmit" type="button">上傳分數</button></div>'+
  '<p class="lb-note" id="lbSubmitStatus"></p></div>';}
function attachLbSubmit(result){
 if(!LB_API_BASE)return;
 const doSubmit=()=>{
  const st=$('lbSubmitStatus');
  submitScore(result).then(j=>{
   if(st)st.innerHTML='已上傳！本週第 <strong>'+j.rankWeek+'</strong> 名'+
    (j.isBest?'（新紀錄 '+j.bestScore+' 分）':'（本週最佳 '+j.bestScore+' 分）')+
    '，全時第 <strong>'+j.rankAll+'</strong> 名。';
  }).catch(()=>{
   if(st)st.textContent='排行榜連線失敗，成績已存入本機最佳，之後可再試。';});};
 if(state.nickname){doSubmit();return;}
 if(state.lbAsked)return;
 state.lbAsked=true;save();
 const btn=$('lbNickSubmit');if(!btn)return;
 btn.onclick=()=>{
  const nick=sanitizeNicknameClient($('lbNickInput').value)||heroChar().name;
  state.nickname=nick;save();Sound.click();
  btn.disabled=true;$('lbNickInput').disabled=true;
  const st=$('lbSubmitStatus');if(st)st.textContent='正在上傳分數到全球排行榜…';
  doSubmit();};}
function charName(id){const c=CHARACTERS.find(x=>x.id===id);return c?c.name:id;}
function boardEntryHTML(e,mode){
 const detail=(mode==='shoot'||mode==='run')
  ? '答對 '+e.correct+'/'+e.total+' · 連擊 ×'+e.bestCombo
  : fmtTime(Math.round(e.durationMs/1000))+' · 失誤 '+e.mistakes+' · 連擊 ×'+e.bestCombo;
 return '<li class="board-entry'+(e.isMe?' me':'')+'">'+
  '<span class="board-rank rank-'+(e.rank<=3?e.rank:'n')+'">'+e.rank+'</span>'+
  '<span class="board-who"><strong>'+esc(e.nickname)+(e.isMe?'（我）':'')+'</strong>'+
  '<small>'+esc(charName(e.character))+' · '+esc(detail)+'</small></span>'+
  '<span class="board-score">'+e.score+'</span></li>';}
function localBestHTML(){
 const rows=[];
 ['shoot','match','run'].forEach(mode=>{LEVELS.forEach(l=>{
  const b=state.localBest[mode][l];if(!b)return;
  rows.push('<div class="lp-row"><span class="lp-name">'+
   (mode==='shoot'?'射擊':mode==='run'?'跑酷':'連連看')+
   ' L'+l+'</span><span class="hint">'+((mode==='shoot'||mode==='run')
     ?'答對 '+b.correct+'/'+b.total:'時間 '+fmtTime(Math.round(b.durationMs/1000))+' · 失誤 '+b.mistakes)+
   ' · 連擊 ×'+b.bestCombo+'</span><span class="lp-num"><strong>'+b.score+'</strong> 分</span></div>');});});
 return '<h2 class="panel-title"><span class="dot dot-sage"></span>本機最佳成績</h2>'+
  (rows.length?'<div class="level-progress">'+rows.join('')+'</div>'
   :'<p class="hint">還沒有紀錄，玩完一局就會出現在這裡。</p>');}
function renderBoardFilters(){
 const seg=(id,attr,val)=>{$(id).querySelectorAll('button').forEach(b=>{
  const on=b.dataset[attr]===val;b.classList.toggle('on',on);
  b.setAttribute('aria-checked',on?'true':'false');});};
 seg('boardModeSeg','mode',boardFilter.mode);
 seg('boardPeriodSeg','period',boardFilter.period);
 const lv=$('boardLevelSeg');
 if(!lv.children.length)lv.innerHTML=LEVELS.map(l=>
  '<button type="button" data-level="'+l+'">L'+l+'</button>').join('');
 seg('boardLevelSeg','level',boardFilter.level);}
function renderBoard(){
 boardFilter.level=boardFilter.level||state.level;
 renderBoardFilters();
 $('nickInput').value=state.nickname||'';
 $('nickInput').placeholder='輸入暱稱（留空用 '+heroChar().name+'）';
 $('boardLocal').innerHTML=localBestHTML();
 const status=$('boardStatus'),list=$('boardList'),meBox=$('boardMe');
 meBox.hidden=true;list.innerHTML='';
 if(!LB_API_BASE){
  status.textContent='全球排行榜尚未連接伺服器，先看看你的本機最佳成績；連接後結算會自動上傳。';
  return;}
 status.textContent='載入排行榜中…';
 const q='?mode='+boardFilter.mode+'&level='+boardFilter.level+
  '&period='+boardFilter.period+'&limit=50&playerId='+encodeURIComponent(state.playerId);
 lbFetch('/api/leaderboard'+q).then(j=>{
  const label=(boardFilter.mode==='shoot'?'單字射擊':boardFilter.mode==='run'?'單字跑酷':'單字連連看')+' Level '+boardFilter.level+
   ' · '+(boardFilter.period==='week'?'本週（'+j.weekKey+'）':'全部期間');
  if(!j.entries.length){
   status.textContent=label+'還沒有人上榜，玩一局搶下第一名！';return;}
  status.textContent=label+' · 前 '+j.entries.length+' 名';
  list.innerHTML=j.entries.map(e=>boardEntryHTML(e,boardFilter.mode)).join('');
  if(j.me&&!j.entries.some(e=>e.isMe)){
   meBox.hidden=false;
   meBox.innerHTML='<strong>我的排名：第 '+j.me.rank+' 名</strong> · '+j.me.score+' 分（'+
    esc(j.me.nickname)+'）';}
  else if(j.me){
   meBox.hidden=false;
   meBox.innerHTML='<strong>我的排名：第 '+j.me.rank+' 名</strong> · '+j.me.score+' 分';}
 }).catch(()=>{
  status.textContent='排行榜連線失敗（可能是網路問題），先看看本機最佳成績，稍後再重新整理。';});}

/* ================= 首頁 ================= */
const BULB_COLORS=['#ffb84d','#7fd4ff','#e05a4e','#8fa58a','#f3ead8'];
function renderLetterWall(){
 const wall=$('letterWall');if(wall.children.length)return;
 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('').forEach((ch,i)=>{
  const d=document.createElement('div');d.className='lw';
  d.innerHTML='<i style="--c:'+BULB_COLORS[i%BULB_COLORS.length]+'"></i><b>'+ch+'</b>';
  wall.appendChild(d);});
 let idx=0;const cells=wall.children;
 setInterval(()=>{
  if(currentScreen!=='home')return;
  for(let k=0;k<cells.length;k++)cells[k].classList.remove('on');
  const word='RUN'; /* 燈泡牆訊息：R-U-N 依序亮起 */
  const upto=idx%(word.length+2);
  for(let k=0;k<Math.min(upto,word.length);k++)
   cells[word.charCodeAt(k)-65].classList.add('on');
  idx++;},620);}
function renderHome(){
 renderLetterWall();
 const total=LEVELS.reduce((s,l)=>s+poolOf(l).length,0);
 $('totalWords').textContent=total.toLocaleString('en-US');
 /* 主人公 */
 const cg=$('charGrid');cg.innerHTML='';
 CHARACTERS.forEach(c=>{
  const b=document.createElement('button');b.type='button';
  b.className='char-card'+(c.id===state.char?' selected':'');
  b.setAttribute('role','radio');b.setAttribute('aria-checked',c.id===state.char?'true':'false');
  b.setAttribute('aria-label',c.name+' '+c.zh);
  const cv=document.createElement('canvas');cv.width=120;cv.height=150;
  b.appendChild(cv);
  const nm=document.createElement('span');nm.className='char-name';nm.textContent=c.name;b.appendChild(nm);
  const zh=document.createElement('span');zh.className='char-zh';zh.textContent=c.zh;b.appendChild(zh);
  b.onclick=()=>{state.char=c.id;save();Sound.click();renderHome();};
  cg.appendChild(b);
  drawChar(cv.getContext('2d'),c,60,142,1.35,{});});
 /* 等級 */
 const lg=$('levelGrid');lg.innerHTML='';
 LEVELS.forEach(l=>{
  const st=state.levels[l];const pct=st.total?Math.round(st.correct/st.total*100):0;
  const b=document.createElement('button');b.type='button';
  b.className='level-card'+(l===state.level?' selected':'');
  b.setAttribute('role','radio');b.setAttribute('aria-checked',l===state.level?'true':'false');
  b.innerHTML='<span class="lv-name">Level '+l+'</span>'+
   '<span class="lv-count">'+poolOf(l).length.toLocaleString('en-US')+' 字</span>'+
   '<span class="lv-bar"><i style="width:'+pct+'%"></i></span>';
  b.onclick=()=>{state.level=l;save();Sound.click();renderHome();};
  lg.appendChild(b);});
 $('shootTag').textContent='Level '+state.level+' · 每局 10 靶';
 $('matchTag').textContent='Level '+state.level+' · 每局 6 對';
 $('runTag').textContent='Level '+state.level+' · 每局 20 道門';
 const wc=wrongList().length;
 $('wrongCountHome').textContent='目前 '+wc+' 個錯題';
 $('boardTag').textContent=state.nickname?('暱稱：'+state.nickname):'設定暱稱即可上榜';
 /* 進度 */
 const totC=LEVELS.reduce((s,l)=>s+state.levels[l].correct,0);
 const totT=LEVELS.reduce((s,l)=>s+state.levels[l].total,0);
 const acc=totT?Math.round(totC/totT*100):0;
 $('progressSummary').innerHTML=[
  [totT?acc+'%':'—','總答對率'],
  [totC+' / '+totT,'答對 / 作答'],
  [state.bestCombo,'最佳連擊'],
  [state.matchedRounds,'連連看完成局數']
 ].map(it=>'<div class="stat-box"><strong>'+it[0]+'</strong><small>'+it[1]+'</small></div>').join('');
 $('levelProgress').innerHTML=LEVELS.map(l=>{
  const st=state.levels[l];const pct=st.total?Math.round(st.correct/st.total*100):0;
  return '<div class="lp-row"><span class="lp-name">Level '+l+'</span>'+
   '<span class="lp-track"><i style="width:'+pct+'%"></i></span>'+
   '<span class="lp-num">'+(st.total?st.correct+'/'+st.total+'（'+pct+'%）':'尚未開始')+'</span></div>';
 }).join('');}

/* ================= 單字射擊 ================= */
const SHOOT_TOTAL=10;
const TARGET_SLOTS=[{x:57,y:23},{x:81,y:50},{x:59,y:77}];
let shoot=null;
function heroChar(){return CHARACTERS.find(c=>c.id===state.char)||CHARACTERS[1];}
function startShoot(){beginShoot('normal');}
function startReviewQuiz(){
 const list=wrongList();
 if(!list.length){Sound.wrong();return;}
 beginShoot('review',shuffle(list).slice(0,SHOOT_TOTAL));}
function beginShoot(mode,queue){
 const level=state.level;
 shoot={mode:mode,level:level,
  queue:queue||randomEntries(level,SHOOT_TOTAL),
  idx:0,score:0,combo:0,bestRun:0,lives:3,correct:0,wrong:0,graduated:0,
  options:[],answer:null,locked:false,paused:false,raf:null,recog:null,t0:performance.now()};
 showScreen('shoot');
 const c=heroChar();$('heroNameTag').textContent=c.name;
 $('shootLevelLabel').textContent=mode==='review'?'錯題複習':'Level '+level;
 $('listenToggle').checked=!!state.listen;
 $('voiceStatus').textContent='';
 updateShootHUD();nextQuestion();startShootLoop();}
function updateShootHUD(){
 if(!shoot)return;
 $('shootProgress').textContent=Math.min(shoot.idx+(shoot.locked?1:0),shoot.queue.length)+' / '+shoot.queue.length;
 $('shootScore').textContent=shoot.score;
 $('shootCombo').textContent=shoot.combo;
 $('shootHearts').innerHTML=[0,1,2].map(i=>
  '<span class="'+(i<shoot.lives?'heart-on':'heart-off')+'">'+HEART_SVG+'</span>').join('');}
function nextQuestion(){
 if(!shoot)return;
 if(shoot.lives<=0||shoot.idx>=shoot.queue.length){finishShoot();return;}
 shoot.answer=shoot.queue[shoot.idx];
 shoot.options=makeQuestion(shoot.answer.level,shoot.answer);
 shoot.locked=false;
 const a=shoot.answer;
 if(state.listen){
  $('promptLabel').textContent='聽發音，射中你聽到的單字';
  $('promptMeaning').textContent='？ ？ ？';
 }else{
  $('promptLabel').textContent='射中這個意思的單字';
  $('promptMeaning').textContent=cleanMeaning(a.meaning)+(a.pos?'（'+a.pos+'）':'');
 }
 $('promptPhonetic').textContent=''; /* 音標答題後才顯示 */
 setFeedback(state.listen?'仔細聽，然後射中正確的單字靶。':'點選目標、按鍵盤 1 / 2 / 3，或用語音唸出單字來射擊。','');
 renderTargets();updateShootHUD();
 if(state.listen){const curQ=shoot;setTimeout(()=>{if(shoot===curQ&&!shoot.locked&&!shoot.paused)speak(a.word);},380);}}
function setFeedback(html,cls){
 const f=$('shootFeedback');f.innerHTML=html;f.className='feedback'+(cls?' '+cls:'');}
function renderTargets(){
 const box=$('targets');box.innerHTML='';
 shoot.options.forEach((opt,i)=>{
  const b=document.createElement('button');b.type='button';b.className='target';
  b.dataset.idx=i;b.setAttribute('aria-label','目標 '+(i+1)+'：'+opt.word);
  b.innerHTML='<span class="t-key">'+(i+1)+'</span>'+
   '<span class="t-label">'+esc(opt.word)+'</span>'+
   '<span class="t-orb">'+orbSVG(false)+'</span>';
  const slot=TARGET_SLOTS[i];
  b.style.left=slot.x+'%';b.style.top=slot.y+'%';
  b.addEventListener('click',()=>answerShoot(i));
  const lock=()=>{box.querySelectorAll('.target').forEach(t=>{
     t.classList.remove('locked');
     t.querySelector('.t-orb').innerHTML=orbSVG(false);});
    b.classList.add('locked');b.querySelector('.t-orb').innerHTML=orbSVG(true);};
  b.addEventListener('mouseenter',lock);b.addEventListener('focus',lock);
  box.appendChild(b);});}
function fieldPoint(el){
 const fr=$('field').getBoundingClientRect(),r=el.getBoundingClientRect();
 return {x:r.left-fr.left+r.width/2,y:r.top-fr.top+r.height/2};}
function fireBeam(targetEl,wrong){
 const svg=$('beamSvg'),line=$('beamLine'),field=$('field');
 svg.setAttribute('viewBox','0 0 '+field.clientWidth+' '+field.clientHeight);
 const hero=$('heroStand').getBoundingClientRect(),fr=field.getBoundingClientRect();
 const from={x:hero.left-fr.left+hero.width*0.86,y:hero.top-fr.top+hero.height*0.34};
 const to=fieldPoint(targetEl.querySelector('.t-orb'));
 line.setAttribute('x1',from.x);line.setAttribute('y1',from.y);
 line.setAttribute('x2',to.x);line.setAttribute('y2',to.y);
 line.classList.remove('fire','fire-wrong');void line.getBoundingClientRect();
 line.classList.add(wrong?'fire-wrong':'fire');}
function explode(targetEl){
 const layer=$('fxLayer'),p=fieldPoint(targetEl.querySelector('.t-orb'));
 const colors=['#ffb84d','#7fd4ff','#e05a4e','#f3ead8','#8fa58a'];
 for(let i=0;i<16;i++){
  const s=document.createElement('span');s.className='particle';
  const ang=Math.random()*Math.PI*2,dist=42+Math.random()*66;
  s.style.left=p.x+'px';s.style.top=p.y+'px';
  s.style.background=colors[i%colors.length];
  s.style.setProperty('--dx',Math.cos(ang)*dist+'px');
  s.style.setProperty('--dy',Math.sin(ang)*dist+'px');
  layer.appendChild(s);setTimeout(()=>s.remove(),700);}}
function scorePop(targetEl,text){
 const layer=$('fxLayer'),p=fieldPoint(targetEl);
 const s=document.createElement('span');s.className='score-pop';s.textContent=text;
 s.style.left=p.x+'px';s.style.top=(p.y-40)+'px';
 layer.appendChild(s);setTimeout(()=>s.remove(),920);}
function answerShoot(i){
 if(!shoot||shoot.locked||shoot.paused||currentScreen!=='shoot')return;
 shoot.locked=true;stopVoice();
 const chosen=shoot.options[i],a=shoot.answer;
 const targets=$('targets').querySelectorAll('.target');
 const el=targets[i];
 const correctIdx=shoot.options.findIndex(o=>o.word===a.word&&o.level===a.level);
 Sound.shoot();fireBeam(el,chosen!==a);
 $('promptPhonetic').textContent=a.phonetic?'/ '+a.phonetic+' /':'';
 if(state.listen)$('promptMeaning').textContent=cleanMeaning(a.meaning)+(a.pos?'（'+a.pos+'）':'');
 if(chosen===a){
  shoot.combo++;shoot.bestRun=Math.max(shoot.bestRun,shoot.combo);
  const gain=100+(shoot.combo-1)*20;shoot.score+=gain;shoot.correct++;
  recordAnswer(a.level,true,shoot.combo);
  if(shoot.mode==='review'){removeWrong(a);shoot.graduated++;}
  el.classList.add('hit');explode(el);scorePop(el,'+'+gain);
  Sound.correct();speak(a.word);
  setFeedback('<strong>'+esc(a.word)+'</strong> '+(a.phonetic?'/ '+esc(a.phonetic)+' / ':'')+
   '— '+esc(cleanMeaning(a.meaning))+
   (shoot.combo>=3?'　連擊 ×'+shoot.combo+'，燈泡牆亮起來了！':'　命中！')+
   (shoot.mode==='review'?'　已從錯題本畢業。':''),'good');
  updateShootHUD();
  const curShoot=shoot;setTimeout(()=>{if(shoot===curShoot){shoot.idx++;nextQuestion();}},1150);
 }else{
  shoot.combo=0;shoot.lives--;shoot.wrong++;
  recordAnswer(a.level,false,0);addWrong(a);
  el.classList.add('miss');
  if(targets[correctIdx])targets[correctIdx].classList.add('reveal');
  Sound.wrong();setTimeout(()=>speak(a.word),260);
  setFeedback('差一點！你射中的 <strong>'+esc(chosen.word)+'</strong> 是「'+
   esc(cleanMeaning(chosen.meaning))+'」；正確答案是 <strong>'+esc(a.word)+'</strong> '+
   (a.phonetic?'/ '+esc(a.phonetic)+' / ':'')+'— '+esc(cleanMeaning(a.meaning))+
   '，已收進錯題本。','bad');
  updateShootHUD();
  const curShoot2=shoot;setTimeout(()=>{if(shoot===curShoot2){shoot.idx++;nextQuestion();}},2100);}}
function finishShoot(){
 if(!shoot)return;
 stopVoice();
 const total=shoot.queue.length,done=Math.min(shoot.idx,total);
 const ratio=total?shoot.correct/total:0;
 const stars=shoot.lives<=0&&ratio<0.4?0:(ratio>=0.9&&shoot.lives>=2?3:ratio>=0.7?2:ratio>=0.4?1:0);
 const isReview=shoot.mode==='review';
 if(!isReview){state.shootRounds++;save();}
 if(stars>=2)Sound.fanfare();else if(stars===1)Sound.correct();
 const title=shoot.lives<=0?'燈泡牆熄了…':stars===3?'完美救援！':stars>=1?'關卡完成！':'再接再厲';
 const msg=shoot.lives<=0?'魔神仔太強了，'+heroChar().name+' 需要你再試一次。':
  stars===3?'威爾在燈泡牆那頭回應你了——全部命中！':
  stars>=2?'霍金斯的燈又亮了幾盞，救援成功！':
  stars===1?'有進步！答錯的單字都在錯題本裡等你複習。':'沒關係，錯題本會幫你記住它們。';
 const body='<p>'+msg+'</p>'+statBoxes([
   [shoot.correct+' / '+total,'答對'],
   [shoot.score,'總分'],
   ['×'+shoot.bestRun,'最高連擊']])+
  (isReview?'<p>本次畢業 <strong>'+shoot.graduated+'</strong> 個單字，錯題本還剩 <strong>'+
    wrongList().length+'</strong> 個。</p>':'');
 const lbResult=(!isReview&&shoot.correct>0)?{mode:'shoot',level:shoot.level,
   score:shoot.score,correct:shoot.correct,total:total,bestCombo:shoot.bestRun,
   durationMs:performance.now()-shoot.t0,mistakes:shoot.wrong}:null;
 if(lbResult)recordLocalBest(lbResult);
 const actions=[{label:isReview?'再複習一輪':'再來一局',primary:true,
    fn:()=>{isReview?startReviewQuiz():startShoot();}}];
 if(isReview)actions.push({label:'看錯題本',fn:()=>showScreen('review')});
 if(lbResult)actions.push({label:'看排行榜',fn:()=>{
   boardFilter.mode='shoot';boardFilter.level=String(lbResult.level);showScreen('board');}});
 actions.push({label:'回首頁',fn:()=>showScreen('home')});
 showOverlay(title,stars,body+(lbResult?lbOverlayHTML(lbResult):''),actions);
 if(lbResult)attachLbSubmit(lbResult);
 shoot=null;stopShootLoop();}
function startShootLoop(){
 stopShootLoop();
 const cv=$('heroCanvas'),ctx=cv.getContext('2d');
 const loop=t=>{
  if(currentScreen!=='shoot'||!shoot)return;
  drawChar(ctx,heroChar(),90,206,1.9,{aim:true});
  if(!shoot.paused){
   $('targets').querySelectorAll('.target').forEach((el,i)=>{
    const slot=TARGET_SLOTS[i];
    el.style.left=(slot.x+Math.sin(t/1400+i*2.1)*2.1)+'%';
    el.style.top=(slot.y+Math.cos(t/1100+i*1.7)*3.4)+'%';});}
  shoot.raf=requestAnimationFrame(loop);};
 shoot.raf=requestAnimationFrame(loop);}
function stopShootLoop(){if(shoot&&shoot.raf)cancelAnimationFrame(shoot.raf);if(shoot)shoot.raf=null;}
function pauseShoot(){
 if(!shoot||shoot.paused)return;
 shoot.paused=true;stopVoice();
 showOverlay('暫停中',null,'<p>燈泡牆先休息一下。<br>目前答對 <strong>'+shoot.correct+'</strong> 題，生命值剩 <strong>'+shoot.lives+'</strong>。</p>',[
  {label:'繼續遊戲',primary:true,fn:()=>{if(shoot)shoot.paused=false;}},
  {label:'重新開始',fn:()=>{shoot&&shoot.mode==='review'?startReviewQuiz():startShoot();}},
  {label:'回首頁',fn:()=>{shoot=null;showScreen('home');}}]);}

/* 語音射擊（Web Speech Recognition，漸進增強） */
function stopVoice(){
 if(shoot&&shoot.recog){try{shoot.recog.abort();}catch(e){}shoot.recog=null;}
 const b=$('btnVoice');if(b)b.classList.remove('listening');}
function voiceShoot(){
 if(!shoot||shoot.locked||shoot.paused)return;
 const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
 const status=$('voiceStatus');
 if(!SR){
  status.textContent='這個瀏覽器不支援語音辨識（建議用 Chrome），先用點選或鍵盤 1 / 2 / 3 射擊吧。';
  Sound.wrong();return;}
 stopVoice();Sound.ensure();
 const recog=new SR();shoot.recog=recog;
 recog.lang='en-US';recog.interimResults=false;recog.maxAlternatives=5;
 const btn=$('btnVoice');btn.classList.add('listening');
 status.textContent='聆聽中……請唸出你要射擊的英文單字。';
 recog.onresult=ev=>{
  btn.classList.remove('listening');
  const heard=[];
  for(let i=0;i<ev.results[0].length;i++)heard.push(ev.results[0][i].transcript);
  const heardNorm=heard.map(normWord);
  const idx=shoot.options.findIndex(o=>{
   const target=normWord(speakTextOf(o.word));
   return heardNorm.some(h=>h===target||h.split(' ').includes(target));});
  if(idx>=0){status.textContent='聽到了「'+heard[0]+'」，射擊！';answerShoot(idx);}
  else{
   status.textContent='聽到的是「'+heard[0]+'」，不在目標裡，再唸一次試試（不扣生命值）。';
   Sound.wrong();}};
 recog.onerror=ev=>{
  btn.classList.remove('listening');
  const msgs={'not-allowed':'麥克風權限被拒絕，請在瀏覽器允許麥克風後再試。',
   'no-speech':'沒有聽到聲音，再按一次語音射擊試試。',
   'network':'語音辨識需要網路連線，目前無法使用。',
   'aborted':''};
  status.textContent=msgs[ev.error]!==undefined?msgs[ev.error]:'語音辨識出了一點狀況（'+ev.error+'），可以改用點選射擊。';};
 recog.onend=()=>{btn.classList.remove('listening');if(shoot&&shoot.recog===recog)shoot.recog=null;};
 try{recog.start();}catch(e){btn.classList.remove('listening');
  status.textContent='語音辨識啟動失敗，可以改用點選或鍵盤射擊。';}}

/* ================= 單字跑酷 =================
   角色在顛倒世界的跑道上自動往前跑，上方中文提示、三條跑道各一道
   寫著英文單字的門，切換跑道穿過正確答案的門。一局 20 道門、3 顆心，
   計分與射擊同族：每題 100+(連擊-1)*20，全對連擊滿分 5,800。 */
const RUN_TOTAL=20;
let run=null;
const RUN_STARS=Array.from({length:70},(_,i)=>({
 x:((i*137.5)%100)/100,y:((i*89.3)%30)/100,r:0.8+(i%3)*0.5,tw:(i%7)*0.9}));
const RUN_SPORES=Array.from({length:42},(_,i)=>({
 x:((i*61.7)%100)/100,phase:(i*0.37)%1,r:1+(i%4)*0.7,drift:((i%5)-2)*0.012}));
function startRun(){
 const level=state.level;
 run={level:level,queue:randomEntries(level,RUN_TOTAL),idx:0,
  score:0,combo:0,bestRun:0,lives:3,correct:0,wrong:0,
  lane:1,laneX:0,gate:null,nextAt:0,finishAt:0,paused:false,done:false,
  raf:null,lastTime:0,distance:0,walkPhase:0,invulnUntil:0,flash:null,
  bannerTimer:null,t0:performance.now()};
 showScreen('run');
 $('runLevelLabel').textContent='Level '+level;
 hideRunBanner();
 setRunFeedback('用鍵盤 ← / →（或 A / D）、左右滑動、點畫面左／右半邊切換跑道，穿過正確單字的門！','');
 spawnRunGate(performance.now());
 updateRunHUD();startRunLoop();}
function setRunFeedback(html,cls){
 const f=$('runFeedback');f.innerHTML=html;f.className='feedback'+(cls?' '+cls:'');}
function showRunBanner(html,cls,ms){
 const b=$('runBanner');b.innerHTML=html;b.className='run-banner '+cls;b.hidden=false;
 if(run&&run.bannerTimer)clearTimeout(run.bannerTimer);
 if(run)run.bannerTimer=setTimeout(hideRunBanner,ms||1400);}
function hideRunBanner(){const b=$('runBanner');if(b)b.hidden=true;}
function updateRunHUD(){
 if(!run)return;
 $('runProgress').textContent=Math.min(run.idx,RUN_TOTAL)+' / '+RUN_TOTAL;
 $('runScore').textContent=run.score;
 $('runCombo').textContent=run.combo;
 $('runHearts').innerHTML=[0,1,2].map(i=>
  '<span class="'+(i<run.lives?'heart-on':'heart-off')+'">'+HEART_SVG+'</span>').join('');}
function spawnRunGate(now){
 if(!run||run.idx>=run.queue.length)return;
 const answer=run.queue[run.idx];
 run.gate={answer:answer,options:makeQuestion(answer.level,answer),z:0,
  duration:runGateDurationMs(run.idx),judged:false};
 run.nextAt=0;
 $('runMeaning').textContent=cleanMeaning(answer.meaning)+(answer.pos?'（'+answer.pos+'）':'');
 $('runPhonetic').textContent='';}
function moveRunLane(dir){
 if(!run||run.paused||run.done||currentScreen!=='run')return;
 if(!$('overlay').hidden)return;
 const next=Math.max(0,Math.min(2,run.lane+dir));
 if(next!==run.lane){run.lane=next;Sound.whoosh();}}
function judgeRunGate(now){
 const gate=run.gate;if(!gate||gate.judged)return;
 gate.judged=true;
 const a=gate.answer,chosen=gate.options[run.lane];
 $('runPhonetic').textContent=a.phonetic?'/ '+a.phonetic+' /':'';
 run.idx++;
 if(chosen===a){
  run.combo++;run.bestRun=Math.max(run.bestRun,run.combo);
  const gain=runGain(run.combo);run.score+=gain;run.correct++;
  recordAnswer(a.level,true,run.combo);
  run.flash={color:'rgba(127,201,127,',until:now+320};
  Sound.match();speak(a.word);
  showRunBanner('+'+gain+'　'+esc(a.word)+
   '<small>'+(a.phonetic?'/ '+esc(a.phonetic)+' / · ':'')+esc(cleanMeaning(a.meaning))+
   (run.combo>=3?' · 連擊 ×'+run.combo:'')+'</small>','good',1150);
  setRunFeedback('<strong>'+esc(a.word)+'</strong> — '+esc(cleanMeaning(a.meaning))+
   '，穿對門了！'+(run.combo>=3?'連擊 ×'+run.combo+'，速度越來越快！':''),'good');
 }else{
  run.combo=0;run.lives--;run.wrong++;
  recordAnswer(a.level,false,0);addWrong(a);
  run.invulnUntil=now+1300;
  run.flash={color:'rgba(224,90,78,',until:now+380};
  Sound.crash();setTimeout(()=>speak(a.word),240);
  showRunBanner('正確答案：'+esc(a.word)+
   '<small>'+(a.phonetic?'/ '+esc(a.phonetic)+' / · ':'')+esc(cleanMeaning(a.meaning))+
   ' · 已收進錯題本</small>','bad',1650);
  setRunFeedback('撞錯門了！你穿的 <strong>'+esc(chosen.word)+'</strong> 是「'+
   esc(cleanMeaning(chosen.meaning))+'」；正確答案是 <strong>'+esc(a.word)+'</strong> — '+
   esc(cleanMeaning(a.meaning))+'，已收進錯題本。','bad');
 }
 run.gate=null;updateRunHUD();
 if(run.lives<=0||run.idx>=RUN_TOTAL)run.finishAt=now+1050;
 else run.nextAt=now+620;}
function finishRun(){
 if(!run||run.done)return;
 run.done=true;hideRunBanner();
 const total=RUN_TOTAL,ratio=run.correct/total;
 const stars=ratio>=0.9&&run.lives>=2?3:ratio>=0.7?2:ratio>=0.4?1:0;
 state.runRounds=(state.runRounds||0)+1;save();
 if(stars>=2)Sound.fanfare();else if(stars===1)Sound.correct();
 const title=run.lives<=0?'在顛倒世界迷路了…':stars===3?'完美跑酷！':stars>=1?'跑完全程！':'再接再厲';
 const msg=run.lives<=0?'燈泡門一扇扇熄了，'+heroChar().name+' 需要你再跑一次。':
  stars===3?'二十道門全對，威爾就在跑道盡頭等你！':
  stars>=2?'穿過顛倒世界的跑道，救援成功！':
  stars===1?'跑完全程了！答錯的單字都在錯題本裡等你複習。':'沒關係，錯題本會幫你記住它們。';
 const lbResult=run.correct>0?{mode:'run',level:run.level,score:run.score,
   correct:run.correct,total:total,bestCombo:run.bestRun,
   durationMs:performance.now()-run.t0,mistakes:run.wrong}:null;
 if(lbResult)recordLocalBest(lbResult);
 const body='<p>'+msg+'</p>'+statBoxes([
   [run.correct+' / '+total,'答對'],
   [run.score,'總分'],
   ['×'+run.bestRun,'最高連擊']]);
 const actions=[{label:'再跑一局',primary:true,fn:startRun}];
 if(lbResult)actions.push({label:'看排行榜',fn:()=>{
   boardFilter.mode='run';boardFilter.level=String(lbResult.level);showScreen('board');}});
 actions.push({label:'回首頁',fn:()=>showScreen('home')});
 showOverlay(title,stars,body+(lbResult?lbOverlayHTML(lbResult):''),actions);
 if(lbResult)attachLbSubmit(lbResult);
 run=null;stopRunLoop();}
function pauseRun(){
 if(!run||run.paused||run.done)return;
 run.paused=true;hideRunBanner();
 showOverlay('暫停中',null,'<p>先在跑道邊喘口氣。<br>目前答對 <strong>'+run.correct+
  '</strong> 道門，生命值剩 <strong>'+run.lives+'</strong>。</p>',[
  {label:'繼續跑',primary:true,fn:()=>{if(run)run.paused=false;}},
  {label:'重新開始',fn:startRun},
  {label:'回首頁',fn:()=>{run=null;showScreen('home');}}]);}
function startRunLoop(){
 stopRunLoop();
 const cv=$('runCanvas'),ctx=cv.getContext('2d');
 run.lastTime=performance.now();
 const loop=now=>{
  if(currentScreen!=='run'||!run)return;
  const dt=Math.min(100,now-run.lastTime);run.lastTime=now;
  if(run.paused){ /* 暫停期間把所有計時往後推，結算時長不含暫停 */
   run.t0+=dt;if(run.nextAt)run.nextAt+=dt;if(run.finishAt)run.finishAt+=dt;
   if(run.invulnUntil)run.invulnUntil+=dt;
  }else if(!run.done){
   const speed=0.5+run.idx*0.022; /* 視覺速度隨進度加快 */
   run.distance+=dt/1000*speed;
   run.walkPhase+=dt/1000*(7+run.idx*0.35);
   run.laneX+=(run.lane-1-run.laneX)*Math.min(1,dt/95);
   if(run.gate){
    run.gate.z+=dt/run.gate.duration;
    if(run.gate.z>=1)judgeRunGate(now);
   }else if(run.finishAt&&now>=run.finishAt){finishRun();return;}
   else if(run.nextAt&&now>=run.nextAt)spawnRunGate(now);
  }
  drawRunScene(ctx,cv,now);
  if(run)run.raf=requestAnimationFrame(loop);};
 run.raf=requestAnimationFrame(loop);}
function stopRunLoop(){if(run&&run.raf)cancelAnimationFrame(run.raf);if(run)run.raf=null;}

/* 跑道幾何：t=0 地平線、t=1 畫面底部 */
function runRoadHalf(w,t){return w*(0.07+0.41*Math.pow(t,1.35));}
function runLaneCenterX(w,lane,t){return w/2+(lane-1)*(runRoadHalf(w,t)*2/3);}
function drawRunScene(ctx,cv,now){
 const stage=$('runStage');
 const dpr=Math.min(2,window.devicePixelRatio||1);
 const W=stage.clientWidth,H=stage.clientHeight;
 if(cv.width!==Math.round(W*dpr)||cv.height!==Math.round(H*dpr)){
  cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr);}
 ctx.setTransform(dpr,0,0,dpr,0,0);
 const horizon=H*0.30,groundY=H*0.985;
 /* 夜空 */
 const sky=ctx.createLinearGradient(0,0,0,horizon*1.25);
 sky.addColorStop(0,'#16283f');sky.addColorStop(1,'#0e1a2e');
 ctx.fillStyle=sky;ctx.fillRect(0,0,W,horizon+2);
 RUN_STARS.forEach(st=>{
  ctx.globalAlpha=0.35+0.4*Math.abs(Math.sin(now/900+st.tw));
  ctx.fillStyle='#fff3d6';ctx.beginPath();
  ctx.arc(st.x*W,st.y*H,st.r,0,7);ctx.fill();});
 ctx.globalAlpha=1;
 /* 月亮 */
 ctx.fillStyle='#e8d8ae';ctx.beginPath();ctx.arc(W*0.86,H*0.10,20,0,7);ctx.fill();
 ctx.fillStyle='rgba(255,240,200,.18)';ctx.beginPath();ctx.arc(W*0.86,H*0.10,32,0,7);ctx.fill();
 ctx.fillStyle='#1a2f4f';ctx.beginPath();ctx.arc(W*0.86-9,H*0.10-3,17,0,7);ctx.fill();
 /* 遠方字母燈泡牆剪影 */
 ctx.fillStyle='rgba(10,18,32,.9)';ctx.fillRect(0,horizon-26,W,26);
 for(let i=0;i<26;i++){
  const bx=(i+0.5)*W/26,lit=((i*7+Math.floor(now/620))%9)<3;
  ctx.fillStyle=lit?BULB_COLORS[i%BULB_COLORS.length]:'#33465f';
  if(lit){ctx.shadowColor=ctx.fillStyle;ctx.shadowBlur=8;}else ctx.shadowBlur=0;
  ctx.beginPath();ctx.arc(bx,horizon-17,3.2,0,7);ctx.fill();}
 ctx.shadowBlur=0;
 /* 地面與跑道 */
 const gnd=ctx.createLinearGradient(0,horizon,0,H);
 gnd.addColorStop(0,'#101e33');gnd.addColorStop(1,'#0a1424');
 ctx.fillStyle=gnd;ctx.fillRect(0,horizon,W,H-horizon);
 const road=ctx.createLinearGradient(0,horizon,0,H);
 road.addColorStop(0,'#22365a');road.addColorStop(1,'#16283f');
 ctx.fillStyle=road;ctx.beginPath();
 ctx.moveTo(W/2-runRoadHalf(W,0),horizon);ctx.lineTo(W/2+runRoadHalf(W,0),horizon);
 ctx.lineTo(W/2+runRoadHalf(W,1),groundY);ctx.lineTo(W/2-runRoadHalf(W,1),groundY);
 ctx.closePath();ctx.fill();
 /* 跑道橫紋（往玩家流動） */
 for(let i=0;i<9;i++){
  const t=((run.distance+i/9)%1),y=horizon+(groundY-horizon)*Math.pow(t,2.1);
  const half=runRoadHalf(W,t);
  ctx.fillStyle='rgba(127,212,255,'+(0.05+t*0.16)+')';
  ctx.fillRect(W/2-half,y,half*2,Math.max(1,5*t));}
 /* 跑道分隔線與邊線 */
 [-1.5,-0.5,0.5,1.5].forEach(k=>{
  const edge=Math.abs(k)>1;
  ctx.strokeStyle=edge?'rgba(255,184,77,.75)':'rgba(243,234,216,.5)';
  ctx.lineWidth=edge?3:2;ctx.setLineDash(edge?[]:[14,18]);
  ctx.lineDashOffset=-run.distance*260;
  ctx.beginPath();
  ctx.moveTo(W/2+k*(runRoadHalf(W,0)*2/3),horizon);
  ctx.lineTo(W/2+k*(runRoadHalf(W,1)*2/3),groundY);ctx.stroke();});
 ctx.setLineDash([]);
 /* 路燈（兩側往玩家流動） */
 for(let i=0;i<6;i++){
  const t=((run.distance*0.85+i/6)%1);
  const y=horizon+(groundY-horizon)*Math.pow(t,2.1);
  const half=runRoadHalf(W,t)+W*0.035+26*t,lampH=H*(0.05+0.30*Math.pow(t,1.7));
  [-1,1].forEach(side=>{
   const x=W/2+side*half;
   ctx.strokeStyle='rgba(90,115,150,.9)';ctx.lineWidth=Math.max(1.5,4.5*t);
   ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x,y-lampH);
   ctx.lineTo(x-side*lampH*0.32,y-lampH);ctx.stroke();
   const bx=x-side*lampH*0.32,by=y-lampH;
   ctx.fillStyle='#ffb84d';ctx.shadowColor='#ffb84d';ctx.shadowBlur=16*t+4;
   ctx.beginPath();ctx.arc(bx,by,Math.max(2,6.5*t),0,7);ctx.fill();ctx.shadowBlur=0;});}
 /* 顛倒世界漂浮粒子 */
 RUN_SPORES.forEach(sp=>{
  const t=((sp.phase+run.distance*0.55)%1);
  const y=horizon+(H-horizon)*Math.pow(t,1.8)-14*t;
  const x=((sp.x+sp.drift*Math.sin(now/1400+sp.phase*9))%1)*W;
  ctx.fillStyle='rgba(220,232,245,'+(0.10+t*0.4)+')';
  ctx.beginPath();ctx.arc(x,y,sp.r*(0.5+t*1.5),0,7);ctx.fill();});
 /* 單字門 */
 if(run.gate)drawRunGates(ctx,W,H,horizon,groundY,now);
 /* 主角（背影跑動，bobbing） */
 const laneW=runRoadHalf(W,1)*2/3;
 const cx=W/2+run.laneX*laneW,cy=H*0.975;
 const blink=now<run.invulnUntil&&Math.floor(now/130)%2===0;
 ctx.save();if(blink)ctx.globalAlpha=0.35;
 drawChar(ctx,heroChar(),cx,cy,Math.max(1.05,Math.min(1.75,H/360)),
  {walk:run.walkPhase});
 ctx.restore();
 /* 答對/答錯閃光 */
 if(run.flash&&now<run.flash.until){
  const a=0.20*(run.flash.until-now)/360;
  ctx.fillStyle=run.flash.color+Math.max(0,a)+')';ctx.fillRect(0,0,W,H);}}
function runRoundRect(ctx,x,y,w,h,r){
 r=Math.min(r,w/2,h/2);ctx.beginPath();
 ctx.moveTo(x+r,y);ctx.arcTo(x+w,y,x+w,y+h,r);ctx.arcTo(x+w,y+h,x,y+h,r);
 ctx.arcTo(x,y+h,x,y,r);ctx.arcTo(x,y,x+w,y,r);ctx.closePath();}
function drawRunGates(ctx,W,H,horizon,groundY,now){
 const gate=run.gate,t=Math.min(1,gate.z);
 const baseY=horizon+(groundY-horizon)*Math.pow(t,2.05);
 const gateH=H*(0.09+0.42*Math.pow(t,1.75));
 const laneW=runRoadHalf(W,t)*2/3,gateW=laneW*0.94;
 gate.options.forEach((opt,lane)=>{
  const cx=runLaneCenterX(W,lane,t),x=cx-gateW/2,topY=baseY-gateH;
  const isMine=lane===run.lane;
  /* 門面 */
  const panel=ctx.createLinearGradient(0,topY,0,baseY);
  panel.addColorStop(0,isMine?'rgba(127,212,255,.30)':'rgba(46,90,140,.30)');
  panel.addColorStop(1,'rgba(13,22,38,.55)');
  ctx.fillStyle=panel;
  runRoundRect(ctx,x,topY,gateW,gateH,Math.min(14,gateW*0.08));ctx.fill();
  /* 門框 */
  ctx.strokeStyle=isMine?'#ffb84d':'#a67c5b';
  ctx.lineWidth=Math.max(2,7*t);
  if(isMine){ctx.shadowColor='rgba(255,184,77,.8)';ctx.shadowBlur=18*t+4;}
  runRoundRect(ctx,x,topY,gateW,gateH,Math.min(14,gateW*0.08));ctx.stroke();
  ctx.shadowBlur=0;
  /* 門楣燈泡 */
  const bulbs=5;
  for(let i=0;i<bulbs;i++){
   const bx=x+gateW*(i+0.5)/bulbs;
   ctx.fillStyle=BULB_COLORS[(i+lane)%BULB_COLORS.length];
   ctx.shadowColor=ctx.fillStyle;ctx.shadowBlur=10*t+2;
   ctx.beginPath();ctx.arc(bx,topY,Math.max(1.6,5*t),0,7);ctx.fill();}
  ctx.shadowBlur=0;
  /* 單字（依門寬縮放字體） */
  let fs=Math.max(10,gateH*0.21);
  ctx.textAlign='center';ctx.textBaseline='middle';
  const setFont=()=>{ctx.font='900 '+fs+'px "PingFang TC","Microsoft JhengHei",sans-serif';};
  setFont();
  while(fs>9&&ctx.measureText(opt.word).width>gateW*0.88){fs-=1;setFont();}
  ctx.fillStyle='rgba(0,0,0,.55)';
  ctx.fillText(opt.word,cx+1.5,topY+gateH*0.40+1.5);
  ctx.fillStyle=isMine?'#ffe9c4':'#f3ead8';
  ctx.fillText(opt.word,cx,topY+gateH*0.40);
  if(opt.pos&&t>0.35){
   ctx.font='700 '+Math.max(9,gateH*0.09)+'px sans-serif';
   ctx.fillStyle='rgba(169,184,204,.9)';
   ctx.fillText(opt.pos,cx,topY+gateH*0.40+fs*0.85);}});}

/* ================= 單字連連看 ================= */
const MATCH_PAIRS=6;
let match=null;
function startMatch(){
 const level=state.level;
 const words=randomEntries(level,MATCH_PAIRS);
 /* 避免中文意思重複造成配對歧義 */
 const seenM=new Set();const uniq=[];
 for(const w of words){const m=cleanMeaning(w.meaning);
  if(!seenM.has(m)){seenM.add(m);uniq.push(w);}}
 let guard=0;
 while(uniq.length<MATCH_PAIRS&&guard++<200){
  const cand=randomEntries(level,1,uniq.map(w=>w.word.toLowerCase()))[0];
  if(cand&&!seenM.has(cleanMeaning(cand.meaning))){
   seenM.add(cleanMeaning(cand.meaning));uniq.push(cand);}}
 match={level:level,words:uniq,selected:null,matched:0,mistakes:0,combo:0,bestRun:0,
  seconds:0,timer:null,lock:false,done:false};
 showScreen('match');
 $('matchLevelLabel').textContent='Level '+level;
 const cards=shuffle(uniq.flatMap((w,i)=>[
  {pair:i,type:'en',entry:w},{pair:i,type:'zh',entry:w}]));
 const grid=$('matchGrid');grid.innerHTML='';
 cards.forEach(card=>{
  const b=document.createElement('button');b.type='button';
  b.className='match-card '+card.type;
  b.dataset.pair=card.pair;b.dataset.type=card.type;
  b.setAttribute('aria-label',card.type==='en'?('英文卡 '+card.entry.word):('中文卡 '+cleanMeaning(card.entry.meaning)));
  b.innerHTML='<span class="mc-bulb"></span><span class="mc-text">'+
   esc(card.type==='en'?card.entry.word:cleanMeaning(card.entry.meaning))+'</span>'+
   (card.type==='en'&&card.entry.pos?'<span class="mc-sub">'+esc(card.entry.pos)+'</span>':'');
  b.onclick=()=>tapMatchCard(b,card);
  grid.appendChild(b);});
 setMatchFeedback('先選一張卡片開始配對。點英文卡會唸出發音。','');
 updateMatchHUD();startMatchTimer();}
function setMatchFeedback(html,cls){
 const f=$('matchFeedback');f.innerHTML=html;f.className='feedback'+(cls?' '+cls:'');}
function updateMatchHUD(){
 if(!match)return;
 $('matchPairs').textContent=match.matched+' / '+match.words.length+' 對';
 $('matchTimer').textContent=fmtTime(match.seconds);
 $('matchMistakes').textContent=match.mistakes;
 $('matchCombo').textContent=match.combo;}
function startMatchTimer(){
 stopMatchTimer();
 match.timer=setInterval(()=>{
  if(currentScreen!=='match'||!match||match.done)return;
  match.seconds++;$('matchTimer').textContent=fmtTime(match.seconds);},1000);}
function stopMatchTimer(){if(match&&match.timer)clearInterval(match.timer);if(match)match.timer=null;}
function tapMatchCard(el,card){
 if(!match||match.lock||match.done||el.classList.contains('matched'))return;
 if(card.type==='en')speak(card.entry.word);
 if(match.selected&&match.selected.el===el){ /* 再點一次取消選取 */
  el.classList.remove('selected');match.selected=null;Sound.click();return;}
 if(!match.selected){
  match.selected={el:el,card:card};el.classList.add('selected');Sound.click();return;}
 const first=match.selected;match.selected=null;
 if(first.card.pair===card.pair&&first.card.type!==card.type){
  /* 配對成功：燈泡亮起 */
  [first.el,el].forEach(e=>{e.classList.remove('selected');e.classList.add('matched');
   e.setAttribute('aria-disabled','true');});
  match.matched++;match.combo++;match.bestRun=Math.max(match.bestRun,match.combo);
  Sound.match();if(card.type==='zh')speak(card.entry.word);
  const w=card.entry;
  setMatchFeedback('<strong>'+esc(w.word)+'</strong> '+(w.phonetic?'/ '+esc(w.phonetic)+' / ':'')+
   '— '+esc(cleanMeaning(w.meaning))+'　配對成功，燈泡亮了！'+
   (match.combo>=3?'　連擊 ×'+match.combo+'！':''),'good');
  recordAnswer(match.level,true,match.combo);
  updateMatchHUD();
  if(match.matched>=match.words.length)finishMatch();
 }else{
  match.mistakes++;match.combo=0;match.lock=true;
  el.classList.add('wrong');first.el.classList.add('wrong');
  Sound.wrong();
  /* 兩個牽涉到的英文單字都記進錯題本（同一字只記一次） */
  const involved=[first.card.entry,card.entry];
  involved.forEach((e,i)=>{if(i===0||e.word!==involved[0].word)addWrong(e);});
  recordAnswer(match.level,false,0);
  setMatchFeedback('這兩張不是一對喔。<strong>'+esc(first.card.entry.word)+'</strong> 是「'+
   esc(cleanMeaning(first.card.entry.meaning))+'」，<strong>'+esc(card.entry.word)+'</strong> 是「'+
   esc(cleanMeaning(card.entry.meaning))+'」。','bad');
  updateMatchHUD();
  const curMatch=match;
  setTimeout(()=>{
   [first.el,el].forEach(e=>e.classList.remove('selected','wrong'));
   if(match===curMatch)match.lock=false;},820);}}
function finishMatch(){
 match.done=true;stopMatchTimer();
 state.matchedRounds++;save();
 const stars=match.mistakes===0?3:match.mistakes<=3?2:1;
 if(stars>=2)Sound.fanfare();else Sound.correct();
 const title=stars===3?'燈泡牆全亮！':'連連看完成！';
 const msg=stars===3?'零失誤！喬絲的字母牆拼出了完整的訊息。':
  stars===2?'配對完成，霍金斯的燈一盞盞亮起來了。':'全部配對完成！答錯過的單字已收進錯題本。';
 const effSeconds=Math.max(5,match.seconds);
 const lbScore=matchScoreOf(effSeconds,match.mistakes,match.bestRun);
 const lbResult={mode:'match',level:match.level,score:lbScore,correct:match.words.length,
  total:match.words.length,bestCombo:match.bestRun,
  durationMs:effSeconds*1000,mistakes:match.mistakes};
 recordLocalBest(lbResult);
 showOverlay(title,stars,'<p>'+msg+'</p>'+statBoxes([
   [lbScore,'排行榜分數'],
   [fmtTime(match.seconds),'完成時間'],
   [match.mistakes,'失誤次數']])+
  '<p>最高連擊 ×'+match.bestRun+'（分數依時間、失誤與連擊換算）</p>'+
  lbOverlayHTML(lbResult),[
  {label:'下一局',primary:true,fn:startMatch},
  {label:'看排行榜',fn:()=>{
    boardFilter.mode='match';boardFilter.level=String(lbResult.level);showScreen('board');}},
  {label:'玩單字射擊',fn:startShoot},
  {label:'回首頁',fn:()=>showScreen('home')}]);
 attachLbSubmit(lbResult);}

/* ================= 錯題複習列表 ================= */
function renderReview(){
 const list=wrongList();
 $('reviewCount').textContent=list.length+' 個單字';
 $('btnStartReview').disabled=!list.length;
 $('btnStartReview').textContent=list.length?
  '開始複習測驗（'+Math.min(list.length,SHOOT_TOTAL)+' 題）':'開始複習測驗';
 $('reviewEmpty').hidden=list.length>0;
 const ul=$('reviewList');ul.innerHTML='';
 list.forEach(w=>{
  const li=document.createElement('li');li.className='review-item';
  li.innerHTML='<div class="ri-main"><span class="ri-word">'+esc(w.word)+'</span>'+
   (w.phonetic?'<span class="ri-phonetic">/ '+esc(w.phonetic)+' /</span>':'')+
   '<div class="ri-meaning">'+esc((w.pos?w.pos+' ':'')+cleanMeaning(w.meaning))+'</div></div>'+
   '<div class="ri-meta">Level '+esc(w.level)+'<br>答錯 '+(w.count||1)+' 次</div>'+
   '<div class="ri-actions">'+
   '<button type="button" class="ri-btn speak" aria-label="唸出 '+esc(w.word)+'">'+SPEAKER_SVG+'</button>'+
   '<button type="button" class="ri-btn remove" aria-label="移除 '+esc(w.word)+'">'+TRASH_SVG+'</button>'+
   '</div>';
  li.querySelector('.speak').onclick=()=>{if(!speak(w.word))Sound.click();};
  li.querySelector('.remove').onclick=()=>{removeWrong(w);Sound.click();renderReview();};
  ul.appendChild(li);});}

/* ================= 初始化與事件 ================= */
function syncToggles(){
 $('toggleSfx').setAttribute('aria-pressed',state.sfx?'true':'false');
 $('toggleMusic').setAttribute('aria-pressed',state.music?'true':'false');}
function init(){
 syncToggles();renderHome();
 $('btnHomeTop').onclick=()=>{Sound.click();shoot=null;run=null;showScreen('home');};
 $('toggleSfx').onclick=()=>{state.sfx=!state.sfx;save();syncToggles();if(state.sfx)Sound.click();};
 $('toggleMusic').onclick=()=>{
  state.music=!state.music;save();syncToggles();Sound.setMusic(state.music);
  if(state.music)Sound.click();};
 if(state.music){/* 瀏覽器要求使用者互動後才能播音，首次點擊時啟動 */
  const kick=()=>{Sound.setMusic(true);document.removeEventListener('pointerdown',kick);};
  document.addEventListener('pointerdown',kick);}
 $('modeShoot').onclick=()=>{Sound.click();startShoot();};
 $('modeMatch').onclick=()=>{Sound.click();startMatch();};
 $('modeRun').onclick=()=>{Sound.click();startRun();};
 $('modeReview').onclick=()=>{Sound.click();showScreen('review');};
 $('modeBoard').onclick=()=>{Sound.click();boardFilter.level=state.level;showScreen('board');};
 /* 排行榜 */
 $('boardBack').onclick=()=>{Sound.click();showScreen('home');};
 $('btnBoardRefresh').onclick=()=>{Sound.click();renderBoard();};
 $('btnSaveNick').onclick=()=>{
  state.nickname=sanitizeNicknameClient($('nickInput').value)||heroChar().name;
  state.lbAsked=true;save();Sound.click();renderBoard();
  $('nickHint').textContent='暱稱已儲存為「'+state.nickname+'」，結算時會自動上傳分數。';};
 $('nickInput').addEventListener('keydown',e=>{
  if(e.key==='Enter')$('btnSaveNick').click();});
 $('boardModeSeg').querySelectorAll('button').forEach(b=>{
  b.onclick=()=>{boardFilter.mode=b.dataset.mode;Sound.click();renderBoard();};});
 $('boardPeriodSeg').querySelectorAll('button').forEach(b=>{
  b.onclick=()=>{boardFilter.period=b.dataset.period;Sound.click();renderBoard();};});
 $('boardLevelSeg').addEventListener('click',e=>{
  const b=e.target.closest('button[data-level]');if(!b)return;
  boardFilter.level=b.dataset.level;Sound.click();renderBoard();});
 $('btnReset').onclick=()=>{
  showOverlay('重置進度？',null,
   '<p>會清除所有答題紀錄、最佳連擊與錯題本，<br>主人公與等級設定會保留。確定要重置嗎？</p>',[
   {label:'確定重置',primary:true,fn:()=>{
     const keep={char:state.char,level:state.level,sfx:state.sfx,music:state.music,listen:state.listen,
       nickname:state.nickname,playerId:state.playerId,lbAsked:state.lbAsked};
     state=Object.assign(defaultState(),keep);save();renderHome();}},
   {label:'取消'}]);};
 /* 射擊 */
 $('shootBack').onclick=()=>{Sound.click();stopVoice();shoot=null;showScreen('home');};
 $('btnPause').onclick=()=>{Sound.click();pauseShoot();};
 $('btnRestartShoot').onclick=()=>{Sound.click();
  shoot&&shoot.mode==='review'?startReviewQuiz():startShoot();};
 $('btnSpeak').onclick=()=>{
  if(shoot&&shoot.answer){if(!speak(shoot.answer.word))
   $('voiceStatus').textContent='這個瀏覽器不支援語音合成，無法播放發音。';}};
 $('btnVoice').onclick=voiceShoot;
 $('listenToggle').onchange=e=>{
  state.listen=e.target.checked;save();Sound.click();
  if(shoot&&!shoot.locked){
   const a=shoot.answer;
   if(state.listen){$('promptLabel').textContent='聽發音，射中你聽到的單字';
    $('promptMeaning').textContent='？ ？ ？';speak(a.word);}
   else{$('promptLabel').textContent='射中這個意思的單字';
    $('promptMeaning').textContent=cleanMeaning(a.meaning)+(a.pos?'（'+a.pos+'）':'');}}};
 document.addEventListener('keydown',e=>{
  if(currentScreen!=='shoot'||!$('overlay').hidden)return;
  if(e.key>='1'&&e.key<='3')answerShoot(Number(e.key)-1);
  else if(e.key===' '){e.preventDefault();
   if(shoot&&shoot.answer)speak(shoot.answer.word);}
  else if(e.key.toLowerCase()==='p'||e.key==='Escape')pauseShoot();});
 /* 跑酷 */
 $('runBack').onclick=()=>{Sound.click();run=null;showScreen('home');};
 $('btnRunPause').onclick=()=>{Sound.click();pauseRun();};
 $('btnRestartRun').onclick=()=>{Sound.click();startRun();};
 $('btnRunSpeak').onclick=()=>{
  if(run&&run.gate){if(!speak(run.gate.answer.word))
   setRunFeedback('這個瀏覽器不支援語音合成，無法播放發音。','bad');}};
 let runTouch=null;
 const stage=$('runStage');
 stage.addEventListener('pointerdown',e=>{
  runTouch={x:e.clientX,y:e.clientY,t:performance.now()};});
 stage.addEventListener('pointerup',e=>{
  if(!runTouch)return;
  const dx=e.clientX-runTouch.x;runTouch=null;
  if(Math.abs(dx)>28)moveRunLane(dx>0?1:-1);
  else{const r=stage.getBoundingClientRect();
   moveRunLane(e.clientX-r.left<r.width/2?-1:1);}});
 stage.addEventListener('pointercancel',()=>{runTouch=null;});
 document.addEventListener('keydown',e=>{
  if(currentScreen!=='run'||!$('overlay').hidden)return;
  if(e.key==='ArrowLeft'||e.key.toLowerCase()==='a'){e.preventDefault();moveRunLane(-1);}
  else if(e.key==='ArrowRight'||e.key.toLowerCase()==='d'){e.preventDefault();moveRunLane(1);}
  else if(e.key===' '){e.preventDefault();
   if(run&&run.gate)speak(run.gate.answer.word);}
  else if(e.key.toLowerCase()==='p'||e.key==='Escape')pauseRun();});
 /* 連連看 */
 $('matchBack').onclick=()=>{Sound.click();showScreen('home');};
 $('btnRestartMatch').onclick=()=>{Sound.click();startMatch();};
 /* 錯題複習 */
 $('reviewBack').onclick=()=>{Sound.click();showScreen('home');};
 $('btnStartReview').onclick=()=>{Sound.click();startReviewQuiz();};
 $('btnClearWrong').onclick=()=>{
  if(!wrongList().length)return;
  showOverlay('清空錯題本？',null,'<p>目前有 <strong>'+wrongList().length+
   '</strong> 個錯題，清空後無法復原。確定嗎？</p>',[
   {label:'確定清空',primary:true,fn:()=>{state.wrong={};save();renderReview();}},
   {label:'取消'}]);};
 /* 點彈窗外側不關閉（避免誤觸遺失結算），Esc 只在暫停時等同繼續 */
 document.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&!$('overlay').hidden){
   if(shoot&&shoot.paused){hideOverlay();shoot.paused=false;}
   else if(run&&run.paused){hideOverlay();run.paused=false;}}});}
document.addEventListener('DOMContentLoaded',init);
