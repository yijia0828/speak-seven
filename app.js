const $=id=>document.getElementById(id), fields=['score','pause','note']
let data={},day=0,interval,rec,stream,elapsed=0
try{data=JSON.parse(localStorage.getItem('speak-seven-v1')||'{}')}catch{}
function summary(i){
 const d=data[i]||{}
 return 'D'+(i+1)+'  '+(d.score||'—')+'/4 · 停顿 '+(d.pause||'—')+' 次'
}
function compare(){
 $('compare').textContent=summary(0)+'   →   '+summary(6)
}
function show(i){
 day=i
 window.speechSynthesis?.cancel()
 document.querySelectorAll('nav button').forEach((b,n)=>b.classList.toggle('active',i===n))
 document.querySelectorAll('details').forEach(d=>d.open=false)
 for(const key of ['title','focus','prompt','follow','example','drill'])$(key).textContent=days[i][key]
 $('new').textContent=days[i].transfer
 $('count').textContent='DAY 0'+(i+1)+' / 07    ·    60 秒自由回答'
 for(const key of fields)$(key).value=data[i]?.[key]||''
 $('save').textContent=i&&data[i-1]?.note?'昨天的笔记 · '+data[i-1].note:''
 compare()
}
days.forEach((d,i)=>{
 const b=document.createElement('button')
 b.textContent='D'+(i+1); b.onclick=()=>show(i);document.querySelector('nav').append(b)
})
show(0)
for(const key of fields)$(key).oninput=()=>{
 if(!$(key).validity.valid){$('save').textContent='数字超出范围，请修改';return}
 ;(data[day]??={})[key]=$(key).value
 try{localStorage.setItem('speak-seven-v1',JSON.stringify(data));$('save').textContent='已保存至本机'}catch{$('save').textContent='浏览器无法保存，请立即导出'}
 compare()
}
function link(blob,name){
 const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;a.textContent='下载 '+name;return a
}
$('export').onclick=()=>{
 const md=days.map((d,i)=>'## '+summary(i)+' · '+d.title+'\n\n'+d.prompt+'\n\n'+(data[i]?.note||'')).join('\n\n')
 const a=link(new Blob([md],{type:'text/plain'}),'review.md');a.click();setTimeout(()=>URL.revokeObjectURL(a.href),10000)
}
$('listen').onclick=()=>{
 if(!window.speechSynthesis){$('status').textContent='当前浏览器不支持朗读';return}
 speechSynthesis.cancel()
 const u=new SpeechSynthesisUtterance(days[day].example);u.lang='en-US';u.rate=.92
 u.onerror=()=>{$('status').textContent='朗读不可用，请检查英文语音设置'}
 speechSynthesis.speak(u)
}
function lock(value){document.querySelectorAll('nav button,#listen,#record,#timer,#coach button,#cards button').forEach(b=>b.disabled=value)}
function stop(){
 clearInterval(interval);interval=null
 if(rec?.state==='recording')rec.stop()
 stream?.getTracks().forEach(t=>t.stop());stream=rec=null
 lock(false);$('record').textContent='● 开始录音';$('timer').textContent='仅计时'
 $('status').textContent='本轮结束'
}
async function run(audio){
 if(interval){stop();return}
 lock(true);window.speechSynthesis?.cancel()
 const id=day+1
 if(audio)try{
 stream=await navigator.mediaDevices.getUserMedia({audio:true})
 const r=rec=new MediaRecorder(stream),chunks=[]
 r.ondataavailable=e=>chunks.push(e.data)
 r.onstop=()=>{
 const blob=new Blob(chunks,{type:r.mimeType}),a=link(blob,'D'+id+'-'+Date.now()+'.'+(r.mimeType.includes('mp4')?'m4a':r.mimeType.includes('ogg')?'ogg':'webm'))
 const player=document.createElement('audio');player.controls=true;player.src=a.href
 const row=document.createElement('div');row.className='row';row.append(player,a);$('clips').prepend(row)
 }
 r.start()
 }catch{stop();$('status').textContent='无法录音，请检查麦克风权限，或用手机录音并选择仅计时。';return}
 const b=$(audio?'record':'timer');b.disabled=false;b.textContent='停止'
 $('status').textContent=audio?'录音中 · 60 秒后自动停止':'计时中 · 未录音'
 const start=Date.now();$('clock').textContent='00:00'
 interval=setInterval(()=>{
 elapsed=Math.floor((Date.now()-start)/1000)
 $('clock').textContent=elapsed>=60?'01:00':'00:'+String(elapsed).padStart(2,'0')
 if(elapsed>=60)stop()
 },200)
}
$('record').onclick=()=>run(true);$('timer').onclick=()=>run(false)
