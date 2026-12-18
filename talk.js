// 「面對面」：加薪、請人離開、一對一、投資人、銀行、主管面試、收購。G 是遊戲傳進來的工具。
window.TALK=(()=>{
let G=null,C=null;
const X=()=>window.HIRE,$=s=>document.querySelector(s),ta=p=>X().ta(p),hh=(p,k)=>X().hh(p,k),pk=(p,k,a)=>X().pk(p,k,a),rnd=Math.random,E=s=>G.esc(s),cl=(x,a,b)=>Math.max(a,Math.min(b,x));
const WHO={
 angel:{id:'iv-lin',n:'林董',age:62,role:'sales',f:0},vc:{id:'iv-shen',n:'遠望合夥人沈若蘭',age:41,role:'fin',f:1},dingfeng:{id:'iv-kao',n:'鼎峰高副總',age:49,role:'sales',f:0},pe:{id:'iv-fang',n:'環宇方總',age:53,role:'fin',f:0},
 bank:{id:'bk-li',n:'銀行李襄理',age:38,role:'fin',f:1},shark:{id:'sk-tsai',n:'阿財哥',age:50,role:'ops',f:0},boss:{id:'df-boss',n:'鼎峰董事長',age:66,role:'sales',f:0}};
const st=document.createElement('style');st.textContent=`
.tkp{background:#fffaf0;color:#2b1d16;padding:14px 16px;margin:0 0 14px;border-radius:3px;transform:rotate(-1deg);box-shadow:0 6px 14px #0006}.tkp h3{margin:0 0 8px;font-size:19px;text-align:center}.tkp div{display:flex;justify-content:space-between;gap:10px;border-bottom:1px solid #d9ccb2;padding:4px 0;font-size:15px}.tkp span{color:#6d5b4e;flex:none}
.tkw{background:#33495a;border-radius:10px;padding:8px 12px;font-size:15px;margin:0 0 12px}`;document.head.append(st);

// ── 場景 ──
const BACK={
 my:w=>`<rect width="620" height="350" fill="${w}"/><rect width="620" height="350" fill="#2b1d16" opacity=".28"/><rect x="30" y="26" width="140" height="120" fill="#f6ead2"/><rect x="40" y="36" width="120" height="100" fill="#9fd4ee"/><path d="M40 136v-36h26V80h24v26h30V60h26v40h14v36z" fill="#4c6b7e"/><path d="M462 96h134v9H462zM462 190h134v9H462z" fill="#5a3420"/><path d="M470 40h18v56h-18z" fill="#f0c35a"/><path d="M490 32h16v64h-16z" fill="#fffaf0"/><path d="M508 46h22v50h-22z" fill="#33495a"/><path d="M476 140h20v50h-20z" fill="#b3402e"/><path d="M498 134h16v56h-16z" fill="#7a8f4a"/><circle cx="566" cy="72" r="22" fill="#fffaf0"/><path d="M564 56h4v18h-4zM564 72h14v4h-14z" fill="#2b1d16"/>`,
 meet:()=>`<rect width="620" height="350" fill="#34485a"/><path d="M0 0h620v30H0z" fill="#263745"/><rect x="26" y="50" width="172" height="112" fill="#fffaf0"/><path d="M42 146V70M42 146h140" stroke="#2b1d16" stroke-width="3"/><path d="M46 138l32-14 28 6 32-34 38-18" fill="none" stroke="#d62b1f" stroke-width="5"/><rect x="430" y="44" width="164" height="130" fill="#cfe4ee"/><path d="M430 174v-50h34V90h30v46h28V74h34v60h38v40z" fill="#8fa9ba"/><path d="M508 44h6v130h-6z" fill="#263745"/>`,
 bank:()=>`<rect width="620" height="350" fill="#dfe6e2"/><path d="M0 0h620v54H0z" fill="#1f5c4d"/><text x="310" y="37" text-anchor="middle" font-size="25" font-weight="800" fill="#fffaf0">企業貸款櫃檯</text><path d="M24 80h104v130H24z" fill="#fffaf0"/><text x="76" y="112" text-anchor="middle" font-size="17" font-weight="700" fill="#1f5c4d">先問清楚</text><text x="76" y="140" text-anchor="middle" font-size="17" font-weight="700" fill="#1f5c4d">再簽名</text><path d="M498 78h96v62h-96z" fill="#2b1d16"/><text x="546" y="120" text-anchor="middle" font-size="31" font-weight="800" fill="#ffb84d">A027</text>`,
 tea:()=>`<rect width="620" height="350" fill="#5b2420"/><path d="M0 0h620v350H0z" fill="#1a0a08" opacity=".3"/><path d="M310 0h4v34h-4z" fill="#1a0a08"/><path d="M270 34h84l18 26H252z" fill="#e0a54a"/><path d="M44 60h118v150H44z" fill="#e6d3a8"/><path d="M62 190q20-70 46-40t38-60" fill="none" stroke="#3f4d3c" stroke-width="8"/><path d="M470 70h110v10H470zM470 140h110v10H470z" fill="#2b1210"/><path d="M484 106h26v34h-26zM530 100h30v40h-30z" fill="#b3402e"/>`,
 df:()=>`<rect width="620" height="350" fill="#1c2430"/><path d="M0 40h620v170H0z" fill="#3d4d68"/><path d="M0 210v-60h50V90h44v70h40V70h50v90h60v-40h46v60h50V84h54v80h40v-50h60v70h46V96h44v54h36v60z" fill="#141a24"/><path d="M150 40h6v170h-6zM460 40h6v170h-6z" fill="#1c2430"/><path d="M62 104h6v8h-6zM76 120h6v8h-6zM150 90h6v8h-6zM164 108h6v8h-6zM372 98h6v8h-6zM388 116h6v8h-6zM532 112h6v8h-6z" fill="#ffd27e"/>`};
function scene(kind,L){const n=L.length,k=[1.16,1.02,.9][n-1],X0=[[194],[66,338],[24,220,416]][n-1],y=[24,52,76][n-1];
 return `<div class="hroom"><svg viewBox="0 0 620 350" role="img" aria-label="你和${L.map(x=>E(x.p.n)).join('、')}面對面">${BACK[kind](G.COL[G.S.ind][1])}${L.map((x,i)=>`<rect x="${X0[i]+14*k}" y="${y+120}" width="${170*k}" height="176" rx="22" fill="#33261f"/>${X().person(x.p,x.m||'',X0[i],y,k)}`).join('')}<path d="M0 288h620v62H0z" fill="#b87a3f"/><path d="M0 288h620v9H0z" fill="#efbd83"/>${kind==='tea'?'<ellipse cx="310" cy="322" rx="64" ry="15" fill="#6b3d1e"/><path d="M286 300h36l-4 20h-28z" fill="#b3402e"/><path d="M336 308h16l-2 12h-12zM264 308h16l-2 12h-12z" fill="#fffaf0"/>':'<path d="M250 340l14-34h92l10 34z" fill="#fffaf0"/><path d="M274 316h62M270 326h76" stroke="#8d8071" stroke-width="3"/>'}</svg></div>`}
const say=(a,act,nm)=>`<div class="hsay" aria-live="polite">${nm?`<b>${E(nm)}</b>`:''}${E(a||'')}${act?`<i>（${E(act)}）</i>`:''}</div>`;
const her=(p,h)=>ta(p)==='她'?h.replace(/(?<!其)他(?!們)/g,'她'):h;
const you=t=>t?`<p class="hyou">你：${E(t)}</p>`:'<div style="height:16px"></div>';
const ch=(k,t,sub,o={})=>`<button class="choice ${o.p?'p':''}" data-tk="${k}" ${o.i!==undefined?`data-i="${o.i}"`:''} ${o.dis?'disabled':''}>${E(t)}${sub?`<small>${E(sub)}</small>`:''}</button>`;
const bye=(t='先這樣')=>`<button data-close>${t}</button>`;
// 給其他畫面用的上半部
const head=(g,kind,p,m,a,act,y)=>{G=g;return scene(kind,[{p,m}])+you(y)+(a||act?say(a,act):'')};
const inv=(g,k)=>{G=g;return WHO[k]};
const dq=(t,h)=>{const e=C&&C.e;return e&&e.riv&&G.S.pvp?String(t||'').replace(/鼎峰/g,h?E(G.S.pvp.rc):G.S.pvp.rc):t};
function show(kind,p,m,y,a,act,body){y=dq(y);a=dq(a);act=dq(act);body=dq(body,1);C&&(C.p=p);G.showModal(head(G,kind,p,m,a,act,y)+(kind==='my'?her(p,body):body))}

// ── 一對一 ──
const TOP=[['work','工作最近還順利嗎？'],['home','家裡都還好嗎？'],['mate','同事之間最近怎麼樣？'],['out','有別家公司在找你嗎？'],['praise','你上個月做得很好，我有看到。'],['future','你之後想往哪裡走？'],['mole','你是不是在幫鼎峰做事？']];
function talk(g,e){G=g;const S=G.S;if(S.talked[e.id]===S.m||!G.useH(1))return;S.talked[e.id]=S.m;e.kl=true;e.talks++;e.loy=cl(e.loy+3+(S.me.learn&&S.me.learn.mgmt?3:0),0,100);S.morale=cl(S.morale+1,0,100);
 C={k:'talk',e,left:3,used:[]};G.save();tRoom('',e.loy<40?'「老闆，你找我？」':'「老闆，坐這裡嗎？」',e.loy<40?`${ta(e)}只坐了椅子的前半邊。`:`${ta(e)}拉開椅子坐下。`,e.loy<40?'away':'smile')}
function tRoom(y,a,act,m){const{e,left,used}=C;show('my',e,m,y,a,act,left>0?`<p style="margin:0 0 6px"><b>還能聊 ${left} 件事</b></p>${TOP.filter(t=>!used.includes(t[0])).map(t=>ch('top','「'+t[1]+'」',t[0]==='mole'?'沒有證據就問，冤枉人會很傷':'',{i:t[0]})).join('')}${bye('今天先聊到這')}`:`<p class="mut">聊得差不多了。重點已經記在${ta(e)}的個人檔案。</p>${bye('謝謝你，去忙吧')}`)}
function top(k){const{e}=C,S=G.S,T=ta(e),lo=e.hon<=4;if(C.used.includes(k)||C.left<1)return;C.used.push(k);C.left--;let a,act='',m='talk',d=1;
 const dodge=e.bribed&&rnd()<.6;
 if(k==='work'){a='「'+G.workSay(e)+'」'}
 if(k==='home'){if(e.secret==='debt'&&!e.secretDone){a='「我爸欠了一筆錢，債主最近一直打來。」';act=`${T}說完就低下頭。`;m='down';S.sched.push({m:S.m+1,ev:'debtHelp',id:e.id});e.secretDone=1;d=6}else if(e.secret==='med'&&!e.secretDone){a='「我媽的病又惡化了，醫藥費……我在想辦法。」';act=`${T}的眼睛有點紅。`;m='down';S.sched.push({m:S.m+1,ev:'medHelp',id:e.id});e.secretDone=1;d=6}else if(dodge){a='「家裡？都很好啊。」';act=`${T}手上多了一支新手錶，發現你在看，就把袖子拉下來。`;m='away'}else{a=pk(e,'h'+S.m,['「都好，只是最近比較少回家吃飯。」','「我媽問我什麼時候要休假，哈哈。」','「房租又漲了，不過還過得去。」','「還不錯，謝謝你問。」']);m='smile';d=3}}
 if(k==='mate'){const mole=S.staff.find(x=>x.bribed&&!x.exposed&&x!==e),oth=S.staff.filter(x=>x!==e);if(!oth.length)a='「現在就我一個人啊，老闆。」';else if(lo&&rnd()<.5){const o=oth[Math.floor(rnd()*oth.length)];a=`「我是不想講啦，可是 ${o.n} 很有問題，你要小心。」`;act=`${T}講得很起勁，但問${T}看到什麼，又說不出來。`;m='proud'}else if(mole&&e.loy>=45&&rnd()<.65){a=`「${mole.n} 最近常常最後一個走，電腦開著，我一靠近${ta(mole)}就關掉畫面。我不知道是不是我想太多。」`;act=`${T}壓低了聲音。`;m='nerv'}else{const o=oth.slice().sort((x,y)=>x.loy-y.loy)[0];a=o.loy<45?`「${o.n} 最近話變很少，你有空可以找${ta(o)}聊聊。」`:'「大家都還不錯，中午會一起訂便當。」'}}
 if(k==='out'){if(e.bribed){a='「沒有啊，怎麼可能。」';act=`${T}的手機剛好亮了，${T}馬上把它翻過來蓋著。`;m='nerv'}else if(e.loy<45){a=lo?'「沒有沒有，我最喜歡這裡了。」':'「老實講，有。有一間問了兩次，我還沒回。」';act=lo?`${T}笑得有點用力。`:'';m=lo?'away':'';d=lo?0:4}else{a='「有人問過，我說我在這裡做得好好的。」';m='smile'}}
 if(k==='praise'){if(G.effSk(e)>=6){a='「真的喔？我以為沒有人注意到。」';act=`${T}坐直了一點。`;m='smile';d=7}else{a='「呃……可是我上個月一直出錯耶。」';act=`${T}有點尷尬。沒做好的事被誇，聽起來不太真。`;m='nerv';d=0}}
 if(k==='future'){if(e.amb>=7){a='「我想管一個團隊，或是以後自己開一間。」';act=`${T}看著你，等你的反應。`;m='proud'}else if(e.amb>=4){a='「想當小主管看看，但我還有很多要學。」';m='smile'}else{a='「這樣就很好了，我喜歡固定的生活。」';m='smile'}d=3}
 if(k==='mole'){if(e.bribed&&(e.exposed||rnd()<.35+(e.loy>50?.2:0))){G.note(e,'一對一：承認有幫鼎峰做事');G.save();return confess(e)}if(e.bribed){a='「什麼？誰跟你說的？你有證據嗎？」';act=`${T}沒有否認，先問你有沒有證據。`;m='nerv';d=-4}else{a='「你是認真的嗎？我每天最早到、最晚走，你這樣問我？」';act=`${T}站了起來，又慢慢坐下。`;m='mad';d=-18}}
 e.loy=cl(e.loy+d,0,100);G.note(e,`一對一，你問「${TOP.find(t=>t[0]===k)[1]}」：${a}${act}`);G.save();tRoom(TOP.find(t=>t[0]===k)[1],a,act,m)}
function confess(e){const T=ta(e);C={k:'conf',e};show('my',e,'down','你是不是在幫鼎峰做事？',e.desperate||e.secret?'「……對。我家裡真的需要錢，他們說只是看看班表。對不起。」':'「……他們每個月給我兩萬，我想說只是幾張表，沒有那麼嚴重。」',`${T}不敢看你。`,
 ch('cf','給一次機會，幫他度過難關','花 10 萬。願意原諒的人，會變得很忠誠',{i:'help',dis:G.S.cash<1e5})+ch('cf','請他反過來給鼎峰假消息','鼎峰會被騙，但他可能做不好被發現',{i:'spy'})+ch('cf','請他今天就離開','',{i:'out'}))}
function conf(i){const{e}=C,S=G.S,T=ta(e);let a,act,m;
 if(i==='out'){G.fireOut(e,2,false);G.addLog(dq(`${e.n} 承認幫鼎峰做事，你請${T}離開了。`));G.save();return show('my',e,'down','東西收一收，今天就到這裡。','「我知道了。」',`${T}把識別證放在桌上。其他人知道界線在哪裡了。`,bye('關上門'))}
 if(i==='help'){S.cash-=1e5;e.bribed=0;e.exposed=0;e.safe=1;e.loy=cl(e.loy+35,0,100);a='「你還願意相信我……我不會再讓你失望。」';act=`${T}當場把對方的號碼封鎖了。`;m='smile';G.addLog(dq(`原諒了 ${e.n}，${T}不再幫鼎峰做事。`))}
 else if(rnd()<.45+e.sk*.03){e.bribed=0;e.exposed=0;e.safe=1;e.loy=cl(e.loy+10,0,100);S.comp.brand=cl(S.comp.brand-6,0,100);S.comp.qual=cl(S.comp.qual-4,0,100);a='「他們信了。照我給的假資料，把錢花在錯的地方。」';act='兩個禮拜後，鼎峰推了一個沒有人要買的方案。';m='proud';if(e.riv&&S.pvp)S.pvp.ac.push({k:'fake'});G.addLog(dq(`${e.n} 給了鼎峰假消息，鼎峰做錯決定。`))}
 else{e.bribed=0;e.exposed=0;S.comp.agg=cl(S.comp.agg+12,0,100);G.quit(e);a='「他們發現了……我沒辦法再待在這裡。」';act='鼎峰很生氣，對你的敵意變高了。';m='nerv'}
 G.save();show('my',e,m,i==='help'?'我知道你有難處，先把事情處理好。':'那你就照我說的，把這份資料給他們。',a,act,bye())}

// ── 調整薪水 ──
function sal(g,e){G=g;C={k:'sal',e};const top=Math.round(Math.max(e.sal,e.exp)*2/1000)*1000;
 show('my',e,'','',`「老闆找我，是要談薪水嗎？」`,`現在月薪 ${G.fm(e.sal)}，外面行情大約 ${G.fm(e.exp)}。`,`<label for="tkS">你打算給他：<b id="tkSV">${G.fm(e.sal)}</b></label><input type="range" id="tkS" min="${Math.round(e.sal*.6/1000)*1000}" max="${top}" step="1000" value="${e.sal}"><p id="tkSP" style="font-size:15px;min-height:48px">${G.salPreview(e,e.sal)}</p><div id="tkSB"></div>${bye('先不談了')}`);salB()}
function salB(){const e=C.e,v=+$('#tkS').value,r=v/e.sal;$('#tkSV').textContent=G.fm(v);$('#tkSP').innerHTML=her(e,G.salPreview(e,v));
 const s=$('.hroom');s.outerHTML=scene('my',[{p:e,m:r>1.15?'smile':r>1?'talk':r<.85?'mad':r<1?'nerv':''}]);
 $('#tkSB').innerHTML=her(e,r===1?'':r>1?'<p style="margin:0"><b>你怎麼跟他說？</b></p>'+ch('sd','「這三個月你做的事，我一件一件都有看到。」','說得出具體的事，比錢更有用',{i:'why'})+ch('sd','「公司調薪，你這個月開始生效。」','簡單說完',{i:'flat'})+ch('sd','「加你薪水，以後假日也要來。」','他會多做，但心裡不舒服',{i:'more'}):'<p style="margin:0"><b>你怎麼跟他說？</b></p>'+ch('sd','「公司撐得很辛苦，我先砍自己的薪水，再來拜託你。」',G.S.me.sal>0?`你自己的月薪 ${G.fm(G.S.me.sal)} 也會少三成`:'你現在沒領薪水，他看在眼裡',{i:'me'})+ch('sd','「先撐三個月，之後調回來。」','到時候沒有調回來，他會很失望',{i:'prom'})+ch('sd','「下個月開始就是這個數字。」','直接通知',{i:'cold'}))}
function sd(i){const e=C.e,S=G.S,v=+$('#tkS').value,old=e.sal,r=v/old,q=v/e.exp,T=ta(e);let a,act='',m;if(v===old)return;
 if(r>1){const lo=G.effSk(e)<5;e.sal=v;e.loy=cl(e.loy+Math.min(25,(r-1)*80)+(i==='why'?(lo?0:6):i==='more'?-10:0),0,100);S.morale=cl(S.morale+(i==='more'?-1:1),0,100);if(i==='more'&&!e.more&&e.sk<10){e.more=1;e.sk++}
  a=i==='why'?(lo?'「呃，謝謝，不過那件事其實是別人做的。」':'「原來你都知道……謝謝老闆，我會繼續拚。」'):i==='flat'?'「好，謝謝老闆。」':'「喔……好。那我先跟家裡說一聲。」';m=i==='more'?'down':'smile';G.note(e,`薪水從 ${G.fm(old)} 調到 ${G.fm(v)}`);G.addLog(`幫 ${e.n} 加薪到 ${G.fm(v)}。`)}
 else{const k=i==='me'?.45:i==='prom'?.6:1;let risk=q<.8?Math.min(.95,((.8-q)*3+(e.loy<40?.3:0))*(e.eq?.5:1)*k):0;if(i==='me')S.me.sal=Math.round(S.me.sal*.7);e.loy=cl(e.loy-(1-r)*150*k,0,100);S.morale=cl(S.morale-(1-r)*40*k,0,100);
  if(rnd()<risk){G.quit(e);S.morale=cl(S.morale-4,0,100);G.save();return show('my',e,'mad','','「這個薪水我沒辦法生活。我做到今天。」',`${T}把椅子靠好，走了。`,bye('看著門關上'))}
  e.sal=v;if(i==='prom')e.prom={m:S.m+3,sal:old};a=i==='me'?'「你自己也砍喔……好，我陪你撐。」':i==='prom'?'「三個月，我記住了。」':'「……知道了。」';act=i==='cold'?`${T}沒有看你，直接走出去。`:'';m=i==='me'?'':i==='prom'?'':'down';G.note(e,`薪水從 ${G.fm(old)} 被減到 ${G.fm(v)}${i==='prom'?'，答應三個月後調回':''}`);G.addLog(`把 ${e.n} 的薪水減到 ${G.fm(v)}。`)}
 G.save();show('my',e,m,'',a,act,bye('好，去忙吧'))}

// ── 請人離開 ──
function fire(g,e){G=g;C={k:'fire',e};show('my',e,'nerv','','「關門說喔……是什麼事？」',`${ta(e)}看了一眼你桌上的文件。`,`<p style="margin:0"><b>你要怎麼開口？</b></p>`+(e.exposed?ch('fr','「稽核查到這個，你自己看。」','把證據放到桌上',{i:'ev'}):'')+ch('fr','「你的表現跟不上，我們談過幾次了。」','他真的做不好，這句話才站得住',{i:'bad'})+ch('fr','「公司現在養不起這麼多人，這不是你的錯。」','',{i:'money'})+ch('fr','「我覺得你不適合這裡。」','',{i:'fit'})+bye('算了，沒事'))}
function fr(i){const{e}=C,S=G.S,T=ta(e),sk=G.effSk(e);if(i==='ev'){if(e.bribed)return confess(e)}C.r=i;let a,act='',m;
 if(i==='ev'){a='「這個不是我，是有人用我的帳號。」';act=`${T}的臉都白了。`;m='nerv';C.bad=1}
 if(i==='bad'){if(sk>=6){a='「表現跟不上？上個月是誰幫你補那麼多班的？」';act='這句話站不住，門外的人好像也聽到了。';m='mad';C.bad=1}else{a='「我知道我做得不好……可以再給我一點時間嗎？」';m='down'}}
 if(i==='money'){if(G.runway()>6){a='「養不起？可是公司不是才剛賺錢嗎？」';act=`${T}看過月報，你的理由兜不起來。`;m='mad';C.bad=1}else{a='「我大概有猜到。大家都在講公司快沒錢了。」';m='down'}}
 if(i==='fit'){a='「哪裡不適合？你可以講清楚一點嗎？」';act=`${T}等你說下去。`;m=e.loy<50?'mad':'down'}
 show('my',e,m,({ev:'稽核查到這個，你自己看。',bad:'你的表現跟不上，我們談過幾次了。',money:'公司現在養不起這麼多人，這不是你的錯。',fit:'我覺得你不適合這裡。'})[i],a,act,`<p style="margin:0"><b>接下來呢？</b></p>`+ch('fd',`給兩個月資遣費（${G.fm(e.sal*2)}），幫他寫推薦信`,'其他人會覺得你有情有義',{i:'nice'})+ch('fd',`給一個月（${G.fm(e.sal)}）`,'',{i:'one'})+ch('fd','一毛都不給，請他收東西','他可能去申訴，還會到處說',{i:'cold'})+ch('fd','再給他兩個月，說清楚要改什麼',e.prob?'已經給過一次機會了':'他可能真的會變好',{i:'chance',dis:!!e.prob}))}
function fd(i){const{e,bad}=C,S=G.S,T=ta(e);let a,act='',m='down';
 if(i==='chance'){e.prob=S.m+2;e.loy=cl(e.loy+4,0,100);G.note(e,'給了兩個月改善期');G.addLog(`給 ${e.n} 兩個月的時間改善。`);G.save();return show('my',e,'smile','給你兩個月，要改的三件事我寫在這裡。','「謝謝，我會做到。」',`兩個月後，你會看到${T}有沒有改變。`,bye('好，去忙吧'))}
 if(i==='nice'){S.cash-=e.sal*2;G.fireOut(e,bad?5:2,!bad&&e.loy>30);a=bad?'「錢我收下，但剛剛那句話，我不會忘。」':'「謝謝你當面跟我說。有機會再一起做事。」';m=bad?'mad':'smile'}
 if(i==='one'){S.cash-=e.sal;G.fireOut(e,bad?9:5,false);a='「好，我明天來收東西。」'}
 if(i==='cold'){G.fireOut(e,12+(bad?4:0),false);m='mad';if(!e.bribed&&rnd()<.4){const c=Math.round(e.sal*3);S.cash-=c;S.brand=cl(S.brand-3,0,100);a='「那我們勞工局見。」';act=`後來調解，公司還是付了 ${G.fm(c)}，網路上也有人在傳。`;G.addLog(`${e.n} 去勞工局申訴，公司付了 ${G.fm(c)}。`)}else{a='「我就知道你是這種人。」';act='門被用力關上，外面突然很安靜。'}}
 G.addLog(`當面請 ${e.n} 離開了。${e.bribed?'後來發現'+T+'本來就在幫鼎峰做事。':''}`);G.save();show('my',e,m,({nice:'這是兩個月的薪水，還有我寫的推薦信。',one:'公司會多給你一個月。',cold:'東西收一收，今天就到這裡。'})[i],a,act,bye('關上門'))}

// ── 拿著別家的錄取通知來找你 ──
const CO=['宏昇實業','晨光國際','大禾企業','鼎峰集團','永嘉集團'];
function month(g){G=g;const S=G.S;
 for(const e of S.staff.slice()){if(e.prom&&e.prom.m<=S.m){if(e.sal<e.prom.sal){e.loy=cl(e.loy-22,0,100);G.note(e,'說好調回薪水，沒有做到');G.addLog(`你答應 ${e.n} 三個月後調回薪水，但沒有做到，${ta(e)}很失望。`)}delete e.prom}
  if(e.prob&&e.prob>0&&e.prob<=S.m){const ok=rnd()<(e.want==='成長'?.7:.5);if(ok){e.sk=Math.min(10,e.sk+2);G.addLog(`${e.n} 這兩個月真的變好了，能力變成 ${e.sk}。`)}else G.addLog(`兩個月到了，${e.n} 還是老樣子。`);e.prob=-1}}
 const v=S.visit;if(v){S.visit=null;const e=S.staff.find(x=>x.id===v.id);if(e){e.loy=cl(e.loy-12,0,100);if(v.real&&rnd()<.55){G.quit(e);G.addLog(`${e.n} 等不到你跟${ta(e)}談，去了${v.co}。`)}else G.addLog(`${e.n} 想找你談薪水，你一直沒空，${ta(e)}有點失望。`)}}
 if(S.over||S.m<2||S.m-(S.visM==null?-9:S.visM)<2||rnd()>.5)return;
 const c=S.staff.filter(e=>G.effSk(e)>=4&&!e.bribed&&S.m-e.since>=1&&S.m-(e.visM==null?-99:e.visM)>=8).map(e=>({e,w:(e.loy<55?2:.6)+(e.sal<e.exp?1.5:0)+(e.want==='高薪'?1.5:0)+e.amb*.1})).sort((a,b)=>b.w*rnd()-a.w*rnd());if(!c.length)return;
 const e=c[0].e,real=e.hon>=7||rnd()<(e.hon<=4?.25:.55)+(e.sk>=7?.15:0),df=real&&S.comp.agg>20&&rnd()<.5,co=df?'鼎峰集團':CO[Math.floor(rnd()*(real?3:5))];
 S.visM=S.m;e.visM=S.m;S.visit={id:e.id,real,co,amt:Math.round(Math.max(e.sal,e.exp)*(real?(df?1.3+rnd()*.15:1.1+rnd()*.15):1.2+rnd()*.35)/1000)*1000,miss:real?(rnd()<.2?0:-1):Math.floor(rnd()*3),left:3,log:[]}}
const VQ=[['day','哪一天去報到？'],['job','你過去是做什麼？'],['boss','誰面試你的？'],['call','我打電話去恭喜他們，可以嗎？'],['stay','如果薪水一樣，你想留在哪裡？']];
function visit(){const v=G.S.visit,e=v&&G.S.staff.find(x=>x.id===v.id);if(!e){G.S.visit=null;return G.close()}C={k:'visit',e,v};vRoom(v.seen?'':'進來坐。',v.seen?'「你想好了嗎？」':`「老闆，我不想瞞你。${v.co}找我去，薪水是 ${G.fm(v.amt)}。」`,v.seen?'':`${ta(e)}把一張紙放到你桌上。`,'');v.seen=1;G.save()}
function vRoom(y,a,act,m){const{e,v}=C,T=ta(e),next=(G.S.m+1)%12+1,row=(k,t)=>`<div><span>${k}</span><b>${t}</b></div>`,half=Math.round((e.sal+v.amt)/2000)*1000;
 show('my',e,m,y,a,act,`<div class="tkp"><h3>${E(v.co)}　錄取通知</h3>${row('姓名',E(e.n))}${row('月薪',G.fm(v.amt))}${row('職位',v.miss===1?'另議':({ops:'資深專員',sales:'業務主任',fin:'財務專員',eng:'資深工程師'})[e.role])}${row('報到日',v.miss===0?'（沒有寫）':`${next} 月 1 日`)}${row('聯絡人',v.miss===2?'（沒有寫）':'人資部 '+['周','許','林'][hh(e,'c')%3]+'小姐')}</div><p class="mut" style="font-size:14px;margin:0 0 8px">${T}現在月薪 ${G.fm(e.sal)}，能力 ${G.effSk(e)}，外面行情約 ${G.fm(e.exp)}。是真的要走，還是在試你？</p>
 ${v.left>0?`<p style="margin:0"><b>還能問 ${v.left} 題</b></p>${VQ.filter(q=>!v.log.includes(q[0])).map(q=>ch('vq','「'+q[1]+'」','',{i:q[0]})).join('')}`:''}<p style="margin:14px 0 0"><b>或是直接決定：</b></p>
 ${ch('vd',`給他一樣的 ${G.fm(v.amt)}`,`每月多付 ${G.fm(v.amt-e.sal)}`,{i:'full'})}${ch('vd',`加到 ${G.fm(half)}，各退一步`,`每月多付 ${G.fm(half-e.sal)}`,{i:'half'})}${ch('vd','不加錢，給他 2% 股份','在乎股份的人會很心動',{i:'eq',dis:G.founderP()<4})}${ch('vd',e.want==='成長'?'不加錢，讓他帶一個新案子':e.want==='穩定'?'不加錢，答應他班表固定、準時發薪':'不加錢，跟他聊公司的未來','要看他在乎什麼，也要看交情',{i:'soft'})}${ch('vd','「那恭喜你，什麼時候交接？」','如果他在嚇你，這句話會讓他愣住',{i:'go'})}${bye('我想一下')}`)}
function vq(k){const{e,v}=C,T=ta(e),r=v.real;if(v.left<1||v.log.includes(k))return;v.left--;v.log.push(k);const shy=hh(e,'ne')%10<3;let a,act='',m='talk';
 if(k==='day'){a=r?'「下下個月一號，我跟他們說要留時間交接。」':'「呃……還在談，應該很快。」';act=r?(shy?`${T}講得很小聲，但日期很確定。`:''):`${T}低頭看了一下那張紙。`;m=r?(shy?'nerv':''):'away'}
 if(k==='job'){a=r?`「做差不多的事，但要帶兩個人，所以我有點怕。」`:'「就……差不多的工作啊，反正薪水比較高。」';m=r?'':'proud'}
 if(k==='boss'){a=r?'「他們部門的主管，還帶我看了辦公室。下午三點，談了快一個小時。」':'「就一個主管，姓什麼我忘了。」';act=r?'':`${T}抓了抓脖子。`;m=r?'':'nerv'}
 if(k==='call'){a=r?'「可以啊，電話在紙上。不過他們應該會覺得有點怪。」':'「欸，不要啦！這樣……這樣我很尷尬。」';act=r?`${T}把紙轉過來給你看。`:`${T}伸手想把紙拿回去。`;m=r?'smile':'nerv'}
 if(k==='stay'){a=e.loy>=55?'「這裡。我不想重新認識一群人。」':({高薪:'「如果一樣的話……我可能還是會過去，那邊比較大間。」',股份:'「要看這間公司以後有沒有我的一份。」',成長:'「看哪裡能學到東西。」',穩定:'「哪裡不會突然倒，我就去哪裡。」'})[e.want];m=e.loy>=55?'smile':''}
 G.note(e,`談錄取通知，你問「${VQ.find(q=>q[0]===k)[1]}」：${a}`);G.save();vRoom(VQ.find(q=>q[0]===k)[1],a,act,m)}
function vd(i){const{e,v}=C,S=G.S,T=ta(e),r=v.real,old=e.sal;S.visit=null;let a,act='',m='smile',stay=true,y;
 const others=()=>S.staff.forEach(x=>{if(x!==e)x.loy=cl(x.loy-2,0,100)});
 if(i==='full'){y='我給你一樣的。留下來。';e.sal=v.amt;e.loy=cl(e.loy+12,0,100);others();a='「謝謝老闆，我馬上回絕他們。」';act=r?'其他人聽到風聲，也開始算自己的薪水。':`${T}走出去的時候，偷偷鬆了一大口氣。那張通知是假的。`}
 if(i==='half'){y='我沒辦法給到一樣，但我可以加到一半。';const p=r?.35+e.loy/140+(e.want==='高薪'?-.2:0):1;if(rnd()<p){e.sal=Math.round((old+v.amt)/2000)*1000;e.loy=cl(e.loy+6,0,100);a='「好，我留下來。」';act=r?'':`${T}答應得很快，快得有點奇怪。`}else stay=false}
 if(i==='eq'){y='我不加薪水，但我想讓你變成股東。';if(!r||e.want==='股份'||rnd()<.3+e.loy/200){G.giveFromFounder(e.n,2);e.eq=(e.eq||0)+2;e.loy=cl(e.loy+(e.want==='股份'?25:10),0,100);a=e.want==='股份'?'「你是說……我也是老闆之一？好，我不走了。」':'「股份我不太懂，不過我知道你是認真的。」'}else stay=false}
 if(i==='soft'){y=e.want==='成長'?'下一個新案子，我想交給你帶。':e.want==='穩定'?'班表我每個月固定好，薪水五號一定進去。':'我想跟你說，這間公司三年後會變成什麼樣子。';const p=r?(e.want==='高薪'?.1:.3)+e.loy/160:1;if(rnd()<p){e.loy=cl(e.loy+8,0,100);a=r?'「其實我要的不是錢，是想知道你有沒有看到我。」':'「好啦，那我再做看看。」'}else{stay=false}}
 if(i==='go'){y='那恭喜你，什麼時候交接？';if(r){if(rnd()<e.loy/170){e.loy=cl(e.loy-15,0,100);a='「……你真的不留我？」';act=`${T}沉默很久，最後還是沒有走，但心裡有疙瘩。`;m='down'}else stay=false}else{e.loy=cl(e.loy-10,0,100);a='「啊？等、等一下，其實我也還沒決定……」';act=`你猜對了，${T}只是在試你。${T}把那張紙摺起來，塞回口袋。`;m='nerv'}}
 if(!stay){G.quit(e);if(v.co==='鼎峰集團')S.comp.qual=cl(S.comp.qual+2,0,100);a='「謝謝你，但是我還是想去試試看。」';act=`${T}是真的要走。${v.co==='鼎峰集團'?'鼎峰又多了一個好手。':''}`;m='down'}
 else G.note(e,`拿${v.co}的錄取通知來談，最後留下`);
 G.addLog(`${e.n} 拿${v.co}的錄取通知來談：${stay?'留下了':'離開了'}。`);G.save();show('my',e,m,y,a,act,bye(stay?'好，去忙吧':'祝你順利'))}

// ── 投資人和銀行：先考你自己的數字 ──
const fin=()=>G.S.staff.some(e=>e.role==='fin'&&G.effSk(e)>=7);
function numQ(k){const S=G.S,o=(v,f,hi,lo)=>{const a=[['ok',f(v)],['hi',f(v*hi)],['lo',f(v*lo)]];return new Set(a.map(x=>x[1])).size<3?null:a};
 if(k==='rev')return S.hist.length&&G.lastRev()>0&&{q:'你們上個月營收多少？',o:o(G.lastRev(),G.fm,1.6,.65)};
 if(k==='burn')return{q:'你們一個月固定要花多少錢？',o:o(G.fixedCost(),G.fm,.55,1.5)};
 if(k==='share')return S.hist.length&&{q:'你們現在市佔多少？',o:o(S.share,G.pc,1.8,.55)};
 if(k==='gm'){const g=G.margin();return g>0&&g<.55&&{q:'每做一筆生意，毛利是幾趴？',o:o(g,G.pc,1.5,.6)}}}
const JQ={
 angel:['林董喝了口茶：「你最近有沒有做錯什麼決定？」',[['有，我太晚請人，害大家累垮，現在改了。','ok','「會認錯的人，我比較敢投。」'],['目前為止都很順利。','hi','「喔，都沒有錯？那你可能還沒發現。」'],['有，可是是員工的問題。','lo','「嗯……」他把茶杯放下。']]],
 vc:['「這筆錢進來，你第一件事做什麼？」',[['先把一間店的模式做穩，再照同樣的方法開下一間。','ok','「可以複製，這就是我要聽的。」'],['全部拿去打折，先把客人搶過來。','hi','「那錢燒完，客人也走了。」'],['先換大一點的辦公室。','lo','她把筆蓋起來了。']]],
 dingfeng:['「加入我們，你就不用這麼辛苦了。你最擔心什麼？」',[['我想先看第 23 條，增資要我同意才行。','ok','他笑容停了一秒：「你看得很仔細。」'],['沒有，我很相信你們。','hi','「太好了！」他笑得特別開心。'],['我怕你們把我吃掉。','lo','「哈哈，怎麼會呢。」']]],
 pe:['「五年後，我們要怎麼把錢拿回來？」',[['公司穩定賺錢，到時候上市，或由我買回你們的股份。','ok','「有想過退場，很好。」'],['公司會一直漲，你們不用賣。','hi','「基金有期限，我們一定要賣。」'],['這個我還沒想過。','lo','他在紙上寫了幾個字。']]],
 bank:['「這筆錢借了，你要用在哪裡？」',[['買設備和多請人，每月多賺的錢，夠付利息和本金。','ok','「還款來源清楚，這樣我好寫報告。」'],['先借起來放著，以後再說。','hi','「這樣審核不會過喔。」'],['拿去還另外一筆債。','lo','她在「風險」那格打了勾。']]]};
const mixd=a=>a.map(x=>[rnd(),x]).sort((x,y)=>x[0]-y[0]).map(x=>x[1]);
function quiz(g,k,done){G=g;const nq=mixd(['rev','burn','share','gm']).map(numQ).filter(x=>x&&x.o).slice(0,k==='bank'?1:2).map(x=>({q:'「'+x.q+'」',o:mixd(x.o),num:1})),j=JQ[k];
 C={k:'quiz',w:k,qs:[...nq,{q:j[0],o:mixd(j[1].map(x=>[x[1],x[0],x[2]]))}],i:0,mul:1,pat:3,done,last:''};qz()}
const room=k=>k==='bank'?'bank':k==='shark'?'tea':k==='dingfeng'?'df':'meet';
function qz(){const q=C.qs[C.i],p=WHO[C.w],f=fin()&&q.num;show(room(C.w),p,C.m||'','',C.last||'',C.last?'':`${p.n}翻開你的資料。`,`<div class="hsay">${E(q.q)}</div>${f?`<p class="tkw">你的財務小聲說：「是 <b>${E(q.o.find(o=>o[0]==='ok')[1])}</b>。」</p>`:''}${q.o.map((o,i)=>ch('qa',o[1],'',{i})).join('')}${q.num&&!f?'<p class="mut" style="font-size:14px">數字在「總覽」和上個月的月報。帶一個懂財務的人來，他會提醒你。</p>':''}`)}
function qa(i){const q=C.qs[C.i],o=q.o[i],k=C.w,strict=k!=='angel'&&k!=='dingfeng';if(!o)return;
 if(o[0]==='ok'){C.mul*=1.07;C.m='smile';C.last=o[2]||'「嗯，跟我查到的一樣。」'}
 else if(o[0]==='hi'){if(q.num&&!strict&&rnd()<.5){C.mul*=1.1;C.m='smile';C.last='「喔？比我想的還好。」'}else{C.mul*=.88;if(q.num)C.pat--;C.m='mad';C.last=o[2]||'「跟報表上寫的不一樣。你是記錯，還是想騙我？」'}}
 else{C.mul*=.93;C.m='away';C.last=o[2]||'「老闆連自己的數字都不清楚嗎？」'}
 C.i++;C.i<C.qs.length?qz():C.done(C.mul,C.pat,C.last,C.m)}
// 銀行
function bank(g,lim){G=g;const S=G.S,go=()=>{const b=S.bk,L=Math.max(1e4,Math.floor(lim*b.k/1e4)*1e4);C={k:'bk',L};show('bank',WHO.bank,b.m,'',b.s,'',`<p>可以借到 <b>${G.fm(L)}</b>，月息 <b>${(b.r*100).toFixed(2)}%</b>，分 12 個月還本金。</p><label for="tkL">借多少：<b id="tkLV"></b></label><input type="range" id="tkL" min="10000" max="${L}" step="10000" value="${L}"><p class="mut" style="font-size:14px">公司每月固定支出 ${G.fm(G.fixedCost())}。先想好每個月還得出來嗎。</p><button class="p" data-tk="bk">在這裡簽名</button> ${bye('我再想想')}`);lv()};
 if(S.bk&&S.bk.mo===S.m)return go();quiz(g,'bank',(mul,pat,s,m)=>{S.bk={mo:S.m,k:mul>=1.1?1.15:mul>=1?1:.7,r:mul>=1.1?.003:mul>=1?.004:.0055,s:mul>=1.1?'「資料很清楚，我幫你爭取到比較好的利率。」':mul>=1?'「可以，照一般的條件。」':'「這樣我只能幫你報少一點，利率也會高一點。」',m};G.save();go()})}
function lv(){const v=+$('#tkL').value;$('#tkLV').textContent=`${G.fm(v)}，第一個月還 ${G.fm(v/12+v*G.S.bk.r)}`}
function bkDo(){const v=Math.min(+$('#tkL').value,C.L);G.S.cash+=v;G.S.debts.push({n:'銀行貸款',amt:v,rate:G.S.bk.r,pay:Math.ceil(v/12),bank:1});G.addLog(`向銀行借了 ${G.fm(v)}，每月還 ${G.fm(v/12)} 加利息。`);G.close()}
function shark(g){G=g;C={k:'sk'};show('tea',WHO.shark,'smile','','「五百萬，現在就可以拿走。都自己人，不用看什麼財報。」','他幫你倒了一杯茶，旁邊還站著兩個人。',`<div class="tkp"><h3>借據</h3><div><span>借款</span><b>${G.fm(5e6)}</b></div><div><span>還款日</span><b>${G.dateStr(G.S.m+6)}，一次還清</b></div><div><span>還不出來</span><b>他會來拿你的股份</b></div></div>${ch('sk','蓋手印，把錢拿走','6 個月後要有 500 萬現金')}${bye('喝完茶，離開')}`)}

// ── 高階主管：三個人答同一題 ──
const EXQ={
 hr:[['店裡一個月走了三個人，你先做什麼？',['我會一個一個問他們為什麼走，再看是不是同一個店長、同一個班。','先補人，然後看看是不是薪水的問題。','現在年輕人就是不耐操，再找就有了。']],['怎麼看出一個人在面試時吹牛？',['我會一直問細節：那天幾點、誰在場、第一步做什麼。編的人撐不過三題。','看他眼神有沒有飄，再打電話問前公司。','我看人很準，坐下來三秒就知道。']]],
 coo:[['一間店忙翻、一間店很閒，你怎麼調？',['先看是哪幾個時段，調人去補那幾個小時，不是整個月搬過去。','從閒的那間調兩個人過去。','叫忙的那間加油，撐一下就過了。']],['要開第十間店，你最怕什麼？',['怕沒有第十個店長。店有錢就能開，會帶人的人要先養半年。','怕租金太貴，選點要小心。','不怕啊，越多店越賺。']]],
 cmo:[['給你 20 萬，你怎麼花？',['先拿兩萬分四種試，看哪一種帶來的客人會再回來，剩下的錢才壓下去。','找兩個網紅，再投一點廣告。','全部買一面大看板，看起來很有氣勢。']],['廣告很多人按讚，但沒有人來買，怎麼辦？',['按讚不重要。我會看他們在哪一步離開，可能是太遠、太貴，或找不到怎麼買。','換一個比較吸引人的優惠。','有按讚就是有效果，慢慢就會來了。']]]};
function exec(g,k,x,list,cur){G=g;const ps=list.map((c,i)=>({...c,id:'ex'+c.n+i+k,age:[34,46,39][i],role:'fin'}));C={k:'ex',key:k,x,ps:mixd(ps.map((p,i)=>({p,i}))),cur,n:0};C.ps.forEach(o=>o.m='');exR('')}
function exR(q){const L=C.ps,x=C.x,left=EXQ[C.key].length-C.n;G.showModal(scene('my',L.map(o=>({p:o.p,m:o.m})))+(q?you(q):'<div style="height:16px"></div>')+(q?L.map(o=>say('「'+o.a+'」','',o.p.n)).join(''):`<h2>${C.cur?'換':'聘請'}${x.n}</h2><p class="mut" style="font-size:14px">${C.cur?`現在是 ${E(C.cur.n)}（能力 ${C.cur.sk}）。選了新的人，他就會離開。<br>`:''}${E(x.d)}</p>`)+(left?EXQ[C.key].map((z,i)=>C['q'+i]?'':ch('xq','「'+z[0]+'」','三個人都要回答',{i})).join(''):'')+`<p style="margin:12px 0 0"><b>你要用誰？</b>薪水高的不一定比較強。</p>${L.map((o,i)=>`<button class="choice" data-xpick="${o.i}"><b>${E(o.p.n)}</b>　月薪 ${G.fm(o.p.sal)}</button>`).join('')}${bye('再想想')}`)}
function xq(i){const z=EXQ[C.key][i];C['q'+i]=1;C.n++;C.ps.forEach(o=>{const t=o.p.sk>=8?0:o.p.sk>=6?1:2;o.a=z[1][t];o.m=['talk','','proud'][t]});exR(z[0])}

// ── 收購開場 ──
function acq(g,next){G=g;const S=G.S;if(S.acqT&&S.acqT.m===S.m)return next();C={k:'acq',next};show('df',WHO.boss,'proud','','「年輕人，聽說你想買我的公司？」','他坐在三十樓的窗邊，沒有站起來。',`<p style="margin:0"><b>第一句話，你要說什麼？</b>只有一次機會。</p>`+ch('aq','「你花二十年把它做起來，我想讓它繼續下去。」','給他面子',{i:'res'})+ch('aq','「你的客人一直往我這邊跑，現在賣還有好價錢。」','你的市佔比他高，這句話才有份量',{i:'push'})+ch('aq','「我保證不裁你的人。」','他會心動，但整合期每月要多花一成養人',{i:'keep'})+bye('改天再來'))}
function aq(i){const S=G.S,lead=(S.share||0)>(S.cshare||0),v=i==='res'?.06:i==='push'?(lead?.12:-.12):.1;S.acqT={m:S.m,v,keep:i==='keep',s:i==='res'?'「……你還算懂事。開個價吧。」':i==='push'?(lead?'他看著窗外很久：「開個價吧。」':'「你比我小那麼多，口氣倒不小。」'):'「那些人跟了我二十年。好，你說說看。」',f:i==='push'&&!lead?'mad':''};G.save();C.next()}
const acqHead=g=>{G=g;const t=g.S.acqT||{s:''};return head(g,'df',WHO.boss,t.f,t.s)};
// 買回股份
function bb(g,h,staff){G=g;const k={林董:'angel',遠望創投:'vc',鼎峰集團:'dingfeng',環宇私募基金:'pe',民間債主:'shark'}[h.n],p=staff||WHO[k]||(/銀行/.test(h.n)?WHO.bank:{id:'h'+h.n,n:h.n,age:50,role:'sales',f:0}),H=g.S.hag&&g.S.hag[h.n],now=H&&H.m===g.S.m;return{p,now,html:head(g,staff?'my':/銀行/.test(h.n)?'bank':room(k),p,now?(H.v<0?'':'mad'):'',now?(H.v<0?'「好啦，算你便宜一點。」':'「這麼沒誠意？那我要漲價了。」'):'「你想買回去？」')}}
const hag=(g,n)=>{const H=g.S.hag&&g.S.hag[n];return H&&H.m===g.S.m?H.v:0};
function haggle(){const S=G.S,n=C&&C.hn;if(!n||hag(G,n))return;S.hag=S.hag||{};S.hag[n]={m:S.m,v:rnd()<.5+(G.runway()>6?.05:-.1)?-.12:.1};G.save();C.re()}

const card=g=>{G=g;const v=g.S.visit,e=v&&g.S.staff.find(x=>x.id===v.id);return e?`<button class="oftodo" data-tk="visit"><b>${g.esc(e.n)} 站在門口，想跟你談薪水</b><span>${X().ta(e)}手上拿著一張紙・這個月要談完</span></button>`:''};
const door=g=>{G=g;const v=g.S.visit,e=v&&g.S.staff.find(x=>x.id===v.id);return e?X().person(e,'nerv',572,212,.92):''};
document.addEventListener('click',ev=>{const b=ev.target.closest('[data-tk]');if(!b||!G||!G.S||G.S.over)return;const k=b.dataset.tk,i=b.dataset.i;
 if(k==='visit')return visit();if(!C)return;
 ({top:()=>top(i),cf:()=>conf(i),sd:()=>sd(i),fr:()=>fr(i),fd:()=>fd(i),vq:()=>vq(i),vd:()=>vd(i),qa:()=>qa(+i),bk:bkDo,sk:()=>G.sharkDo(),xq:()=>xq(+i),aq:()=>aq(i),hag:haggle})[k]()});
document.addEventListener('input',e=>{if(e.target.id==='tkS'&&C&&C.e){salB()}if(e.target.id==='tkL')lv()});
return{talk,sal,fire,month,quiz,bank,shark,exec,acq,acqHead,bb,hag,head,inv,card,door,room,set:(g,c)=>{G=g;C=c},init:g=>{G=g}}})();
