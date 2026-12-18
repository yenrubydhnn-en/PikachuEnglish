
const firstWords='ball,bike,book,cake,car,cat,cup,apple,bag,can,hat,desk,dog,door,duck,chicken,chips,fish,milk,bell,pen,pencil,red,garden,gate,girl,goat,hair,hand,head,horse,clocks,locks,mops,pots,mango,monkey,mother,mouse,bus,run,sun,truck,lake,leaf,lemons,bananas,noodles,nuts,teddy bear,tiger,top,turtle,face,father,foot,football,wash,water,window'.split(',');
function illustration(n,label,big=false){
 return framedPicture(n,'pic artOne'+(big?' big':''),esc(label))
}
const oldFirstPic=pic;
pic=function(w,big=false){let n=firstWords.indexOf(w.word);return n<0||/^https:/i.test(w.image||'')?oldFirstPic(w,big):illustration(n,w.vi||w.word,big)};
const oldPageOne=setPage;
setPage=function(html){release();release=()=>{};oldPageOne(html);let puzzle=app.querySelector('.puzzle');if(puzzle&&current?.pool?.length){let n=firstWords.indexOf(current.pool[0].word);if(n>=0&&!/^https:/i.test(current.pool[0].image||'')){puzzle.style.backgroundImage='none';puzzle.insertAdjacentHTML('afterbegin',framedPicture(n,'puzzleArt'))}}};
const firstGroups=[
['Nhìn và nhận biết','look word truefalse balloon puzzle'],
['Nghe và ghi nhớ','listen audioWord bingo fish shop masterListen'],
['Ghép cặp và ghi nhớ','match drag memory masterMemory'],
['Chữ cái và chính tả','missing spell phonics letterSpot masterDetect'],
['Mẫu câu và giao tiếp','sentence cloze sentlisten dialogue record pronounce mission'],
['Thử thách nâng cao','masterExplore challenge']];
const iconOne='1f4da 1f4ac 1f399-fe0f 1f3e1 1f3a7 1f50e 1f4da 1f50a 1f44d 1f91d 1f0cf 1f9f2 1f524 1f9e9 1f520 1f50d 1f3af 1f3a3 1f388 1f6d2 1f381 1f9e0 1f4dd 1f4a1 1f30f 1f682 1f58d-fe0f 1f3b5 1f4ac 1f3c6 1f399-fe0f'.split(' ');
const labelsOne='Học từ mới|Nghe và nhắc lại|Phòng thu|Nói cùng gia đình|Nghe chọn tranh|Chọn tranh|Tìm từ|Nghe tìm từ|Đúng hay sai?|Nối cặp|Lật thẻ|Kéo thả|Ghép chữ|Điền chữ|Cặp chữ|Thám tử chữ cái|Bingo|Câu cá|Bóng bay|Đi siêu thị|Tranh bí mật|Trí nhớ siêu phàm|Thám tử sửa lỗi|Trí nhớ âm thanh|Nhà thám hiểm|Xếp câu|Điền từ|Nghe chọn câu|Đối thoại|Kho báu|Luyện phát âm'.split('|');
let firstBlock=0,firstTab='games',firstGroup=0,lastFirst='';
const firstPages=[[12,20],[29,37],[46,54],[63,71]];
home=function(){
 current=null;lastFirst='';
 let hash=location.hash.match(/^#map-([1-4])$/);if(hash)firstBlock=+hash[1]-1;
 let g=firstBlock,base=g*4,done=new Set(profile().sessions.filter(s=>s.total>0&&s.score===s.total&&Number(s.unit)>=1&&Number(s.unit)<=16).map(s=>+s.unit));
 function card(u){let n=[60,61,62,63,17,20,23,30,31,36,39,43,47,49,56,59][u.id-1];return `<a class="unit" href="#unit-${u.id}">${illustration(n,u.title)}<div><span class="badge">Unit ${u.id} · ${esc(u.phonics)}</span><h3>${esc(u.title)}</h3><small>Trang ${u.page} ${done.has(u.id)?' · ⭐':''}</small></div></a>`}
 function extra(r){let k=r?'review':'fun';return `<a class="unit ${k}" href="#${k}-${g+1}"><img alt="" src="${r?'1f393':'1f680'}.webp"><div><span class="badge">Trang ${firstPages[g][+r]}</span><h3>${r?'Review':'Fun time'} ${g+1}</h3><small>Unit ${base+1} – ${base+(r?4:2)}</small></div></a>`}
 let a=units.slice(base,base+4);
 setPage(`<div class="firstScreen"><section class="hero2"><div><p>PIKACHU ENGLISH · LỚP 1</p><h1>Khám phá <strong>tiếng Anh!</strong></h1><span>${done.size} / 16 Unit đạt điểm tối đa ít nhất một lần</span><progress aria-label="Tiến độ" max="16" value="${done.size}"></progress></div><img alt="" src="pikachu-reading.svg"></section><div class="tabs">${firstPages.map((_,i)=>`<a class="${i===g?'selected':''}" href="#map-${i+1}">Unit ${i*4+1} – ${i*4+4}</a>`).join('')}</div><div class="board">${card(a[0])+card(a[1])+extra(false)+card(a[2])+card(a[3])+extra(true)}</div><div class="spread toolsOne"><div>${profileSelector()}</div><a class="btn" href="#review">Từ cần ôn · ${eligibleReview().length}</a></div></div>`)
};
function firstChoose(tab,group=firstGroup){firstTab=tab;firstGroup=group;menu()}
menu=function(){
 stopAudio();stopRecording();game=null;
 let u=current,one=typeof u.id==='number';
 if(lastFirst!==u.id){firstTab='games';firstGroup=0;lastFirst=u.id}
 firstBlock=Math.floor((u.unitIds[0]-1)/4);
 let history=profile().sessions.filter(s=>s.unit===u.id);
 let hide=one?[]:['phonics','letterSpot','mission','dialogue'];
 let modes=firstGroups[firstGroup][1].split(' ').filter(k=>!hide.includes(k));
 function tile(code){let i=ACTIVITIES.findIndex(a=>a[0]===code),a=ACTIVITIES[i],prev=history.filter(s=>s.mode===code).at(-1);return `<button class="gc" onclick="start('${code}')"><img src="grade2/icons/${iconOne[i]}.webp" alt=""><span><b>${labelsOne[i]}</b><small>${esc(a[3])}</small>${prev?`<em>✓ ${prev.total?prev.score+'/'+prev.total:'Đã luyện'}</em>`:''}</span></button>`}
 let body=firstTab==='tracks'?'<div class="panel forAudio"></div>':firstTab==='games'?`<div class="library"><div class="filters">${firstGroups.map(([name],i)=>`<button aria-pressed="${firstGroup===i}" onclick="firstChoose('games',${i})">${name}</button>`).join('')}</div><section>${modes.map(tile).join('')}</section></div>`:firstTab==='words'?`<div class="panel"><h3>Chạm vào tranh và đọc theo</h3><div class="cards">${u.pool.map((w,i)=>`<button class="flash" onclick="speak(current.pool[${i}].word,current.pool[${i}].audio)">${pic(w,true)}<b>${esc(w.word)}</b><small>${esc(w.vi)}</small>🔊</button>`).join('')}</div><button class="primary" onclick="start('learn')">Luyện từng từ</button></div>`:`<div class="panel"><h3>Nghe và nói theo</h3><div class="talkOne">${sentencePool().map((x,i)=>`<button class="line" onclick="speak(sentencePool()[${i}].word)">🔊 ${esc(x.word)}</button>`).join('')}</div><button class="primary" onclick="start('sentlearn')">Luyện từng câu</button></div>`;
 setPage(`<div class="firstScreen"><div class="heading"><div><span class="badge">${esc(u.label)}${one?' · Phonics '+esc(u.phonics)+' · Trang '+u.page:''}</span><h1>${esc(u.title)}</h1></div><a class="secondary" href="#map-${firstBlock+1}">Bài học lớp 1</a></div><div class="tabs">${[['words','Từ vựng'],['talk','Mẫu câu'],...(one||String(u.id).startsWith('review-')?[['tracks','Nghe theo sách']]:[]),['games','Kho bài tập']].map(([k,v])=>`<button class="${k===firstTab?'selected':''}" onclick="firstChoose('${k}')">${v}</button>`).join('')}</div>${body}${u.resources?.length?`<div class="bar">${u.resources.map(r=>`<a class="btn" target="_blank" rel="noopener" href="${esc(r.url)}">${esc(r.title)}</a>`).join('')}</div>`:''}</div>`)
 if(firstTab==='tracks')showPlayer(app.querySelector('.forAudio'),one?u.id:Number(u.id.split('-')[1]),!one);
};
