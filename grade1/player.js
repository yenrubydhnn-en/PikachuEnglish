let release=()=>{};
const speaker='<svg class="speaker" viewBox="0 0 24 24"><path d="M3 9h4l5-5v16l-5-5H3Z M16 8q4 4 0 8M19 5q7 7 0 14"/></svg>';

const audioStarts=[2,7,12,17,26,31,36,41,50,55,60,65,74,79,84,89],reviewStarts=[22,46,70,94];
function tracksFor(n,review){
 const start=(review?reviewStarts:audioStarts)[n-1],page=review?firstPages[n-1][1]:units[n-1].page;
 const list=review?[[0,'Nghe và đọc',0],[1,'Tự kiểm tra · Bài 1',1],[2,'Tự kiểm tra · Bài 2',1],[3,'Tự kiểm tra · Bài 3',1]]:[[0,'Nghe và nhắc lại từ',0],[1,'Nghe và đọc theo nhịp',1],[2,'Bài tập nghe',1],[3,'Nghe và nhắc lại câu',2],[4,'Cùng hát',2]];
 const result=list.map(([offset,name,add])=>[start+offset,name,'Trang '+(page+add)]);
 if(n===1&&!review)result.push([1,'Giới thiệu sách','Global Success']);
 return result
}
function showPlayer(panel,n,review=false){
 const list=tracksFor(n,review);
 panel.innerHTML=`<h3>Nghe theo sách · ${review?'Review':'Unit'} ${n}</h3><div class="listenGrid"><section class="deck2"><img src="pikachu-reading.svg" alt=""><b aria-live="polite"></b><audio controls preload="none"></audio><div class="speeds"><button data-speed="0.8">Chậm</button><button data-speed="1" aria-pressed="true">Bình thường</button><button class="repeat2" aria-pressed="false">Lặp lại</button></div><p role="status">Chọn bài nghe để bắt đầu.</p></section><section class="tracks">${list.map(([id,name,page],j)=>`<button class="track" data-idx="${j}">${speaker}<span>${name}<small>Track ${id} · ${page}</small></span></button>`).join('')}</section></div>`;
 const player=panel.querySelector('audio'),status=panel.querySelector('[role=status]'),buttons=panel.querySelectorAll('.track');let speed=1,index=-1;
 function select(j,go){
 let [id,name]=list[j];
 if(index!==j){index=j;player.pause();player.src=`grade1/audio/t${id}.mp3`;player.defaultPlaybackRate=speed;player.playbackRate=speed;buttons.forEach((b,k)=>b.setAttribute('aria-pressed',k===j));panel.querySelector('.deck2 b').textContent='Track '+id+' · '+name}
 if(go){if(player.paused)player.play().catch(e=>{if(e.name!=='AbortError')status.textContent='Chưa phát được. Em thử bấm nút phát trên thanh nghe nhé.'});else player.pause()}
 }
 select(0,false);buttons.forEach((b,j)=>b.onclick=()=>select(j,true));
 const speeds=panel.querySelectorAll('[data-speed]');speeds.forEach(b=>b.onclick=()=>{speed=Number(b.dataset.speed);player.playbackRate=player.defaultPlaybackRate=speed;speeds.forEach(el=>el.setAttribute('aria-pressed',b===el))});
 const loop=panel.querySelector('.repeat2');loop.onclick=()=>{player.loop=!player.loop;loop.setAttribute('aria-pressed',player.loop)};
 player.onplaying=()=>status.textContent='Đang phát Track '+list[index][0];player.onpause=()=>status.textContent='Đã tạm dừng';player.onended=()=>status.textContent='Em đã nghe xong bài này.';
 release=()=>{player.pause();player.removeAttribute('src');player.load()}
}
