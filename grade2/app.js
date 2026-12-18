
const main=document.querySelector('main'), dialog=document.querySelector('dialog');
const speaker='<svg class="speaker" viewBox="0 0 24 24"><path d="M3 9h4l5-5v16l-5-5H3Z M16 8q4 4 0 8M19 5q7 7 0 14"/></svg>';
const shuffle=a=>{let b=a.slice();for(let i=b.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[b[i],b[j]]=[b[j],b[i]]}return b};
function art(id){
if(typeof id==='string')return `<span class="art2 digit">${id}</span>`;
let n=id%16,row=Math.floor(n/4),col=n%4,sheet=Math.floor(id/16);
let x=[0,314,627,940,1254],y=[0,315,633,938,1254];
if(sheet===1){y=[0,318,630,941,1254];if(row===3)x=[0,314,614,940,1254]}
if(sheet===2){x=[[0,557,756,993,1254],[0,315,623,904,1254],[0,315,614,942,1254],[0,290,609,904,1254]][row];y=[0,309,635,938,1254]}
let w=x[col+1]-x[col],h=y[row+1]-y[row],d=Math.max(w,h);
return `<span class="art2" aria-hidden="true"><span style="position:absolute;overflow:hidden;width:${100*w/d}%;height:${100*h/d}%;left:${50-50*w/d}%;top:${50-50*h/d}%"><img alt="" src="grade2/${'abc'[sheet]}.png" style="width:${125400/w}%;left:${-100*x[col]/w}%;top:${-100*y[row]/h}%"></span></span>`
}
function message(title,body){document.querySelector('#title').textContent=title;document.querySelector('#info').innerHTML=body;dialog.showModal()}
document.querySelector('#guide').onclick=()=>message('Cách học lớp 2','<ol><li>Chọn hồ sơ ở cuối bản đồ. Mở Từ cần ôn để luyện các từ vừa làm sai và từ đến hạn.</li><li>Chọn Unit cô giao. Chạm tranh để nghe rồi đọc lại. Mở Nghe theo sách để nghe trọn bài, giảm tốc độ hoặc lặp lại.</li><li>Chọn Mẫu câu để luyện nói từng câu.</li><li>Chơi trò chọn tranh, điền chữ hoặc xếp câu. Mở Kho bài tập và chọn nhóm em thích. Hoàn thành 3 hoạt động khác nhau để nhận sao cho Unit.</li><li>Fun time ôn hai Unit. Review ôn bốn Unit. Kết quả lưu trên trình duyệt này.</li></ol>');
let audio,playing,pg={},key;function keyForStudent(){key=learners.key();pg={};
try{pg=JSON.parse(localStorage.getItem(key))||{}}catch{}}
keyForStudent();
function stop(){serial++;window.speechSynthesis?.cancel();if(audio)audio.pause();playing=null}
function play(t){runSound(t)}
function speak(t){
if(!window.speechSynthesis||!window.SpeechSynthesisUtterance)return silent();
let a=new SpeechSynthesisUtterance(t);a.lang='en-US';a.rate=.8;playing=a;a.onerror=()=>{if(a===playing)silent()};speechSynthesis.speak(a)}
function silent(){if(!dialog.open)message('Luyện đọc','<p>Thiết bị chưa phát được giọng tiếng Anh. Em có thể xem tranh, luyện đọc và chơi trò chơi trước nhé!</p>')}
const note='<p class="notice">Chạm để nghe. Câu chưa có trong bản thu dùng giọng đọc tự động nếu thiết bị hỗ trợ.</p>';
const pages=[[12,20],[29,37],[46,54],[63,71]];
const done=id=>Math.min(3,gameCount(id));
const tab=(url,text,on)=>`<a href="#${url}" ${on?'class="selected" aria-current="page"':''}>${text}</a>`;
function map(g){
let list=units.slice(g*4,g*4+4),total=units.filter(u=>done(u.id)===3).length;
function card(u){return `<a class="unit" href="#unit-${u.id}-games">${art(u.pic)}<div><span class="badge">Unit ${u.id} · ${u.sound}</span><h3>${u.name}</h3><small>${done(u.id)===3?'⭐ Hoàn thành':done(u.id)?done(u.id)+'/3 hoạt động':'Trang '+u.page}</small></div></a>`}
function special(r){let name=r?'review':'fun',label=r?'Review':'Fun time',base=g*4+1;return `<a class="unit ${name}" href="#${name}-${g+1}"><img alt="" src="${r?'1f393':'1f680'}.webp"><div><span class="badge">Trang ${pages[g][+r]}</span><h3>${label} ${g+1}</h3><small>${pg[name+'-'+(g+1)]?'⭐ '+pg[name+'-'+(g+1)]:'Unit '+base+' – '+(base+(r?3:1))}</small></div></a>`}
main.innerHTML=`<section class="hero2"><div><p>PIKACHU ENGLISH · LỚP 2</p><h1>Khám phá <strong>tiếng Anh!</strong></h1><span>${total} / 16 Unit đã hoàn thành</span><progress aria-label="Unit đã hoàn thành" value="${total}" max="16"></progress></div><img src="pikachu-reading.svg" alt=""></section><div class="tabs">${pages.map((_,i)=>tab('map-'+(i+1),`Unit ${i*4+1} – ${i*4+4}`,g===i)).join('')}</div><div class="board">${card(list[0])+card(list[1])+special(false)+card(list[2])+card(list[3])+special(true)}</div>`;learners.bar(dueWords().length)
}
function heading(title,desc,g){return `<div class="heading"><div><span class="badge">${desc}</span><h1>${title}</h1></div><a class="secondary" href="#map-${g+1}">Bài học lớp 2</a></div>`}
const modes={words:'Từ vựng',talk:'Mẫu câu +8',tracks:'Nghe theo sách',games:'Kho bài tập'};
function unit(u,mode){
let root='unit-'+u.id;
main.innerHTML=heading(u.name,`Unit ${u.id} · Phonics ${u.sound} · Trang ${u.page}`,Math.floor((u.id-1)/4))+`<div class="tabs">${Object.entries(modes).map(([k,label])=>tab(root+'-'+k,label+(pg[u.id+'-'+k]?' ✓':''),(mode===k||(k==='games'&&Object.hasOwn(games,mode))))).join('')}</div><div class="panel"></div>`;
let panel=main.querySelector('.panel');
if(mode==='tracks')return showPlayer(panel,u.id);if(mode==='games')return library(u,panel);if(Object.hasOwn(games,mode)){panel.insertAdjacentHTML('beforebegin','<p class=gameTitle>'+games[mode][1]+'</p>');if(!['picture','spell','order'].includes(mode))return arcade(u,mode,panel)}if(mode==='words'){
panel.innerHTML=`<h3>Chạm vào tranh và đọc theo</h3><div class="cards">${u.words.map(w=>`<button class="flash" data-say="${w.word}">${art(w.pic)}<b>${w.word.replace(w.sound,`<em>${w.sound}</em>`)}</b><small>${w.vi}</small>${speaker}</button>`).join('')}</div><div class="actions"><a class="pill" href="#${root}-talk">Luyện mẫu câu</a> <a class="secondary" href="#${root}-games">Kho bài tập</a></div>${note}`
}else if(mode==='talk'){
renderTalk(u,panel,root)
}else start([u],mode,u.id+'-'+mode)
}
main.addEventListener('click',e=>{let el=e.target.closest('[data-say]');if(el)play(el.dataset.say)});
function questions(u,m){
if(m==='order')return u.lines.map((line,i)=>({type:m,line,pic:u.pic,context:i&&u.lines[0].endsWith('?')?u.lines[0]:''})).concat(shuffle(moreTalk[u.id-1].flatMap(([pic,a,b])=>[{type:m,line:a,pic,context:''},{type:m,line:b,pic,context:a.endsWith('?')?a:''}])).slice(0,4));
return u.words.map(w=>({type:m,w,all:u.words}))
}
function start(group,m,k,custom){
let queue=custom?shuffle(custom):m==='review'?shuffle(group.flatMap(u=>[...shuffle(questions(u,'picture')).slice(0,1),...shuffle(questions(u,'spell')).slice(0,1),...shuffle(questions(u,'order')).slice(0,1)])):shuffle(group.flatMap(u=>questions(u,m==='fun'?'picture':m)));
let i=0,score=0,failed=false,locked=false,panel=main.querySelector('.panel'),u=group[0];
function render(){
stop();failed=false;locked=false;let q=queue[i],{w,type}=q;
panel.innerHTML=`<div class="row2"><span>Câu ${i+1} / ${queue.length}</span><progress aria-label="Tiến độ" max="${queue.length}" value="${i}"></progress><span>⭐ ${score}</span></div><div class="task"></div><div class="result" role="status"></div><div class="next"></div>`;
let task=panel.querySelector('.task'),res=panel.querySelector('.result'),next=panel.querySelector('.next');
function check(ok,btn){
if(locked)return;
window.pikaFX(ok);if(w&&!failed)remember(w.word,ok);
if(!ok){failed=true;res.textContent='Thử lại nhé!';if(btn)btn.classList.add('wrong');return}
locked=true;if(!failed)score++;if(btn)btn.classList.add('right');
res.textContent='Đúng rồi! '+(w?w.word:q.line);panel.querySelector('.row2 span:last-child').textContent='⭐ '+score;
next.innerHTML=`<button class="pill">${i===queue.length-1?'Xem kết quả':'Câu tiếp theo'}</button>`;
next.firstChild.onclick=()=>{i++;if(i===queue.length)finish();else render()};next.firstChild.focus({preventScroll:true})
}
if(type==='order'){
let tokens=q.line.split(' '),pool=shuffle(tokens),chosen=[];
if(pool.join(' ')===q.line)pool.reverse();
task.innerHTML=`<h3>Chạm các từ để xếp thành câu</h3>${q.context?`<p>${q.context}</p>`:''}<div class="pieces built"></div><div class="pieces bank"></div><button class="secondary">Làm lại câu</button>`;
let built=task.querySelector('.built'),bank=task.querySelector('.bank');
function draw(){
res.textContent='';built.replaceChildren();bank.replaceChildren();
function piece(t,fn){let b=document.createElement('button');b.textContent=t;b.onclick=()=>{if(!locked){fn();draw()}};return b}
chosen.forEach((t,n)=>built.append(piece(t,()=>pool.push(chosen.splice(n,1)[0]))));
pool.forEach((t,n)=>bank.append(piece(t,()=>chosen.push(pool.splice(n,1)[0]))));
if(!pool.length){check(chosen.join(' ')===q.line);if(!locked)res.textContent='Chạm vào từ muốn đổi để xếp lại nhé!'}
}
task.querySelector('.secondary').onclick=()=>{if(!locked){pool=shuffle(tokens);chosen=[];draw()}};draw()
}else{
let pic=type==='picture',choices=pic?shuffle(q.all).slice():shuffle([w.sound,...shuffle(['p','k','s','r','q','x','j','v','y','z','i','a','n','er','sh','t'].filter(s=>s!==w.sound&&s.length===w.sound.length).concat(w.sound.length===2?['ch','th']:[])).slice(0,2)]);
if(pic&&choices.length>3)choices=shuffle([w,...choices.filter(v=>v!==w).slice(0,2)]);
task.innerHTML=pic?`<h3>Chọn tranh đúng với từ</h3><button class="line" data-say="${w.word}">${speaker} ${w.word}</button>`:`<h3>Chọn chữ còn thiếu</h3><div style="width:min(160px,55%);margin:auto">${art(w.pic)}</div><h1 style="font-size:2rem;margin:12px">${w.word.replace(w.sound,'_'.repeat(w.sound.length))}</h1>`;
let box=document.createElement('div');box.className='options actions';task.append(box);
choices.forEach(v=>{let b=document.createElement('button');b.className='opt';b.innerHTML=pic?art(v.pic):v;if(pic)b.setAttribute('aria-label',v.vi);b.onclick=()=>check(pic?v===w:v===w.sound,b);box.append(b)})
}
}
function finish(){
let saved=true;pg[k]=score+'/'+queue.length;
try{localStorage.setItem(key,JSON.stringify(pg))}catch{saved=false}
let next=m==='picture'?'spell':m==='spell'?'order':'',g=Math.floor((u.id-1)/4);
panel.innerHTML=`<img class="starwin" src="friend.svg" alt=""><h2>Hoàn thành!</h2><p>Em trả lời đúng ngay lần đầu ${score}/${queue.length} câu.</p>${saved?'':'<p>Trình duyệt chưa lưu được kết quả.</p>'}<div class="actions"><button class="secondary">${m==='practice'?'Xem từ cần ôn':'Chơi lại'}</button><a class="pill" href="#${next?'unit-'+u.id+'-'+next:'map-'+(g+1)}">${next?games[next][1]:'Bản đồ lớp 2'}</a></div>`;
panel.querySelector('button').onclick=route;
}
render()
}
function route(){
release();release=()=>{};stop();let [part,num,mode]=location.hash.slice(1).split('-'),n=Number(num);
if(part==='practice')practicePage();else if(part==='unit'&&units[n-1])unit(units[n-1],(Object.hasOwn(modes,mode)||Object.hasOwn(games,mode))?mode:'words');
else if(['fun','review'].includes(part)&&pages[n-1]){
let g=n-1,r=part==='review',base=g*4;
main.innerHTML=heading((r?'Review ':'Fun time ')+n,`Unit ${base+1} – ${base+(r?4:2)} · Trang ${pages[g][+r]}`,g)+(r?`<div class="tabs">${tab('review-'+n,'Bài tập',mode!=='tracks')}${tab('review-'+n+'-tracks','Nghe theo sách',mode==='tracks')}</div>`:'')+'<div class="panel"></div>';if(r&&mode==='tracks')showPlayer(main.querySelector('.panel'),n,true);else start(units.slice(base,base+(r?4:2)),part,part+'-'+n)
}else map(pages[n-1]?n-1:0);
window.scrollTo(0,0)
}
window.addEventListener('hashchange',route);window.addEventListener('pagehide',()=>{release();stop()});route()


function remember(label,ok){
 if(!label)return;
 for(const word of String(label).split(', ')){
 if(!units.some(u=>u.words.some(w=>w.word===word)))continue;
 const list=pg.words||(pg.words={}),old=list[word],now=Date.now();
 if(ok&&old?.due>now)continue;
 const stage=ok?Math.min(3,(old?.stage??-1)+1):-1;
 list[word]={stage,due:now+(ok?[1,3,7,14][stage]*86400000:0)}
 }
 try{localStorage.setItem(key,JSON.stringify(pg))}catch{}
}
function dueWords(){return units.flatMap(u=>questions(u,'picture')).filter(q=>pg.words?.[q.w.word]?.due<=Date.now())}
function practicePage(){
 let q=dueWords();
 main.innerHTML=heading('Từ cần ôn','Lớp 2 · '+q.length+' từ',0);
 learners.bar(q.length);
 main.insertAdjacentHTML('beforeend','<section class="panel"></section>');
 const p=main.querySelector('.panel');
 p.innerHTML='<h3>'+(q.length?'Nghe và đọc lại từng từ':'Hôm nay em chưa có từ cần ôn')+'</h3><p>Từ làm sai sẽ hiện ở đây. Khi em trả lời đúng ngay lần đầu, lần ôn tiếp theo sẽ cách 1, 3, 7 rồi 14 ngày.</p>';
 if(!q.length)return;
 p.insertAdjacentHTML('beforeend',`<div class="cards">${q.map(({w})=>`<button class="flash" data-say="${w.word}">${art(w.pic)}<b>${w.word}</b><small>${w.vi}</small>${speaker}</button>`).join('')}</div><button class="pill">Ôn ngay</button>`);
 p.querySelector('.pill').onclick=()=>start([units[0]],'practice','practice',q)
}
