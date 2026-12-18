function wordKey(w){return w.en==='old'&&w.id===14?'old-object':w.id===0&&w.en.length===1?'letter-'+w.en:w.en}

const main=document.querySelector('main'),dialog=document.querySelector('dialog'),$=s=>main.querySelector(s);
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const letters=[...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'].map((en,i)=>({id:0,en,vi:'Chữ cái thứ '+(i+1),pic:en.toLowerCase()}));
const words=book.flatMap(u=>u.words).concat(letters),all=[...new Map(words.map(w=>[wordKey(w),w])).values()];
const art=i=>framedPicture(64+i,'sprite');
const link=(ref,name,selected=false)=>`<a href="#${ref}" class="${selected?'selected':''}">${name}</a>`;
let pg,key,utter,clean=()=>{},serial=0;
function keyForStudent(){key=learners.key();pg={};try{pg=JSON.parse(localStorage.getItem(key))||{}}catch{}pg.words??={};pg.scores??={}}
keyForStudent()
function save(){try{localStorage.setItem(key,JSON.stringify(pg))}catch{notify('Chưa lưu được kết quả','Hãy bật lưu dữ liệu trang web trong trình duyệt này.')}}
function remember(w,ok){
 const old=pg.words[wordKey(w)],now=Date.now();if(ok&&old?.due>now)return;
 const stage=ok?Math.min(3,(old?.stage??-1)+1):-1;
 pg.words[wordKey(w)]={stage,due:now+(ok?[1,3,7,14][stage]*86400000:0)};save()
}
const due=()=>all.filter(w=>pg.words[wordKey(w)]?.due<=Date.now());
function notify(t,s){document.querySelector('#title').textContent=t;document.querySelector('#info').textContent=s;if(!dialog.open)dialog.showModal()}
document.querySelector('#guide').onclick=()=>notify('Cách học lớp 3','Để nghe bản thu trong sách, chọn Nghe tập 1 hoặc Nghe tập 2 trên bản đồ. Chọn hồ sơ ở cuối bản đồ. Nút loa trên thanh đầu trang bật hoặc tắt hiệu ứng đúng sai. Mở Unit, chạm thẻ từ và câu để nghe, rồi chơi 3 trò khác nhau và đạt ít nhất 80% mỗi trò để nhận sao hoàn thành. Từ làm sai sẽ vào mục Từ cần ôn. Tiến độ chỉ lưu trên trình duyệt này.')
function stop(){stopClip();serial++;utter=null;window.speechSynthesis?.cancel();clean();clean=()=>{}}
function say(t){
 if(playClip(t))return;
 if(!book.some(u=>u.talk.slice(u.id?2:0).some(pair=>pair.includes(t))))return notify('Nghe theo sách','Em mở mục Nghe theo sách để nghe cả bài nhé.');
 const synth=window.speechSynthesis,fail=()=>notify('Chưa phát được âm thanh','Em thử bật giọng tiếng Anh trên thiết bị hoặc chọn bài đọc và viết nhé.');
 if(!synth||!window.SpeechSynthesisUtterance)return fail();
 synth.cancel();let a=utter=new SpeechSynthesisUtterance(t==='Mr'?'Mister':t==='Ms'?'Miz':t);
 a.lang='en-US';a.rate=.82;a.onerror=e=>{if(utter===a&&!['canceled','interrupted'].includes(e.error))fail()};synth.speak(a)
}
main.addEventListener('click',e=>{let b=e.target.closest('[data-say]');if(b)say(b.dataset.say)})
const note='<p class="meta">Chạm để nghe bản thu trong sách. Dòng chữ tím cho biết cụm từ em sẽ nghe.</p>';
const talkNote='<p class="meta">Nghe mẫu câu trong sách và đọc theo. Câu mở rộng có ký hiệu ✦ dùng giọng đọc của thiết bị.</p>';
const speak=t=>`<button class="line" data-say="${t}">${bookAudio[t]?'':'✦ '}🔊 ${t}</button>`;
const count=id=>Object.keys(pg.scores).filter(k=>k.startsWith(id+':')&&pg.scores[k]>=80).length;
const back=g=>`<a class="secondary" href="#map-${g}">Bản đồ lớp 3</a>`;
const ranges=['1 – 5','6 – 10','11 – 15','16 – 20'],reviews=[40,74,36,70];
const groupOf=g=>book.slice((g-1)*5+1,g*5+1);
const unitPic=n=>n<=10?art(n):framedPicture(80+n-11,'sprite');
function map(g){
 let total=book.slice(1).filter(u=>count(u.id)>=3).length;
 const card=u=>`<a class="unit" href="#unit-${u.id}">${unitPic(u.id)}<div><span class="badge">${u.id?'Unit '+u.id:'Khởi động'}</span><h3>${u.name}</h3><small>Trang ${u.page} · ${count(u.id)>=3?'⭐ Đã xong':count(u.id)+'/3 trò'}</small></div></a>`;
 main.innerHTML=`<section class="hero2"><div><p>PIKACHU ENGLISH · LỚP 3</p><h1>Me and ${g===4?'the <strong>world around</strong>':'my <strong>'+['friends','school','family'][g-1]+'</strong>'}</h1><span>${total} / 20 Unit đã hoàn thành</span><progress value="${total}" max="20" aria-label="Tiến độ lớp 3"></progress></div><img src="pikachu-reading.svg" alt=""></section><div class="tabs">${ranges.map((r,i)=>link('map-'+(i+1),'Unit '+r,g===i+1)).join('')+link('list-'+(g>2?2:1),'Wordlist')+link('audio-1','🎧 Nghe tập 1')+link('audio-2','🎧 Nghe tập 2')}</div><div class="board">${g===1?card(book[0]):''}${groupOf(g).map(card).join('')}<a class="unit review trophy" href="#review-${g}">${art(11)}<div><span class="badge">Trang ${reviews[g-1]}</span><h3>Review ${g} & Fun time</h3><small>Unit ${ranges[g-1]} · ${count('r'+g)} trò đạt sao</small></div></a></div>`;
 learners.bar(due().length)
}
const games={...visualModes,
 phonics:['1f3b5','Bắt âm','Nghe và tìm nhóm chữ nổi bật'],
 mean:['1f4a1','Đoán nghĩa','Đọc từ, tìm nghĩa tiếng Việt'],
 listen:['1f3a7','Đôi tai tinh','Nghe và chọn từ đúng'],
 match:['1f91d','Ghép đôi','Nối từ với nghĩa tương ứng'],
 missing:['1f524','Chữ cái biến mất','Tìm chữ bị che'],
 spell:['1f4dd','Thử tài chính tả','Tự gõ từ tiếng Anh'],
 reply:['1f4ac','Đến lượt em','Chọn lời đáp phù hợp'],
 order:['1f9e9','Xếp câu','Chạm từng từ theo thứ tự'],
 read:['1f50d','Thám tử đọc hiểu','Đọc và tìm hai chi tiết'],
 dict:['1f50a','Nghe và viết','Nghe rồi gõ lại từ'],
 gap:['1f58d-fe0f','Mảnh ghép câu','Điền từ còn thiếu'],
 race:['1f680','Chinh phục kho báu','Thử thách tổng hợp'],
 speak:['1f399-fe0f','Phòng thu nhỏ','Nghe mẫu, thu âm và nghe lại']
};
const flash=w=>`<button class="flash" data-say="${wordKey(w)}">${vArt[w.en]!==undefined||monthsV.includes(w.en)?imageV(w):'<span class="symbol">'+w.pic+'</span>'}<b>${w.en}</b><small>${w.vi}</small>${bookAudio[wordKey(w)]?.[1]?`<span class="context3">♪ ${bookAudio[wordKey(w)][1]}</span>`:''}</button>`;
function list(practice,vol=1){
 let pool=practice?due():[...new Map(words.filter(w=>vol===2?w.id>10:w.id<=10).map(w=>[wordKey(w),w])).values()];
 main.innerHTML=`<div class="heading"><div><span class="badge">${practice?'Ôn sau 1 · 3 · 7 · 14 ngày':'Tập '+vol+' · Trang '+(vol===1?78:74)}</span><h1>${practice?'Từ cần ôn':'Wordlist'}</h1></div>${back(1)}</div>`;
 if(practice)learners.bar(pool.length);else main.insertAdjacentHTML('beforeend',`<div class="tabs">${link('list-1','Tập 1',vol===1)+link('list-2','Tập 2',vol===2)}</div>`);
 main.insertAdjacentHTML('beforeend',`<section class="panel">${practice?pool.length?'<button class="pill">Ôn ngay</button>':'<h3>Hôm nay em chưa có từ cần ôn.</h3>':'<input type="search" aria-label="Tìm từ" placeholder="Tìm từ tiếng Anh hoặc nghĩa tiếng Việt">'}${note}<div class="cards"></div></section>`);
 function draw(q=''){ $('.cards').innerHTML=pool.filter(w=>(w.en+' '+w.vi).toLowerCase().includes(q.trim().toLowerCase())).map(flash).join('')||(!practice?'Không tìm thấy từ.':'') }
 draw();if(!practice)$('input').oninput=e=>draw(e.target.value);
 else if(pool.length)$('.panel .pill').onclick=()=>quiz('practice','mean',shuffle(pool).map(w=>wordQuestion(w,'mean',all)))
}
function unit(group,id,mode='words'){
 const u=group[0],rev=group.length>1,g=rev?+id[1]:Math.ceil(u.id/5)||1;
 const root=rev?'review-'+g:'unit-'+id,base=rev?'Review '+g+' & Fun time':u.name;
 main.innerHTML=`<div class="heading"><div><span class="badge">${rev?'Unit '+(ranges[g-1]):id?'Unit '+id:'Starter'} · Trang ${rev?reviews[g-1]:u.page}</span><h1>${base}</h1></div>${back(g)}</div><div class="tabs">${[['words','Từ vựng'],['see','Tranh và chữ'],['talk','Mẫu câu'],['tracks','Nghe theo sách'],['games','Kho bài tập']].map(([k,v])=>link(root+'-'+k,v,mode===k||k==='see'&&Object.hasOwn(visualModes,mode)||k==='games'&&Object.hasOwn(games,mode)&&!Object.hasOwn(visualModes,mode))).join('')}</div><div class="stage"></div>`;
 const area=$('.stage'),pool=[...new Map(group.flatMap(v=>v.words).map(w=>[w.en,w])).values()],talk=group.flatMap(v=>v.talk);
 if(Object.hasOwn(visualModes,mode)){
 area.innerHTML='<div class="tabs">'+Object.entries(visualModes).map(([key,v])=>link(root+'-'+key,v[1],mode===key)).join('')+'</div><section class="panel"></section>';
 return quiz(id,mode,visualQuestions(mode,group))
 }
 if(mode==='tracks')return player3(g>2?2:1,id);
 if(mode==='games'){
 area.innerHTML=`<p class="meta">Đạt 80% để nhận sao mỗi trò. Phòng thu dùng để tự luyện.</p><div class="arcade">${Object.entries(games).map(([m,[pic,title,desc]])=>`<a class="gc" href="#${root}-${m}"><img src="grade2/icons/${pic}.webp" alt=""><span><b>${title}</b><small>${desc}</small>${pg.scores[id+':'+m]!=null?`<em>${pg.scores[id+':'+m]>=80?'⭐ ':''}Kỷ lục ${pg.scores[id+':'+m]}%</em>`:''}</span></a>`).join('')}</div>`;return
 }
 area.innerHTML='<section class="panel"></section>';let p=$('.panel')
 if(mode==='talk'){
 p.innerHTML=`<h3>Nghe và đóng vai cùng bạn</h3>${talkNote}${group.map(v=>`<h4>${v.name}</h4>${v.talk.map(([a,b],i)=>`<div class="duo"><small>${v.id&&i<2?'Mẫu '+(i+1):'Mở rộng '+(v.id?i-1:i+1)}</small>${speak(a)+speak(b)}</div>`).join('')}`).join('')}<div class="actions"><a class="pill" href="#${root}-speak">Luyện nói</a></div>`;return
 }
 if(!Object.hasOwn(games,mode)){
 p.innerHTML=`<h3>${rev?'Ôn từ theo chủ đề':id?'Phonics · Nghe và đọc theo':'Numbers · 1 – 10'}</h3>${note}${group.map(v=>`<div class="options">${v.id?v.phonics.map((t,i)=>speak(t).replace('🔊 '+t,'🔊 '+t.replace(sounds[v.id][i],a=>'<em>'+a+'</em>'))).join(''):''}</div><div class="cards">${v.words.map(flash).join('')}</div>`).join('')}${id===0?'<h3>Alphabet · A – Z</h3><p>Chạm một chữ để hát theo nhóm chữ trong bài hát.</p><div class="alphabet">'+letters.map(w=>`<button class="opt" data-say="${wordKey(w)}">${w.en} ${w.pic}</button>`).join('')+'</div>':''}<div class="actions"><a class="pill" href="#${root}-games">Đến kho bài tập</a></div>`;return
 }
 if(mode==='speak')return studio(talk);
 const batch=id===0&&['mean','listen','dict','spell'].includes(mode)?shuffle(pool):id===0?[...shuffle(pool).slice(0,5),...shuffle(letters).slice(0,5)]:shuffle(pool).slice(0,10);
 if(mode==='match')return match(id,(id===0?shuffle(pool):batch).slice(0,5));
 quiz(id,mode,makeQuestions(mode,group,batch,pool,talk))
}


function wordQuestion(w,type,pool){
 const set=w.en.length===1&&w.id===0?letters:pool.filter(v=>!(v.en.length===1&&v.id===0));
 const choices=shuffle([...new Map(set.map(x=>[x.en,x])).values()].filter(v=>v.en!==w.en&&v.vi!==w.vi&&![['bye','goodbye'],['hi','hello']].some(a=>a.includes(v.en)&&a.includes(w.en)))).slice(0,2);
 while(choices.length<2){let other=all.find(v=>v.en!==w.en&&!choices.includes(v));choices.push(other)}
 const q={w,type,title:games[type][1],prompt:w.vi,ans:w.en};
 if(type==='mean'){if(w.id===0&&w.en.length===1){q.prompt='Chữ thường của '+w.en;q.ans=w.pic;q.opts=choices.map(v=>v.pic)}else{q.prompt=w.en==='old'?(w.id===14?'an old desk':'How old are you?'):w.en;q.ans=w.vi;q.opts=choices.map(v=>v.vi)}}
 if(type==='listen'||type==='dict'){q.prompt=bookAudio[wordKey(w)]?.[1]?'Tìm từ có nghĩa “'+w.vi+'” trong đoạn nghe.':'';q.audio=wordKey(w);if(type==='listen')q.opts=choices.map(v=>v.en)}
 if(type==='spell'&&w.id===0&&w.en.length===1)q.prompt='Gõ chữ cái tương ứng với '+w.pic;
 if(type==='missing'&&w.id===0&&w.en.length===1){q.prompt='Chữ hoa của '+w.pic+' là gì?';q.opts=choices.map(v=>v.en)}else if(type==='missing'){
 let idx=shuffle([...Array.from(w.en,(_,i)=>i)].filter(i=>w.en[i]!==' '))[0];
 q.prompt=w.en.slice(0,idx)+'_'+w.en.slice(idx+1)+' · '+w.vi;
 q.ans=w.en[idx];q.opts=shuffle([...'abcdefghijklmnopqrstuvwxyz'].filter(a=>a!==q.ans.toLowerCase())).slice(0,2).map(v=>q.ans===q.ans.toUpperCase()?v.toUpperCase():v)
 }
 return q
}
function makeQuestions(m,group,batch,pool,talk){
 if(m==='phonics'){
 if(!group[0].id)return shuffle(letters).slice(0,8).map(w=>wordQuestion(w,'missing',letters));
 return shuffle(group.flatMap(v=>v.phonics.map((audio,i)=>({audio,ans:sounds[v.id][i],prompt:audio.replace(sounds[v.id][i],'___'),title:'Nghe và chọn chữ bị che',type:m,opts:shuffle(['oo','v','r','br','f','cl','sp','p','th','a','h','ear','s','pl','bl','st'].filter(a=>a!==sounds[v.id][i])).slice(0,2).map(a=>v.id===2?a.toUpperCase():a)}))))
 }
 const rows=shuffle(talk).slice(0,8);
 if(m==='read')return group.flatMap(v=>[1,5].map(i=>({type:m,title:v.story[i],prompt:v.story[0],ans:v.story[i+1],opts:v.story.slice(i+2,i+4)})))
 if(m==='order')return shuffle(talk.flat().filter(v=>v.split(' ').length>=3)).slice(0,6).map(ans=>({type:m,title:'Xếp thành câu đúng',ans,prompt:''}))
 if(m==='gap')return shuffle(group.flatMap(u=>gaps[u.id].map(([prompt,ans,...opts])=>({type:m,title:'Điền từ còn thiếu',prompt,ans,opts})))).slice(0,10)
 if(m==='reply')return rows.filter(([a])=>a.endsWith('?')||!rows.some(([x])=>x.endsWith('?'))).map(([a,b])=>{
 let opts=shuffle(['It’s a ruler.','I’m eight years old.','They’re green.','I like swimming.','My name’s Bill.','I play chess.','It’s in the bag.'].filter((v,i)=>![[4,8,9,13,14,17,20],[2,11],[9,13,14,17],[5,10,15],[1,2,3,11],[5,10],[4,6,8,13,14]][i].includes(group.find(u=>u.talk.some(t=>t[0]===a&&t[1]===b)).id))).slice(0,2);
 return {type:m,title:a.endsWith('?')?'Em sẽ đáp thế nào?':'Chọn câu tiếp theo trong mẫu đã học',prompt:a,ans:b,opts}
 })
 if(m==='race'){
 let mixed=group.length===1&&group[0].id?book.slice(Math.max(1,group[0].id-2),group[0].id+1):group;
 let bank=[...new Map(mixed.flatMap(v=>v.words).map(w=>[w.en,w])).values()],lines=mixed.flatMap(v=>v.talk);
 return shuffle([...shuffle(bank).slice(0,5).map((w,i)=>wordQuestion(w,['mean','missing','spell','mean','missing'][i],bank)),...['order','reply','gap','read'].flatMap(t=>shuffle(makeQuestions(t,mixed,batch,bank,lines)).slice(0,t==='reply'?2:1))])
 }
 return shuffle(batch).map(w=>wordQuestion(w,m,pool))
}
function finish(id,m,score,total){
 let pct=Math.round(score*100/total),k=id+':'+m;
 pg.scores[k]=Math.max(pg.scores[k]||0,pct);save();
 $('.panel').innerHTML=`<div class="medal">${art(pct>=80?11:14)}</div><h2>${pct>=80?'Tuyệt lắm!':'Cố lên nhé!'}</h2><p>Đúng ngay lần đầu ${score}/${total} câu · ${pct}%</p><div class="actions"><button class="secondary">Luyện lại</button><a class="pill" href="#practice">Từ cần ôn · ${due().length}</a></div>`;
 $('.panel button').onclick=route
}
function quiz(id,m,qs){
 let i=0,score=0;
 function render(){
 stop();let q=qs[i],p=$('.panel'),failed=false,locked=false;
 p.innerHTML=`<div class="row2"><span>${i+1} / ${qs.length}</span><progress value="${i}" max="${qs.length}" aria-label="Tiến độ"></progress><span>⭐ ${score}</span></div><h3>${q.title}</h3>${q.prompt?`<div class="question ${q.type}">${q.prompt}</div>`:''}${q.audio?'<button class="line" data-say="'+q.audio+'">🔊 Nghe từ</button>':''}<div class="task3"></div><p role="status"></p><div class="advance"></div>`;
 let task=$('.task3'),msg=$('[role=status]');
 function check(ans,b){
 if(locked)return;
 const norm=s=>s.trim().replace(/\s+/g,' ').toLowerCase();
 let ok=norm(ans)===norm(q.ans)||(q.type==='dict'&&bookAudio[wordKey(q.w)]?.[1]&&norm(ans)===norm(bookAudio[wordKey(q.w)][1]));
 window.pikaFX(ok);if(q.w&&!failed)remember(q.w,ok);
 if(!ok){failed=true;msg.textContent='Chưa đúng, em thử lại nhé!';if(b){b.classList.add('miss');b.disabled=true}return}
 locked=true;if(!failed)score++;if(b)b.classList.add('hit');
 msg.textContent='Chính xác! '+(q.w?q.w.en+' · '+q.w.vi:q.ans);
 $('.advance').innerHTML=`<button class="pill">${i===qs.length-1?'Xem kết quả':'Câu tiếp theo'}</button>`;
 $('.advance button').onclick=()=>++i===qs.length?finish(id,m,score,qs.length):render();$('.advance button').focus({preventScroll:true})
 }
 if(q.opts){
 task.className+=' options';shuffle([q.ans,...q.opts]).forEach(v=>{let b=document.createElement('button');b.className='opt';if(q.draw){const w=q.draw.get(v);b.innerHTML=imageV(w);b.setAttribute('aria-label',w.vi)}else b.textContent=v;b.onclick=()=>check(v,b);task.append(b)})
 }else if(q.type==='order'){
 let bank=shuffle(q.ans.split(' ')),built=[];if(bank.join(' ')===q.ans)bank.reverse();
 function draw(){
 task.innerHTML='<div class="pieces assembled"></div><div class="pieces"></div>';
 [built,bank].forEach((a,k)=>a.forEach((v,j)=>{let b=document.createElement('button');b.textContent=v;b.onclick=()=>{if(locked)return;(k?built:bank).push(a.splice(j,1)[0]);draw();if(!bank.length)check(built.join(' '))};task.children[k].append(b)}))
 }draw()
 }else{
 task.innerHTML='<form class="actions"><input aria-label="Đáp án" placeholder="Gõ tiếng Anh" required autocomplete="off" spellcheck="false" autocapitalize="off"><button class="pill">Kiểm tra</button></form><button class="tip">Xem gợi ý</button>';
 let input=task.querySelector('input');task.querySelector('form').onsubmit=e=>{e.preventDefault();check(input.value);input.disabled=locked};
 $('.tip').onclick=()=>{if(!locked){if(!failed)remember(q.w,false);failed=true;msg.textContent='Đọc và viết lại: '+q.ans;input.focus()}}
 }
 }
 render()
}
function match(id,set){
 let first,score=0,hits=0,miss=new Set();
 $('.panel').innerHTML='<h3>Chọn từ bên trái rồi chọn nghĩa bên phải</h3><div class="match3"><div></div><div></div></div><p role="status"></p>';
 [set,shuffle(set)].forEach((arr,k)=>arr.forEach(w=>{
 let b=document.createElement('button');b.className='opt';b.textContent=k?w.vi:w.en;$('.match3').children[k].append(b);
 b.onclick=()=>{
 if(!k){first?.b.classList.remove('pick');first={b,w};b.classList.add('pick');return}
 let msg=$('[role=status]');if(!first){msg.textContent='Chọn từ tiếng Anh trước nhé.';return}
 window.pikaFX(first.w===w);if(first.w!==w){msg.textContent='Chưa khớp. Em chọn lại nhé!';miss.add(first.w);remember(first.w,false);return}
 if(!miss.has(w)){score++;remember(w,true)}
 b.disabled=first.b.disabled=true;b.classList.add('hit');first.b.className='opt hit';first=null;msg.textContent='Đúng rồi! '+w.en;
 if(++hits===set.length)finish(id,'match',score,set.length)
 }
 }))
}
function studio(talk){
 let i=0;
 function draw(){
 stop();let token=serial,stream,rec,url,chunks=[];
 clean=()=>{if(rec?.state==='recording')rec.stop();stream?.getTracks().forEach(t=>t.stop());if(url)URL.revokeObjectURL(url)};
 $('.panel').innerHTML=`<div class="medal">${art(15)}</div><h3>Nghe rồi nói lại · ${i+1}/${talk.length}</h3><div class="options">${talk[i].map(speak).join('')}</div>${talkNote}<p>Nhờ bố mẹ cho phép dùng micro. Bản ghi chỉ dùng tại đây, tối đa 20 giây và được bỏ khi chuyển bài.</p><audio controls hidden></audio><p role="status"></p><div class="actions"><button class="pill">Thu âm</button><button class="secondary">Câu khác</button></div>`;
 $('.actions .secondary').onclick=()=>{i=(i+1)%talk.length;draw()};
 let b=$('.actions .pill'),status=$('[role=status]'),player=$('audio');
 b.onclick=async()=>{
 if(rec?.state==='recording'){rec.stop();return}
 b.disabled=true;player.pause();stopClip();window.speechSynthesis?.cancel();
 try{
 stream=await navigator.mediaDevices.getUserMedia({audio:true});
 if(token!==serial){stream.getTracks().forEach(t=>t.stop());return}
 chunks=[];const r=rec=new MediaRecorder(stream);
 r.ondataavailable=e=>chunks.push(e.data);
 r.onstop=()=>{stream.getTracks().forEach(t=>t.stop());if(token!==serial)return;if(url)URL.revokeObjectURL(url);player.src=url=URL.createObjectURL(new Blob(chunks,{type:r.mimeType}));player.hidden=false;b.textContent='Thu lại';status.textContent='Bấm phát để nghe lại.'};
 r.start();status.textContent='Đang ghi âm…';b.textContent='Dừng';setTimeout(()=>{if(r.state==='recording')r.stop()},20000)
 }catch{stream?.getTracks().forEach(t=>t.stop());status.textContent='Chưa mở được micro. Em có thể nghe mẫu rồi đọc cùng người thân.'}finally{b.disabled=false}
 }
 }draw()
}
function route(){
 stop();let [part,n,mode]=location.hash.slice(1).split('-');n=Number(n);
 if(part==='audio'&&[1,2].includes(n))openAudio(n,mode);
 else if(part==='unit'&&book[n])unit([book[n]],n,mode);
 else if(part==='review'&&ranges[n-1])unit(groupOf(n),'r'+n,mode||'games');
 else if(['list','practice'].includes(part))list(part==='practice',n===2?2:1);
 else map(ranges[n-1]?n:1);
 window.scrollTo(0,0)
}
window.addEventListener('hashchange',route);window.addEventListener('pagehide',stop);route()

