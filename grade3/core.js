const core=[
['What comes after one?/Two.','What comes before five?/Four.'],
['Hello. I’m Ben./Hi, Ben. I’m Mai.','Hi. How are you?/Fine, thank you.'],
['What’s your name?/My name’s Nam.','How old are you?/I’m eight years old.'],
['This is Ben./That’s Mr Long.','Is that Bill?/No, it isn’t. It’s Ben.'],
['What’s this?/It’s a face.','Touch your hair./Open your mouth.'],
['What’s your hobby?/It’s singing.','What’s your hobby?/I like running.'],
['Is this our school?/Yes, it is.','Let’s go to the computer room./OK, let’s go.'],
['May I go out?/Yes, you can.','May I open the book?/No, you can’t.'],
['I have a pen./I have a book.','Do you have a pencil?/Yes, I do.'],
['What colour is it?/It’s blue.','What colour are they?/They’re green.'],
['I play chess at break time./I do word puzzles.','What do you do at break time?/I play badminton.']
]
for(let u of book){
 if(u.id&&u.id<=10){
 let first=core[u.id].map(t=>t.split('/'));
 u.talk=first.concat(u.talk.filter(t=>!core[u.id].includes(t.join('/'))))
 }
 if(u.id===17)u.talk[1]=['She has a kite.','He has a toy.'];
 if(u.id===19)u.talk[0]=['What’s she doing?','She’s cycling.'];
 if(u.id===19)u.talk.push(['Look at Mai!','She’s playing badminton.']);
}
let clipPlayer;
function stopClip(){if(clipPlayer){clipPlayer.pause();clipPlayer=null}}
function playClip(k){
 stopClip();const item=bookAudio[k];if(!item)return false;
 utter=null;window.speechSynthesis?.cancel();
 const audio=clipPlayer=new Audio('grade3/clips/'+item[0]+'.mp3');
 audio.play().catch(()=>{if(clipPlayer===audio)notify('Chưa phát được bản thu','Em kiểm tra kết nối rồi chạm vào thẻ một lần nữa nhé.')});
 return true
}
