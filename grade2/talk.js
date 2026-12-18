const moreTalk=[
[
[0,'The pasta is yummy.','I like pasta.'],
[2,'The pizza is yummy.','I love pizza!'],
[1,'Do you like popcorn?','Yes, I do.'],
[2,'What do you want?','I want some pizza, please.']
],[
[4,'Is she riding a bike?','Yes, she is riding a bike.'],
[5,'Is she playing with a kitten?','Yes, she is playing with a kitten.'],
[45,'Is she playing with a ball?','No, she’s flying a kite.'],
[5,'What can you see?','I can see a little kitten.']
],[
[6,'Let’s look at the sail!','The sail is red and white.'],
[7,'Let’s look at the sand!','Let’s make a sandcastle!'],
[8,'What colour is the sea?','It’s blue.'],
[7,'What can you see on the sand?','I can see a sandcastle.']
],[
[10,'Look at the river!','I can see a river.'],
[11,'Look at the road!','I can see a road.'],
[9,'Can you see a rainbow?','Yes, I can see it.'],
[10,'What colour is the river?','The river is blue.']
],[
[13,'What’s he drawing?','He’s drawing a square.'],
[12,'What’s he doing now?','He’s asking a question.'],
[46,'Is he doing a quiz?','Yes, he is.'],
[13,'Can you draw a square?','Yes, I can draw a green square.']
],[
[15,'Is there a box?','Yes, there’s a box.'],
[17,'Is there an ox?','Yes, there’s an ox.'],
[16,'Is this an ox?','No, it’s a fox.'],
[15,'What’s in the box?','The box is empty.']
],[
[18,'Pass me the juice, please.','Here’s your juice.'],
[19,'Pass me the jelly, please.','Here’s your jelly.'],
[20,'Would you like some jam?','Yes, please.'],
[18,'What would you like to drink?','I’d like some juice.']
],[
[21,'Can you draw a village?','Yes, I can draw a village.'],
[23,'Can you draw a volleyball?','No, but I can draw a van.'],
[22,'What colour is the van?','It’s blue.'],
[21,'What can you see in the village?','I can see some houses.']
],[
[24,'What do you want for breakfast?','I want some yogurt.'],
[26,'What toys do you want?','I want some yo-yos.'],
[25,'Do you want some yams?','Yes, please.'],
[26,'How many yo-yos can you see?','I can see two yo-yos.']
],[
[29,'Do you like the zebra?','Yes, I love zebras.'],
[28,'Do you like the zebu?','I like it very much.'],
[29,'What colour is the zebra?','It’s black and white.'],
[27,'Where are we?','We’re at the zoo.']
],[
[31,'They’re riding bikes.','He’s riding a blue bike.'],
[30,'They’re sliding.','He’s sliding down the slide.'],
[32,'What are they doing?','They’re driving toy cars.'],
[31,'Is he driving a car?','No, he’s riding a bike.']
],[
[34,'Where is the cake?','It’s on the table.'],
[33,'Where are the grapes?','They’re on the table.'],
[35,'What can you see?','I can see a table.'],
[33,'Would you like some grapes?','Yes, please.']
],[
['13','Look at this number.','It’s thirteen.'],
['14','What number comes after thirteen?','It’s fourteen.'],
['15','What number comes after fourteen?','It’s fifteen.'],
['11','Is it thirteen?','No, it’s eleven.']
],[
[37,'How old is your sister?','She’s thirteen.'],
[38,'How old is your grandmother?','She’s sixty.'],
[36,'Is your brother fifteen?','No, he’s nineteen.'],
[37,'Who’s she?','She’s my sister.']
],[
[39,'Where are the shirts?','They’re over there.'],
[41,'Where are the shorts?','They’re right here.'],
[40,'What colour are the shoes?','They’re blue and white.'],
[39,'How many shirts can you see?','I can see two shirts.']
],[
[47,'Is the blanket in the tent?','Yes, it is.'],
[43,'Is the teapot near the tent?','Yes, it’s near the tent.'],
[47,'Where is the blanket?','It’s in the tent.'],
[42,'What colour is the tent?','It’s orange and yellow.']
]];
function extended(u){return [...new Set(moreTalk[u.id-1].flatMap(a=>a.slice(1)))]}
function renderTalk(u,p,root){
 const say=t=>`<button class="say2" data-say="${t}">${speaker}<span>${t}</span></button>`;
 const bonus={2:['Is he flying a kite?','No, he isn’t.'],5:['What’s she doing?','She’s colouring a square.'],13:['What number is it?','It’s twelve.']}[u.id];
 const panel=(pic,lines,core=false)=>`<article class="exchange ${core?'core':''}">${art(pic)}<div>${lines.map((t,i)=>(core&&i===2?'<small>Hoặc trả lời phủ định</small>':'')+say(t)).join('')}</div></article>`;
 p.classList.add('lessonTalk');
 p.innerHTML=`<h3>Mẫu câu trong sách</h3>${panel(u.pic,u.lines,true)}${bonus?'<section class="bonusListen"><b>Nghe thêm từ sách</b>'+bonus.map(say).join('')+'</section>':''}<div class="moreHeading"><h3>8 câu mở rộng</h3><button class="secondary hideAnswer" aria-pressed="false">Ẩn lời đáp</button></div><div class="moreGrid">${moreTalk[u.id-1].map(([pic,a,b])=>panel(pic,[a,b])).join('')}</div><div class="actions"><a class="pill" href="#${root}-order">Xếp câu</a><a class="secondary" href="#${root}-voice">Luyện ghi âm</a><a class="secondary" href="#${root}-games">Kho bài tập</a></div>${note}`;
 let answers=[...p.querySelectorAll('.moreGrid article')].filter(el=>el.querySelector('.say2').textContent.trim().endsWith('?')).map(el=>el.querySelectorAll('.say2')[1]);
 const toggle=p.querySelector('.hideAnswer');
 toggle.onclick=()=>{stop();let hide=toggle.getAttribute('aria-pressed')!=='true';toggle.setAttribute('aria-pressed',hide);toggle.textContent=hide?'Hiện lời đáp':'Ẩn lời đáp';answers.forEach(btn=>{btn.hidden=hide;let reveal=btn.nextElementSibling;if(!reveal){reveal=document.createElement('button');reveal.className='secondary';reveal.textContent='Xem lời đáp';btn.after(reveal);reveal.onclick=()=>{btn.hidden=false;reveal.hidden=true}}reveal.hidden=!hide})}
}
