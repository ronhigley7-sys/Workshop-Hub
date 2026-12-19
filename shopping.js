// Shopping lists tab. Data lives in s.shopping so it saves locally and syncs with the rest of the hub.
// Seed rows: [name, quantity/note, price, section, done]
const shoppingSeed=[
{id:'lego-cnc-dust',name:'Lego shelf',note:'Lowe\'s Horseheads. Prices are estimates. The ¾" 2x4 ft plywood also makes the laptop shelf.',items:[
['¾" sanded plywood 4x8','Decks',65,'Lumber'],['¾" sanded plywood 2x4 ft','Ends, laptop shelf',38,'Lumber'],['¼" sanded plywood 4x8','Red panels',33,'Lumber'],
['1¼" pocket screws','',10,'Hardware',1],['1" brad nails','',6,'Hardware',1],['Wood glue','',8,'Hardware',1],
['Primer','1 qt',15,'Finish'],['Satin paint: red, blue, black','3 qt',70,'Finish'],['Yellow spray paint','',9,'Finish'],['Wood filler','',7,'Finish',1],['Sandpaper 120 and 220','',10,'Finish',1],['Mini rollers and brush','',12,'Finish'],["Painter's tape",'',7,'Finish',1]]},
{id:'laptop-holder',name:'CNC laptop holder',note:'The shelf board is cut from the ¾" 2x4 ft plywood on the Lego list.',items:[
['1x2 pine 6 ft','Laptop lip',4,'Lumber'],['Folding shelf brackets 12"','1 pair',25,'Hardware',1],['3" lag screws + washers','6',6,'Hardware'],['Hook-and-loop straps','',6,'Hardware']]},
{id:'dust-collection',name:'Dust collection',note:'Lowe\'s Horseheads. Prices are estimates.',items:[
['4" x 10 ft S&D PVC pipe','4 sticks, about $35 each',139,'Dust collection'],['4" S&D 45° wye','4',36,'Dust collection'],['4" S&D 45° elbow','6',24,'Dust collection'],['4" S&D coupling','3',12,'Dust collection'],['4" hose clamps','8',16,'Dust collection'],['Foil tape','',10,'Dust collection'],['Pipe hanger strap','',6,'Dust collection'],['Short screws for joints','',6,'Dust collection'],['Bare copper ground wire','',12,'Dust collection']]},
{id:'rip-sled',name:'Rip sled',note:'No prices yet. The plywood must give a 56" length, so a 2x4 ft panel is too short. Check offcuts and glue on hand first.',items:[
['¼" plywood','One piece 10¼" x 56"',0,'Lumber'],['½" plywood','Edge strip 2½" x 56" plus four 7¾" x 13-13/16"',0,'Lumber'],['¾" stock for cleat','1½" x 10"',0,'Lumber'],['Hold-down clamp bars with knobs','2',0,'Hardware'],['¼-20 T-bolts, about 3"','2 (skip if the clamps include them)',0,'Hardware'],['Wood screws for cleat','',0,'Hardware'],['Wood glue','',0,'Hardware']]},
{id:'crosscut-sled',name:'Crosscut sled',note:'No prices yet. Hardware for hold-downs here is separate from the Rip sled list.',items:[
['¼" plywood','30" x 24"',0,'Lumber'],['½" plywood','30" x 24"',0,'Lumber'],['¾" plywood','Fences (four 4" x 30") and triangle (20" x 10")',0,'Lumber'],['Hardwood for runners','2 at 24"',0,'Lumber'],['Scrap for guard block','About 4" x 4" x 5"',0,'Lumber'],
['Flip stop','1',0,'Hardware'],['Stick-on measuring tape','1',0,'Hardware'],['Hold-down clamp bars with knobs','2',0,'Hardware'],['¼-20 T-bolts, about 3"','2 (skip if the clamps include them)',0,'Hardware'],['Dowel pins','2',0,'Hardware'],['Wood screws','',0,'Hardware'],['Wood glue','',0,'Hardware']]},
{id:'stair-gate',name:'Stair gate',note:'From July. If the gate is now a single panel, recheck the hinge count. No prices yet.',items:[
['3" wide stock','18 linear ft',0,'Wood (¾" stock)'],['4" wide stock','5 linear ft',0,'Wood (¾" stock)'],['1½" wide stock','22 linear ft',0,'Wood (¾" stock)'],
['Heavy-duty hinges','3',0,'Hardware',1],['Self-closing gravity or spring latch','1',0,'Hardware'],['Latch strike for 2½" baluster','1',0,'Hardware'],['Wood or pocket screws','',0,'Hardware',1],['Lag screws','',0,'Hardware'],['Wood glue','',0,'Hardware',1],['Filler and finish','Optional',0,'Hardware',1]]},
{id:'picnic-table',name:'Round picnic table',note:'From June. HDPE lumber is special order or online.',items:[
['2x4x8 HDPE','20 boards',360,'HDPE lumber'],['2x4x10 HDPE','10 boards',220,'HDPE lumber'],['2x6x8 HDPE','12 boards',312,'HDPE lumber'],['4x4x8 HDPE post','6 posts',270,'HDPE lumber'],['¾" x 24" x 48" HDPE sheet','4 sheets',260,'HDPE lumber'],
['#10 x 3" stainless screws','3 boxes',44.97,'Hardware'],['#10 x 2" stainless screws','2 boxes',23.98,'Hardware'],['⅜" x 4" hex bolts, nuts, washers','2 packs',25.98,'Hardware'],['½" x 6" carriage bolts','1 pack',14.99,'Hardware'],['16" drawer slides','1 pair',19.99,'Hardware'],['1½" x 12" stainless piano hinge','2',17.98,'Hardware'],['Black drawer pull','1',6.99,'Hardware'],['3½" stainless cup holders','4',39.96,'Hardware'],['Stainless jack chain','2 ft',5.49,'Hardware'],['Small stainless eye screws','6 pack',4.99,'Hardware'],
['16 ft warm white 12V LED strip','1 roll',24.99,'Electrical'],['Outdoor 12V power adapter','1',18.99,'Electrical'],['Weatherproof junction box','2',16.98,'Electrical'],['25 ft outdoor cord 14/2','1',19.99,'Electrical'],['USB + GFCI outlet combo','1',34.99,'Electrical'],['Weatherproof electrical box','1',12.99,'Electrical'],['While-in-use GFCI cover','1',7.99,'Electrical'],['18/2 low-voltage wire','25 ft',9.99,'Electrical'],
['20" round basin or tub','1',39.99,'Cooler'],['1" rubber drain plug','1',3.49,'Cooler'],
['3½" hole saw','',14.99,'Tools and consumables'],['1½" hole saw','',8.99,'Tools and consumables'],['Jigsaw blades for plastic','5 pack',11.99,'Tools and consumables'],['Drill bit set for plastic','',14.99,'Tools and consumables'],['Countersink bit set','',9.99,'Tools and consumables'],['PL Premium adhesive','3 tubes',26.97,'Tools and consumables'],['Layout string + stakes','',5.99,'Tools and consumables']]},
{id:'dog-door',name:'Dog door panel',note:'Estimates, verify prices. The full 4x8 sheets leave plywood for other builds. Panel height depends on your measured track opening.',items:[
['¾" Baltic birch 4x8','Upper, lower, 3 rings',110,'Lumber'],['½" Baltic birch 4x8','Back layer and closing plate',80,'Lumber'],['1" XPS foam 2x2 ft','Tunnel liner',10,'Lumber'],['UHMW strip, about 1" x 6 ft','Bottom skid',15,'Lumber'],
['#8 x 1¼" screws','About 20',8,'Hardware'],['Biscuits #20','',8,'Hardware'],['#8 thumb screws','4, closing plate',8,'Hardware'],['Magnets ½" x ⅛" neodymium','8 pack',10,'Hardware'],['Steel strip ½" x 3 ft','Flap catch',8,'Hardware'],['Security bar or latch keeper','Slider lock',15,'Hardware'],
['1/16" clear flexible vinyl','24" x 24", for 2 flaps',30,'Weatherproofing'],['Pile weatherstrip ¼" x 20 ft','Slider edge',12,'Weatherproofing'],['Bulb seal, 20 ft','Panel edges',15,'Weatherproofing'],
['Epoxy sealer','Edges and end grain',20,'Finish'],['Exterior paint','1 qt',18,'Finish'],['Fiberglass screen + spline','Summer mesh ring',14,'Finish']]}
];
function shoppingAddMissing(d,id){let l=shoppingSeed.find(x=>x.id===id);if(!l||!Array.isArray(d.shopping)||d.shopping.some(x=>x.id===id))return false;d.shopping.push(shoppingFromSeed().find(x=>x.id===id));return true}
function shoppingFromSeed(){return shoppingSeed.map(l=>({id:l.id,name:l.name,note:l.note,items:l.items.map(r=>({n:r[0],q:r[1]||'',p:r[2]||0,s:r[3]||'',done:!!r[4]}))}))}
const shopMoney=v=>v?'$'+(Math.round(v*100)/100).toLocaleString(undefined,{minimumFractionDigits:v%1?2:0,maximumFractionDigits:2}):'';
let shopOpen=null,shopEdit=false,shopPick=new Set();
function shopStats(l){let left=l.items.filter(i=>!i.done);return{n:l.items.length,left:left.length,cost:left.reduce((t,i)=>t+(i.p||0),0)}}
function showShopping(){
  s.shopping??=[];
  if(shopOpen!==null&&!s.shopping[shopOpen])shopOpen=null;
  if(shopOpen!==null)return showShopList(shopOpen);
  app.innerHTML='<h2>Shopping lists</h2>'+(s.shopping.length?s.shopping.map((l,i)=>{let t=shopStats(l);return '<article><label style="display:flex;gap:10px;align-items:center;padding:0"><input type=checkbox style="width:24px;height:24px" '+(shopPick.has(i)?'checked ':'')+'onchange="shopPickToggle('+i+',this.checked)"><h3 style="margin:0">'+esc(l.name)+'</h3></label><p>'+t.left+' of '+t.n+' left'+(t.cost?' · about '+shopMoney(t.cost):'')+'</p><button onclick="shopGo('+i+')">Open list</button></article>'}).join(''):'<article><p>No lists yet.</p></article>')+
  (s.shopping.length>1?'<p><button id=shopCombine'+(shopPick.size<2?' disabled':'')+' onclick="shopCombine()">Combine '+(shopPick.size>1?shopPick.size+' ':'')+'selected lists</button><br><small>Tick two or more lists. Same items merge into one line, so you buy each product once.</small></p>':'')+
  '<form id=shopNew><input required name=name placeholder="New list name"><button>Add list</button></form>';
  document.getElementById('shopNew').onsubmit=e=>{e.preventDefault();let v=new FormData(e.target).get('name').trim();if(!v)return;s.shopping.push({id:'l'+Date.now(),name:v,note:'',items:[]});save();shopOpen=s.shopping.length-1;shopEdit=false;showShopping()};
}
function shopGo(i){shopOpen=i;shopEdit=false;showShopping();scrollTo(0,0)}
function showShopList(i){
  let l=s.shopping[i],t=shopStats(l),sec=null,h='<p><button onclick="shopOpen=null;showShopping()">‹ All lists</button> <button onclick="shopEdit=!shopEdit;showShopList('+i+')">'+(shopEdit?'Done':'Edit')+'</button></p><h2>'+esc(l.name)+'</h2><p>'+t.left+' left'+(t.cost?' · about '+shopMoney(t.cost):'')+'</p>'+(l.note?'<p><small>'+esc(l.note)+'</small></p>':'');
  l.items.forEach((it,j)=>{
    if((it.s||'')!==sec){sec=it.s||'';h+='<h3>'+esc(sec||'Items')+'</h3>'}
    h+='<article style="padding:10px 14px;margin:8px 0'+(it.done?';opacity:.55':'')+'"><label style="display:flex;gap:12px;align-items:center;padding:0"><input type=checkbox style="width:24px;height:24px;flex:none" '+(it.done?'checked ':'')+'onchange="shopToggle('+i+','+j+',this.checked)"><span style="flex:1;min-width:0;overflow-wrap:anywhere'+(it.done?';text-decoration:line-through':'')+'">'+esc(it.n)+' <b>· Buy '+shopBuy(it,l)+'</b>'+(it.q||it.p?'<br><small>'+esc([it.q,shopMoney(it.p)].filter(Boolean).join(' · '))+'</small>':'')+'</span>'+(shopEdit?'<button type=button onclick="shopRemove('+i+','+j+')">Remove</button>':'')+'</label></article>';
  });
  h+='<form id=shopAdd style="display:flex;gap:6px;margin-top:14px"><input required name=n placeholder="Add item" style="flex:1;min-width:0"><input name=p placeholder="$" inputmode=decimal style="width:80px"><button>Add</button></form>';
  if(shopEdit)h+='<p><button onclick="shopDelete('+i+')">Delete this list</button></p>';
  app.innerHTML=h;
  document.getElementById('shopAdd').onsubmit=e=>{e.preventDefault();let f=new FormData(e.target),n=f.get('n').trim();if(!n)return;l.items.push({n,q:'',p:parseFloat(f.get('p'))||0,s:'Added',done:false});save();showShopList(i)};
}

const shopWords={one:1,two:2,three:3,four:4,five:5,six:6};
function shopQty(q){q=(q||'').trim();if(!q)return null;let w=q.match(/^(one|two|three|four|five|six)\b/i);if(w)return shopWords[w[1].toLowerCase()];let m=q.match(/^(\d+)(?![\d"”x×\/.¼½¾])\s*(ft\b|linear|in\b|x\b|×|"|”)?/i);return m&&!m[2]?+m[1]:null}
// How many to buy. Combined lists add each source list's quantity once; items with no quantity count as 1 (buy once).
const shopSheets={'¼" plywood':'1 sheet, 4x8','½" plywood':'1 sheet, 4x8','¾" plywood':'1 sheet, 2x4 ft'};
function shopBuy(it,l){let lines;
  if(/Rip sled/.test(l.name)&&/Crosscut sled/.test(l.name)&&shopSheets[it.n])return shopSheets[it.n];
  if(/^Combined:/.test(l.name)){let q=it.q||'',head=q.startsWith('Needed for ')?q.slice(11).split(' — ')[0]:'',k=x=>x.toLowerCase().replace(/\s+/g,' ').trim(),nm=k(it.n);
    lines=[];(s.shopping||[]).filter(b=>!/^Combined:/.test(b.name)&&head.includes(b.name)).forEach(b=>{let f=b.items.find(x=>k(x.n)===nm);if(f)lines.push(f.q||'')});
    if(!lines.length)lines=[q.startsWith('Needed for ')?'':q]}
  else lines=[it.q||''];
  let used=lines.filter(x=>x),n=used.length?used.reduce((t,x)=>{let v=shopQty(x);return t+(v===null?1:v)},0):1;
  return n+(lines.some(x=>/["”]/.test(x))?(n==1?' piece':' pieces'):'')}
function shopToggle(i,j,v){s.shopping[i].items[j].done=v;save();showShopList(i)}
function shopRemove(i,j){s.shopping[i].items.splice(j,1);save();showShopList(i)}
function shopDelete(i){if(!confirm('Delete "'+s.shopping[i].name+'" and all its items?'))return;s.shopping.splice(i,1);shopOpen=null;shopEdit=false;save();showShopping()}

function shopPickToggle(i,v){v?shopPick.add(i):shopPick.delete(i);showShopping()}
function shopCombine(){
  let picks=[...shopPick].sort((a,b)=>a-b).map(i=>s.shopping[i]).filter(Boolean);if(picks.length<2)return;
  let key=n=>n.toLowerCase().replace(/\s+/g,' ').trim(),map=new Map(),order=[];
  picks.forEach(l=>l.items.forEach(it=>{let k=key(it.n),m=map.get(k);
    if(!m){m={n:it.n,s:it.s||'',p:0,qs:[],done:true,from:[]};map.set(k,m);order.push(k)}
    m.p=Math.max(m.p,it.p||0);m.done=m.done&&!!it.done;m.from.push(l.name);if(it.q)m.qs.push(l.name+': '+it.q)}));
  let secs=[];order.forEach(k=>{let x=map.get(k).s;if(!secs.includes(x))secs.push(x)});
  let items=[];secs.forEach(sec=>order.forEach(k=>{let m=map.get(k);if(m.s!==sec)return;
    let q=m.from.length>1?'Needed for '+m.from.join(', ')+(m.qs.length?' — '+m.qs.join('; '):''):(m.qs[0]?m.qs[0].slice(m.from[0].length+2):'');
    items.push({n:m.n,q,p:m.p,s:m.s,done:m.done})}));
  let total=picks.reduce((c,l)=>c+l.items.length,0);
  s.shopping.push({id:'c'+Date.now(),name:'Combined: '+picks.map(l=>l.name).join(' + '),note:'Merged from '+picks.length+' lists. '+(total-items.length)+' duplicate lines combined. Duplicate items use the highest price once; check quantities before buying.',items});
  shopPick.clear();shopOpen=s.shopping.length-1;shopEdit=false;save();showShopping();scrollTo(0,0)}
