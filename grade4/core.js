let clipPlayer;
function stopClip(){if(clipPlayer){clipPlayer.pause();clipPlayer=null}}
function playClip(k){
 stopClip();const item=bookAudio[k];if(!item)return false;
 utter=null;window.speechSynthesis?.cancel();
 const audio=clipPlayer=new Audio('grade4/clips/'+item[0]+'.mp3');
 audio.play().catch(()=>{if(clipPlayer===audio)notify('Chưa phát được bản thu','Em kiểm tra kết nối rồi chạm vào thẻ một lần nữa nhé.')});
 return true
}
const projects=[
'Phỏng vấn một người bạn về quê quán, ngày sinh và hai việc bạn ấy làm được. Dùng 4 câu tiếng Anh để giới thiệu bạn.',
'Vẽ thời khóa biểu cho ba ngày. Hỏi bạn về hai môn học rồi giải thích vì sao em thích một môn.',
'Vẽ sơ đồ gia đình. Chọn hai người, giới thiệu nghề nghiệp, ngoại hình và việc họ thường làm vào cuối tuần.',
'Vẽ bản đồ có ba cửa hàng. Chỉ đường cho bạn đến một cửa hàng, hỏi giá và tính tiền thừa khi trả 100 000 đồng.'
];
const sounds=[[],['a','ia'],['t','d'],['s','S'],['j','w'],['y','n'],['s','es'],['se','ce'],['ke','te'],['y','y'],['ere','ere'],['i','ee'],['ar','ur'],['o','ou'],['tch','sh'],['g','s'],['sun','rain'],['book','camp'],['hind','tween'],['loud','quick'],['vis','e']];
function atSound(t,n,i){
 let x=sounds[n][i];return [1,2,6,7,9,10,14].includes(n)?t.lastIndexOf(x):t.indexOf(x)
}
function markSound(t,n,i){
 let x=sounds[n][i],k=atSound(t,n,i);return t.slice(0,k)+'<em>'+(n>=16?'ˈ':'')+x+'</em>'+t.slice(k+x.length)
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
 const key=sounds[u.id][i],k=atSound(audio,u.id,i);
 if(u.id>=16)return {type:m,audio,title:'Trọng âm rơi vào âm tiết nào?',prompt:audio,ans:k?'Âm tiết thứ hai':'Âm tiết thứ nhất',opts:[k?'Âm tiết thứ nhất':'Âm tiết thứ hai']};
 return {type:m,audio,title:'Nghe rồi chọn phần còn thiếu',prompt:audio.slice(0,k)+'___'+audio.slice(k+key.length),ans:key,opts:shuffle(['t','d','g','l','p','sh','s','i','ar','e','er','w','n'].filter(s=>s!==key.toLowerCase())).slice(0,2).map(s=>key==='S'?s.toUpperCase():s)}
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
