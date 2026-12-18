(()=>{
let enabled=true,ctx;
const button=document.getElementById('sound')||document.createElement('button');
if(!button.parentNode)document.querySelector('header nav div').append(button);
button.id='sound';button.removeAttribute('onclick');button.type='button';
try{enabled=JSON.parse(localStorage.getItem('pika-fx')??localStorage.getItem('pikachu-mew-v3-fx')??'true')!==false}catch{}
function show(){
 button.setAttribute('aria-pressed',enabled);button.title=(enabled?'Tắt':'Bật')+' hiệu ứng đúng sai';button.setAttribute('aria-label',button.title);
 button.textContent=enabled?'🔊':'🔇';
 button.style.cssText='background:#ffffff25;color:white;padding:5px;border-radius:14px;font-size:18px;line-height:1;min-width:34px;min-height:34px;justify-content:center'
}
function play(result){
 if(!enabled)return;
 try{
 ctx??=new (window.AudioContext||window.webkitAudioContext)();if(ctx.state==='suspended')ctx.resume().catch(()=>{});
 const notes=result===true?[660,880,1320]:result===false?[392,293.66]:result==='win'?[523,659,784,1046]:[700];
 notes.forEach((hz,i)=>{
 const start=ctx.currentTime+.01+i*(result===false?.105:.078),osc=ctx.createOscillator(),gain=ctx.createGain();
 osc.type='sine';osc.frequency.value=hz;
 gain.gain.setValueAtTime(.0001,start);gain.gain.exponentialRampToValueAtTime(result===false?.055:.072,start+.012);gain.gain.exponentialRampToValueAtTime(.0001,start+.23);
 osc.connect(gain);gain.connect(ctx.destination);osc.start(start);osc.stop(start+.24)
 })
 }catch{}
}
button.onclick=()=>{enabled=!enabled;try{localStorage.setItem('pika-fx',JSON.stringify(enabled))}catch{}show();if(enabled)play(true)};
show();window.pikaFX=play
})();
