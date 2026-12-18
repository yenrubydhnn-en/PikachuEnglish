const visualModes={see:['1f50d','Nhìn tranh, chọn từ','Chọn từ tiếng Anh phù hợp'],find:['1f3af','Đọc từ, chọn tranh','Tìm tranh đúng với từ đã cho'],recall:['1f524','Nhìn tranh, viết từ','Gõ từ hoặc cụm từ theo tranh']};
const vArt={book:2,car:4,cat:5,'school bag':8,desk:11,dog:12,door:13,chicken:15,chips:16,fish:17,milk:18,pen:20,pencil:21,garden:23,hair:27,hand:28,horse:30,monkey:36,mother:37,bus:39,'by bus':39,running:40,truck:42,'teddy bear':49,tiger:50,face:53,father:54,football:56,water:58,window:59,bedroom:63,painting:69,school:70,art:73,doctor:81,house:82,bed:83,reading:87,'read books':87,'flying a kite':88,'listen to music':77,'listening to music':77,America:'US',American:'US',Japan:'JP',Japanese:'JP','Viet Nam':'VN',Thailand:'TH',Malaysia:'MY',Malaysian:'MY',Australian:'AU',Australia:'AU',Britain:'GB',Singapore:'SG','go straight':'#↑','turn left':'#↰','turn right':'#↱','turn round':'#↶',stop:'#🛑','ground floor':'#G','first floor':'#1','second floor':'#2','third floor':'#3','go upstairs':'#↗','go downstairs':'#↘',Monday:'#Thứ 2',Tuesday:'#Thứ 3',Wednesday:'#Thứ 4',Thursday:'#Thứ 5',Friday:'#Thứ 6',Saturday:'#Thứ 7',Sunday:'#CN',pink:'#🩷'};
['hello|goodbye|thank you|friend|name|sit down|stand up|speak|close|drawing,draw,drawing a picture|play the guitar|play the piano|ride a horse|swim,swimming,practise swimming|roller skate,skating|wash the dishes|clean the floor,do housework|wash the clothes|do yoga|play tennis|playing tug of war|playing card games|taking a photo|putting up a tent|dancing around the campfire,dance around the campfire',
'firefighter||policeman||farmer|bakery|hospital|factory|bookshop|swimming pool||giraffes|hippos|lions|crocodiles|by taxi|||ride a bike,by bicycle|ship|rainy|sunny|cloudy|windy|winter',
'dolphin|sandwich|building|play the violin|water the flowers|reporter|gardener|writer|aquarium|funfair|plant trees|Bai Dinh Pagoda|collect seashells|make banh chung|buy a branch of peach blossoms|headache|stomach ache|toothache|sore throat|do morning exercise|crow|ant|grasshopper|tortoise|Ba Na Hills'].forEach((s,i)=>s.split('|').forEach((names,j)=>names.split(',').filter(Boolean).forEach(n=>vArt[n]='abc'[i]+j)));
function earlyArt(id){
if(typeof id==='string')return `<span class="art2 digit">${id}</span>`;
let n=id%16,row=Math.floor(n/4),col=n%4,sheet=Math.floor(id/16);
let x=[0,314,627,940,1254],y=[0,315,633,938,1254];
if(sheet===1){y=[0,318,630,941,1254];if(row===3)x=[0,314,614,940,1254]}
if(sheet===2){x=[[0,557,756,993,1254],[0,315,623,904,1254],[0,315,614,942,1254],[0,290,609,904,1254]][row];y=[0,309,635,938,1254]}
let w=x[col+1]-x[col],h=y[row+1]-y[row],d=Math.max(w,h);
return `<span class="art2" aria-hidden="true"><span style="position:absolute;overflow:hidden;width:${100*w/d}%;height:${100*h/d}%;left:${50-50*w/d}%;top:${50-50*h/d}%"><img alt="" src="grade2/${'abc'[sheet]}.png" style="width:${125400/w}%;left:${-100*x[col]/w}%;top:${-100*y[row]/h}%"></span></span>`
}
Object.assign(vArt,{pizza:'d2',kite:'d3',road:'d11',fox:'d16',juice:'d18',jam:'d20',village:'d21',volleyball:'d23',grapes:'d33',table:'d35',brother:'d36',sister:'d37',campsite:'d42','go camping':'d42'});
const windowsV=[
[[0,253,490,731,1006,1254],[0,245,485,747,997,1254],[0,246,496,741,999,1254],[0,255,492,736,994,1254],[0,256,489,728,983,1254]],
[[0,252,501,750,980,1254],[0,254,500,744,1002,1254],[0,250,480,745,990,1254],[0,253,503,745,994,1254],[0,247,480,738,1000,1254]],
[[0,253,500,750,1005,1254],[0,264,493,752,1000,1254],[0,248,495,758,1001,1254],[0,251,488,765,993,1254],[0,258,487,745,990,1254]]];
function tileV(code){
 let s='abc'.indexOf(code[0]),n=+code.slice(1),row=Math.floor(n/5),col=n%5;
 let x=windowsV[s][row],y=[[0,246,504,752,1001,1254],[0,250,507,772,1007,1254],[0,251,502,753,1005,1254]][s],file=['actions','things','five'][s]+'.webp';
 let w=x[col+1]-x[col],h=y[row+1]-y[row],d=Math.max(w,h);
 return '<svg class="sprite" viewBox="0 0 '+d+' '+d+'"><svg overflow="hidden" x="'+(d-w)/2+'" y="'+(d-h)/2+'" width="'+w+'" height="'+h+'"><image href="'+file+'" x="-'+x[col]+'" y="-'+y[row]+'" width="1254" height="1254"/></svg></svg>'
}
const monthsV='January February March April May June July August September October November December'.split(' ');
function imageV(w){
 let k=vArt[w.en],r;
 if(typeof k==='number')r=framedPicture(k,'sprite');
 else if(k&&/^d[0-9]/.test(k))r=earlyArt(+k.slice(1));
 else if(k&&/^[abc]\d/.test(k))r=tileV(k);
 else if(k&&k[0]!=='#')r='<img alt="" src="flags/'+k+'.svg">';
 else if(monthsV.includes(w.en))r='<span class="calV">'+(1+monthsV.indexOf(w.en))+'</span>';
 else if(w.en==='pink')r='<span style="width:70%;height:70%;background:#ff91c6;border-radius:50%"></span>';
 else if(w.en==='your'&&w.id===2)r='<span class="charV longV">🫵 🎒</span>';
 else if(w.en==='old'&&w.id===2)r='<span class="charV longV">🎂 8?</span>';
 else r='<span class="charV '+(k&&k.length>4?'longV':'')+'">'+(k?k.slice(1):w.pic)+'</span>';
 return '<span class="illustration">'+r+'</span>'
}
const targetsV={
3:['*','hello|goodbye|thank you','name|old|your','friend|teacher|yes|no','ear|eye|face|hair|hand|mouth|nose','*','art room|computer room|gym|library|music room|playground|school','close|sit down|stand up|speak','book|notebook|pen|pencil|ruler|school bag','black|blue|brown|green|orange|red|white|yellow','badminton|basketball|chess|football|table tennis|volleyball','*','cook|doctor|farmer|singer|teacher|worker','bathroom|bedroom|chair|house|kitchen|lamp|living room|table','bed|desk|door|window','*','bird|cat|dog|goldfish|parrot|rabbit','bus|car|kite|plane|ship|teddy bear|train|truck','*','cycling|flying a kite|painting|playing badminton|running|skating|walking','climbing|elephant|horse|monkey|peacock|tiger'],
4:['*','*','fifteen|thirty|forty-five|get up|go to bed|go to school|have breakfast','*','*','cook|draw|play the guitar|play the piano|ride a bike|ride a horse|roller skate|swim','city|mountains|village|building|computer room|garden|playground','art|maths|music|science|Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday','IT|PE|painter|maths teacher','*','beach|campsite|countryside','road|busy|noisy|quiet','actor|farmer|policeman|factory|hospital|farm','eyes|face|hair|round','clean the floor|help with the cooking|wash the dishes|wash the clothes','cinema|shopping centre|swimming pool|cook meals|do yoga|play tennis','cloudy|rainy|sunny|windy|bakery|bookshop|food stall|water park','go straight|stop|turn left|turn right|turn round','gift shop|skirt|T-shirt|thousand','crocodiles|giraffes|hippos|lions','playing tug of war|taking a photo|playing card games|dancing around the campfire|putting up a tent|singing songs'],
5:['*','*','building|house|tower|twenty-three|thirty-eight|ninety-three|one hundred and sixteen','American|Australian|Japanese|Malaysian','go for a walk|play the violin|surf the Internet|water the flowers','firefighter|gardener|reporter|writer','first floor|ground floor|second floor|third floor|go upstairs|go downstairs','do projects|play games|read books|solve maths problems','crayon|glue stick|pencil sharpener|set square','aquarium|campsite|funfair|theatre|dance around the campfire|listen to music|play chess','Ba Na Hills|Bai Dinh Pagoda|plant trees|play games|visit the old buildings|walk around the lake','buy souvenirs|collect seashells|eat seafood|take a boat trip around the bay|walk on the beach','buy roses|buy a branch of peach blossoms|do the shopping|make banh chung|fireworks show|New Year party','apple juice|burgers|milk tea|pizza','do morning exercise|do yoga|drink fresh juice|eat vegetables|play sports','headache|sore throat|stomach ache|toothache','autumn|spring|summer|winter|blouse|jeans','ant|crow|fox|grasshopper|hare|tortoise','by bicycle|by bus|by taxi|on foot','twenty-nine|forty|one hundred|one hundred and twenty-nine','go camping|join a music club|practise swimming|visit an eco-farm']};
function visualPool(group){
 const g=document.body.dataset.grade;
 return [...new Map(group.flatMap(u=>{let names=targetsV[g][u.id];return u.words.filter(w=>names==='*'||names.split('|').includes(w.en))}).map(w=>[vArt[w.en]??w.pic,w])).values()]
}
function visualQuestions(mode,group){
 let pool=visualPool(group);
 return shuffle(pool).slice(0,10).map(w=>{
 let opts=shuffle(pool.filter(x=>x.en!==w.en)).sort((a,b)=>Number(b.id===w.id)-Number(a.id===w.id)).slice(0,document.body.dataset.grade==='5'?3:2);
 let q={w,type:mode,ans:w.en,title:visualModes[mode][1],prompt:imageV(w)};
 if(mode==='find'){q.prompt=w.en;q.draw=new Map([w,...opts].map(x=>[x.en,x]))}
 if(mode==='recall')q.prompt+='<small class="clueV">'+w.en.split(' ').map(x=>x[0]+x.slice(1).replace(/[a-z]/ig,'_')).join('　')+'</small>';
 else q.opts=opts.map(x=>x.en);
 return q
 })
}
