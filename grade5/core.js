let clipPlayer;
function stopClip(){if(clipPlayer){clipPlayer.pause();clipPlayer=null}}
function playClip(k){
 stopClip();const item=bookAudio[k];if(!item)return false;
 utter=null;window.speechSynthesis?.cancel();
 const audio=clipPlayer=new Audio('grade5/clips/'+item[0]+'.mp3');
 audio.play().catch(()=>{if(clipPlayer===audio)notify('Chưa phát được bản thu','Em kiểm tra kết nối rồi chạm vào thẻ một lần nữa nhé.')});
 return true
}
const projects=['Phỏng vấn bạn về sở thích và nghề nghiệp mơ ước. Giới thiệu bạn bằng bốn câu.','Kể lại chuyến đi của lớp. Dùng ba động từ ở thì quá khứ và nói điều em thích nhất.','Lên kế hoạch đón Tết cùng gia đình. Nói nơi em sẽ đi, món ăn và hai việc em sẽ làm.','Giới thiệu một điểm đến mùa hè. Nêu cách đi, thời tiết và hai hoạt động em dự định làm.'];
const accents=['','dol|ten','teen|teen','ac|friend','al|some','teach|den','stairs|stairs','solv|read','bove|side','cin|ba','vem|cem'];
const rhythm=[['When','go','What','do'],['do','Tet','decorate','house','flowers'],['What','food','drinks','have','party'],['eat','healthy','food','brother','strong','swimmer'],['What','matter','do']];
function markSound(t,n,i){
 if(n<=10){const p=accents[n].split('|')[i];return t.replace(p,'<em>ˈ'+p+'</em>')}
 if(n<16)return t.split(' ').map(w=>rhythm[n-11].some(k=>w.startsWith(k))?'<em>'+w+'</em>':w).join(' ');
 return t+'<em>'+(n===17||n===18?' ↗':' ↘')+'</em>'
}
function specialQuestions(m,group,talk){
 if(!group[0].id&&m==='hearLine')return shuffle(group[0].words).slice(0,6).map(w=>wordQuestion(w,'listen',group[0].words));
 if(m==='situation')return shuffle(group.map(u=>{let [prompt,title,ans,...opts]=cases4[u.id];return {type:m,prompt,title,ans,opts}}));
 if(m==='write')return shuffle([...new Set(talk.flat().filter(t=>t.split(' ').length>=4))]).slice(0,5).map(ans=>{
 let parts=ans.replace(/[.!?,]/g,'').split(' '),mix=shuffle(parts);if(mix.join(' ')===parts.join(' '))mix.reverse();
 return {type:m,title:'Viết câu hoàn chỉnh, dùng đủ các từ',prompt:mix.join('  /  ')+(ans.endsWith('?')?'  ?':''),ans}
 });
 if(m==='fix')return shuffle(group.flatMap(u=>gaps[u.id].map(([s,a,b,c])=>({type:m,title:'Sửa một lỗi sai và viết lại cả câu',prompt:s.replace('___',shuffle([b,c])[0]),ans:s.replace('___',a)})))).slice(0,6);
 if(m==='phonics'){
 if(!group[0].id)return shuffle(group[0].words).slice(0,5).map(w=>wordQuestion(w,'listen',group[0].words));
 return shuffle(group.flatMap(u=>u.phonics.map((audio,i)=>{
 if(u.id<=10){let choices=['Âm tiết thứ nhất','Âm tiết thứ hai'],k=[2,6,8,10].includes(u.id)?1:0;return {type:m,audio,title:'Trọng âm rơi vào đâu?',prompt:audio,ans:choices[k],opts:[choices[1-k]]}}
 if(u.id<=15)return {type:m,audio,title:'Nghe nhịp và chọn câu vừa nghe',prompt:'',ans:audio,opts:[u.phonics[1-i],book[u.id===15?11:u.id+1].phonics[i]]};
 let up=u.id===17||u.id===18;return {type:m,audio,title:'Giọng đọc cuối câu đi lên hay đi xuống?',prompt:audio,ans:up?'↗ Lên giọng':'↘ Xuống giọng',opts:[up?'↘ Xuống giọng':'↗ Lên giọng']}
 })))
 }
 let rows=talk.filter(([a])=>a.endsWith('?')&&(m!=='hearLine'||bookAudio[a]));
 const safe=['At six o’clock.','It’s under the desk.','I’m ten years old.','My name’s Lucy.','It’s in March.','Because I like music.','I have two rabbits.','He’s my brother.'];
 return shuffle(rows).slice(0,7).map(([a,ans])=>{
 const choices=shuffle(safe.filter(v=>v!==ans&&!(/^(When|What time|What day)/.test(a)&&/^(At |It’s in)/.test(v))&&!(/^Why/.test(a)&&v.startsWith('Because'))&&!(/^What can|^What do|^What are|^What subjects/.test(a)&&v.includes('rabbits'))&&!(/^What does/.test(a)&&v.includes('brother'))&&!(/where/i.test(a)&&v.includes('under'))&&!(/what’s your name/i.test(a)&&v.includes('Lucy'))));
 const other=shuffle(talk.filter(([q,b])=>b!==ans&&q.split(' ')[0]!==a.split(' ')[0]&&!/^(Yes|No|Sorry|Great)/.test(b)&&/^(Can|Is|Are|Was|Were|Does|Do) /.test(a)&&q.startsWith('What')&&!a.startsWith('Where')&&!a.startsWith('When'))).map(t=>t[1]);
 return {type:m,title:m==='reply'?'Chọn câu trả lời phù hợp':'Nghe câu hỏi rồi chọn lời đáp',prompt:m==='reply'?a:'',audio:m==='hearLine'?a:'',ans,opts:[...new Set([...other.slice(0,1),...choices])].slice(0,2)}
 })
}
