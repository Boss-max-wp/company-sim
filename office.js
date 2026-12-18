// 「我的辦公室」：把整個遊戲的入口做成一間辦公室。G 是遊戲傳進來的工具。
window.OFFICE=(()=>{
const COL={tea:['手搖飲','#c8553d'],bento:['便當店','#d9822b'],cafe:['早午餐咖啡廳','#7a4e3a'],shop:['選物雜貨店','#b84a6b'],ec:['網拍服飾','#8c3f7d'],saas:['店家預約系統','#2f5f9e'],app:['網站接案','#36508c'],ac:['冷氣清洗','#1f7a94'],clean:['居家清潔','#2b8a7e'],move:['搬家公司','#a8562a'],ex:['同城快遞','#b23a2e'],car:['洗車美容','#24688f'],soap:['手工皂工廠','#8a6bb0'],solar:['太陽能安裝','#c48a1a'],hair:['美髮沙龍','#a13d5c'],pet:['寵物美容','#c9703a'],edu:['補習班','#3f6b4f'],gym:['健身房','#3d3d46'],bnb:['民宿','#3c7a5a'],agent:['房屋仲介','#a3372f'],media:['短影音工作室','#5b3f94'],farm:['有機蔬菜箱','#4f7d2c']};
let G=null,pick=-1,ink=0,jn=0,jw=0;
const R=n=>Math.floor(Math.random()*n),mix=a=>{a=a.map((x,i)=>i);for(let i=a.length-1;i>0;i--){const j=R(i+1);[a[i],a[j]]=[a[j],a[i]]}return a},$=s=>document.querySelector(s);
const st=document.createElement('style');st.textContent=`
.ofroom{position:relative;max-width:1000px;margin:8px auto;container-type:inline-size;--wood:#d79a5b;--wood2:#b87a3f;border-radius:14px;overflow:hidden;color:#2b1d16}.ofroom svg{display:block;width:100%;height:auto}
.ofhot{position:absolute;background:transparent!important;border:0;padding:0;min-height:0}.ofhot span{color:#2b1d16;text-align:center;position:absolute;left:50%;top:100%;transform:translate(-50%,-70%);white-space:nowrap;background:#fffaf0;border:2px solid #2b1d16;border-radius:6px;padding:1px 8px;font-size:clamp(12px,2cqw,16px);font-weight:700;line-height:1.5}
.ofhot.r span{left:auto;right:0;transform:translateY(-70%)}.ofhot:hover span{background:#ffe08a}.ofhot i{position:absolute;right:-6px;top:-8px;min-width:26px;height:26px;border-radius:13px;background:#d62b1f;color:#fff;font:700 15px/26px sans-serif;text-align:center}.ofhot.new span{background:#ffe08a}
.ofring{animation:ofr .5s infinite alternate}@keyframes ofr{from{transform:rotate(-2deg)}to{transform:rotate(2deg)}}
.ph{background:#e8eef6;color:#1c1c1c;border:12px solid #111;border-radius:34px;padding:18px 14px;max-width:420px;margin:auto;min-height:420px;display:flex;flex-direction:column;gap:10px}.ph .bub{background:#fff;border-radius:4px 16px 16px 16px;padding:10px 12px;max-width:92%}.ph .choice{width:auto;align-self:flex-end;max-width:92%;background:#eaffdf;color:#1c1c1c;border:2px solid #4d9a3c;border-radius:16px 4px 16px 16px;margin:0}.ph .choice small{color:#3f5a38}.ph .choice:first-of-type{margin-top:auto}.ph h2{font-size:18px;margin:0;text-align:center}
.pap{background:#fffaf0;color:#2b1d16;padding:20px 16px;border-radius:4px}.pap button{background:#fff;color:#2b1d16;border:2px solid #2b1d16}.pap .cl{display:block;width:100%;text-align:left;background:none;border:0;border-bottom:1px solid #d9ccb2;border-radius:0}.pap .cl.on{outline:3px solid #b3261e;border-radius:24px}.pap .stp{display:block;width:100%;text-align:left;margin:8px 0}.pap .ok{background:#d7f0dc}.pap canvas{width:100%;height:110px;border:2px dashed #2b1d16;background:#fff;touch-action:none;display:block}.pap .err{color:#b3261e}
.oftodo{display:flex;flex-wrap:wrap;justify-content:space-between;gap:2px 12px;width:100%;text-align:left;margin:8px 0;background:#ffe08a;color:#2b1d16;border:0}.oftodo span{font-size:14px}
@media (prefers-reduced-motion:reduce){.ofring{animation:none}}`;document.head.append(st);
const O=()=>G.S.of=G.S.of||{},T=()=>G.TR(),H={pact:10,hire:3,floor:8,job:20};
const hot=(k,x,y,w,h,l,at,n,c)=>`<button class="ofhot ${c||''}" ${at} style="left:${x}%;top:${y}%;width:${w}%;height:${h}%"><span>${l}</span>${n?`<i>${n}</i>`:''}</button>`;
function view(g){G=g;const S=G.S,o=O(),n=G.queue(),p=(S.m%12)/12,sky=S.m%12>4&&S.m%12<9?['#5fb2e6','#cfeaf7']:S.m%12>8?['#e98a4f','#f8cf8e']:['#9fd4ee','#e8f4f2'],a=(S.m%12)*30,b=0,d={pact:o.pact},nm=COL[S.ind][0],t=T();
  const jobOk=t&&(o.jobM===undefined||S.m-o.jobM>=3);
  return `<div class="ofroom" style="--wall:${COL[S.ind][1]}"><svg viewBox="0 0 1000 680" role="img" aria-label="你的辦公室">
  <defs><linearGradient id="ofsk" x2="0" y2="1"><stop stop-color="${sky[0]}"/><stop offset="1" stop-color="${sky[1]}"/></linearGradient></defs>
  <rect width="1000" height="440" fill="var(--wall)"/><path d="M0 440V0h1000v40L420 440z" fill="#fff" opacity=".07"/>
  <rect x="60" y="50" width="360" height="250" fill="#f6ead2"/><rect x="76" y="66" width="328" height="218" fill="url(#ofsk)"/>
  <circle cx="${110+p*260}" cy="${150-Math.sin(p*3.1)*50}" r="20" fill="#fff3c4"/>
  <path d="M76 284V210h50v-34h46v50h38v-74h56v90h40v-52h52v36h46v54z" fill="#4c6b7e" opacity=".75"/><path d="M76 284v-34h70v-20h60v30h90v-24h64v18h44v30z" fill="#33495a"/>
  <path d="M236 66h8v218h-8zM76 170h328v8H76z" fill="#f6ead2"/><rect x="48" y="298" width="384" height="16" fill="#e3d2b0"/>
  <circle cx="520" cy="110" r="52" fill="#2b1d16"/><circle cx="520" cy="110" r="44" fill="#fffaf0"/>${[0,90,180,270].map(r=>`<path d="M518 70h4v10h-4z" fill="#2b1d16" transform="rotate(${r} 520 110)"/>`).join('')}
  <path d="M517 84h6v30h-6z" fill="#2b1d16" transform="rotate(${a} 520 110)"/><path d="M518 72h4v42h-4z" fill="#d62b1f" transform="rotate(${b} 520 110)"/>
  <rect x="690" y="40" width="220" height="400" fill="#5a3420"/><rect x="704" y="54" width="192" height="386" fill="#8a5632"/><path d="M704 54h192L704 440z" fill="#fff" opacity=".06"/>
  <rect x="728" y="80" width="144" height="150" fill="#ffe7b0"/><path d="M728 230v-50h30v-20h40v36h30v-24h44v58z" fill="#c48a52"/><rect x="722" y="246" width="156" height="40" rx="4" fill="#fffaf0"/><text x="800" y="274" text-anchor="middle" font-size="24" font-weight="900" fill="#2b1d16">${nm}</text><circle cx="880" cy="340" r="9" fill="#f0c35a"/>
  <path d="M470 300h170v10H470z" fill="#5a3420"/><path d="M480 220h24v80h-24z" fill="#f0c35a"/><path d="M506 210h20v90h-20z" fill="#fffaf0"/><path d="M528 226h26v74h-26z" fill="#33495a"/><path d="M590 262c-30-20-26-50 4-46 6-24 40-18 36 10 22 6 16 34-8 36z" fill="#3f7a4a"/><path d="M588 262h44l-6 38h-32z" fill="#e6d3b3"/>
  ${window.TALK.door(G)}<path d="M0 420h1000v260H0z" fill="var(--wood)"/><path d="M0 420h1000v14H0z" fill="#efbd83"/><path d="M0 500h1000M0 590h1000" stroke="var(--wood2)" stroke-width="3" opacity=".4"/>
  <path d="M70 470h130l24 170H86z" fill="#0002"/><g ${n?'class="ofring" style="transform-origin:130px 550px"':''}><rect x="66" y="456" width="124" height="186" rx="18" fill="#1a1a1a"/><rect x="76" y="470" width="104" height="156" rx="8" fill="${n?'#bfe6ff':'#39434c'}"/>${n?'<rect x="84" y="486" width="76" height="22" rx="8" fill="#fff"/><rect x="84" y="516" width="58" height="22" rx="8" fill="#fff"/>':''}</g>
  <path d="M262 478l168-14 18 160-172 14z" fill="#0002"/><path d="M254 468l168-14 16 160-170 14z" fill="#fffaf0"/>${[0,1,2,3,4].map(i=>`<path d="M${278+i*2} ${506+i*20}l${i==4?80:124}-10" stroke="#8d8071" stroke-width="4"/>`).join('')}${d.pact?'<path d="M340 596c20-30 20 10 40-14s10 20 34-6" fill="none" stroke="#1f3fa8" stroke-width="5"/>':''}
  <path d="M498 474h150v160H498z" fill="#0002"/><path d="M490 464h110v160H490z" fill="#fff" transform="rotate(-4 545 544)"/><path d="M530 466h112v160H530z" fill="#fff" stroke="#d9ccb2" stroke-width="2"/><rect x="544" y="482" width="36" height="42" fill="#b9d0da"/><circle cx="562" cy="498" r="9" fill="#e2b08a"/><path d="M548 524c2-20 26-20 28 0z" fill="#33495a"/><path d="M590 490h40M590 506h30M544 546h84M544 564h84M544 582h60" stroke="#8d8071" stroke-width="4"/>
  <path d="M712 480h120v150H712z" fill="#0002"/><path d="M704 470h120v150H704z" fill="#33495a"/><path d="M718 470h106v150H718z" fill="#f4ecd8"/><path d="M730 500h80M730 522h80M730 544h56" stroke="#8d8071" stroke-width="3"/><path d="M800 600l44-120 12 5-44 120-14 12z" fill="#1f3fa8"/>
  <ellipse cx="925" cy="606" rx="50" ry="16" fill="#0002"/><path d="M880 500h84l-8 96a36 12 0 0 1-68 0z" fill="#fffaf0"/><path d="M962 520c34-4 34 50-4 46" fill="none" stroke="#fffaf0" stroke-width="12"/><ellipse cx="922" cy="500" rx="42" ry="12" fill="#6b3d1e"/></svg>`
  +hot('msg',6,66,14,29,'手機','data-of="phone"',n)
  +hot('pact',25,66,19,28,'資金<br>採購','data-tab="money"',todo('pact')?1:0)
  +hot('hire',49,67,16,27,'招募<br>團隊','data-tab="hire"',G.S.execs&&G.S.execs.hr&&!G.S.hrOff?0:window.HIRE.count(G.S))
  +hot('st',70,68,15,25,'戰略<br>市場','data-tab="strat"')
  +hot('fl',70,8,20,32,'地圖・據點','data-tab="map"',todo('floor')?1:0)
  +(S.visit&&!S.over?hot('vs',58,32,14,30,'有人找你','data-tk="visit"',0,'new'):'')+hot('jb',86,70,14,24,jobOk?'親手做':'喝咖啡','data-of="job"',0,'r'+(jobOk?' new':''))+hot('cl',45,6,14,24,'總覽・紀錄','data-tab="home"')+hot('lf',5,8,38,36,'我的生活','data-tab="life"')
  +`</div><p style="font-weight:700;margin:8px 0">${S.over?'這一局結束了。':n?`手機有 ${n} 則訊息要你決定，全部回完才能結束這個月。`:'點房間裡的東西就能過去。都處理好了，按右下角「結束本月」。'}</p>${S.over?'':window.TALK.card(G)+['floor','pact'].filter(todo).map(card).join('')}`}
const todo=k=>T()&&!O()[k]&&!G.S.over&&G.S.m>=({floor:1,pact:2})[k];
const card=k=>`<button class="oftodo" data-of="${k}"><b>${({floor:'店裡有狀況：'+T().floor[0],pact:'一份新合約等你看'})[k]}</b><span>${({floor:'走進現場找原因',pact:T().pact[0]})[k]}・${H[k]} 小時</span></button>`;
const top=(g,tab)=>{G=g;const k=({map:'floor',br:'floor',money:'pact'})[tab];return k&&todo(k)?card(k):''};
const pap=h=>G.showModal(`<div class="pap">${h}</div>`),bk='<button data-close>回到辦公室</button>';
const res=(t,b)=>{G.save();pap(`<h2>${t}</h2><p>${b}</p>${bk}`)};
function pact(){pick=-1;ink=0;const p=T().pact,o=O();o.pc=o.pc||mix([0,1,2,3,4]);const c=[p[1][0],p[1][1],p[2],'本約自簽署日起生效，一式兩份','如有爭議，以臺中地方法院為第一審管轄法院'];
  pap(`<h2>合作契約書</h2><p>甲方：${p[0]}<br>乙方：${G.esc(G.S.co)}</p><p>有一條可能會害慘你。覺得有問題就點它，圈起來。看合約要 ${H.pact} 小時。</p>${o.pc.map((k,i)=>`<button class="cl" data-of="cl" data-i="${i}">第 ${i+1} 條　${c[k]}</button>`).join('')}<p>乙方簽名（用手指或滑鼠簽）</p><canvas id="ofsig"></canvas><p class="err" id="oferr"></p><div class="row"><button data-of="cut">劃掉圈的那條再簽</button><button data-of="sign">照原本簽</button><button data-of="no">不簽</button><button data-close>晚點再看</button></div>`);
  const v=$('#ofsig'),g=v.getContext('2d');v.width=v.clientWidth;v.height=v.clientHeight;g.lineWidth=3;g.lineCap='round';g.strokeStyle='#1f3fa8';let on=0;v.onpointerdown=e=>{on=1;v.setPointerCapture(e.pointerId);g.beginPath();g.moveTo(e.offsetX,e.offsetY)};v.onpointermove=e=>{if(on){g.lineTo(e.offsetX,e.offsetY);g.stroke();ink++}};v.onpointerup=()=>on=0}
function pactEnd(w){const p=T().pact,hit=pick>=0&&O().pc[pick]===2;if(w!=='no'&&ink<5)return $('#oferr').textContent='還沒簽名。';if(w==='cut'&&pick<0)return $('#oferr').textContent='還沒圈出有問題的那一條。';
  if(!G.useH(H.pact))return;O().pact=1;const tr=`<br>有問題的是：「${p[2]}」。${p[3]}`;
  if(w==='cut'&&hit){G.fx('c+25 b+4');G.addLog(`看出${p[0]}合約的陷阱，劃掉再簽。`);return res('你抓到了',`對方笑著說：「很少有人看到這條。」劃掉後順利簽約。${tr}`)}
  if(w==='no'){G.addLog(`沒有簽${p[0]}的合約。`);return res('你沒有簽',`少一筆生意，也沒惹上麻煩。${tr}`)}
  G.fx('c-35 m-3');G.addLog(`簽了${p[0]}的合約，裡面有陷阱。`);res('簽下去才發現',`${w==='cut'?'你劃掉的那條其實沒問題。':''}${tr}`)}
function floor(){const f=T().floor;pap(`<h2>${f[0]}</h2><p>你走進現場（${H.floor} 小時）。真正的原因在哪？</p>${f[1].map((o,i)=>`<button class="stp" data-of="fli" data-i="${i}"><b>${o[0]}</b><br>${o[1]}</button>`).join('')}<button data-close>先回辦公室</button>`)}
function floored(i){if(!G.useH(H.floor))return;const f=T().floor,ok=i===f[2];O().floor=1;G.fx(ok?'c+12 q+8 m+3':'c-10 m-4');G.addLog(`${f[0]}：${ok?'找到原因':'找錯原因'}。`);res(ok?'找到了':'方向錯了',`原因在「${f[1][f[2]][0]}」。${f[3]}`)}
function job(){const o=O(),j=T()&&T().job;if(!j||(o.jobM!==undefined&&G.S.m-o.jobM<3))return pap(`<h2>喝口咖啡</h2><p>你最近才親手做過，先讓員工做。${o.jobM!==undefined?`${G.dateStr(o.jobM+3)}可以再下場。`:''}</p>${bk}`);
  if(!o.js){o.js=mix(j[1]);jn=0;jw=0}pap(`<h2>${j[0]}</h2><p>你捲起袖子自己來（${H.job} 小時）。照正確的順序按。</p>${o.js.map(i=>`<button class="stp ${i<jn?'ok':''}" data-of="st" data-i="${i}" ${i<jn?'disabled':''}>${i<jn?i+1+'. ':''}${j[1][i]}</button>`).join('')}<p class="err" id="oferr"></p>${bk}`)}
function step(i){const j=T().job,o=O();if(i!==jn){jw++;$('#oferr').textContent='順序不對，再想一下。';return}jn++;if(jn<j[1].length)return job();jn--;if(!G.useH(H.job))return;jn=0;o.jobM=G.S.m;delete o.js;const w=jw;jw=0;G.fx(w===0?'q+6 b+3 m+4':w<3?'q+3 m+3':'q-4 m+2');G.addLog(`親手${j[0]}，錯 ${w} 次。`);res(w===0?'一次就做對':w<3?'做完了，有點手忙腳亂':'客人皺了一下眉頭',`${j[2]}<br>老闆自己也會做，員工比較服你。`)}
document.addEventListener('click',e=>{const b=e.target.closest('[data-of]');if(!b||!G||!G.S||G.S.over)return;const i=+b.dataset.i;({phone:()=>G.phone(),pact,floor,job,cl:()=>{pick=pick===i?-1:i;document.querySelectorAll('.pap .cl').forEach((c,k)=>c.classList.toggle('on',k===pick))},cut:()=>pactEnd('cut'),sign:()=>pactEnd('sign'),no:()=>pactEnd('no'),fli:()=>floored(i),st:()=>step(i)})[b.dataset.of]()});
return{view,top,COL}})();
