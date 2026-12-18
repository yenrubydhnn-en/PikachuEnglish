const learners=(()=>{
const grade=document.body.dataset.grade,base='pikachu-grade'+grade,storage=base+'-profiles';
let db={active:'HS001',people:{HS001:{}}},temporary=false;
try{let x=JSON.parse(localStorage.getItem(storage));if(x?.people?.[x.active])db=x}catch{temporary=true}
function save(){try{localStorage.setItem(storage,JSON.stringify(db))}catch{temporary=true}}
const key=()=>base+'-v1'+(db.active==='HS001'?'':'-'+db.active);
function refresh(){
 save();
 if(['2','3','4','5'].includes(grade)){keyForStudent();route()}else landing()
}
function edit(add){
 const d=document.createElement('dialog'),person=add?{}:db.people[db.active];
 d.className='studentBox';
 d.innerHTML='<form><h2>Hồ sơ học sinh</h2><p>Em có thể dùng biệt danh hoặc mã học sinh. Hồ sơ chỉ lưu trên trình duyệt này.</p><label>Tên hoặc biệt danh<input name="nickname" required maxlength="42" pattern=".*\\S.*"></label><label>Lớp<input name="room" maxlength="18" placeholder="Ví dụ '+grade+'A"></label><label>Trường<input name="school" maxlength="90"></label><div class="actions"><button type="button" class="secondary">Hủy</button><button class="pill">Lưu hồ sơ</button></div></form>';
 document.body.append(d);
 const fields=d.querySelectorAll('input');
 fields.forEach(el=>el.value=person[el.name]||'');
 d.querySelector('button').onclick=()=>d.close();
 d.onclose=()=>d.remove();
 d.querySelector('form').onsubmit=e=>{
 e.preventDefault();if(!fields[0].value.trim())return;
 if(add)db.active='HS'+String(Object.keys(db.people).length+1).padStart(3,'0');
 fields.forEach(el=>person[el.name]=el.value.trim());
 db.people[db.active]=person;d.close();refresh()
 };d.showModal()
}
function bar(n=0){
 const b=document.createElement('section');b.className='studentBar';
 b.innerHTML='<label>Hồ sơ học sinh <select></select></label><button class="secondary">Sửa hồ sơ</button><button class="secondary">+ Thêm học sinh</button><a class="pill" href="#practice">Từ cần ôn · '+n+'</a>';
 const select=b.querySelector('select');
 for(const [id,p] of Object.entries(db.people)){
 const o=document.createElement('option');o.value=id;o.textContent=[p.nickname||id,p.room].filter(Boolean).join(' · ');o.selected=id===db.active;select.append(o)
 }
 select.onchange=()=>{db.active=select.value;refresh()};
 b.querySelectorAll('button').forEach((el,i)=>el.onclick=()=>edit(i===1));
 if(temporary)b.insertAdjacentHTML('beforeend','<small>Trình duyệt đang chặn lưu hồ sơ. Dữ liệu chỉ dùng trong lần mở này.</small>');
 document.querySelector('main').append(b)
}
function landing(){
 const review=location.hash==='#practice',area=document.querySelector('main');
 area.innerHTML='<section class="hero2"><div><p>PIKACHU ENGLISH · LỚP '+grade+'</p><h1>'+(review?'Từ cần <strong>ôn</strong>':'Chào <strong>em!</strong>')+'</h1><p>Bài học và file nghe lớp '+grade+' đang được chuẩn bị.</p></div><img src="pikachu-reading.svg" alt=""></section>';
 bar();
 if(review)area.insertAdjacentHTML('beforeend','<section class="panel"><h3>Chưa có từ cần ôn</h3><p>Khi có bài tập, các từ em làm sai hoặc đến ngày ôn sẽ hiện ở đây.</p><a class="secondary" href="#map">Về lớp '+grade+'</a></section>')
}
if(!['2','3','4','5'].includes(grade)){
 document.querySelector('#guide').onclick=()=>{document.querySelector('#title').textContent='Lớp '+grade;document.querySelector('#info').textContent='Chọn Sửa hồ sơ để nhập biệt danh. Nếu dùng chung máy, em chọn Thêm học sinh để có danh sách ôn riêng. Hãy dùng lại cùng trình duyệt để xem hồ sơ.';document.querySelector('dialog').showModal()};
 window.addEventListener('hashchange',landing);landing()
}
return {bar,key}
})();

