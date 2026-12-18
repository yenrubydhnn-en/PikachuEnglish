// The last two questions in each story require using details in the text.
const stories=[
['I have cheese and tomatoes on top. You can cut me into slices.',2,'It is Mai’s birthday. Mai likes pizza. Ben likes popcorn. They share a big bowl of pasta.','Who likes popcorn?','Ben','Mai','What do they share?','pasta','pizza','popcorn'],
['I have two wheels. You can ride me.',1,'Ben has a red bike. Mai has a blue kite. A kitten is under the bike.','What is blue?','the kite','the bike','the kitten','Where is the kitten?','under the bike','under the kite','on the bike'],
['I am blue and salty. You can swim in me.',2,'The kite is in the sky. The bike is on the sand. A boat with a red sail is on the sea.','What is on the sand?','the bike','the kite','the boat','What is red?','the sail','the sea','the sand'],
['I have many colours. Look up after the rain!',0,'We ride our bikes on the road. We stop near a river. Look! A rainbow is over the river.','Where do we ride?','on the road','on the river','in the sky','What do we see in the sky?','a rainbow','a river','a bike'],
['I have four equal sides and four right angles.',1,'Lily is doing a quiz. Ben is drawing a square. Lily asks Ben a question about the sea.','Who is drawing?','Ben','Lily','What is the question about?','the sea','the river','the road'],
['I am an animal. I have a long, bushy tail and orange fur.',1,'A fox is near a box. A kitten is in the box. An ox is near the river.','What is inside the box?','a kitten','a fox','an ox','Which animal is near the river?','the ox','the kitten','the fox'],
['I am a drink. You can make me from oranges.',0,'There is jam in the box. Tom wants juice. Kim wants jelly. Dad gives them what they want.','What does Kim get?','jelly','jam','juice','What is in the box?','jam','jelly','juice'],
['I am round. You hit me over a net with your hands.',2,'A yellow van is in the village. A volleyball and a red bike are in the van. A kitten is under it.','What is yellow?','the van','the bike','the ball','What is NOT in the van?','the kitten','the bike','the volleyball'],
['We are toys on strings. We go up and down.',2,'I buy two yo-yos and three yams. My sister buys yogurt. We put the food in a box.','Which things are toys?','yo-yos','yams','yogurt','What does my sister buy?','yogurt','yams','yo-yos'],
['I look like a horse. I have black and white stripes.',2,'At the zoo, Ann sees a zebra by the river. A zebu is near the road. She likes the zebra best.','What is by the river?','a zebra','a zebu','a fox','Which animal does Ann like best?','the zebra','the zebu','the fox'],
['I am going down a slide. What am I doing?',0,'Nam and Mai are riding bikes. Ben is sliding. Two girls are driving toy cars.','Who is sliding?','Ben','Mai','Nam','What are the two girls doing?','driving cars','riding bikes','sliding'],
['I have legs but I cannot walk. You put food on me.',2,'The cake is on the table. The grapes are in a box under the table. The juice is next to the cake.','Which food is under the table?','the grapes','the cake','What is next to the cake?','the juice','the grapes','the box'],
['I am one more than thirteen and one less than fifteen.',2,'We have eleven red kites and two blue kites. We also have fifteen yo-yos.','How many kites are there in all?','thirteen','eleven','fifteen','Which toys do we have more of?','yo-yos','kites'],
['I am your mother’s mother. Who am I?',2,'My brother is fifteen. My sister is two years younger than he is. They visit our grandmother on Sunday.','How old is my sister?','thirteen','fifteen','eleven','Who is older, my brother or my sister?','my brother','my sister'],
['You wear us on your feet when you go outside.',1,'The shirts are on the table. The shoes are under it. The shorts are in a box near the table.','Where are the shorts?','in a box','on the table','under the table','What does “it” mean here?','the table','the box','the shop'],
['You can sleep inside me when you go camping.',0,'The blanket is in the tent. The teapot is on a table near the tent. My brother puts his shoes under the table.','What is inside the tent?','the blanket','the teapot','the table','What does my brother put under the table?','the shoes','the blanket','the tent']
];
const adventures=[
['riddle','Đoán từ bí mật','Đọc gợi ý tiếng Anh và suy luận','1f50d'],
['story','Thám tử đọc hiểu','Đọc mẩu chuyện và tìm 2 chi tiết','1f4da'],
['rescue','Giải cứu ngôi sao','Vượt 6 chặng ôn tập tổng hợp','1f680']
];
function quest(u,m,p){
let unitsSoFar=units.slice(0,u.id),others=shuffle(unitsSoFar.slice(0,-1)),rounds=[],idx=0,score=0,wrong=[];
const word=(v,z)=>v.words[z],options=(v,w)=>[w,...shuffle(v.words.filter(x=>x!==w)).slice(0,2)];
function riddle(v){let [prompt,n]=stories[v.id-1],w=word(v,n);return {prompt,answer:w.word,opts:options(v,w).map(x=>x.word),pic:w.pic,source:v.id}}
function reading(v,second){let s=stories[v.id-1],split=s.findIndex((x,i)=>i>3&&typeof x==='string'&&x.endsWith('?')),k=second?split:3,end=second?s.length:split;return {story:s[2],prompt:s[k],answer:s[k+1],opts:s.slice(k+1,end),source:v.id}}
if(m==='riddle')rounds=shuffle([u,...others.slice(0,4)]).map(riddle);
else if(m==='story')rounds=[reading(u,false),reading(u,true)];
else{
let src=[...others,u],v=src[0],w=pick(v.words),z=src[1%src.length],a=pick(z.words),b=src[2%src.length],c=pick(b.words),line=pick(u.lines),tokens=line.split(' '),bad=tokens.slice();[bad[0],bad[1]]=[bad[1],bad[0]];
let sounds=shuffle(unitsSoFar.map(x=>x.sound).filter(x=>x!==z.sound));
rounds=[
{prompt:'Chọn từ đúng với tranh',image:w.pic,opts:options(v,w).map(x=>x.word),answer:w.word,source:v.id},
{prompt:a.word.replace(z.sound,'___'),image:a.pic,opts:[z.sound,...[...new Set([...sounds,'b','m','l'])].filter(x=>x!==z.sound).slice(0,2)],answer:z.sound,source:z.id},
{prompt:'Từ nào có nghĩa là “'+c.vi+'”?',opts:options(b,c).map(x=>x.word),answer:c.word,source:b.id},
{prompt:'Câu nào đúng thứ tự?',opts:[line,bad.join(' ')],answer:line,source:u.id},
riddle(u),reading(u,Math.random()<.5)]
}
function draw(){
stop();let q=rounds[idx],blocked=false,miss=false;
p.innerHTML=`<div class="row2"><b>Unit ${q.source} · ${idx+1}/${rounds.length}</b><progress value="${idx}" max="${rounds.length}"></progress><b>⭐ ${score}</b></div>
${m==='rescue'?'<div class="path">'+rounds.map((_,i)=>'<span class="'+(i<idx?'passed':i===idx?'here':'')+'">'+(i<idx?'✓':i===idx?'<img src="1f680.webp" alt="Tên lửa">':i===5?'⭐':i+1)+'</span>').join('')+'</div>':''}
${q.story?'<div class="reader">'+q.story+' <button class="secondary" data-say="'+q.story+'" aria-label="Nghe đoạn văn">'+speaker+'</button></div>':''}
${q.image!==undefined?'<div class="gp">'+art(q.image)+'</div>':''}
<h3>${q.prompt} ${q.story||q.pic!==undefined?'<button data-say="'+q.prompt+'" aria-label="Nghe câu hỏi">'+speaker+'</button>':''}</h3>
<div class="options"></div><div class="result" role="status"></div><div class="actions"></div>`;
let status=p.querySelector('.result'),actions=p.querySelector('.actions');
for(let opt of shuffle(q.opts)){
let btn=document.createElement('button');btn.className='opt';btn.textContent=opt;p.querySelector('.options').append(btn);
btn.onclick=()=>{if(blocked)return;window.pikaFX(opt===q.answer);if(!miss)remember(q.answer,opt===q.answer);if(opt!==q.answer){btn.classList.add('wrong');btn.disabled=true;if(!miss)wrong.push(q);miss=true;status.textContent='Thử lại nhé!';if(q.pic!==undefined)status.innerHTML+='<div class="gp">'+art(q.pic)+'</div>';return}
blocked=true;if(!miss)score++;btn.classList.add('right');status.textContent='Chính xác!';p.querySelector('progress').value=idx+1;p.querySelector('.row2 b:last-child').textContent='⭐ '+score;
actions.innerHTML='<button class="pill">'+(idx+1===rounds.length?'Xem kết quả':'Tiếp tục')+'</button>';actions.firstChild.onclick=()=>{idx++;if(idx===rounds.length)end();else draw()}
}
}
}
function end(){
let result=score+'/'+rounds.length;pg[u.id+'-'+m]=result;try{localStorage.setItem(key,JSON.stringify(pg))}catch{}
p.innerHTML=`<img class="starwin" src="friend.svg" alt=""><h2>${m==='rescue'?'Đã cứu ngôi sao!':'Hoàn thành!'}</h2><p>Đúng ngay lần đầu ${result} câu.</p>${wrong.map(q=>'<p>Unit '+q.source+' · '+q.prompt+' <b>'+q.answer+'</b></p>').join('')}<div class="actions"><button class="pill">Chơi lại</button><a href="#unit-${u.id}-games" class="secondary">Kho bài tập</a></div>`;p.querySelector('.pill').onclick=route
}
draw()
}
