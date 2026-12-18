// 「招募」：桌上的履歷 → 拿起來讀、用紅筆圈 → 面試室當面問。G 是遊戲傳進來的工具。
window.HIRE=(()=>{
// 每個行業：p=待過的地方 c=履歷會寫的專長 q=[問題,懂的人怎麼答,不懂的人怎麼答]
const JOB={
tea:{p:['巷口茶飲店','連鎖手搖店','百貨美食街飲料櫃'],c:['一小時能出 120 杯','會調新飲料配方','會封膜機簡單維修'],q:[['珍珠煮好放多久要倒掉？','四小時左右就會變硬，我會在桶子上貼時間，到了就倒。','看起來還可以就繼續用啊，倒掉很浪費。'],['客人說「跟上次喝的不一樣」，怎麼辦？','先問是甜度還是茶味，重做一杯，再回頭查那桶茶是誰泡的、泡多久。','跟他說我們都是照標準做的。']]},
bento:{p:['自助餐店','公司團膳廚房','排骨飯老店'],c:['一個人能顧三個爐台','會算食材成本','開過團膳菜單'],q:[['一個排骨便當賣 110，食材大概抓多少？','抓三成五到四成，超過就要看是排骨切太大，還是配菜浪費。','沒特別算過，好吃比較重要。'],['炸好的排骨要怎麼放才不會軟？','先立著放在網架上散熱，不能一炸好就蓋起來。','放保溫箱蓋好就好。']]},
cafe:{p:['連鎖咖啡店','獨立咖啡館','飯店早餐部'],c:['會調磨豆機','會拉花','排過外場班表'],q:[['早上第一杯咖啡，你會直接賣給客人嗎？','不會，第一杯我會自己喝，調好磨豆粗細才開始賣。','會啊，機器開了就可以賣。'],['客人一杯咖啡坐四個小時，外面在排隊，怎麼辦？','先去幫他加水，順便說現在有人在等，問他要不要再點或換到吧台。','直接請他離開，他佔位子。']]},
shop:{p:['百貨選物櫃','文創園區小店','生活用品連鎖店'],c:['陳列做過三次大改','懂得跟設計師談寄賣','會拍商品照'],q:[['一批杯子三個月都沒賣掉，你會怎麼做？','先換位置、跟賣得好的放一起，再不行才組合賣，最後才打折。','直接打五折清掉。'],['跟設計師寄賣，要先講清楚什麼？','抽成幾趴、多久結帳一次、破掉算誰的，全部寫下來。','大家朋友，口頭講好就好。']]},
ec:{p:['女裝網拍','電商物流倉','直播賣場'],c:['會看廣告成效','一天能撿 400 件','處理過客訴退貨'],q:[['退貨突然變多，你先看什麼？','先看退貨原因是尺寸還是色差，再看是不是都同一款。','現在的客人本來就愛退。'],['廣告花 1 萬，賣了 3 萬，有賺嗎？','要扣掉衣服成本、運費和退貨，很可能是賠的。','有啊，賺 2 萬。']]},
saas:{p:['餐飲系統公司','新創軟體團隊','銀行外包商'],c:['獨立做過預約系統','會寫自動測試','接過客服電話'],q:[['星期五下午五點，你會更新系統嗎？','不會，壞了沒人修。真的要上，也要先準備好退回去的方法。','會啊，寫好了就上。'],['店家說要加一個功能，但只有他要，你怎麼做？','先問他到底卡在哪，很多時候不用新功能就能解決。','客人要什麼就做什麼。']]},
app:{p:['網頁設計公司','行銷公司工程部','自己接案'],c:['做過 30 個網站','會跟客戶談需求','會切版和後台'],q:[['客戶說「你先做，我看了再說」，你怎麼辦？','先畫草圖給他確認，簽了再做，不然會改到天荒地老。','好啊，先做再說，不行再改。'],['客戶第八次要改顏色，怎麼處理？','拿合約出來看改幾次，超過就報價，口氣要好。','繼續改啊，不然他不付錢。']]},
ac:{p:['冷氣行','家電維修站','大樓機電公司'],c:['會拆洗吊隱式','會量電流、看壓力','有室內配線丙級'],q:[['洗室內機之前，第一件事做什麼？','先關電源，再試一次確定沒電，然後把電路板包好。','先噴清潔劑讓它泡一下，比較省時間。'],['洗完冷氣會滴水，通常是哪裡的問題？','先看排水管有沒有被髒東西塞住，再看排水盤有沒有裝正。','冷氣本來就會滴水，過幾天就好了。']]},
clean:{p:['清潔公司','商務旅館房務','月子中心'],c:['一天能做三戶','會除油、除霉','有良民證'],q:[['浴室和廚房的抹布，可以同一條嗎？','不行，要分顏色，不然會把髒東西帶去廚房。','洗一洗就可以了啊。'],['不小心打破客人的花瓶，怎麼辦？','馬上拍照、跟客人說、回報公司，不能自己收掉。','先收起來，他問了再說。']]},
move:{p:['搬家公司','家具配送','展場搬運'],c:['會綁貨固定','會開 3.5 噸貨車','搬過鋼琴'],q:[['估價的時候，最容易漏看什麼？','電梯大小、車能停多近，還有衣櫃裡面有沒有清空。','看東西多不多就知道了。'],['到現場發現東西比估價多一倍，怎麼辦？','先停下來跟客人講清楚加多少錢，他同意再搬。','先搬，搬完再跟他收。']]},
ex:{p:['外送平台','宅配公司','文件快遞'],c:['熟台中每條路','五年零事故','會排路線'],q:[['一次拿到 20 件，你怎麼排順序？','先看有時間限制的，再照路線繞一圈，不走回頭路。','看到哪件就先送哪件。'],['下大雨，文件不能濕，你怎麼帶？','先包兩層防水袋放箱子裡，慢慢騎，晚到先打電話。','騎快一點就不會濕了。']]},
car:{p:['自助洗車場','汽車美容店','車商整備部'],c:['會鍍膜','會洗引擎室','會跟車主介紹方案'],q:[['車子剛跑完高速，可以馬上沖水嗎？','不行，煞車和引擎很燙，先放涼，不然會變形。','可以啊，剛好降溫。'],['交車前你會檢查什麼？','跟車主一起繞一圈看刮痕，門縫和後照鏡的水也要擦乾。','看起來亮就可以交了。']]},
soap:{p:['手工皂工作室','保養品工廠','有機用品店'],c:['會算配方','懂得標示規定','辦過手作課'],q:[['手工皂做好可以馬上賣嗎？','不行，要放四到六週讓它熟成，還要測過酸鹼。','可以，新鮮的比較好。'],['標籤可以寫「治療濕疹」嗎？','不行，那是療效，會被罰錢，只能寫清潔。','可以啊，客人說真的有效。']]},
solar:{p:['太陽能工程行','水電行','鐵皮屋廠商'],c:['有高空作業經驗','會看電路圖','會跟台電送件'],q:[['上屋頂之前，你先做什麼？','先掛安全索、看屋頂撐不撐得住，下雨就不上去。','直接爬上去看比較快。'],['發電量比上個月少三成，先查什麼？','先看天氣和有沒有遮到、髒掉，再看是哪一串沒發電。','板子壞了吧，換新的。']]},
hair:{p:['連鎖髮廊','獨立工作室','婚禮造型公司'],c:['會染特殊色','回頭客很多','會教助理'],q:[['客人上個月自己染黑，今天想染淺色，你怎麼說？','先說一次染不到，要分幾次，先剪一小撮試給她看。','可以啊，漂兩次就好。'],['染到一半客人說頭皮很痛，怎麼辦？','馬上沖掉，先看有沒有紅腫，不會叫她忍。','正常的，再忍十分鐘。']]},
pet:{p:['寵物美容店','動物醫院','寵物旅館'],c:['會剪貴賓造型','大型狗也能洗','會看皮膚狀況'],q:[['洗完狗狗，耳朵要怎麼處理？','先吸乾、看有沒有紅或臭味，有的話請飼主去看醫生。','用棉花棒挖乾淨就好。'],['不小心剪到一點皮，你會怎麼做？','馬上止血、拍照、打給飼主，需要就送醫，錢我們出。','毛蓋住看不到，先不要講。']]},
edu:{p:['連鎖補習班','國中課輔','家教'],c:['帶過國三總複習','會跟家長溝通','自己編講義'],q:[['家長問「為什麼補了兩個月沒進步」，你怎麼回？','拿他這兩個月的考卷出來，說清楚哪裡進步、哪裡還卡住。','他回家都沒有念書啊。'],['班上有一個學生一直講話，怎麼辦？','先走到他旁邊繼續教，下課再私下問他是不是聽不懂。','叫他站著上課。']]},
gym:{p:['連鎖健身房','私人教練工作室','飯店健身中心'],c:['有教練證','續約率八成','會排新手課表'],q:[['新會員第一天就想練很重，你怎麼帶？','先看他動作穩不穩，從輕的開始，重量下次再加。','他有心很好，就讓他拚啊。'],['會員兩個禮拜沒來，你會怎麼做？','傳訊息問他最近怎麼樣，幫他約一個短一點的時間。','他有繳錢就好。']]},
bnb:{p:['海邊民宿','商務旅館','露營區'],c:['會回訂房網訊息','會做早餐','會簡單水電'],q:[['同一間房被兩組客人訂到，怎麼辦？','先打給還沒出門的那組，幫他找一樣好的房，差價我們付。','先到的先住。'],['客人半夜很吵，隔壁來抱怨，你怎麼做？','先去敲門好好講，再幫隔壁送耳塞或換房。','明天再說，半夜不要吵客人。']]},
agent:{p:['連鎖房仲','代銷公司','包租代管'],c:['一年成交 20 件','熟台中各區行情','有營業員證'],q:[['屋主堅持開價比行情高三成，你怎麼談？','拿附近半年的成交給他看，先試一個月，沒人看就調。','先接下來，之後再殺他價。'],['帶看前你會先做什麼？','先去查漏水、產權和附近環境，買方問的時候才答得出來。','把燈打開就好。']]},
media:{p:['電視台','網紅經紀公司','婚攝工作室'],c:['一週能剪五支','會寫腳本','懂得看後台數據'],q:[['業主要你把他的缺點剪掉、講得很神，你怎麼做？','說實話的地方要留，不然留言區會翻車，我會幫他換個說法。','他付錢他最大。'],['背景音樂可以隨便抓流行歌嗎？','不行，要用有授權的，不然影片會被下架，業主還會被告。','大家都這樣用啊。']]},
farm:{p:['蔬果批發','超市生鮮部','有機農場'],c:['會挑菜、分級','會開冷藏車','會排配送路線'],q:[['葉菜類要怎麼放才不會爛？','先別碰水，用紙包好，直立放冷藏，先進先出。','洗乾淨再放冰箱。'],['颱風過後沒有菜，訂戶的箱子怎麼辦？','提早通知，改放根莖類，或是讓他們選延一週。','少放一點，應該不會發現。']]}};
const ROLEJOB={
sales:{p:['保險公司','食品經銷商','辦公設備公司'],c:['連續三季業績達標','手上有 50 個老客戶','會做提案簡報'],q:[['客戶說「太貴了」，你第一句會說什麼？','先問他是跟誰比，搞清楚他在意的是價錢還是怕沒效果。','那我去跟老闆拿折扣。'],['一個客戶三個月都沒下單，你怎麼做？','先去看他最近的狀況，再帶一個對他有用的東西去找他。','每天打電話給他。'],['業績快沒達標，客戶還在猶豫，你會怎麼做？','不會硬塞，塞進去他下個月就退了，我會去補別的客戶。','先叫他簽，之後再說。']]},
fin:{p:['會計師事務所','貿易公司會計部','連鎖餐飲總部'],c:['會編現金流量表','跑過銀行貸款','會報營業稅'],q:[['帳上有賺錢，戶頭卻沒錢，為什麼？','錢可能卡在客人還沒付、存貨，或是剛還完貸款，要看現金流。','應該是有人偷錢吧。'],['老闆說先不要開發票，你怎麼做？','跟他說被查到要補稅再加罰，我會把差多少錢算給他看。','老闆說了算，我照做。'],['一張請款單沒有單據，你會付嗎？','不會，先請他補，補不出來要主管簽名說明。','熟的人就先付啊。']]},
eng:{p:['軟體公司','工廠資訊部','系統整合商'],c:['會串接 POS 和會計系統','會管資料庫','寫過自動排班'],q:[['店裡的系統突然全部當掉，你先做什麼？','先讓店裡用紙本接單，再查是網路、主機還是剛剛有人改東西。','重開機看看。'],['備份你都怎麼做？','每天自動備份，放在不同地方，而且每個月真的試著還原一次。','電腦裡有存一份。'],['員工說新系統很難用，你怎麼辦？','去店裡站半天看他們怎麼按，再改最常卡住的地方。','他們多用幾次就會了。']]}};
// 設計好的角色：履歷寫死 [年數,地方,工作]
const CV={c1:['資訊工程系',[[6,'大型物流集團','系統工程師']]],c2:['財務金融系',[[4,'創投公司','投資分析師']]],c3:['高職畢業',[[20,'老牌加工廠（已歇業）','現場領班']]],c4:['企業管理系',[[2,'電信門市','業務'],[1,'車商','業務'],[2,'保險公司','業務'],[2,'建材商','業務主任']]],c5:['國際貿易系',[[5,'電商平台','大客戶窗口']]],c6:['高職畢業',[[4,'物流倉儲','組長'],[5,'連鎖賣場','副店長']]],c7:['學徒出身',[[30,'業界老店','師傅']]],c8:['資訊管理系',[[3,'小型軟體公司','工程師']]],c9:['資訊工程研究所',[[8,'外商科技公司','資深工程師']]],c10:['會計系',[[7,'會計師事務所','查帳員']]],c11:['剛從大學畢業',[[1,'便利商店','工讀生']]],c12:['高中畢業',[[12,'成衣廠','品管員']]]};
let G=null,ROOM=null,pickN=null;
const $=s=>document.querySelector(s),H1=3,H2=5;
const hh=(p,k)=>{let h=2166136261;for(const c of p.id+p.n+k){h^=c.charCodeAt(0);h=Math.imul(h,16777619)}h^=h>>>15;h=Math.imul(h,2246822507);h^=h>>>13;return(h>>>0)%1000};
const pk=(p,k,a)=>a[hh(p,k)%a.length];
const FEM='怡君 佳穎 雅雯 欣怡 思妤 品妍 詩婷 筱雨 詩涵 雅婷 淑芬'.split(' ');
const fem=p=>p.f!=null?!!p.f:FEM.includes(p.n.slice(1)),ta=p=>fem(p)?'她':'他';
const set=p=>p.role==='ops'?JOB[G.S.ind]:ROLEJOB[p.role];
const tech=p=>{const s=set(p),h=p.role==='ops'&&G.TR()&&G.TR().hire;return h?[...s.q,[h[1],h[2],h[3]]]:s.q};
const TIT={ops:['門市人員','正職','小組長'],sales:['業務助理','業務','業務主任'],fin:['會計助理','會計','主辦會計'],eng:['助理工程師','工程師','系統管理員']};
const st=document.createElement('style');st.textContent=`
.hdesk{--pw:27%;position:relative;display:flex;flex-wrap:wrap;gap:22px 5%;padding:26px 4% 34px;margin:10px 0;border-radius:14px;background:#c98a4b;background-image:linear-gradient(#e2a866 0 12px,transparent 12px),repeating-linear-gradient(#0000 0 78px,#8d552733 78px 81px);color:#2b1d16;overflow:hidden}
.hpaper{position:relative;width:var(--pw);aspect-ratio:3/4;min-height:0;padding:clamp(12px,1.8vw,20px);border:0;border-radius:3px;background:#fffaf0;color:#2b1d16;text-align:left;box-shadow:0 8px 14px #0005;container-type:inline-size;display:flex;flex-direction:column;gap:5%;overflow:visible}
.hpaper:hover,.hpaper:focus-visible{box-shadow:0 16px 22px #0007;z-index:2;translate:0 -6px}.hpaper svg{width:42%;display:block;background:#b9d0da}.hpaper b{font-size:clamp(15px,13cqw,22px);line-height:1.15}.hpaper small{font-size:clamp(12px,8.5cqw,15px);line-height:1.35;display:block;color:#5c4a3e}
.hpaper .ln{display:block;height:4px;background:#d9ccb2;width:100%;margin-bottom:6%}.hpaper.in{animation:hin .4s backwards}@keyframes hin{from{transform:translateY(-120px) rotate(14deg);opacity:0}}
.hstamp{position:absolute;right:4%;top:8%;border:3px solid #b3261e;color:#b3261e;font-weight:800;font-size:clamp(12px,10cqw,16px);padding:0 6px;border-radius:4px;transform:rotate(10deg)}
.hnote{position:absolute;right:-5%;bottom:-4%;width:66%;background:#ffe66b;color:#2b1d16;font-size:12px;line-height:1.3;padding:6px;transform:rotate(3deg);box-shadow:0 3px 6px #0004;font-weight:600}
.hpaper.sel{outline:4px solid #b3261e;outline-offset:3px}
.hcv{background:#fffaf0;color:#2b1d16;padding:18px 16px;border-radius:4px}.hcv button{background:#fff;color:#2b1d16;border:2px solid #2b1d16}.hcv button.p{background:#2b1d16;color:#fffaf0}.hcv h2{font-size:26px}.hcv .hd{display:flex;gap:14px;align-items:flex-start}.hcv .hd svg{width:88px;flex:none;background:#b9d0da}
.hcv .l{display:grid;grid-template-columns:5.2em minmax(0,1fr);gap:8px;width:100%;text-align:left;background:none;border:0;border-bottom:1px solid #d9ccb2;border-radius:0;padding:10px 4px}.hcv .l span{color:#6d5b4e;font-size:14px}.hcv .l.on{outline:3px solid #c8261b;border-radius:24px;outline-offset:-3px}
.hcv .sm{color:#6d5b4e;font-size:14px}
.hroom{margin:-20px -20px 0;border-radius:16px 16px 0 0;overflow:hidden;position:relative}.hroom>svg{display:block;width:100%;height:auto}
.hsay{background:#fffaf0;color:#2b1d16;border-radius:14px;padding:12px 14px;position:relative;margin:0 0 12px;min-height:74px}.hsay::before{content:'';position:absolute;top:-12px;left:50%;margin-left:-8px;border:8px solid transparent;border-bottom-color:#fffaf0;border-top-width:4px}.hsay i{display:block;font-style:normal;color:#6d5b4e;font-size:14px;margin-top:4px}.hsay b{display:block;font-size:14px;color:#8a3324}
.hsay button{background:#fff;color:#2b1d16;border:2px solid #2b1d16;margin-top:8px;font-size:15px}
.htwo{display:grid;grid-template-columns:1fr 1fr;gap:10px}.htwo .hsay{padding:10px}
.hyou{font-weight:700;margin:12px 0 18px}.htabs{display:flex;gap:6px;margin:12px 0 6px}.htabs button{flex:1;padding:6px 4px;font-size:15px}.htabs .on{background:var(--dusk);color:#fff}
.heye{animation:hbl 4.2s infinite;transform-box:fill-box;transform-origin:center}@keyframes hbl{0%,95%,100%{transform:none}97%{transform:scaleY(.1)}}
@media(max-width:560px){.hdesk{--pw:44.5%;gap:24px 7%;padding:28px 4% 34px}}
@media (prefers-reduced-motion:reduce){.hpaper.in,.heye{animation:none}}`;document.head.append(st);

// ── 臉 ──
function person(p,m,x=0,y=0,s=1){
  const f=fem(p),sk=['#f2c9a1','#e9b78b','#f6d5b5','#d9a074'][hh(p,'s')%4],old=p.age>=45,hc=old?'#6f6862':['#1f1714','#33221a','#4a2f20'][hh(p,'h')%3],cl=({ops:['#3f6b8c','#7a8f4a','#b5643c','#5d5a78'],sales:['#27364f','#4a2b3a'],fin:['#3d4450','#5b4a3a'],eng:['#4f6b5a','#383838']})[p.role],c=cl[hh(p,'c')%cl.length],g=hh(p,'g')%10<(p.role==='ops'?2:6),v=hh(p,'v')%3,suit=p.role==='sales'||p.role==='fin';
  const dx=m==='away'?5:0,dy=m==='away'?2:m==='down'?5:0;
  const brow=({nerv:['M76 92l20-6','M104 86l20 6'],away:['M76 90l20-3','M104 87l20 3'],proud:['M76 86q10-8 20-2','M104 84q10-6 20 2'],mad:['M76 86l20 6','M104 92l20-6']})[m]||['M76 89q10-5 20-1','M104 88q10-4 20 1'];
  const mouth=({smile:'M84 130q16 15 32 0z',proud:'M84 130q16 12 32-2',nerv:'M87 135q6-5 13 0t13 0',away:'M90 134h18',mad:'M86 137q14-9 28 0',talk:'M90 130q10-4 20 0q-2 12-10 12t-10-12z'})[m]||'M87 132q13 6 26 0';
  const fill=m==='smile'||m==='talk'?'#8a3324':'none';
  return `<g transform="translate(${x} ${y}) scale(${s})">
  ${f?(v===0?`<path d="M50 96C44 30 156 30 150 96l8 96H42z" fill="${hc}"/>`:v===1?`<path d="M54 100C46 36 154 36 146 100l2 44H52z" fill="${hc}"/>`:`<circle cx="100" cy="30" r="20" fill="${hc}"/>`):''}
  <path d="M14 260c2-56 34-78 66-84h40c32 6 64 28 66 84z" fill="${c}"/>
  <path d="M82 150h36v30q-18 22-36 0z" fill="${sk}"/><path d="M82 160q18 14 36 0v8q-18 14-36 0z" fill="#0002"/>
  ${suit?`<path d="M80 174l20 34 20-34 10 6-30 62-30-62z" fill="#fffaf0"/>${f?'':'<path d="M95 200h10l5 42-10 12-10-12z" fill="#b3402e"/>'}`:`<path d="M80 176q20 24 40 0l6 4q-26 34-52 0z" fill="#fff" opacity=".85"/>`}
  <circle cx="58" cy="106" r="9" fill="${sk}"/><circle cx="142" cy="106" r="9" fill="${sk}"/>
  <path d="M58 92C58 48 142 48 142 92v22c0 28-22 46-42 46s-42-18-42-46z" fill="${sk}"/>
  ${f?`<path d="M56 98C50 36 150 36 144 98c-8-18-22-30-40-33-14 14-32 18-48 33z" fill="${hc}"/>`:v===0?`<path d="M54 94C46 36 80 34 100 36c26-4 54 8 46 58-4-14-10-22-18-27-18 6-44 6-60-2-8 7-11 16-14 29z" fill="${hc}"/>`:v===1?`<path d="M55 92C50 50 72 38 100 38s50 12 45 54c-3-10-5-18-10-24H65c-5 6-7 14-10 24z" fill="${hc}"/>`:`<path d="M54 96C48 42 70 30 108 34c34 2 42 30 38 62-6-18-12-24-22-28-22 4-40-2-50-8 2 10-12 18-20 36z" fill="${hc}"/>`}
  ${brow.map(d=>`<path d="${d}" fill="none" stroke="${hc}" stroke-width="5" stroke-linecap="round"/>`).join('')}
  <g class="heye"><ellipse cx="86" cy="104" rx="8" ry="7" fill="#fff"/><ellipse cx="114" cy="104" rx="8" ry="7" fill="#fff"/><circle cx="${86+dx}" cy="${104+dy*.6}" r="4.6" fill="#1f1714"/><circle cx="${114+dx}" cy="${104+dy*.6}" r="4.6" fill="#1f1714"/></g>
  ${g?'<path d="M73 95h25v19H73zM102 95h25v19h-25zM98 102h4" fill="none" stroke="#1f1714" stroke-width="3"/>':''}
  <path d="M100 106l-4 14h7" fill="none" stroke="#0000003a" stroke-width="3" stroke-linecap="round"/>
  <path d="${mouth}" fill="${fill}" stroke="#8a3324" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
  ${old?'<path d="M70 120q4 8 2 14M130 120q-4 8-2 14" fill="none" stroke="#0000002e" stroke-width="3"/>':''}
  ${m==='nerv'?'<path d="M136 66q8 12 0 17-8-5 0-17z" fill="#7cc4ea"/><path d="M68 118h14M118 118h14" stroke="#e0705a" stroke-width="5" opacity=".45" stroke-linecap="round"/>':''}</g>`}
const photo=p=>`<svg viewBox="20 24 160 190" aria-hidden="true">${person(p,'')}</svg>`;

// ── 履歷 ──
function cv(p){
  if(p.cv)return p.cv;
  const S=G.S,J=set(p),y0=2027+Math.floor(S.m/12),L=[],fake=p.hon<=4,fix=CV[p.id],T=TIT[p.role];
  let jobs,edu;
  if(fix){edu=fix[0];let e=y0;jobs=fix[1].slice().reverse().map(([n,w,t])=>{const r={a:e-n,b:e,w,t};e-=n;return r}).reverse()}
  else{
    const work=Math.max(1,p.age-22-(hh(p,'x')%3)),n=Math.min(3,work<3?1:work<7?2:3),ps=J.p.slice().sort((a,b)=>hh(p,a)-hh(p,b));edu=p.role==='ops'?pk(p,'e',['高職餐旅科','科大畢業','高中畢業','大學企管系']):pk(p,'e',({sales:['大學企管系','行銷與流通系','應用外語系'],fin:['會計系','財務金融系','商業專科'],eng:['資訊工程系','資訊管理系','電機系']})[p.role]);
    if(p.role==='ops'&&!['tea','bento','cafe','bnb'].includes(S.ind)&&edu==='高職餐旅科')edu='高職畢業';
    if(p.role==='ops'&&S.ind==='ac'&&edu==='大學企管系')edu='科大冷凍空調系';
    const each=Math.min(6,Math.max(1,Math.floor(work/n)));let e=y0;jobs=[];
    for(let i=0;i<n;i++){jobs.unshift({a:e-each,b:e,w:ps[i],t:T[Math.max(0,Math.min(2,n-1-i))]});e-=each}
    p.bg=`待過${jobs[jobs.length-1].w}，做了 ${each} 年。`;
  }
  const odd=fix?(fake?'solo':''):fake?pk(p,'o',jobs.length>1?['gap','lap','solo','fast']:['solo','fast']):hh(p,'oo')%10<5?pk(p,'o',jobs.length>1?['gap','lap','fast']:['fast']):'';
  L.push({k:'學歷',t:edu,q:'你念的東西，跟這份工作有關係嗎？',a:p.amb>=6?'「老實說關係不大，但我學東西很快。」':'「有一點，基本的觀念有學到。」'});
  jobs.forEach((j,i)=>{const last=i===jobs.length-1,o={k:'',t:'',w:j.w};let a=j.a,b=j.b;
    o.q=`你在${j.w}，一天的工作是什麼？`;
    if(p.sk>=7){o.a='「早上先看昨天留下的問題，再分工作，下班前把明天要用的準備好。」';o.act=`${ta(p)}邊講邊用手比順序。`}else if(p.sk>=5)o.a='「就主管排什麼做什麼，忙的時候互相幫忙。」';else{o.a='「嗯……就很多雜事，什麼都做一點。」';o.act=`${ta(p)}想了一下才回答。`}
    if(odd==='gap'&&i===1){a+=1;b=Math.max(b,a);o.q='上一份跟這一份中間，有一年是空的，那年在做什麼？';
      if(fake){o.a='「喔……那時候在自己創業。」';o.act=`${ta(p)}喝了一口水。`;o.m='away';o.f=['創業做什麼？店名叫什麼？','「就……朋友的名字登記的，後來沒做了，店名我不太記得。」',`${ta(p)}沒有看你。`,'away'];o.lie=1}
      else{o.a=pk(p,'ga',['「我爸生病，我請不了那麼久的假，就先辭掉照顧他。」','「那年準備考公職，沒考上。我不後悔，但會老實說。」']);o.act=`${ta(p)}停了一下，看著你說。`;o.f=['現在這件事還會影響你上班嗎？','「不會了，我都安排好了才來面試。」','','']}}
    if(odd==='lap'&&i===1){a-=1;o.q='這兩份工作有一年是重疊的，是怎麼回事？';
      if(fake){o.a='「啊，那個應該是打錯了吧。」';o.act=`${ta(p)}笑了一下，把履歷拿過去看。`;o.m='nerv';o.f=['那正確的離職時間是幾月？','「大概……年中？還是年底，我要回去查。」',`${ta(p)}把履歷翻過來又翻回去。`,'nerv'];o.lie=1}
      else{o.a='「對，那年白天一份、晚上一份，我在還學貸。」';o.act=`${ta(p)}說得很快，沒有猶豫。`;o.f=['兩份工作你怎麼排時間？','「早班六點到兩點，晚上七點到十一點。做了一年，身體受不了就停了。」','','']}}
    if(odd==='fast'&&last){o.q='為什麼想離開現在這間？';
      if(fake){o.a='「那間主管有問題，前一間的主管也有問題，我運氣比較差。」';o.act=`${ta(p)}越講越大聲。`;o.m='mad';o.f=['如果我打去問你前主管，他會怎麼說你？','「呃……他應該離職了，你可能打不到。」',`${ta(p)}的笑容停住了。`,'away'];o.lie=1}
      else{o.a='「那間店下個月要收了，老闆有先跟我們說。」';o.f=['我可以打電話問你前老闆嗎？','「可以，我現在就可以把電話寫給你。」',`${ta(p)}已經在找筆了。`,'smile']}}
    const now=last&&b>=y0;o.k=`${a}–${now?'現在':b}`;o.t=`${j.w}　${j.t}`;L.push(o)});
  const lv=fake?p.sk+3:p.sk,cs=J.c.slice().sort((a,b)=>hh(p,a)-hh(p,b)).slice(0,p.id==='c11'?0:fix?1:2);
  cs.forEach((c,i)=>{const o={k:'專長',t:c,q:`你寫「${c}」，是怎麼做到的？`};
    if(p.sk>=6){o.a='「剛開始也做不好，前輩帶我三個月，我把每次做錯的記下來，才慢慢變穩。」';o.f=['最近一次做這個，是什麼情況？','「上個月，有人臨時請假，我一個人撐了一個下午，後來有整理一張步驟表給大家。」','','smile']}
    else if(fake){o.a='「這個很簡單啊，我閉著眼睛都會。」';o.act=`${ta(p)}往後靠在椅背上。`;o.m='proud';o.f=['那你現在一步一步講給我聽？','「就……先那個，然後弄一弄，大概就好了。」',`${ta(p)}開始摸手錶。`,'nerv'];o.lie=1}
    else{o.a='「其實我只有在旁邊幫忙，還沒有自己做過。」';o.act=`${ta(p)}有點不好意思。`;o.f=['那為什麼寫上去？','「朋友說不寫會沒有面試機會……對不起，我應該寫清楚。」','','nerv']}L.push(o)});
  if(odd==='solo')L.push({k:'成果',t:pk(p,'so',['讓前公司業績成長 300%','一個人帶 30 人的團隊']),q:'這個成果，你自己做的是哪一部分？',a:'「全部都是我做的啊。」',act:`${ta(p)}講得很有自信。`,m:'proud',f:['那其他同事做什麼？','「他們……就配合我。數字是主管跟我說的，我沒有看過報表。」',`${ta(p)}的聲音變小了。`,'away'],lie:1});
  L.push({k:'自傳',t:fix?p.q:pk(p,'me',({穩定:['想找一份可以做很久的工作。','家裡需要固定收入，我不會亂請假。'],股份:['想跟公司一起長大，不想只當員工。','希望有一天能說「這間公司有我一份」。'],成長:['想學新的東西，不怕被念。','希望主管願意教，我會很拚。'],高薪:['我相信能力跟薪水要成正比。','我很努力，也希望收入看得出來。']})[p.want]),q:'自傳這句話，是你自己真的想的嗎？',a:p.hon>=5?`「是，我就是這樣想的。」`:'「這個……網路上有範本，大家都這樣寫吧。」',act:p.hon>=5?`${ta(p)}點點頭。`:`${ta(p)}聳聳肩。`});
  if(fix&&p.bg)L.push({k:'介紹人說',t:p.bg,q:'別人這樣介紹你，你同意嗎？',a:p.hon>=5?'「差不多，但我沒有那麼厲害。」':'「當然，而且他還講得太保守了。」',m:p.hon>=5?'smile':'proud'});
  p.lv=lv;return p.cv=L}
const marks=p=>p.mk||(p.mk=[]);

// ── 桌面 ──
const pool=()=>G.S.pool,onDesk=()=>pool().filter(p=>!p.keep),kept=()=>pool().filter(p=>p.keep);
const ROLEN={ops:'營運',sales:'業務',fin:'財務',eng:'工程'};
let seen=new Set();
function paper(p,i){cv(p);const r=[-4,3,-2,4,-3,2][i%6]+(hh(p,'r')%3-1),nw=!seen.has(p.id);seen.add(p.id);
  return `<button class="hpaper ${nw?'in':''} ${pickN&&pickN.includes(p.id)?'sel':''}" data-hd="${pickN?'sel':'cv'}" data-who="${p.id}" style="rotate:${r}deg;animation-delay:${i*.07}s" aria-label="${G.esc(p.n)}的履歷">${photo(p)}<span><b>${G.esc(p.n)}</b><small>${p.age} 歲・應徵${ROLEN[p.role]}<br>想要 ${G.fm(p.exp)}／月</small></span><span><i class="ln"></i><i class="ln" style="width:80%"></i><i class="ln" style="width:92%"></i></span>${p.iv?'<span class="hstamp">面過了</span>':''}${p.hrn?`<span class="hnote">${G.esc(p.hrn)}</span>`:''}</button>`}
function desk(g){G=g;const S=G.S,d=onDesk(),k=kept(),hr=S.execs&&S.execs.hr;
  if(pickN)pickN=pickN.filter(id=>G.findP(id));
  return `<p style="margin:10px 0 0">${pickN?`<b>選兩個人一起進面試室</b>（已選 ${pickN.length}／2）。同一題問兩個人，聽誰是真的。`:d.length?`桌上有 <b>${d.length} 份履歷</b>。拿起來看，覺得怪的地方用紅筆圈起來，進面試室再當面問。`:'桌上沒有履歷了。登廣告徵人，馬上會再來六份。'}</p>
  <div class="row" style="margin-top:8px">${pickN?`<button class="p" data-hd="duo" ${pickN.length===2?'':'disabled'}>請他們進來（${H2} 小時）</button><button data-hd="unsel">取消</button>`:`<button data-hd="pick2" ${pool().length>1?'':'disabled'}>叫兩個人一起面試</button>${hr&&pool().some(p=>!p.hrn)?`<button data-hd="hrlook">請人資主管先看一遍</button>`:''}`}</div>
  <div class="hdesk">${d.map(paper).join('')||'<p style="min-height:120px">空空的桌子。</p>'}</div>
  ${k.length?`<h3>留著考慮的</h3><div class="hdesk" style="background:#5b6d78">${k.map(paper).join('')}</div>`:''}`}
function hrlook(){const hr=G.S.execs.hr;for(const p of pool())if(!p.hrn){cv(p);const right=hh(p,'hr')%10<hr.sk,odd=p.cv.find(l=>l.lie);p.hrn=(right?(p.hon<=4&&odd?`「${odd.k}」這行怪怪的，要問`:p.sk>=7?'經歷很紮實，可以見':p.sk<=4?'經驗可能不太夠':'普通，看你缺不缺人'):pk(p,'hw',['感覺不錯，可以見','普通，看你缺不缺人','照片看起來很有精神'])).slice(0,30)}
  G.addLog(`請人資主管 ${hr.n} 先看過桌上的履歷，貼了便條紙。`);G.redraw()}
function read(p){const L=cv(p),mk=marks(p),log=p.ivLog||[];
  G.showModal(`<div class="hcv"><div class="hd">${photo(p)}<div><h2>${G.esc(p.n)}</h2><p style="margin:6px 0 0">${p.age} 歲，應徵${ROLEN[p.role]}<br>希望月薪 ${G.fm(p.exp)}</p></div></div>
  <p class="sm" style="margin:12px 0 4px">點一行，用紅筆圈起來，面試時就能問（最多 3 行）。</p>
  ${L.map((l,i)=>`<button class="l ${mk.includes(i)?'on':''}" data-hd="mark" data-who="${p.id}" data-i="${i}" aria-pressed="${mk.includes(i)}"><span>${G.esc(l.k)}</span><div>${G.esc(l.t)}</div></button>`).join('')}
  ${p.hrn?`<p style="background:#ffe66b;padding:8px 10px;margin:12px 0 0"><b>人資便條：</b>${G.esc(p.hrn)}</p>`:''}
  ${log.length?`<h3 style="margin:16px 0 6px">你的面試筆記</h3>${log.map(x=>`<p style="margin:6px 0;font-size:15px"><b>${G.esc(x.q)}</b><br>${G.esc(x.a)}</p>`).join('')}`:''}
  <div class="row" style="margin-top:14px"><button class="p" data-hd="in" data-who="${p.id}">${p.iv?(p.ivLeft>0?'回面試室繼續問':`再面試一次（${H1} 小時）`):`請${ta(p)}進面試室（${H1} 小時）`}</button>${p.iv?`<button data-offer="${p.id}">開條件</button>`:''}<button data-hd="keep" data-who="${p.id}">${p.keep?'放回桌上':'留著考慮'}</button><button data-hd="toss" data-who="${p.id}">不要這個人</button><button data-close>放下履歷</button></div></div>`)}
function toss(p,quiet){G.S.pool=pool().filter(x=>x!==p);if(p.sk>=8&&p.hon>=5&&hh(p,'go')%10<5){G.S.comp.qual=Math.min(100,G.S.comp.qual+1);G.addLog(`你沒有錄取 ${p.n}，後來聽說${ta(p)}去了鼎峰，而且做得很好。`)}else G.addLog(`沒有錄取 ${p.n}。`)}

// ── 面試室 ──
const ASK=[
 {id:'leave',q:'你為什麼想離開上一份工作？'},{id:'proud',q:'你做過最得意的一件事是什麼？'},{id:'five',q:'五年後你想做什麼？'},{id:'want',q:'換工作，你最看重什麼？'},{id:'stay',q:'別家多給你三成薪水，你會走嗎？'}];
function ans(p,id){
  const T=ta(p),lo=p.hon<=4,hi=p.hon>=8,[k,n]=id.split(':');
  if(k==='cv')return cv(p)[+n];
  if(k==='t'){const q=tech(p)[+n],ch={1:0,2:30,3:80,4:200,5:450,6:700,7:880,8:960}[p.sk]??1000,good=hh(p,id)<ch;
    if(good)return{q:q[0],a:`「${q[1]}」`,act:pk(p,id+'a',['',`${T}講的時候手也跟著動。`,`${T}想了兩秒才開口。`]),f:['你有真的遇過嗎？後來呢？',pk(p,id+'f',['「有，第一次我做錯，被罵得很慘，所以現在記得很清楚。」','「有啊，那天店裡只有我，處理完我還寫在交接本上。」','「遇過兩次，第二次就順很多了。」']),'','smile']};
    if(lo)return{q:q[0],a:'「這個我處理過太多次了，完全沒問題，交給我就好。」',act:`${T}很快就接話，但沒有說怎麼做。`,m:'proud',f:['那第一步你會做什麼？',`「呃……${q[2]}」`,`${T}的眼神飄到旁邊。`,'away'],lie:1};
    if(hi)return{q:q[0],a:`「老實說我不確定。我可能會先問有經驗的人。硬要我猜的話……${q[2]}」`,act:`${T}抓了抓頭。`,m:'nerv',f:['如果當下沒有人可以問呢？','「那我會先停下來，不要讓事情變更糟，再打電話。」','','']};
    return{q:q[0],a:`「${q[2]}」`,act:pk(p,id+'b',['',`${T}說完看著你，等你反應。`]),f:['你確定嗎？','「嗯……我以前的店都是這樣做的。」','','nerv']}}
  if(k==='leave')return lo?{a:'「都是主管的問題，他搶我的功勞。」',act:`${T}講得很激動。`,m:'mad',f:['他搶了哪一件功勞？','「就……很多啦，太多了，講不完。」',`${T}換了一個坐姿。`,'away'],lie:1}:hi?{a:'「我搞砸過一個案子，後來想清楚，是我的問題。」',act:`${T}看著你，沒有找藉口。`,f:['你從那次學到什麼？','「不懂就要早點講，不要等到最後一天。」','','smile']}:{a:'「公司制度有點亂，想換個環境。」',f:['怎麼個亂法？','「班表常常前一天才改，大家都很累。」','','']};
  if(k==='proud')return p.sk>=7?{a:pk(p,'pr',['「我把新人的訓練從兩個禮拜縮到五天，作法是先教最常出錯的三件事。」','「有一次最忙的那天少兩個人，我重新分工，那天一件客訴都沒有。」']),act:`${T}的背挺直了一點。`,m:'smile',f:['最難的是哪一步？','「說服老員工改做法。我先做一個禮拜給他們看，他們才願意。」','','']}:lo?{a:'「我救過整間公司，老闆到現在還會打電話來謝我。」',act:`${T}笑得很開。`,m:'proud',f:['那時候公司出了什麼事？','「就……營運上的事，比較機密，不方便說。」',`${T}低頭看了一下手機。`,'away'],lie:1}:{a:p.sk>=5?'「一整年都沒有遲到，算嗎？」':'「嗯……好像沒有特別得意的耶。」',act:`${T}想了很久。`,m:p.sk>=5?'smile':'nerv',f:['那有沒有想做好、但還沒做到的事？','「想要可以一個人顧全場，現在還會手忙腳亂。」','','']};
  if(k==='five')return p.amb>=7?{a:'「我想自己當老闆。」',act:`${T}眼睛亮了一下。`,m:'smile',f:['那你會帶走我的客人嗎？',p.hon>=5?'「不會，要走我會先跟你說，也會找到人接手。」':'「哈哈，到時候再說啦。」','',p.hon>=5?'':'proud']}:p.amb>=4?{a:'「想當主管，帶一個自己的團隊。」',f:['你覺得好主管要會什麼？','「出事的時候先扛，再回來檢討。」','','']}:{a:'「穩穩做，把事情做好就好。」',act:`${T}笑了笑。`,m:'smile',f:['如果要你帶新人呢？','「可以教，但不要叫我管人。」','','']};
  if(k==='want'){const t={穩定:'「準時發薪、班表不要亂改就好。」',股份:'「我想當自己人，有股份我會更拚。」',成長:'「能學到東西最重要。」',高薪:'「老實說，薪水。」'}[p.want];return lo&&p.want==='高薪'?{a:'「錢不重要，我看的是公司的理念。」',act:`${T}講得很順，像背過一樣。`,m:'smile',f:['那薪水少兩成，你來嗎？','「呃……那個，還是要看行情啦。」',`${T}乾笑了兩聲。`,'nerv'],lie:1,show:1}:{a:t,rw:1,act:'',f:['如果公司剛開始做不到呢？',{穩定:'「那你先跟我說，我可以等，但不要騙我。」',股份:'「可以先講好多久以後給，寫下來就行。」',成長:'「沒關係，我自己也會去找東西學。」',高薪:'「那我可能就去別家了，先說清楚比較好。」'}[p.want],'','']}}
  if(k==='stay')return lo?{a:'「當然不會！我最重感情了。」',act:`${T}馬上就回答。`,m:'proud',f:[`你前面${cv(p).filter(l=>/^\d/.test(l.k)).length>1?'換了幾間，是因為薪水嗎':'那間，是因為薪水才走的嗎'}？`,'「那是……那不一樣，那是別的原因。」',`${T}避開你的眼睛。`,'away'],lie:1}:p.loy>=65?{a:'「錢不是全部，我會看跟誰做事。」',act:`${T}說得很慢。`,f:['什麼樣的老闆，你會跟很久？','「說到做到的，就算公司很小也沒關係。」','','smile']}:p.loy>=45?{a:'「要看情況吧，家裡也要用錢。」',f:['那你會先跟我說嗎？','「會，我不會突然不見。」','','']}:{a:'「會啊，誰不會？」',act:`${T}很直接。`,f:['那什麼能留住你？',p.want==='高薪'?'「加薪。」':'「讓我覺得在這裡有差別。」','','']};
}
const qText=(p,id)=>{const a=ASK.find(x=>x.id===id);return a?a.q:ans(p,id).q};
const ps=()=>ROOM.ids.map(G.findP).filter(Boolean);
function enter(ids){const P=ids.map(G.findP);if(P.some(x=>!x))return;const two=P.length===2;
  if(two||!(P[0].iv&&P[0].ivLeft>0)){if(!G.useH(two?H2:H1))return;P.forEach(p=>{cv(p);p.iv=1;p.ivLeft=two?4:6;p.rv=p.rv||{};p.ivLog=p.ivLog||[];p.old=undefined;if(p.hon<=4?hh(p,'ne')%10<2:hh(p,'ne')%10<4)p.ner=1})}
  pickN=null;ROOM={ids,tab:P.some(p=>marks(p).length)?'cv':'t',say:{},you:''};
  P.forEach(p=>{ROOM.say[p.id]=p.ivLog.length?{a:'「你好，我們繼續吧。」',act:'',m:''}:p.ner?{a:'「您、您好，我是'+p.n+'。」',act:`${ta(p)}的手一直握著包包的帶子。`,m:'nerv'}:{a:`「你好，我是${p.n}，謝謝你給我機會。」`,act:`${ta(p)}坐下來，看著你。`,m:'smile'}});
  G.save();room()}
function scene(P){const w=G.COL[G.S.ind][1],two=P.length===2,s=ROOM.say;
  return `<svg viewBox="0 0 620 350" role="img" aria-label="面試室"><rect width="620" height="350" fill="${w}"/><rect width="620" height="350" fill="#2b1d16" opacity=".35"/>
  <rect x="34" y="26" width="150" height="130" fill="#f6ead2"/><rect x="44" y="36" width="130" height="110" fill="#9fd4ee"/><path d="M44 146v-40h26V86h24v30h22V70h30v50h28v26z" fill="#4c6b7e"/><path d="M106 36h6v110h-6z" fill="#f6ead2"/>
  <rect x="470" y="30" width="112" height="76" fill="#fffaf0"/><text x="526" y="62" text-anchor="middle" font-size="18" font-weight="800" fill="#2b1d16">${G.esc(G.S.co).slice(0,8)}</text><text x="526" y="88" text-anchor="middle" font-size="16" fill="#8a3324">面試室</text>
  <path d="M560 262h44l-6 40h-32z" fill="#e6d3b3"/><path d="M582 262c-40-30-30-70-4-60 6-40 44-30 36 4 22 10 6 44-32 56z" fill="#3f7a4a"/>
  ${P.map((p,i)=>{const x=two?[66,338][i]:194,k=two?1.02:1.16,y=two?52:24;return `<rect x="${x+(two?14:20)}" y="${y+128}" width="${two?176:192}" height="170" rx="22" fill="#33261f"/>${person(p,s[p.id].m||'',x,y,k)}`}).join('')}
  <path d="M0 288h620v62H0z" fill="#b87a3f"/><path d="M0 288h620v9H0z" fill="#efbd83"/>
  ${P.map((p,i)=>{const x=two?[90,362][i]:250;return `<path d="M${x} 340l14-34h92l10 34z" fill="#fffaf0"/><path d="M${x+24} 316h62M${x+20} 326h76" stroke="#8d8071" stroke-width="3"/><path d="M${x+134} 300h22l-3 34h-16z" fill="#d6ecf5"/><path d="M${x+135} ${p.warm?312:322}h20l-2 ${p.warm?22:12}h-16z" fill="#7cc4ea"/>`}).join('')}</svg>`}
function room(){const P=ps();if(!P.length)return;const two=P.length===2,left=Math.min(...P.map(p=>p.ivLeft)),done=id=>P.every(p=>p.ivLog.some(x=>x.id===id));
  const bub=p=>{const s=ROOM.say[p.id];return `<div class="hsay" aria-live="polite">${two?`<b>${G.esc(p.n)}</b>`:''}${G.esc(s.a)}${s.act?`<i>（${G.esc(s.act)}）</i>`:''}${s.f&&p.ivLeft>0?`<button data-hd="fol" data-who="${p.id}">追問：${G.esc(s.f[0])}</button>`:''}</div>`};
  const qs=ROOM.tab==='cv'?P.flatMap(p=>marks(p).filter(i=>!p.ivLog.some(x=>x.id==='cv:'+i)).map(i=>({id:'cv:'+i,who:p.id,q:(two?p.n+'，':'')+cv(p)[i].q}))):ROOM.tab==='t'?(two&&P[0].role!==P[1].role?P.flatMap(p=>tech(p).map((q,i)=>({id:'t:'+i,who:p.id,q:p.n+'，'+q[0]})).filter(q=>!p.ivLog.some(x=>x.id===q.id))):tech(P[0]).map((q,i)=>({id:'t:'+i,q:q[0]})).filter(q=>!done(q.id))):ASK.filter(q=>!done(q.id));
  const tab=(k,n)=>`<button data-hd="tab" data-i="${k}" class="${ROOM.tab===k?'on':''}">${n}</button>`;
  G.showModal(`<div class="hroom">${scene(P)}</div>${ROOM.you?`<p class="hyou">你：${G.esc(ROOM.you)}</p>`:'<div style="height:16px"></div>'}<div class="${two?'htwo':''}">${P.map(bub).join('')}</div>
  ${left>0?`<div class="row"><b>還能問 ${left} 題</b><span class="mut" style="font-size:14px">追問也算一題</span></div>${P.some(p=>!p.warm)?`<button class="choice" data-hd="warm">倒杯水，先聊兩句<small>不算一題。緊張的人會放鬆，緊張不代表說謊</small></button>`:''}
  <div class="htabs">${tab('cv','問履歷')}${tab('t','考實力')}${tab('m','問想法')}</div>${qs.map(q=>`<button class="choice" data-hd="ask" data-i="${q.id}" ${q.who?`data-who="${q.who}"`:''}>${G.esc(q.q)}</button>`).join('')||`<p class="mut">${ROOM.tab==='cv'?'你沒有在履歷上圈東西。下面可以再拿起履歷來圈。':'這類問題問完了。'}</p>`}`:'<p><b>問完了。</b>照你聽到的，決定要不要用這個人。</p>'}
  ${!two&&!P[0].asked?`<button class="choice" data-hd="rev">「換你，有什麼想問我的嗎？」<small>不算一題。你怎麼回答，會影響對方想不想來</small></button>`:''}
  <div class="row" style="margin-top:12px">${P.map(p=>`<button class="p" data-offer="${p.id}">錄取${two?G.esc(p.n):ta(p)}，談條件</button>`).join('')}${P.map(p=>`<button data-hd="cv" data-who="${p.id}">看${two?G.esc(p.n)+'的':''}履歷</button>`).join('')}${two?`<button data-hd="none">兩個都不要</button>`:`<button data-hd="toss" data-who="${P[0].id}">請${ta(P[0])}回去</button>`}<button data-close>先到這裡，再想想</button></div>`)}
function speak(p,r,id,q){
  let m=r.m||'talk',act=r.act||'';
  if(p.ner&&!p.warm){if(!r.lie||m==='proud')m='nerv';act=act||`${ta(p)}的聲音有點抖，一直在搓手。`}
  ROOM.say[p.id]={a:r.a,act,m,f:r.f,fid:id,lie:r.lie};p.ivLeft--;p.ivLog.push({id,q,a:r.a+(act?`（${act}）`:''),c:'mut'});
  if(r.rw)p.rv.want=1;if(id==='leave'&&p.hon>=8)p.rv.hon=p.hon}
function ask(id,who){const P=who?[G.findP(who)]:ps();if(!P.every(p=>p&&p.ivLeft>0))return;const q=qText(P[0],id);ROOM.you=q;
  if(who&&ps().length===2)for(const p of ps())if(p.id!==who){ROOM.say[p.id]={a:'',act:`${ta(p)}在旁邊聽。`,m:''};p.ivLeft--}
  for(const p of P)speak(p,ans(p,id),id,q);G.save();room()}
function fol(p){const s=ROOM.say[p.id];if(!s||!s.f||p.ivLeft<1)return;const[q,a,act,m]=s.f;ROOM.you=q;
  if(ps().length===2)for(const o of ps())if(o!==p){ROOM.say[o.id]={a:'',act:`${ta(o)}在旁邊聽。`,m:''};o.ivLeft--}
  if(s.lie){p.rv.hon=p.hon;p.rv.honLow=1;p.caught=1}if(s.fid==='want')p.rv.want=1;
  p.ivLeft--;p.ivLog.push({id:s.fid+'+',q,a:a+(act?`（${act}）`:''),c:'mut'});ROOM.say[p.id]={a,act,m:m||'talk'};G.save();room()}
function warm(){for(const p of ps())if(!p.warm){p.warm=1;ROOM.say[p.id]=p.ner?{a:'「謝謝。不好意思，我面試都會很緊張。」',act:`${ta(p)}喝了一口水，肩膀放鬆了。`,m:'smile'}:{a:pk(p,'wm',['「謝謝，外面停車真不好找。」','「謝謝，這杯水來得剛好。」','「謝謝，你們這裡很好找。」']),act:'',m:'smile'}}ROOM.you='路上還好嗎？先喝杯水。';G.save();room()}
function rev(p){const run=G.runway(),q=p.want==='股份'?'「公司以後做大了，老員工會分到什麼？」':run<6?'「我想知道，公司現在的錢還能撐多久？」':'「上一個離開的人，是為什麼走的？」';ROOM.you='換你，有什麼想問我的嗎？';ROOM.rq=q;
  G.showModal(`<div class="hroom">${scene([p])}</div><p class="hyou">你：換你，有什麼想問我的嗎？</p><div class="hsay">${q}</div>${[['0','老實回答，好的壞的都講'],['1','講得很漂亮，先把人騙進來'],['2','「這個以後再說」，跳過去']].map(([i,t])=>`<button class="choice" data-hd="revd" data-who="${p.id}" data-i="${i}">${t}</button>`).join('')}`)}
function revd(p,i){p.asked=1;const run=G.runway(),T=ta(p);
  if(i===0){p.loy=Math.min(95,p.loy+8);p.bon=run<3?-.03:.02;ROOM.say[p.id]={a:run<3?'「原來這麼緊。謝謝你老實跟我說，我要想一下。」':'「謝謝你老實說，這樣我比較放心。」',act:`${T}點了點頭。`,m:run<3?'':'smile'}}
  if(i===1){if(p.sk>=7&&hh(p,'rv')%2){p.bon=-.06;ROOM.say[p.id]={a:'「是喔……可是我來之前有先問過人。」',act:`${T}的笑容淡掉了。`,m:'mad'}}else{p.bon=.06;p.fooled=1;ROOM.say[p.id]={a:'「哇，聽起來很不錯！」',act:`${T}眼睛亮了起來。`,m:'smile'}}}
  if(i===2){p.bon=-.02;ROOM.say[p.id]={a:'「喔……好。」',act:`${T}把原子筆收起來。`,m:'away'}}
  ROOM.you=['我老實說……','我們公司超穩的，很快就要上市了。','這個以後再說。'][i];G.save();room()}
// 錄取後第一週：真實能力揭曉
function reveal(p){if(!p.iv&&!p.cv)return'';const T=ta(p),s=p.sk,lie=(p.cv||[]).find(l=>l.lie);let t=`<p><b>第一週就看得出來：${T}的真實能力是 ${s} 分。</b><br>`;
  t+=s>=7?(p.iv?'你看對人了，'+T+'講的步驟是真的做過。':'你沒面試就撿到寶，這次運氣很好。'):s>=5?'中規中矩，帶一下會更好。':p.iv?'面試時講不出具體步驟，那就是線索。':'沒有面試就錄取，這就是代價。';
  if(p.hon<=4&&lie&&p.caught)t+=`<br>${T}說謊你當場就抓到了，還是用了${T}，重要的錢和帳先不要交給${T}。`;else if(p.hon<=4&&lie&&hh(p,'rr')%2)t+=`<br>同事私下說，${T}履歷上「${G.esc(lie.t)}」那一行，好像不太對。`;
  if(p.fooled)t+=`<br>${T}發現公司跟你說的不一樣，忠誠度掉了不少。`;return t+'</p>'}
document.addEventListener('click',e=>{const b=e.target.closest('[data-hd]');if(!b||!G||!G.S||G.S.over)return;const p=b.dataset.who&&G.findP(b.dataset.who),i=b.dataset.i,a=b.dataset.hd;if(b.dataset.who&&!p)return;
  ({cv:()=>read(p),sel:()=>{pickN=pickN.includes(p.id)?pickN.filter(x=>x!==p.id):[...pickN,p.id].slice(-2);G.redraw()},pick2:()=>{pickN=[];G.redraw()},unsel:()=>{pickN=null;G.redraw()},duo:()=>enter(pickN),hrlook,
   mark:()=>{const k=marks(p),n=+i;if(k.includes(n))p.mk=k.filter(x=>x!==n);else if(k.length<3)k.push(n);else return;const t=$('#mbox').scrollTop;G.save();read(p);$('#mbox').scrollTop=t},
   in:()=>enter([p.id]),keep:()=>{p.keep=!p.keep;G.close()},toss:()=>{toss(p);G.close()},none:()=>{ps().forEach(x=>toss(x));G.close()},
   tab:()=>{ROOM.tab=i;const t=$('#mbox').scrollTop;room();$('#mbox').scrollTop=t},ask:()=>ask(i,b.dataset.who),fol:()=>fol(p),warm,rev:()=>rev(ps()[0]),revd:()=>revd(p,+i)})[a]()});
return{desk,reveal,ta,person,hh,pk,count:S=>S.pool.filter(p=>!p.keep&&!p.iv).length}})();
