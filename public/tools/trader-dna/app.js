(function(){const r=document.documentElement,b=document.getElementById('theme');
const cur=()=>r.dataset.theme||(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light');
const lab=()=>{b.textContent=cur()==='dark'?'Light theme':'Dark theme'};
b.onclick=()=>{const n=cur()==='dark'?'light':'dark';r.dataset.theme=n;try{localStorage.setItem('tdna-theme',n)}catch(e){}lab()};lab()})();


const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const inr=n=>(n<0?'-':'')+'₹'+Math.abs(Math.round(n)).toLocaleString('en-IN');
const pct=n=>Math.round(n*100);
const avg=a=>a.length?a.reduce((x,y)=>x+y,0)/a.length:null;
const ramp=(x,a,b)=>x==null?null:Math.max(0,Math.min(1,(x-a)/(b-a)));
const inv=v=>v==null?null:1-v;
const tri=(x,a,m,b)=>x==null?null:(x<=a||x>=b)?0:x<m?(x-a)/(m-a):(b-x)/(b-m);
const wsum=p=>{let tw=0,aw=0,s=0;p.forEach(([w,f])=>{tw+=w;if(f!=null){aw+=w;s+=w*f}});return aw/tw<.6?0:s/aw};
const days=(a,b)=>Math.round((Date.parse(b)-Date.parse(a))/864e5);
(function(){const W=440,H=330,N=30,A=100;let s=`<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="A double helix built from candlesticks">`;
for(let i=0;i<N;i++){const x=18+i*(W-36)/(N-1),ph=i*.46,y1=H/2+Math.sin(ph)*A,y2=H/2-Math.sin(ph)*A,d=(Math.cos(ph)+1)/2,h1=10+d*14,h2=10+(1-d)*14,o1=(.32+.68*d).toFixed(2),o2=(.32+.68*(1-d)).toFixed(2);
 s+=`<line class="rung" style="animation-delay:${i*90}ms" x1="${x.toFixed(1)}" x2="${x.toFixed(1)}" y1="${y1.toFixed(1)}" y2="${y2.toFixed(1)}"/>`;
 s+=`<g opacity="${o1}"><line x1="${x.toFixed(1)}" x2="${x.toFixed(1)}" y1="${(y1-h1/2-5).toFixed(1)}" y2="${(y1+h1/2+5).toFixed(1)}" stroke="#ff7a1a" stroke-width="1.4"/><rect x="${(x-3.5).toFixed(1)}" y="${(y1-h1/2).toFixed(1)}" width="7" height="${h1.toFixed(1)}" rx="1.5" fill="#ff7a1a"/></g>`;
 s+=`<g opacity="${o2}"><line x1="${x.toFixed(1)}" x2="${x.toFixed(1)}" y1="${(y2-h2/2-5).toFixed(1)}" y2="${(y2+h2/2+5).toFixed(1)}" style="stroke:var(--fg)" stroke-width="1.4"/><rect x="${(x-3.5).toFixed(1)}" y="${(y2-h2/2).toFixed(1)}" width="7" height="${h2.toFixed(1)}" rx="1.5" style="fill:var(--bg);stroke:var(--fg)" stroke-width="1.4"/></g>`}
$('#art').innerHTML=s+'</svg>'})();
/* ---------- universal importer ---------- */
const NORM=s=>String(s==null?'':s).toLowerCase().replace(/[^a-z0-9]/g,'');
const AL={
 symbol:['symbol','tradingsymbol','scripname','scripsymbol','stockname','stocksymbol','scrip','stock','securityname','security','instrumentname','instrument','companyname','company','assetname','contract','script','name'],
 side:['tradetype','buysell','buyorsell','buysellindicator','bs','side','transactiontype','transtype','action','tradeside','direction','type'],
 qty:['quantity','qty','tradedqty','tradedquantity','tradequantity','filledqty','executedqty','netqty','noofshares','qtytraded','shares','units'],
 price:['price','tradeprice','tradedprice','executionprice','executedprice','avgprice','averageprice','avgtradeprice','netrate','marketrate','rate'],
 value:['tradevalue','value','amount','turnover','netamount','grossamount','totalvalue','tradeamount'],
 date:['tradedate','date','orderdate','executiondate','transactiondate','tradingdate','businessdate','executiondateandtime','orderdatetime','tradedatetime','datetime','timestamp'],
 time:['orderexecutiontime','executiontime','tradetime','ordertime','exchangetime','tradingtime','time'],
 oid:['orderid','ordernumber','orderno','exchangeorderno','exchangeorderid','ordernum'],
 exch:['exchange','exch'],
 series:['series'],
 seg:['segment','instrumenttype'],
 isin:['isin','isincode']
};
const FLABEL={symbol:'Stock symbol',side:'Buy / Sell',qty:'Quantity',price:'Price per share',value:'Trade value',date:'Trade date',time:'Time',oid:'Order ID',exch:'Exchange',series:'Series',seg:'Segment',isin:'ISIN'};
function hscore(h,f){const n=NORM(h);if(!n)return 0;const a=AL[f],i=a.indexOf(n);if(i>=0)return 1000-i;
  if(f=='value')return 0;
  for(let j=0;j<a.length;j++)if(a[j].length>=6&&n.includes(a[j]))return 500-j;return 0}
function mapColumns(headers){
  const pairs=[];Object.keys(AL).forEach(f=>headers.forEach((h,c)=>{const s=hscore(h,f);if(s>0)pairs.push([s,f,c])}));
  pairs.sort((x,y)=>y[0]-x[0]);const map={},used=new Set();
  pairs.forEach(([s,f,c])=>{if(map[f]==null&&!used.has(c)){map[f]=c;used.add(c)}});return map}
function findHeader(table){
  let best={i:-1,n:0};
  for(let i=0;i<Math.min(40,table.length);i++){const r=table[i]||[];const hs=r.map(x=>String(x==null?'':x));
    let n=0;['symbol','side','qty','price','date'].forEach(f=>{if(hs.some(h=>hscore(h,f)>0)||(f=='price'&&hs.some(h=>hscore(h,'value')>0)))n++});
    if(n>best.n)best={i,n}}
  if(best.n>=3)return best.i;
  let bi=0,bc=0;for(let i=0;i<Math.min(15,table.length);i++){const c=(table[i]||[]).filter(x=>typeof x=='string'&&x.trim()).length;if(c>bc){bc=c;bi=i}}return bi}
function sideOf(v){if(v==null)return null;const s=String(v).trim().toUpperCase();
  if(['B','BUY','BOUGHT','PURCHASE','BY','1','+1','LONG'].includes(s)||/^(BUY|BOUGHT)/.test(s))return'buy';
  if(['S','SELL','SOLD','SALE','-1','SHORT'].includes(s)||/^(SELL|SOLD)/.test(s))return'sell';return null}
const num=v=>{if(typeof v=='number')return v;if(v==null)return NaN;let s=String(v).trim();if(/^\(.*\)$/.test(s))s='-'+s.slice(1,-1);return parseFloat(s.replace(/[,\s₹]/g,''))};
const pad=n=>String(n).padStart(2,'0');
const MON={jan:1,feb:2,mar:3,apr:4,may:5,jun:6,jul:7,aug:8,sep:9,oct:10,nov:11,dec:12};
function parseDT(v){
  if(v==null||v==='')return{};
  if(typeof v=='number'){
    if(v>20000&&v<80000){const D=new Date(Math.round((v-25569)*864e5)),iso=D.toISOString();return{d:iso.slice(0,10),t:v%1?iso.slice(11,19):null}}
    if(v>0&&v<1){const s=Math.round(v*86400);return{t:pad(Math.floor(s/3600))+':'+pad(Math.floor(s%3600/60))+':'+pad(s%60)}}
    return{}}
  let s=String(v).trim(),t=null,d=null;
  const tm=s.match(/(\d{1,2}):(\d{2})(?::(\d{2}))?(?:\.\d+)?\s*([AaPp]\.?[Mm])?/);
  if(tm){let h=+tm[1];if(tm[4]){const pm=/p/i.test(tm[4]);if(pm&&h<12)h+=12;if(!pm&&h==12)h=0}t=pad(h)+':'+tm[2]+':'+(tm[3]||'00');s=s.replace(tm[0],' ')}
  s=s.replace(/T/g,' ');let m;
  const Y=y=>{y=+y;return y<100?2000+y:y};
  if(m=s.match(/(\d{4})[-\/.](\d{1,2})[-\/.](\d{1,2})/))d=m[1]+'-'+pad(m[2])+'-'+pad(m[3]);
  else if(m=s.match(/(\d{1,2})[-\/. ]+([A-Za-z]{3,9})[-\/. ,]+(\d{2,4})/)){const mo=MON[m[2].slice(0,3).toLowerCase()];if(mo)d=Y(m[3])+'-'+pad(mo)+'-'+pad(m[1])}
  else if(m=s.match(/(\d{1,2})[-\/.](\d{1,2})[-\/.](\d{2,4})/)){let a=+m[1],b=+m[2];if(b>12&&a<=12){const x=a;a=b;b=x}d=Y(m[3])+'-'+pad(b)+'-'+pad(a)}
  else if(m=s.match(/\b(\d{4})(\d{2})(\d{2})\b/))d=m[1]+'-'+m[2]+'-'+m[3];
  if(t=='00:00:00')t=null;
  return{d,t}}
function cleanSym(raw){let s=String(raw).trim().toUpperCase(),ex='',ser='',m;
  if(m=s.match(/^(NSE|BSE|NFO|BFO|MCX|CDS):(.+)$/)){ex=m[1];s=m[2]}
  if(m=s.match(/^(.+)-(EQ|BE|BZ|SM|ST|XT|N\d)$/)){s=m[1];ser=m[2]}
  return{sym:s.trim(),ex,ser}}
const isDeriv=(s,ex,seg)=>/^(NFO|BFO|MCX|CDS)$/.test(ex)||/^(FO|FNO|NFO|BFO|CD|CDS|COM|MCX)$/i.test(String(seg||'').trim())||/FUT$/.test(s)||/\d(CE|PE)$/.test(s)||/\d{2}(JAN|FEB|MAR|APR|MAY|JUN|JUL|AUG|SEP|OCT|NOV|DEC)\d{0,2}/.test(s)&&/(CE|PE|FUT)$/.test(s);
function parseDelimited(text){
  text=text.replace(/^\uFEFF/,'');const first=text.split(/\r?\n/).slice(0,15).join('\n');
  const cnt=d=>(first.match(new RegExp(d=='|'?'\\|':d=='\t'?'\t':d,'g'))||[]).length;
  const D=[',','\t',';','|'].sort((a,b)=>cnt(b)-cnt(a))[0];
  const rows=[];let r=[],c='',q=false;
  for(let i=0;i<text.length;i++){const ch=text[i];
    if(q){if(ch=='"'){if(text[i+1]=='"'){c+='"';i++}else q=false}else c+=ch}
    else if(ch=='"')q=true;else if(ch==D){r.push(c.trim());c=''}
    else if(ch=='\n'||ch=='\r'){if(ch=='\r'&&text[i+1]=='\n')i++;r.push(c.trim());rows.push(r);r=[];c=''}
    else c+=ch}
  if(c!==''||r.length){r.push(c.trim());rows.push(r)}
  return rows.filter(r=>r.some(x=>x!==''))}
function extract(table,h,map,signed){
  const rows=[];let total=0,skD=0,skB=0;
  const g=(r,f)=>map[f]==null?'':r[map[f]];
  for(let i=h+1;i<table.length;i++){const r=table[i];if(!r||r.every(x=>x===''||x==null))continue;total++;
    const cs=cleanSym(g(r,'symbol'));let qty=num(g(r,'qty')),px=map.price!=null?num(g(r,'price')):NaN;
    if(!(px>0)&&map.value!=null&&qty){px=Math.abs(num(g(r,'value')))/Math.abs(qty)}
    if(!cs.sym||!isFinite(qty)||!qty||!(px>0)){skB++;continue}
    let side=map.side!=null?sideOf(g(r,'side')):null;
    if(!side&&signed)side=qty<0?'sell':'buy';
    if(!side){skB++;continue}
    const ex=(cs.ex||String(g(r,'exch')||'')).toUpperCase(),seg=g(r,'seg');
    if(isDeriv(cs.sym,cs.ex||ex,seg)){skD++;continue}
    const dt=parseDT(g(r,'date')),tt=map.time!=null?parseDT(g(r,'time')):{};
    const d=dt.d||tt.d;if(!d){skB++;continue}
    const t=tt.t||dt.t;
    rows.push({symbol:cs.sym,trade_type:side,quantity:Math.abs(qty),price:px,trade_date:d,order_execution_time:t?d+'T'+t:'',order_id:map.oid!=null?String(g(r,'oid')):'',exchange:ex,series:String(g(r,'series')||cs.ser||'').toUpperCase()})}
  if(rows.length>1&&rows[0].trade_date>rows[rows.length-1].trade_date)rows.reverse();
  return{rows,total,skD,skB}}
function ingest(table,name){
  const h=findHeader(table),headers=(table[h]||[]).map(x=>String(x==null?'':x).trim()),map=mapColumns(headers);
  const body=table.slice(h+1,h+301);
  const sc=c=>{let k=0,t=0,b=0,s=0;body.forEach(r=>{const v=r[c];if(v===''||v==null)return;t++;const x=sideOf(v);if(x){k++;x=='buy'?b++:s++}});return{r:t?k/t:0,b,s}};
  if(map.side!=null&&sc(map.side).r<.8)delete map.side;
  if(map.side==null){for(let c=0;c<headers.length;c++){if(Object.values(map).includes(c))continue;const x=sc(c);if(x.r>=.9&&x.b&&x.s){map.side=c;break}}}
  const signed=map.side==null&&map.qty!=null&&body.some(r=>num(r[map.qty])<0);
  const ok=map.symbol!=null&&map.qty!=null&&(map.price!=null||map.value!=null)&&map.date!=null&&(map.side!=null||signed);
  const ctx={table,h,headers,map,signed,name};
  if(!ok)return{need:ctx};
  const x=extract(table,h,map,signed);
  if(!x.rows.length)return{need:ctx};
  return{ctx,...x,hasTime:x.rows.some(r=>r.order_execution_time)}}
function parseCSV(t){const r=ingest(parseDelimited(t),'file');return r.rows||[]}

/* ---------- the 14 characters ---------- */
const CH={
momentum:{n:'The Momentum Chaser',t:'Buys strength, cuts weakness, repeats.',
 i:[['Mark Minervini (SEPA)','Buys breakouts near 52-week highs with stops typically 5 to 10% away.'],['William O\'Neil (CAN SLIM)','Sell any position 7 to 8% below your buy price, no debate.'],['Kristjan Qullamaggie','Trades flag breakouts and episodic pivots, exits on the 10 or 20-day average.']],
 d:'You buy stocks that are already moving and add when they keep moving. Losses are cut quickly and winners are given a short leash.',
 p:'You trust price over opinion. Strength feels like confirmation, so you are comfortable paying up. The risk is FOMO: chasing extended moves and buying at the top of a run.',
 b:['FOMO','Recency bias','Overconfidence'],
 s:['Acts on confirmation, not hope','Small, defined losses','Rides leaders while they lead'],
 w:['Chases extended moves','Whipsaws in choppy markets','Exits winners early on shakeouts'],
 f:['Buy within a few percent of a clean pivot, never far above it','Trail winners with a moving average instead of a gut exit','Cut size when the broader market stops confirming breakouts']},
stage2:{n:'The Stage 2 Trend Rider',t:'Few wins, giant winners, patient exits.',
 i:[['Stan Weinstein (Stage Analysis)','Stage 2 is price above a rising 30-week average. Hold it, exit on a breakdown.'],['Mark Minervini','Trend template: price above rising 50, 150 and 200-day averages and near 52-week highs.'],['Ed Seykota','Buys when a trend begins and exits only when it truly ends, with strict stops.']],
 d:'You lose small and often, then let a handful of big winners carry the whole book. Winners are held for weeks or months while losers are cut early.',
 p:'You accept being wrong most of the time. Your edge is emotional: you can sit through a winner\'s pullbacks and take many small stops without losing faith. That is rarer than any indicator.',
 b:['Loss aversion (managed)','Regret after early exits','Streak fatigue'],
 s:['Big payoff relative to losses','Holds winners longer than losers','Tolerates a low hit rate'],
 w:['A long losing streak is psychologically heavy','Giving back open profit in a topping market','Too many open positions to track'],
 f:['Pre-define the stage-break exit (e.g., close under a rising long-term average)','Cap the number of simultaneous positions','Review every stop-out for entry quality, not just outcome']},
pyramid:{n:'The Pyramid Builder',t:'Adds only after the market proves you right.',
 i:[['Jesse Livermore','Add to winners, never average losers.'],['Richard Dennis and the Turtles','Add a unit each time price moves half an ATR in your favor, up to four units.']],
 d:'You scale into stocks that are working: the next buy is usually higher than your average cost. Risk grows only after profit exists.',
 p:'Adding to winners needs you to buy at a higher price than before, which feels uncomfortable. If you do it anyway, you are trading evidence, not ego. The danger is the last, biggest add near the top.',
 b:['Anchoring (overcome)','Overconfidence after streaks','Pride'],
 s:['Risk grows only when you are right','Builds size where the edge is','Avoids the sunk-cost trap'],
 w:['The largest add often comes near the peak','Average cost rises fast','One reversal hits the biggest size'],
 f:['Make each add smaller than the one before','Move the stop up with every add','Add only on a fresh signal, not just a higher price']},
swing:{n:'The Breakout Swinger',t:'In for days, out for a quick bite of the move.',
 i:[['Kristjan Qullamaggie','Breakout and episodic pivot swings held for days to weeks, trailed on short averages.'],['Pradeep Bonde','Episodic pivots: trade the gap on a real catalyst.']],
 d:'Your holding period is short but not intraday: days to a few weeks. You take what a move gives and move on.',
 p:'You like action with a defined end. Short holds keep you engaged and limit overnight dread, but each exit demands a new decision, and decision fatigue builds quietly.',
 b:['Impatience','Overtrading drift','Recency bias'],
 s:['Takes profits before reversals','Capital turns over quickly','Clear, short feedback loop'],
 w:['Misses the big runs','Costs add up with frequent turnover','Needs constant fresh setups'],
 f:['Sell a portion, hold the rest with a trailing stop','Track net P&L after all charges','Journal each setup to find your two best']},
dip:{n:'The Dip Averager',t:'Buys more when it falls.',
 i:[['Benjamin Graham (Mr. Market)','Buy more only if your own valuation says price is below value.'],['Warning from Livermore and O\'Neil','"Never average losses." O\'Neil calls advice to average down shameful.']],
 d:'Your add-on buys mostly land below your average cost. Falling prices feel like sales to you.',
 p:'A lower price feels like a discount, so you buy to bring the average down. It can be rational when the thesis is intact and valued independently, but it is a trap when the only reason is the price itself.',
 b:['Sunk-cost fallacy','Anchoring to your buy price','Hope bias'],
 s:['Sticks to convictions','Gets better entries when a thesis is right','Not shaken out by noise'],
 w:['Doubles exposure as a trade proves wrong','Losses can snowball','Capital tied up in laggards'],
 f:['Write why you would buy it today before every add-down','Set a hard cap on total size per stock','Add only after the thesis is re-checked, not after the price drops']},
value:{n:'The Value Accumulator',t:'Buys on weakness, holds for years, not weeks.',
 i:[['Benjamin Graham and Warren Buffett','Pay less than value and wait.'],['Rakesh Jhunjhunwala','Long-term investor in Indian equities.']],
 d:'You hold for a long time, trade rarely, and often add on dips. Your results lean on being right about businesses, not timing.',
 p:'You are comfortable being early and uncomfortable being busy. Patience is your edge, but it can slide into inertia where not selling is an unexamined decision.',
 b:['Status quo bias','Endowment effect','Confirmation bias'],
 s:['Low costs and low churn','Calm through volatility','Lets compounding work'],
 w:['Holds broken theses too long','Opportunity cost goes unnoticed','Few scheduled reviews'],
 f:['Review each holding monthly against a written thesis','Write exit conditions at purchase','Compare against a simple index alternative']},
conviction:{n:'The Conviction Concentrator',t:'A few big bets, sized with belief.',
 i:[['Paul Tudor Jones','Concentrates on high-conviction trades with strict risk management.'],['Stanley Druckenmiller','Concentrates on the biggest trends rather than spreading thin.']],
 d:'Most of your money sits in a handful of names. You decide first, then size up.',
 p:'Strong belief gives you size, but it can become attachment. Once a thesis is yours, contradicting evidence feels like an attack.',
 b:['Confirmation bias','Endowment effect','Overconfidence'],
 s:['Deep focus on chosen names','Meaningful size when right','Less noise trading'],
 w:['Concentration risk','Slow to admit a thesis is broken','One miss hurts a lot'],
 f:['Set a maximum percentage of capital per stock','Define what would prove you wrong before buying','Add to winners, not to losers']},
scalper:{n:'The Scalper',t:'In and out before the coffee cools.',
 i:[['Intraday scalpers','Tiny, repeated gains, flat by the close.']],
 d:'You open and close positions within the same session.',
 p:'You crave the feedback loop: act, see the result, repeat. Quick wins feel good, and the pace can hide how much brokerage and slippage quietly take.',
 b:['Instant-gratification bias','Overtrading','Illusion of control'],
 s:['No overnight risk','Fast reflexes','Tight stops force discipline'],
 w:['Costs eat small gains','Mental fatigue','One bad hour undoes a week'],
 f:['Track net P&L after all charges','Set a daily loss limit and stop when it is hit','Trade only your best two setups']},
churner:{n:'The Churner',t:'Activity feels like progress.',
 i:[['Barber and Odean research','Heavy trading is linked with weaker retail returns.']],
 d:'You place many orders per day. Volume is your style, and costs are your silent partner.',
 p:'Constant trading gives stimulation and a sense of control, but each order has a cost and each decision is another chance for an emotional error.',
 b:['Overtrading','Overconfidence','Illusion of control'],
 s:['Highly engaged','Learns by repetition','Adapts quickly'],
 w:['Costs and taxes pile up','Decision fatigue','Lower-quality entries'],
 f:['Set a maximum number of orders per day','Require a written reason for every trade','Take one no-trade day each week']},
fringe:{n:'The Fringe Hunter',t:'Drawn to the edges of the market.',
 i:[['Lottery-stock preference','Retail research finds a pull toward cheap, volatile stocks.']],
 d:'A large share of your trades are in low-priced or trade-for-trade counters where moves are sharp and liquidity is thin.',
 p:'The thrill is in the asymmetry. Cheap, thinly traded names promise outsized moves, and the lottery-ticket feeling is hard to resist, even though liquidity can trap you on the way out.',
 b:['Lottery-stock preference','Overconfidence','Herding'],
 s:['Comfortable with volatility','Finds overlooked stories','Small tickets limit single losses'],
 w:['Wide spreads and thin liquidity','Operator-driven swings','Exits can be hard'],
 f:['Check average daily volume before each entry','Size so a total loss does not hurt','Keep fringe bets to a fixed slice of capital']},
explorer:{n:'The Market Explorer',t:'Samples widely, commits lightly.',
 i:[['Diversification enthusiasts','Many small positions, little conviction.']],
 d:'You touch many different names with small, separate bets and rarely build size.',
 p:'Novelty excites you. Each new name feels like a fresh chance, so attention spreads thin and you avoid the discomfort of one big bet.',
 b:['Novelty seeking','Shiny-object bias','Diversification illusion'],
 s:['Curious and open-minded','Limits damage from one stock','Spots themes early'],
 w:['Shallow research per stock','Hard to track many positions','Gains diluted by tiny bets'],
 f:['Limit active positions to what you can truly follow','Write a one-line thesis for every stock','Find the three names that taught you most and size up there']},
cutter:{n:'The Profit Cutter',t:'Banks wins fast, lets losers breathe.',
 i:[['Disposition effect','Shefrin and Statman (1985), Odean (1998): selling winners too soon.']],
 d:'You win often, but your average win is smaller than your average loss.',
 p:'You love being right, so you bank gains quickly and avoid watching a win shrink. The same instinct lets losers breathe, so many small wins get erased by a few bigger losses.',
 b:['Disposition effect','Loss aversion','Regret avoidance'],
 s:['High hit rate','Locks in gains','Rarely gives back a winner'],
 w:['Wins smaller than losses','Misses the big runs','Edge vanishes after costs'],
 f:['Use a trailing stop instead of a gut exit','Aim for wins at least 1.5x your average loss','Take partial profits and hold the rest']},
bag:{n:'The Hopeful Holder',t:'Waits for break-even that may never come.',
 i:[['Disposition effect','Odean (1998): retail investors sell winners sooner than losers.']],
 d:'Your losing positions stay open noticeably longer than your winning ones.',
 p:'Selling a loser means admitting the mistake, so you wait for break-even. The hope feels free, but every day also costs capital and focus.',
 b:['Disposition effect','Sunk-cost fallacy','Hope bias'],
 s:['Not shaken out by noise','Sits through volatility'],
 w:['Losers held longer than winners','Capital stuck in dead positions','Small losses grow big'],
 f:['Place a stop at entry and honor it','Ask "would I buy this today?" before holding a loser','Set a maximum holding time for losing positions']},
revenge:{n:'The Revenge Re-Entrant',t:'Gets stopped out, jumps right back in.',
 i:[['Loss-chasing behavior','A common pattern after a stop-out: re-entering fast to win it back.']],
 d:'After selling at a loss, you often buy the same stock again within days.',
 p:'The loss feels unfinished. Re-buying quickly is an attempt to prove the exit was wrong or win the money back, which is emotion rather than a new setup.',
 b:['Loss chasing','Ego','Regret avoidance'],
 s:['Resilient after a loss','Stays engaged with ideas'],
 w:['Re-entries can be at worse prices','Compounds a bad day','Stops lose meaning'],
 f:['Impose a cooling-off period after any stop-out','Require a new, written setup before re-entering','Stop for the day after two losses in a row']}
};
/* ---------- analysis ---------- */
function analyze(rows){
  const T=rows.map(r=>{const has=!!r.order_execution_time,ts=has?r.order_execution_time:((r.trade_date||'')+'T00:00:00');const m=has?ts.match(/T(\d+):(\d+)/):null;
    return{sym:r.symbol,side:(r.trade_type||'').toLowerCase(),qty:+r.quantity,px:+r.price,date:r.trade_date||ts.slice(0,10),min:m?+m[1]*60+ +m[2]:null,ts,ex:r.exchange||'',ser:(r.series||'').toUpperCase(),oid:r.order_id||ts,val:+r.quantity * +r.price}})
   .filter(t=>t.sym&&(t.side=='buy'||t.side=='sell')&&t.qty>0&&t.px>0).sort((a,b)=>a.ts<b.ts?-1:a.ts>b.ts?1:0);
  if(!T.length)return null;
  const n=T.length,dset=new Set(T.map(t=>t.date)),nd=dset.size,lastDate=T[T.length-1].date;
  const om={},O=[];
  T.forEach(t=>{const k=t.oid+'|'+t.sym+'|'+t.side;let o=om[k];if(!o){o=om[k]={sym:t.sym,side:t.side,qty:0,val:0,date:t.date,min:t.min,ser:t.ser,ex:t.ex};O.push(o)}o.qty+=t.qty;o.val+=t.val});
  O.forEach(o=>o.px=o.val/o.qty);
  const buys=T.filter(t=>t.side=='buy'),sells=T.filter(t=>t.side=='sell');
  const bO=O.filter(o=>o.side=='buy'),sO=O.filter(o=>o.side=='sell');
  const bv=buys.reduce((a,t)=>a+t.val,0),sv=sells.reduce((a,t)=>a+t.val,0),tot=bv+sv;
  const bySym={};T.forEach(t=>bySym[t.sym]=(bySym[t.sym]||0)+t.val);
  const syms=Object.entries(bySym).sort((a,b)=>b[1]-a[1]);
  const bb={};buys.forEach(t=>bb[t.sym]=(bb[t.sym]||0)+t.val);
  const bs=Object.values(bb).sort((a,b)=>b-a),top1=bs[0]/bv,top3=bs.slice(0,3).reduce((a,b)=>a+b,0)/bv;
  const timed=T.filter(t=>t.min!=null),open45=timed.length?timed.filter(t=>t.min<=600).length/timed.length:null;
  const FR=['BE','BZ','T','XT','Z','ST','SM','X','IL','MT'];
  const fringe=T.filter(t=>FR.includes(t.ser)||t.px<50).length/n;
  const bse=T.filter(t=>/BSE/i.test(t.ex)).length/n;
  // position episodes (average-cost basis)
  const st={},eps=[];let up=0,dn=0,fl=0,unm=0,lossSells=0,rev=0;const lastLoss={};
  O.forEach(o=>{
    const s=st[o.sym]=st[o.sym]||{pos:0,cost:0,e:null};
    if(o.side=='buy'){
      const ll=lastLoss[o.sym];if(ll&&days(ll.date,o.date)<=3&&o.px>=ll.px*.995){rev++;lastLoss[o.sym]=null}
      if(s.pos>0){const d=o.px/(s.cost/s.pos)-1;if(d>.01)up++;else if(d<-.01)dn++;else fl++}
      if(s.pos<=0)s.e={sym:o.sym,start:o.date,end:null,pnl:0,sc:0};
      s.cost+=o.val;s.pos+=o.qty;
    }else{
      if(s.pos>0){const m=Math.min(o.qty,s.pos),ac=s.cost/s.pos;
        s.e.pnl+=(o.px-ac)*m;s.e.sc+=ac*m;s.e.end=o.date;
        if(o.px<ac*.99){lossSells++;lastLoss[o.sym]={date:o.date,px:o.px}}
        s.cost-=ac*m;s.pos-=m;if(o.qty>m)unm+=o.qty-m;
        if(s.pos<=1e-9){eps.push(s.e);s.e=null;s.pos=0;s.cost=0}
      }else unm+=o.qty;
    }
  });
  const openP=[];Object.entries(st).forEach(([sym,s])=>{if(s.pos>1e-9){openP.push({sym,age:days(s.e.start,lastDate)});if(s.e.sc>0)eps.push({...s.e,partial:true})}});
  eps.forEach(e=>{e.ret=e.sc?e.pnl/e.sc:0;e.hold=days(e.start,e.end||lastDate)});
  const W=eps.filter(e=>e.pnl>0),L=eps.filter(e=>e.pnl<0);
  const wr=eps.length?W.length/eps.length:null,aw=avg(W.map(e=>e.ret)),al=avg(L.map(e=>-e.ret));
  const payoff=aw!=null&&al?aw/al:(aw!=null&&W.length?4:null);
  const wH=avg(W.map(e=>e.hold)),lH=avg(L.map(e=>e.hold)),avgHold=avg(eps.map(e=>e.hold));
  const holdAll=avgHold!=null&&eps.length>=3?avgHold:avg(openP.map(p=>p.age));
  const pnl=eps.reduce((a,e)=>a+e.pnl,0);
  const addN=up+dn,addRate=bO.length?(up+dn+fl)/bO.length:0;
  const M={n,orders:O.length,days:nd,nsym:syms.length,eps:eps.length,wr,aw,al,payoff,wH,lH,avgHold,holdAll,pnl,
    up:addN>=3?up/addN:null,dn:addN>=3?dn/addN:null,addRate,addN,top1,top3,open45,fringe,bse,
    breadth:Math.min(1,syms.length/O.length),opd:O.length/nd,opsym:O.length/syms.length,
    intra:eps.length>=3?eps.filter(e=>e.hold==0).length/eps.length:null,
    holdRatio:wH&&lH?lH/wH:null,rev:lossSells>=3?rev/lossSells:null,lossSells,openN:openP.length,unm,ups:up,dns:dn};
  const el5=eps.length>=5;
  const g=(c,f)=>c?f:0;
  const sc={
    momentum:g(el5&&M.up!=null,wsum([[.30,ramp(M.up,.5,.8)],[.25,inv(ramp(al,.06,.15))],[.20,ramp(payoff,1,3)],[.15,inv(ramp(wH,20,60))],[.10,inv(ramp(lH,10,40))]])),
    stage2:g(el5,wsum([[.30,ramp(wH,30,75)],[.25,ramp(payoff,1.5,4)],[.20,inv(ramp(al,.08,.18))],[.15,ramp(M.up,.5,.8)],[.10,inv(ramp(wr,.4,.6))]])),
    pyramid:wsum([[.45,ramp(M.up,.55,.85)],[.30,ramp(addRate,.1,.4)],[.15,ramp(payoff,1,2)],[.10,ramp(top3,.3,.6)]]),
    swing:g(el5,wsum([[.40,tri(avgHold,1,8,30)],[.20,ramp(payoff,1,2.5)],[.15,inv(ramp(al,.06,.15))],[.10,ramp(M.opd,2,6)],[.15,tri(wr,.25,.45,.7)]])),
    dip:wsum([[.45,ramp(M.dn,.3,.7)],[.20,ramp(addRate,.1,.4)],[.15,ramp(al,.08,.2)],[.10,ramp(M.holdRatio,1,2)],[.10,inv(ramp(holdAll,60,150))]]),
    value:wsum([[.20,ramp(M.dn,.2,.6)],[.35,ramp(holdAll,40,120)],[.15,inv(ramp(M.opd,1,5))],[.20,ramp(wr,.4,.65)],[.10,inv(ramp(fringe,.1,.4))]]),
    conviction:wsum([[.40,ramp(top3,.35,.7)],[.25,ramp(top1,.15,.4)],[.20,ramp(addRate,.1,.4)],[.15,inv(ramp(M.breadth,.3,.8))]]),
    scalper:wsum([[.55,ramp(M.intra,.3,.8)],[.20,inv(ramp(avgHold,.5,3))],[.25,ramp(M.opd,4,15)]]),
    churner:wsum([[.45,ramp(M.opd,6,20)],[.20,inv(ramp(avgHold,2,15))],[.20,eps.length>=3?(pnl<=0?1:.3):null],[.15,ramp(M.opsym,1.2,3)]]),
    fringe:wsum([[.75,ramp(fringe,.12,.45)],[.25,ramp(al,.08,.2)]]),
    explorer:wsum([[.50,ramp(M.breadth,.3,.8)],[.30,inv(ramp(top3,.15,.4))],[.20,inv(ramp(addRate,.05,.3))]]),
    cutter:g(el5,wsum([[.35,ramp(wr,.5,.7)],[.45,inv(ramp(payoff,.6,1.2))],[.20,pnl<0?1:.3]])),
    bag:g(eps.length>=4&&L.length>=2,wsum([[.50,ramp(M.holdRatio,1,2.5)],[.30,ramp(al,.1,.25)],[.20,ramp(M.dn,.2,.5)]])),
    revenge:g(lossSells>=3&&M.opd<10,wsum([[.70,ramp(M.rev,.1,.4)],[.15,ramp(M.opd,3,8)],[.15,pnl<0?1:.3]]))
  };
  const rank=Object.entries(sc).sort((a,b)=>b[1]-a[1]);
  const tr={
    ...(open45!=null?{Speed:Math.min(100,open45*100)}:{}),
    Breadth:Math.min(100,M.breadth*100),
    Conviction:Math.min(100,top3*100),
    Risk:Math.min(100,fringe*200),
    Patience:holdAll!=null?Math.min(100,holdAll/90*100):0,
    Discipline:al!=null?Math.round(100*(1-ramp(al,.05,.2))):0,
    'Trend bias':M.up!=null?Math.round(M.up*100):0
  };
  return{T,O,M,sc,rank,tr,syms,bv,sv,tot,W,L,eps};
}
function story(a){
  const M=a.M,k=a.rank[0][0],S=[],Wk=[],F=[],E=[];
  if(M.open45!=null)E.push(`${pct(M.open45)}% of your trades came in the first 45 minutes after the open.`);
  E.push(`${M.nsym} different stocks across ${M.orders} orders over ${M.days} trading days.`);
  if(M.addN>=3)E.push(`Of ${M.addN} add-on buys, ${M.ups} were above your average cost (average-up) and ${M.dns} below it (average-down): ${pct(M.up)}% up.`);
  if(M.eps>=5){E.push(`Across ${M.eps} positions: ${pct(M.wr)}% winners, average win +${(M.aw*100).toFixed(1)}%, average loss -${(M.al*100).toFixed(1)}%, payoff ${M.payoff?M.payoff.toFixed(1):'-'}x.`);
    if(M.wH!=null&&M.lH!=null)E.push(`Winners were held ${Math.round(M.wH)} days vs ${Math.round(M.lH)} days for losers.`)}
  E.push(`Your largest 3 names took ${pct(M.top3)}% of buy value.`);
  if(M.fringe>.1)E.push(`${pct(M.fringe)}% of trades were in sub-₹50 or trade-for-trade/surveillance-series counters.`);
  if(M.rev!=null&&M.rev>.15)E.push(`${pct(M.rev)}% of loss-making exits were followed by buying the same stock again within 3 days.`);
  if(M.unm>0)E.push(`${Math.round(M.unm).toLocaleString('en-IN')} shares were sold with no matching buy in this file (older holdings).`);
  if(M.payoff>=2)S.push(`Payoff ratio of ${M.payoff.toFixed(1)}x: average wins are ${M.payoff.toFixed(1)} times the size of average losses.`);
  if(M.al!=null&&M.al<=.1)S.push(`Average loss held to -${(M.al*100).toFixed(1)}%, ${M.al<=.085?'within':'not far from'} the 7 to 8% loss limit O'Neil teaches.`);
  if(M.wH&&M.lH&&M.wH>M.lH*1.5)S.push(`You hold winners longer (${Math.round(M.wH)} days) than losers (${Math.round(M.lH)} days), the opposite of the disposition effect.`);
  if(M.up!=null&&M.up>=.6)S.push(`${pct(M.up)}% of your add-ons are added into strength.`);
  if(M.wr!=null&&M.wr>=.5)S.push(`${pct(M.wr)}% of your positions close in profit.`);
  if(M.wr!=null&&M.wr<.35)Wk.push(`Only ${pct(M.wr)}% of positions are winners, so long losing streaks are normal for you and test your nerve.`);
  if(M.payoff&&M.wr!=null&&M.eps>=5){const be=1/(1+M.payoff);
    if(M.wr<be){Wk.push(`At a ${M.payoff.toFixed(1)}x payoff you need about ${pct(be)}% winners to break even, and you are at ${pct(M.wr)}%. You are just below the line.`);F.push('Close the gap from either side: tighten entries to lift the hit rate, or let winners run a little longer and cut losers a little faster to lift the payoff.')}
    else S.push(`At a ${M.payoff.toFixed(1)}x payoff you need about ${pct(be)}% winners to break even, and you are at ${pct(M.wr)}%. The math is on your side.`);
    if(M.wr>=be&&M.pnl<0)Wk.push(`The math says profit but matched P&L is ${inr(M.pnl)}: check position sizing on losers versus winners.`)}
  else if(M.pnl<0&&M.eps>=5)Wk.push(`Matched P&L is ${inr(M.pnl)}: your wins have not yet covered your losses.`);
  if(M.openN>20)Wk.push(`${M.openN} positions are open at once, which is hard to monitor.`);
  if(M.dn!=null&&M.dn>=.3)Wk.push(`${pct(M.dn)}% of your add-ons are below cost (averaging down).`);
  if(M.holdRatio&&M.holdRatio>1.5)Wk.push(`Losers are held ${M.holdRatio.toFixed(1)}x longer than winners.`);
  if(M.opd>=8)Wk.push(`${M.opd.toFixed(1)} orders per day is a high activity level.`);
  if(M.fringe>.3)Wk.push(`${pct(M.fringe)}% of trades are in thin or low-priced counters.`);
  if(M.openN>20)F.push(`Cap open positions (for example at 10 to 12) so each one gets a real stop and a real review.`);
  if(M.addN>=3&&M.dns>0&&M.dn>=.25)F.push('Stop adding to positions that are below your average cost unless the written thesis has been re-checked.');
  return{S,Wk,F,E};
}
/* ---------- render ---------- */
function more(rows,lim){return rows.map((r,i)=>i>=lim?r.replace('class="','class="x ').replace(/^<tr>/,'<tr class="x">'):r).join('')}
function badges(M){const b=[];
  if(M.open45!=null&&M.open45>=.45)b.push('Opening-hour trader');
  if(M.up!=null&&M.up>=.6)b.push('Adds on strength');
  if(M.dn!=null&&M.dn>=.5)b.push('Adds on weakness');
  if(M.al!=null&&M.al<=.1)b.push(`Losses cut near -${(M.al*100).toFixed(0)}%`);
  if(M.wr!=null&&M.wr<.35&&M.payoff>=2)b.push('Low hit rate, big winners');
  if(M.wH&&M.lH&&M.wH>M.lH*1.5)b.push('Holds winners longer');
  if(M.fringe>.3)b.push('Fringe heavy');
  if(M.opd>=8)b.push('High activity');
  return b}
function render(a,demo,info){
  const M=a.M,[k,sk]=[a.rank[0],a.rank[1]],c=CH[k[0]],c2=CH[sk[0]],R=story(a);
  const conf=M.eps>=20||M.orders>=100?'High':M.eps>=8||M.orders>=30?'Medium':'Low';
  const top=Object.entries(a.tr).sort((x,y)=>y[1]-x[1])[0][0];
  const bk=Array(13).fill(0);a.T.forEach(t=>{if(t.min!=null)bk[Math.max(0,Math.min(12,Math.floor((t.min-555)/30)))]++});
  const mx=Math.max(1,...bk),lab=i=>{const m=555+i*30;return Math.floor(m/60)+':'+String(m%60).padStart(2,'0')};
  const smax=a.syms[0][1];
  const S=[...c.s,...R.S],Wk=[...c.w,...R.Wk],F=[...c.f,...R.F];
  const sy=a.syms.map(([s,v])=>`<div class="sym"><span>${esc(s)}</span><div class="bar"><i style="width:${v/smax*100}%"></i></div><span>${inr(v)}</span></div>`);
  const mt=a.rank.map(([id,v])=>`<div class="sym ${id==k[0]?'me':''}"><span>${CH[id].n.replace('The ','')}</span><div class="bar"><i style="width:${Math.round(v*100)}%"></i></div><span>${Math.round(v*100)}%</span></div>`);
  const lg=[...a.T].reverse().map(t=>`<tr><td>${esc(t.ts.slice(5,16).replace('T',' '))}</td><td>${esc(t.sym)}</td><td class="${t.side=='sell'?'sell':''}">${t.side.toUpperCase()}</td><td>${t.qty}</td><td>${inr(t.px)}</td></tr>`);
  const bd=badges(M);
    const chartHtml=M.open45==null?'':`
  <h3>When you trade</h3>
  <div class="chart">${bk.map(v=>`<div><i class="${v?'':'z'}" style="height:${v/mx*100}%"></i></div>`).join('')}</div>
  <div class="lbl">${bk.map((_,i)=>`<span>${i%2==0?lab(i):''}</span>`).join('')}</div>
  `;
  $('#out').innerHTML=`
  ${demo?'<div class="demo"><b>Demo with mock data.</b> These trades are made up to show what the tool does. Upload your own tradebook to see your character. <button type="button" id="own">Upload my file</button></div>':''}
  <section class="hero">
   <div class="eyebrow">Your trading character</div>
   <h2>${c.n}</h2><p class="tag">${c.t}</p><p class="desc">${c.d}</p>
   <div class="match"><span class="eyebrow">Match</span><div class="bar"><i style="width:${Math.round(k[1]*100)}%"></i></div><b>${Math.round(k[1]*100)}%</b></div>
   ${bd.length?`<div class="chips w" style="margin-top:12px">${bd.map(x=>`<span>${x}</span>`).join('')}</div>`:''}
   <p class="sub">Runner-up: <b>${c2.n}</b> (${Math.round(sk[1]*100)}%) · Confidence: <b>${conf}</b> (${M.orders} orders, ${M.days} trading days${M.eps?`, ${M.eps} positions`:''})</p>
   ${M.orders<30?'<div class="warn">Small sample: treat this as a first impression. A longer tradebook gives a sharper read.</div>':''}
   ${M.eps<5?'<div class="warn">Characters based on results (Stage 2 Trend Rider, Momentum Chaser, Breakout Swinger, Profit Cutter, Hopeful Holder) need at least 5 positions with both a buy and a sell in this file.</div>':''}
  </section>
  <h3>Inspired by</h3>
  <div class="insp">${c.i.map(([n,l])=>`<div><b>${n}</b>${l}</div>`).join('')}</div>
  <h3>Trade psychology</h3>
  <p class="psy">${c.p}</p>
  <div class="chips">${c.b.map(b=>`<span>${b}</span>`).join('')}</div>
  <h3>Trait profile</h3>
  ${Object.entries(a.tr).map(([n,v])=>`<div class="trait ${n==top?'top':''}"><span>${n}</span><div class="bar"><i style="width:${Math.round(v)}%"></i></div><span>${Math.round(v)}</span></div>`).join('')}
  <h3>Why this character</h3>
  <ul>${R.E.map(e=>`<li>${e}</li>`).join('')}</ul>
  <h3>Strengths and weaknesses</h3>
  <div class="two"><div class="box s"><h4>Strengths</h4><ul>${S.map(x=>`<li>${x}</li>`).join('')}</ul></div>
  <div class="box w"><h4>Weaknesses</h4><ul>${Wk.map(x=>`<li>${x}</li>`).join('')}</ul></div></div>
  <h3>What you can do better</h3>
  <div class="box fix"><ul>${F.map(x=>`<li>${x}</li>`).join('')}</ul></div>
  <h3>Numbers</h3>
  <div class="grid">
   <div class="stat"><b>${M.orders}</b><small>orders</small></div>
   <div class="stat"><b>${M.nsym}</b><small>stocks</small></div>
   <div class="stat"><b>${inr(a.bv)}</b><small>bought</small></div>
   <div class="stat"><b>${inr(a.sv)}</b><small>sold</small></div>
   <div class="stat"><b>${M.eps?pct(M.wr)+'%':'-'}</b><small>positions in profit</small></div>
   <div class="stat"><b>${M.payoff?M.payoff.toFixed(1)+'x':'-'}</b><small>payoff ratio</small></div>
   <div class="stat"><b>${M.eps?inr(M.pnl):'-'}</b><small>matched P&amp;L</small></div>
   <div class="stat"><b>${M.openN}</b><small>open positions</small></div>
  </div>
  <p class="sub">Matched P&amp;L only counts sells that match a buy inside this file. Shares sold from older holdings and positions still open are not included, so it is not your full P&amp;L.</p>
  ${chartHtml}
  <h3>Where the money went</h3>
  <div id="sy">${more(sy,5)}</div>
  ${sy.length>5?'<button type="button" id="sb">Load more</button>':''}
  <h3>How you scored on all 14</h3>
  <div id="mt">${more(mt,5)}</div>
  <button type="button" id="mb">Show all 14</button>
  <h3>Trade log</h3>
  <div class="tw"><div id="lg"><table><tr><th>Time</th><th>Symbol</th><th>Side</th><th>Qty</th><th>Price</th></tr>${more(lg,10)}</table></div></div>
  ${lg.length>10?'<button type="button" id="lb">Load more</button>':''}
  <h3>The 14 characters</h3>
  <div class="all">${Object.entries(CH).map(([id,v])=>`<div class="${id==k[0]?'me':''}"><b>${v.n}</b>${v.t}</div>`).join('')}</div>
  ${renderInfo(info)}
  <h3>Research behind the characters</h3>
  <ul class="src">
   <li><a href="https://www.gate.com/learn/articles/what-is-stan-weinstein-stage-analysis" target="_blank" rel="noopener">Stan Weinstein: the four stages and Stage 2</a></li>
   <li><a href="https://www.daytrading.com/mark-minervini-momentum-strategies" target="_blank" rel="noopener">Mark Minervini: trend template and momentum strategies</a></li>
   <li><a href="https://www.moneycrashers.com/can-slim-sell-rule/" target="_blank" rel="noopener">William O'Neil: the 7 to 8% sell rule</a></li>
   <li><a href="https://www.nasdaq.com/articles/how-nicolas-darvas-used-box-theory-to-20x-his-money" target="_blank" rel="noopener">Nicolas Darvas: box theory</a></li>
   <li><a href="https://www.turtletrader.com/average-up/" target="_blank" rel="noopener">Turtle traders: average up, never down</a></li>
   <li><a href="https://trendspider.com/learning-center/richard-dennis-turtle-trading-strategy/" target="_blank" rel="noopener">Richard Dennis: Turtle rules</a></li>
   <li><a href="https://www.advisorperspectives.com/articles/2026/07/06/market-wisdom-jesse-livermore" target="_blank" rel="noopener">Jesse Livermore: market wisdom</a></li>
   <li><a href="https://www.oreilly.com/library/view/trade-like-an/9780470616536/9780470616536_averaging_down.html" target="_blank" rel="noopener">Averaging down: O'Neil, Wyckoff and Livermore</a></li>
   <li><a href="https://www.livewiremarkets.com/wires/beyond-the-jargon-averaging-down" target="_blank" rel="noopener">Averaging down: the value-investing case</a></li>
   <li><a href="https://tikamalma.substack.com/p/qullamaggie-swing-trading-setups" target="_blank" rel="noopener">Qullamaggie: swing trading setups</a></li>
   <li><a href="https://www.frontiersin.org/journals/behavioral-economics/articles/10.3389/frbhe.2024.1345875/full" target="_blank" rel="noopener">The disposition effect among retail investors</a></li>
  </ul>
  <p class="sub"><button type="button" id="again">Analyze another file</button></p>`;
  [['sb','sy'],['lb','lg'],['mb','mt']].forEach(([b,t])=>{const e=$('#'+b);if(e)e.onclick=()=>{const o=$('#'+t).classList.toggle('open');e.textContent=o?'Show less':(b=='mb'?'Show all 14':'Load more')}});
  $('#up').hidden=true;
  const ob=$('#own');if(ob)ob.onclick=()=>{$('#out').innerHTML='';$('#up').hidden=false;$('#f').value='';$('#f').click()};
  $('#again').onclick=()=>{$('#out').innerHTML='';$('#up').hidden=false;$('#f').value=''};
  window.scrollTo({top:0,behavior:'smooth'});
}
function renderInfo(info){
  if(!info||!info.ctx)return '';
  const {ctx,total,rows,skD,skB,hasTime}=info,H=ctx.headers,m=ctx.map;
  const cols=Object.keys(m).filter(f=>FLABEL[f]).map(f=>`<div class="sym"><span>${FLABEL[f]}</span><span style="text-align:left;color:var(--fg)">${esc(H[m[f]]||('Column '+(m[f]+1)))}</span><span></span></div>`).join('');
  const notes=[`${rows.length} equity trades read from ${total} rows.`];
  if(skD)notes.push(`${skD} derivative (F&O, currency or commodity) rows were left out: this tool analyzes equity trades.`);
  if(skB)notes.push(`${skB} rows could not be read (totals, blanks or missing values).`);
  if(ctx.signed)notes.push('Buys and sells were read from the sign of the quantity.');
  if(!hasTime)notes.push('This file has no execution time, so timing insights (opening-hour habits and the time-of-day chart) are skipped.');
  if(m.price==null&&m.value!=null)notes.push('Price per share was worked out as trade value divided by quantity.');
  return `<h3>How your file was read</h3><ul>${notes.map(n=>`<li>${n}</li>`).join('')}</ul><div style="margin-top:10px">${cols}</div>`}
function showMapper(ctx,demo){
  const H=ctx.headers,opt=(sel,extra)=>`<option value="">(not in my file)</option>${extra||''}`+H.map((h,i)=>`<option value="${i}"${sel===i?' selected':''}>${esc(h||('Column '+(i+1)))}</option>`).join('');
  const F=[['symbol','Stock symbol or name',1],['side','Buy / Sell',1],['qty','Quantity',1],['price','Price per share (or trade value)',1],['date','Trade date',1],['time','Time (optional)',0],['oid','Order ID (optional)',0]];
  $('#up').hidden=true;
  $('#out').innerHTML=`<section class="hero"><div class="eyebrow">One quick step</div><h2 style="font-size:clamp(24px,5vw,34px)">Match your columns</h2><p class="desc">We could not recognize every column in this file. Tell us which column is which, and we will do the rest. Nothing leaves your device.</p>
  <div class="tw" style="margin-top:14px"><table style="min-width:0"><tr>${H.map(x=>`<th>${esc(x||'')}</th>`).join('')}</tr>${ctx.table.slice(ctx.h+1,ctx.h+4).map(r=>`<tr>${H.map((_,i)=>`<td>${esc(r[i]==null?'':r[i])}</td>`).join('')}</tr>`).join('')}</table></div>
  <div class="mapper">${F.map(([f,l,r])=>`<label><span>${l}${r?'':''}</span><select id="m_${f}">${f=='side'?opt(ctx.map.side,'<option value="signed"'+(ctx.signed?' selected':'')+'>Quantity is negative for sells</option>'):f=='price'?opt(ctx.map.price!=null?ctx.map.price:ctx.map.value):opt(ctx.map[f])}</select></label>`).join('')}</div>
  <p class="sub"><button type="button" id="mgo">Analyze my trades</button> <button type="button" id="mcancel">Choose another file</button></p></section>`;
  $('#mcancel').onclick=()=>{$('#out').innerHTML='';$('#up').hidden=false;$('#f').value=''};
  $('#mgo').onclick=()=>{
    const v=f=>{const x=$('#m_'+f).value;return x===''?null:x=='signed'?'signed':+x};
    const map={};['symbol','qty','date','time','oid'].forEach(f=>{const x=v(f);if(x!=null)map[f]=x});
    const pc=v('price');if(pc!=null){const isVal=/value|amount|turnover/i.test(H[pc]||'')&&ctx.map.price==null;if(isVal)map.value=pc;else map.price=pc}
    const sd=v('side');let signed=false;if(sd=='signed')signed=true;else if(sd!=null)map.side=sd;
    ['exch','series','seg','isin'].forEach(f=>{if(ctx.map[f]!=null)map[f]=ctx.map[f]});
    const miss=['symbol','qty','date'].filter(f=>map[f]==null);if(map.price==null&&map.value==null)miss.push('price');if(map.side==null&&!signed)miss.push('side');
    const e=$('#err');
    if(miss.length){e.textContent='Please choose a column for: '+miss.join(', ')+'.';e.hidden=false;return}
    const x=extract(ctx.table,ctx.h,map,signed);
    if(!x.rows.length){e.textContent='No trades could be read with those columns. Try different choices.';e.hidden=false;return}
    e.hidden=true;go({ctx:{...ctx,map,signed},...x,hasTime:x.rows.some(r=>r.order_execution_time)},demo)}}
function go(info,demo){const a=analyze(info.rows);if(!a)throw 0;render(a,demo,info)}
function runTable(table,name,demo){
  const e=$('#err');e.hidden=true;
  try{const r=ingest(table,name);if(r.need){showMapper(r.need,demo);return}go(r,demo)}
  catch(x){e.textContent='Could not read that file. It needs, at minimum, columns for stock, buy/sell, quantity, price and date.';e.hidden=false}}
function run(text,demo){runTable(parseDelimited(text),'file',demo)}
function readFile(file){
  if(!file)return;const e=$('#err');e.hidden=true;
  const ext=(file.name.split('.').pop()||'').toLowerCase();
  if(['xlsx','xls','xlsm'].includes(ext)){
    if(typeof XLSX=='undefined'){e.textContent='The Excel reader has not loaded (check your connection and reload), or save the file as CSV and upload that.';e.hidden=false;return}
    const r=new FileReader();r.onload=()=>{try{
      const wb=XLSX.read(new Uint8Array(r.result),{type:'array'});let pick=null,big=null;
      wb.SheetNames.forEach(n=>{const t=XLSX.utils.sheet_to_json(wb.Sheets[n],{header:1,raw:true,defval:''});if(!t.length)return;
        if(!big||t.length>big.length)big=t;
        if(!pick){const h=findHeader(t),hs=(t[h]||[]).map(x=>String(x));const m=mapColumns(hs);if(m.symbol!=null&&m.qty!=null)pick=t}});
      runTable(pick||big||[[]],file.name,false)}catch(x){e.textContent='Could not open that Excel file. Try saving it as CSV.';e.hidden=false}};
    r.readAsArrayBuffer(file)}
  else{const r=new FileReader();r.onload=()=>run(r.result,false);r.readAsText(file)}}
const up=$('#drop'),f=$('#f');
up.onclick=ev=>{if(ev.target.id!='sm')f.click()};
f.onchange=()=>readFile(f.files[0]);
$('#sm').onclick=ev=>{ev.stopPropagation();run(SAMPLE,true)};
['dragover','dragenter'].forEach(n=>up.addEventListener(n,e=>{e.preventDefault();up.classList.add('on')}));
['dragleave','drop'].forEach(n=>up.addEventListener(n,e=>{e.preventDefault();up.classList.remove('on')}));
up.addEventListener('drop',e=>readFile(e.dataTransfer.files[0]));
$('#chips').innerHTML=Object.values(CH).map(v=>`<span>${v.n.replace('The ','')}</span>`).join('');
$('#brand').onclick=e=>{e.preventDefault();$('#out').innerHTML='';$('#err').hidden=true;$('#up').hidden=false;$('#f').value='';window.scrollTo({top:0})};
