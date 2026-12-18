const songFirst=[1,3,4,6,8,10,11,12,13,15,16,17,19];
const secondNames=['My family','Jobs','My house','My bedroom','At the dining table','My pets','Our toys','Playing and doing','Outdoor activities','At the zoo'];

const audioBooks=[[],[]];
function addAudio(vol,code,title,start,items){
 const list=items.map(([name,page],i)=>({name,page,num:start+i,src:`grade3/audio/${vol}-${start+i}.mp3`}));
 audioBooks[vol-1].push({vol,code,title,list})
}
for(let vol of [1,2]){
 addAudio(vol,'intro','Giới thiệu sách',1,[['Global Success','']]);
 if(vol===1)addAudio(1,'0','Starter',2,[['Numbers · Bài 1',7],['Numbers · Bài 2',7],['The alphabet',8]]);
 for(let j=0;j<10;j++){
 const n=(vol-1)*10+j+1,start=(vol===1?5:2)+j*10+(j>=5?2:0),page=(vol===1?10:6)+6*j+(j>=5?4:0);
 const group=[[1,1,0],[1,2,0],[1,4,1],[2,1,2],[2,2,2],[2,4,3],[3,1,4],[3,2,4],[3,3,4]];
 const lesson=songFirst.includes(n)?1:2;
 group.splice(lesson===1?3:6,0,[lesson,6,lesson===1?1:3]);
 const items=group.map(([l,a,p])=>{
 const activity=a===6?'Cùng hát':a===3?'Đọc theo nhịp':a===4||l===3&&a===2?'Bài tập nghe':a===2?'Nghe, chỉ và nói':l===3?'Luyện âm':'Nghe và nhắc lại';
 return [`Lesson ${l} · Bài ${a} · ${activity}`,page+p]
 });
 addAudio(vol,String(n),'Unit '+n+' · '+(book[n]?.name||secondNames[j]),start,items);
 if(j===4||j===9){
 const r=n/5;
 addAudio(vol,'r'+r,'Review '+r,start+10,[['Bài 1 · Listen and tick',page+6],['Bài 2 · Listen and number',page+6]])
 }
 }
}
function shelf(vol){
 const chapters=audioBooks[vol-1];
 main.innerHTML=`<div class="heading"><div><span class="badge">Lớp 3 · ${vol===1?108:105} track</span><h1>Nghe theo sách</h1></div>${back(1)}</div><div class="tabs">${link('audio-1','Tập 1 · Unit 1 – 10',vol===1)+link('audio-2','Tập 2 · Unit 11 – 20',vol===2)}</div><div class="arcade shelf">${chapters.map(c=>`<a class="gc" href="#audio-${vol}-${c.code}"><span class="listenPic">${c.code==='intro'?art(12):c.code.startsWith('r')?art(11):unitPic(+c.code)}</span><span><b>${c.title}</b><small>Track ${c.list[0].num}${c.list.length>1?' – '+c.list.at(-1).num:''}</small></span></a>`).join('')}</div>`
}
function openAudio(vol,code){
 const c=audioBooks[vol-1].find(t=>t.code===code);
 if(!c)return shelf(vol);
 if(code!=='intro')return code.startsWith('r')?unit(groupOf(+code[1]),code,'tracks'):unit([book[+code]],+code,'tracks');
 main.innerHTML=`<div class="heading"><div><span class="badge">Lớp 3 · Tập ${vol}</span><h1>${c.title}</h1></div>${back(1)}</div><div class="stage"></div>`;
 player3(vol,code)
}
function player3(vol,code){
 const chapters=audioBooks[vol-1],chapter=chapters.find(c=>c.code===String(code)),tracks=chapter.list;
 $('.stage').innerHTML=`<section class="panel audio3"><div class="chooser"><a class="secondary" href="#audio-${vol}">‹ Tập ${vol}</a><select aria-label="Chọn bài nghe">${chapters.map(c=>`<option value="${c.code}" ${chapter===c?'selected':''}>${c.title}</option>`).join('')}</select><a class="secondary" href="#audio-${3-vol}">Tập ${3-vol} ›</a></div>
 <div class="listenGrid"><div class="deck2"><div class="recordArt">${art(13)}</div><b></b><audio controls preload="none"></audio><div class="speeds"><button data-speed="0.8">Chậm</button><button data-speed="1" aria-pressed="true">Bình thường</button><button class="repeat3" aria-pressed="false">Lặp lại</button></div><div class="speeds"><button class="prev3">‹ Trước</button><button class="next3">Tiếp ›</button></div><p role="status">Chọn track hoặc bấm phát để nghe.</p></div>
 <div class="tracks">${tracks.map(t=>`<button class="track"><span class="number3">${t.num}</span><span>${t.name.includes('Lesson')?t.name.split(' · ')[2]:t.name}<small>${t.name.includes('Lesson')?t.name.split(' · ').slice(0,2).join(' · '):'Track '+t.num}${t.page?' · Trang '+t.page:''}</small></span></button>`).join('')}</div></div></section>`;
 $('.chooser select').onchange=e=>location.hash='audio-'+vol+'-'+e.target.value;
 const audio=$('.deck2 audio'),buttons=main.querySelectorAll('.track'),status=$('.deck2 p'),prev=$('.prev3'),next=$('.next3');
 let index=-1,speed=1;
 function select(i,run=true){
 const t=tracks[i];if(!t)return;
 if(i!==index){
 audio.pause();index=i;audio.src=t.src;audio.defaultPlaybackRate=audio.playbackRate=speed;
 $('.deck2 b').textContent=`Tập ${vol} · Track ${t.num} · ${t.name}`;
 buttons.forEach((b,j)=>b.setAttribute('aria-pressed',i===j));
 prev.disabled=!i;next.disabled=i===tracks.length-1
 }
 if(run){if(audio.paused)audio.play().catch(e=>{if(e.name!=='AbortError')status.textContent='Em bấm phát trên thanh nghe nhé.'});else audio.pause()}
 }
 select(0,false);buttons.forEach((b,i)=>b.onclick=()=>select(i));
 prev.onclick=()=>select(index-1);next.onclick=()=>select(index+1);
 const speeds=main.querySelectorAll('[data-speed]');
 speeds.forEach(b=>b.onclick=()=>{speed=Number(b.dataset.speed);audio.defaultPlaybackRate=audio.playbackRate=speed;speeds.forEach(v=>v.setAttribute('aria-pressed',b===v))});
 const loop=$('.repeat3');loop.onclick=()=>{audio.loop=!audio.loop;loop.setAttribute('aria-pressed',audio.loop)};
 audio.onplaying=()=>status.textContent='Đang nghe Track '+tracks[index].num;
 audio.onpause=()=>status.textContent='Đã tạm dừng.';
 audio.onended=()=>status.textContent='Em đã nghe xong track này.';
 audio.onerror=()=>status.textContent='Chưa tải được bài nghe. Em kiểm tra kết nối nhé.';
 clean=()=>{audio.pause();audio.removeAttribute('src');audio.load()}
}

