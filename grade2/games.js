
let release=()=>{};
const sets=[
['Nhìn và nhận biết',[
['picture','Chọn tranh','Đọc từ và tìm tranh','1f50e'],
['word','Tìm từ','Nhìn tranh và chọn từ','1f4da'],
['truth','Đúng hay sai?','Kiểm tra cặp tranh và từ','1f44d'],
['balloon','Bóng bay','Chọn bóng ghi đúng từ','1f388'],
['puzzle','Tranh bí mật','Mở từng mảnh để đoán tranh','1f381']]],
['Nghe và ghi nhớ',[
['listen','Nghe chọn tranh','Nghe rồi chạm vào tranh','1f3a7'],
['hear','Nghe tìm từ','Chọn từ em vừa nghe','1f50a'],
['bingo','Bingo','Nghe và đánh dấu các ô','1f3af'],
['fish','Câu cá','Chọn cá theo thứ tự nghe','1f3a3'],
['shop','Đi siêu thị','Nghe và lấy đúng hai món','1f6d2'],
['recall','Trí nhớ âm thanh','Nhớ vị trí của từ trong dãy','1f9e0']]],
['Ghép cặp và ghi nhớ',[
['match','Nối cặp','Chạm tranh rồi chọn từ','1f91d'],
['drag','Kéo thả','Đưa từ về đúng tranh','1f9f2'],
['memory','Lật thẻ','Tìm cặp tranh và từ bị úp','1f0cf'],
['where','Trí nhớ siêu phàm','Nhớ vị trí tranh vừa xem','1f4a1']]],
['Chữ cái và chính tả',[
['spell','Điền chữ','Chọn chữ còn thiếu','1f9e9'],
['build','Ghép chữ','Xếp chữ cái thành từ','1f524'],
['case','Cặp chữ','Ghép chữ hoa với chữ thường','1f520'],
['spot','Thám tử chữ cái','Tìm âm chữ trong từ','1f50d'],
['fix','Sửa lỗi','Phát hiện từ viết sai','1f4dd']]],
['Mẫu câu và giao tiếp',[
['order','Xếp câu','Đưa các từ về đúng thứ tự','1f682'],
['gap','Điền từ','Hoàn thành mẫu câu','1f58d-fe0f'],
['sentence','Nghe chọn câu','Tìm câu vừa nghe','1f3b5'],
['dialogue','Đối thoại','Chọn lời đáp phù hợp','1f4ac'],
['voice','Phòng thu','Ghi âm từ và câu rồi nghe lại','1f399-fe0f'],
['mission','Nói cùng gia đình','Thực hành trong đời sống','1f3e1']]],
['Thử thách nâng cao',[...adventures,
['explore','Nhà thám hiểm','Ôn từ các bài đã học','1f30f'],
['treasure','Kho báu','Làm bài và xem điểm cuối lượt','1f3c6']]]];
const games=Object.fromEntries(sets.flatMap(s=>s[1].map(a=>[a[0],a])));
const gameCount=id=>Object.keys(games).filter(k=>pg[id+'-'+k]).length;
const extras=[
['The pasta is yummy.','The pizza is yummy.'],
['Is she riding a bike?','Is she playing with a kitten?'],
['Let’s look at the sand!','Let’s look at the sail!'],
['I can see a river.','I can see a road.'],
['He’s drawing a square.','He’s asking a question.'],
['Is there a box?','Is there an ox?'],
['Pass me the juice, please.','Pass me the jelly, please.'],
['Can you draw a village?','Can you draw a volleyball?'],
['I want some yogurt.','I want some yo-yos.'],
['Do you like the zebra?','Do you like the zebu?'],
['They’re riding bikes.','They’re sliding.'],
['The cake is on the table.','The grapes are on the table.'],
['It’s thirteen.','It’s fourteen.','It’s fifteen.'],
['How old is your sister?','How old is your grandmother?'],
['Where are the shirts?','Where are the shorts?'],
['Is the teapot near the tent?','Is the blanket in the tent?']
];
const missions=[
'Em mời người thân dự tiệc sinh nhật. Chọn hai món ăn trong bài và khen từng món ngon.',
'Vẽ một bạn đang thả diều hoặc đi xe đạp. Hỏi người thân về bức tranh rồi đổi vai.',
'Vẽ một bãi biển. Rủ người thân cùng nhìn hai thứ em đã vẽ.',
'Nhìn ra cửa sổ hoặc xem tranh đồng quê. Hỏi và nói về những gì em nhìn thấy.',
'Đóng vai một bạn đang làm bài đố. Nhờ người thân hỏi em đang làm gì rồi đổi vai.',
'Đặt một thẻ hình con vật vào hộp. Hỏi và đoán xem đó có phải con cáo không.',
'Đóng vai đang ăn sáng. Nhờ người thân đưa cho em một món rồi đổi vai.',
'Chọn một vật trong bài. Hỏi người thân có vẽ được vật đó không rồi cùng vẽ.',
'Mở cửa hàng nhỏ. Một người bán hàng hỏi khách muốn mua gì. Đổi vai sau mỗi lượt.',
'Xem tranh sở thú. Hỏi người thân có thích từng con vật không.',
'Giả vờ đang ở sân chơi. Làm động tác, rồi nhờ người thân miêu tả hành động của các bạn.',
'Vẽ bánh và nho trên bàn. Nói hai câu về vị trí của chúng.',
'Viết các số 11, 13, 14 và 15 lên thẻ. Bốc thẻ, hỏi và trả lời về con số trên thẻ.',
'Giới thiệu tuổi một thành viên trong gia đình hoặc một nhân vật tưởng tượng.',
'Đặt giày và áo ở hai chỗ khác nhau. Hỏi người thân rồi chỉ đúng vị trí.',
'Vẽ chiếc lều và một cái chăn bên trong. Hỏi người thân xem chăn ở gần hay ở trong lều.'
];
const dialogues=[
['How’s the popcorn?','The popcorn is yummy.'],null,['What shall we look at?','Let’s look at the sea!'],null,null,null,null,null,null,null,['What are they doing?','They’re driving cars.'],['Where is the cake?','The cake is on the table.'],null,null,null,null];
const pick=a=>shuffle(a)[0];
function library(u,p){
let count=gameCount(u.id);
p.className='library';p.innerHTML=`<div class="summary"><b>${count} / ${Object.keys(games).length} hoạt động</b><progress max="${Object.keys(games).length}" value="${count}"></progress><span>Hoàn thành 3 hoạt động bất kỳ để nhận sao.</span></div><div class="filters">${sets.map(([title],i)=>`<button data-filter="${i}">${title}</button>`).join('')}</div><section></section>`;
let area=p.querySelector('section');
function group(i){
p.querySelectorAll('[data-filter]').forEach((b,j)=>b.setAttribute('aria-pressed',j===i));
area.innerHTML=sets[i][1].map(([code,title,tip,img])=>`<a class="gc" href="#unit-${u.id}-${code}"><img alt="" src="grade2/icons/${img}.webp"><span><b>${title}</b><small>${tip}</small>${pg[u.id+'-'+code]?`<em>✓ ${pg[u.id+'-'+code]}</em>`:''}</span></a>`).join('')
}
p.querySelectorAll('[data-filter]').forEach((b,i)=>b.onclick=()=>{try{sessionStorage.setItem('g2filter',i)}catch{}group(i)});
let i=0;try{i=Number(sessionStorage.getItem('g2filter'))||0}catch{}group(sets[i]?i:0)
}
function arcade(u,m,p){
if(adventures.some(a=>a[0]===m))return quest(u,m,p);let live=true,clean=()=>{},timer;
release=()=>{live=false;clearTimeout(timer);clean()};
const base='#unit-'+u.id+'-',back=`<a class="secondary" href="${base}games">Kho bài tập</a>`,words=u.words,lines=[...new Set([...u.lines,...extras[u.id-1]])],ids=u.id+'-'+m;
let all=units.slice(0,u.id).flatMap(a=>a.words);
let queue=shuffle(words),score=0,i=0,errors=[],failed=false,lock=false;
const mix=m==='treasure',pair=['drag','match','memory'].includes(m),spoken=['voice','mission'].includes(m);
if(m==='explore')queue=shuffle(all).slice(0,8);
if(mix)queue=[...shuffle(words),...shuffle(words),...shuffle(lines).slice(0,2)];
if(m==='gap'||m==='sentence')queue=shuffle(lines);
if(m==='dialogue'){
let [a,b,c]=u.lines;
queue=dialogues[u.id-1]?[dialogues[u.id-1]]:c?[[a,b,'Trả lời có'],[a,c,'Trả lời không']]:[[a,b]];
if(u.id===12)queue.push(['Where are the grapes?',u.lines[1]]);
if(u.id===13)queue=words.map(w=>[a,'It’s '+w.word+'.','',w.pic])
}
if(m==='voice')queue=[...words,...u.lines,...extended(u)];if(m==='sentence')queue=shuffle([...new Set([...lines,...extended(u)])]).slice(0,6);
if(m==='mission')queue=[u];
if(m==='case')queue=[u.sound,u.sound.toUpperCase()];
const board=shuffle(words);
function frame(){
clean();clean=()=>{};stop();clearTimeout(timer);
p.innerHTML=`<div class="row2"><b>${games[m][1]}</b><span>${i+1} / ${queue.length}</span><progress value="${i}" max="${queue.length}"></progress></div><div class="task"></div><div role="status" class="result"></div><div class="actions end"></div>`;
return p.querySelector('.task')
}
function feedback(s){p.querySelector('.result').textContent=s}
function button(parent,label,fn,cls='opt'){
let b=document.createElement('button');b.className=cls;b.innerHTML=label;b.onclick=()=>{if(live&&!lock)fn(b)};parent.append(b);return b
}
function finish(){
stop();clean();let result=spoken?'Đã luyện':score+'/'+queue.length;
pg[ids]=result;let ok=true;try{localStorage.setItem(key,JSON.stringify(pg))}catch{ok=false}
p.innerHTML=`<img class="starwin" src="friend.svg" alt=""><h2>Hoàn thành!</h2><p>${spoken?'Em đã hoàn thành phần luyện nói.':'Đúng ngay lần đầu '+result+' câu.'}</p>${errors.length?`<p>Ôn lại</p><div class="options">${[...new Set(errors)].map(e=>`<button class="secondary" data-say="${e}">${speaker}${e}</button>`).join('')}</div>`:''}${ok?'':'<p>Thiết bị chưa lưu được kết quả.</p>'}<div class="actions"><button class="pill">Chơi lại</button>${back}</div>`;
p.querySelector('.pill').onclick=route
}
function advance(){if(!live)return;i++;if(i===queue.length)finish();else render()}
function check(correct,b,label){
if(lock)return;
if(!spoken)window.pikaFX(correct);if(!failed)remember(label,correct);if(!correct){if(!failed)errors.push(label);failed=true;if(!mix){if(b)b.classList.add('wrong');feedback('Chưa đúng, em thử lại nhé!');return}}
lock=true;if(!failed)score++;if(b&&!mix)b.classList.add('right');
feedback(mix?'Đã ghi nhận câu trả lời.':spoken?'Giỏi lắm!':'Đúng rồi! '+label);
let next=document.createElement('button');next.className='pill';next.textContent=i+1===queue.length?'Xem kết quả':'Câu tiếp theo';next.onclick=advance;p.querySelector('.end').append(next);next.focus({preventScroll:true})
}
function render(){
failed=false;lock=false;let task=frame(),w=queue[i],mode=mix?(i<words.length?'word':i<words.length*2?'fix':'gap'):m;
let text=w.word||'',label=text||String(w),pool=m==='explore'?all:words;
function title(s){task.innerHTML=`<h3>${s}</h3>`}
function show(id){task.insertAdjacentHTML('beforeend',`<div class="gp">${art(id)}</div>`)}
function box(cls='options'){let div=document.createElement('div');div.className=cls;task.append(div);return div}
function hear(t,caption='Nghe lại'){button(box('actions'),speaker+caption,()=>play(t),'secondary')}
function choice(opts,answer,draw=v=>v,ordered=false){
let area=box('options actions');(ordered?opts:shuffle(opts)).forEach(v=>{let b=button(area,draw(v),b=>check(v===answer,b,label));if(v.vi&&b.querySelector('.art2'))b.setAttribute('aria-label',v.vi)})
}
const alternatives=()=>[w,...shuffle(pool.filter(v=>v.word!==text)).slice(0,2)];
if(['word','balloon','explore'].includes(mode)){
title(mode==='balloon'?'Chạm bóng bay có từ đúng':'Tranh này là từ nào?');show(w.pic);choice(alternatives(),w,v=>v.word);if(mode==='balloon')task.lastChild.classList.add('balloons')
}else if(mode==='truth'){
let v=Math.random()<.5?w:pick(words.filter(x=>x!==w));title('Tranh và từ có khớp nhau không?');show(w.pic);box('bigword').textContent=v.word;choice(['Đúng','Sai'],v===w?'Đúng':'Sai',undefined,true)
}else if(mode==='puzzle'){
title('Mở từng mảnh và đoán tên tranh');show(w.pic);let mask=box('mask');task.querySelector('.gp').append(mask);
for(let j=0;j<6;j++)button(mask,'?',b=>{b.style.visibility='hidden'},'tile');
choice(words,w,v=>v.word)
}else if(mode==='listen'||mode==='hear'||mode==='bingo'){
let bingo=mode==='bingo';title(bingo?'Nghe và đánh dấu ô trên bảng':mode==='listen'?'Nghe rồi chọn tranh':'Nghe rồi chọn từ');hear(text,'Nghe từ');let area=box('options actions');
(bingo?board:shuffle(words)).forEach(v=>{let marked=bingo&&queue.slice(0,i).includes(v);let b=button(area,marked?'⭐':mode==='hear'?v.word:art(v.pic),b=>check(v===w,b,text));b.disabled=marked;b.setAttribute('aria-label',marked?'Đã chọn':v.vi)})
}else if(['fish','shop','recall'].includes(mode)){
let arr=shuffle(words),list=arr.slice(0,mode==='recall'?3:2),n=i%list.length;
title(mode==='fish'?'Câu hai chú cá theo thứ tự nghe':mode==='shop'?'Chọn đủ hai món em nghe thấy':`Từ thứ ${n+1} em nghe là gì?`);
hear(list.map(v=>v.word).join(', '),'Nghe danh sách');label=list.map(v=>v.word).join(', ');
if(mode==='recall')choice(words,list[n],v=>v.word);
else{
let chosen=[],area=box('options actions '+mode);
shuffle(words).forEach(v=>{let b=button(area,art(v.pic),b=>{
if(chosen.includes(v))chosen.splice(chosen.indexOf(v),1);else if(chosen.length<2)chosen.push(v);
[...area.children].forEach(el=>{let index=chosen.indexOf(el.item);el.classList.toggle('picked',index>=0);el.dataset.rank=index<0?'':index+1})
});b.item=v;b.setAttribute('aria-label',v.vi)});
button(box('actions'),'Kiểm tra',()=>{if(chosen.length<2)return feedback('Em chọn hai tranh nhé!');check(list.every((x,k)=>mode==='shop'?chosen.includes(x):chosen[k]===x),null,label);if(!lock){chosen=[];[...area.children].forEach(b=>{b.classList.remove('picked');b.dataset.rank=''})}},'pill')
}
}else if(mode==='where'){
title('Ghi nhớ vị trí từng tranh');let area=box();let a=shuffle(words);area.innerHTML=a.map(v=>`<div class="opt">${art(v.pic)}</div>`).join('');
button(box('actions'),'Em đã nhớ',()=>{title('Tranh “'+text+'” ở ô nào?');choice(a,w,v=>'Ô '+(a.indexOf(v)+1),true)},'pill')
}else if(mode==='build'){
title('Chạm từng chữ để ghép từ');show(w.pic);let tray=box('pieces built'),bank=box('pieces'),letters=shuffle([...text]),made=[];
if(letters.join('')===text)letters.reverse();
function draw(){tray.replaceChildren();bank.replaceChildren();for(let [a,b,loc] of [[letters,made,bank],[made,letters,tray]])a.forEach((c,j)=>button(loc,c,()=>{b.push(...a.splice(j,1));feedback('');draw()},'secondary'));
if(!letters.length)check(made.join('')===text,null,text)}
draw();button(box('actions'),'Xếp lại',()=>{letters=shuffle([...text]);made=[];feedback('');draw()},'secondary')
}else if(mode==='case'){
let ans=i?u.sound:u.sound.toUpperCase();title(i?'Tìm chữ thường tương ứng':'Tìm chữ hoa tương ứng');box('bigword').textContent=w;choice([ans,...shuffle(units.filter(v=>v!==u)).slice(0,2).map(v=>i?v.sound:v.sound.toUpperCase())],ans)
}else if(mode==='spot'){
title('Tìm “'+u.sound+'” trong từ');show(w.pic);let a=box('pieces');text.split(new RegExp('('+u.sound+')')).flatMap(t=>t===u.sound?[t]:[...t]).forEach(v=>button(a,v,b=>check(v===u.sound,b,text)))
}else if(mode==='fix'){
title('Chọn cách viết đúng với tranh');show(w.pic);let j=Math.floor(text.length/2),bad=[...new Set(['b','m','e','l'].filter(c=>c!==text[j]).map(c=>text.slice(0,j)+c+text.slice(j+1)))];choice([text,...shuffle(bad).slice(0,2)],text)
}else if(mode==='gap'){
title('Chọn từ còn thiếu');let a=w.split(' '),j=a.findIndex(t=>['is','are','the','a','an','at','on','me','do','you','I','can','there','have','in','to','it'].includes(t));
if(j<0)j=a.length-1;let v=a[j].replace(/[.,?!]/g,'');a[j]=a[j].replace(v,'_____');box('bigword').textContent=a.join(' ');
let sets=[['is','are','am'],['can','does','has'],['the','myself','we'],['it','him','her'],['me','he','she'],['I','Me','My'],['you','your','yours'],['on','is','we'],['at','he','an'],['a','are','we'],['do','is','has'],['there','they','our'],['doing','do','does'],['quiz','quizzes','asking'],['square','squares','drawing'],['question','questions','asking'],['cars','drive','rides'],['bikes','ride','rides'],['sliding','slide','slides'],['eleven','on','at'],['thirteen','the','in'],['fourteen','under','an'],['fifteen','of','is'],['nineteen','a','on'],['in','are','am']];choice(sets.find(s=>s[0]===v)||[v,'under','their'].filter((v,i,a)=>a.indexOf(v)===i),v)
}else if(mode==='sentence'){
title('Chọn đúng câu vừa nghe');hear(w,'Nghe câu');choice([w,...shuffle(lines.filter(v=>v!==w)).slice(0,2)],w)
}else if(mode==='dialogue'){
let [prompt,answer,hint,pic]=w;title(hint||'Chọn lời đáp phù hợp');if(pic)show(pic);box('bigword').textContent=prompt;hear(prompt);label=answer;
let opts=hint?[u.lines[1],u.lines[2],'Here you are.']:pic?words.map(v=>'It’s '+v.word+'.'):[answer,...shuffle(['Here you are.','Yes, I can.','No, I don’t.','It’s eleven.','He’s nineteen.'].filter(v=>v!==answer&&!u.lines.includes(v)&&!(u.id===14&&v==='It’s eleven.'))).slice(0,2)];
choice(opts,answer)
}else if(mode==='mission'){
title('Cùng người thân luyện nói');show(u.pic);box('bigword').textContent=missions[u.id-1];u.lines.forEach(v=>hear(v,v));button(box('actions'),'Đã thực hành cùng người thân',()=>check(true,null,''),'pill')
}else if(mode==='voice'){
title('Nghe, nói theo và nghe lại giọng em');if(text)show(w.pic);box('bigword').textContent=label;hear(label,'Nghe mẫu');
let controls=box('actions'),player=box('actions'),rec,stream,url,active=true,busy=false;
let off=()=>stream?.getTracks().forEach(track=>track.stop());
clean=()=>{active=false;if(rec?.state==='recording')rec.stop();off();if(url)URL.revokeObjectURL(url)};
let btn=button(controls,'Ghi âm',async()=>{
if(rec?.state==='recording'){rec.stop();off();return}
if(busy)return;busy=true;stop();player.replaceChildren();
try{stream=await navigator.mediaDevices.getUserMedia({audio:true});if(!active){off();return}
let bits=[];rec=new MediaRecorder(stream);rec.ondataavailable=e=>bits.push(e.data);
rec.onstop=()=>{off();if(!active)return;clearTimeout(timer);btn.textContent='Ghi lại';if(url)URL.revokeObjectURL(url);let a=document.createElement('audio');a.controls=true;a.src=url=URL.createObjectURL(new Blob(bits,{type:rec.mimeType}));player.replaceChildren(a);feedback('Nghe lại rồi so sánh với mẫu nhé!')};
rec.start();btn.textContent='Dừng ghi';feedback('Đang ghi âm…');timer=setTimeout(()=>{if(rec.state==='recording')rec.stop()},20000)
}catch{off();feedback('Chưa mở được micro. Em vẫn có thể đọc theo mẫu.')}finally{busy=false}
},'pill');
button(controls,'Em đã đọc',()=>{clean();check(true,null,'')},'secondary');box('notice').textContent='Ghi tối đa 20 giây. Bản ghi chỉ dùng để nghe lại trên thiết bị và được bỏ khi chuyển câu.'
}
}
if(pair){
let task=frame(),first=null,hits=new Set(),miss=new Set(),items=[],memory=m==='memory';
task.innerHTML=`<h3>${memory?'Lật hai thẻ để tìm cặp tranh và từ':m==='drag'?'Kéo từ vào tranh hoặc chạm từ rồi chạm tranh':'Chạm một tranh rồi chạm từ tương ứng'}</h3>`;
let area=document.createElement('div');area.className='pairs '+(memory?'hiddenDeck':'');task.append(area);
let deck=[...shuffle(words).map(w=>({w,pic:true})),...shuffle(words).map(w=>({w,pic:false}))];if(memory)deck=shuffle(deck);
area.style.setProperty('--cols',words.length);
function paint(){items.forEach((b,j)=>{let v=deck[j],found=hits.has(v.w),hide=memory&&!found&&first!==j;b.innerHTML=hide?'?':v.pic?art(v.w.pic):v.w.word;b.className='opt '+(found?'right':first===j?'picked':'');b.disabled=found;b.setAttribute('aria-label',hide?'Thẻ '+(j+1):v.pic?v.w.vi:v.w.word)})}
function choose(j){
if(lock||hits.has(deck[j].w))return;let v=deck[j];
if(first===null||first===j||(!memory&&deck[first].pic===v.pic)){first=first===j?null:j;paint();return}
let a=deck[first];window.pikaFX(a.w===v.w);if(a.w===v.w){if(!miss.has(v.w))remember(v.w.word,true);hits.add(v.w);if(!miss.has(v.w))score++;first=null;paint();feedback('Đúng rồi! '+v.w.word);p.querySelector('progress').value=hits.size;p.querySelector('.row2 span').textContent=hits.size+' / '+words.length;
if(hits.size===words.length)button(p.querySelector('.end'),'Xem kết quả',finish,'pill')
}else{remember(a.w.word,false);miss.add(a.w);errors.push(a.w.word);feedback('Hai thẻ chưa khớp. Thử lại nhé!');items[j].innerHTML=v.pic?art(v.w.pic):v.w.word;items[j].classList.add('wrong');lock=true;timer=setTimeout(()=>{first=null;lock=false;paint()},900)}
}
deck.forEach((v,j)=>{let b=button(area,'',()=>choose(j));items.push(b);
if(m==='drag'){if(!v.pic){b.draggable=true;b.ondragstart=e=>{e.dataTransfer.setData('text/plain',String(j))}}
else{b.ondragover=e=>e.preventDefault();b.ondrop=e=>{e.preventDefault();let idx=Number(e.dataTransfer.getData('text/plain'));if(!lock&&deck[idx]&&!deck[idx].pic&&!hits.has(deck[idx].w)&&!hits.has(v.w)){first=idx;choose(j)}}}}});paint();p.querySelector('.row2 span').textContent='0 / '+words.length
}else render()
}

