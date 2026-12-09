'use strict';
const $=id=>document.getElementById(id);const notes=['C','C#','D','D#','E','F','F#','G','G#','A','A#','B'];
// v0.2: Split Guide pitch into note and octave controls (C3–B4).
// v0.3: Fixed 6-column note grid, current pitch display; 8mora default.
// v0.4: Add TXT timing, two-beat tail, and advanced MIDI export.
// v0.6: Even-mora choices only, 1.6-beat recording stop, an additional silent tail beat, and one-decimal TXT timestamps.
// v0.7: Recording Start is fixed at 0.4 seconds from BGM playback start; other event times are unchanged.
// v0.9: Recording Start at beat 2; TXT timestamps use two decimal places.
// v1.0.1: Singing guide patterns, matched organ harmony, and mora restrictions.
let selectedNote=0,selectedOctave=4;
// v1.0.2: Six discrete accompaniment levels, default 40%.
let accompanimentPercent=40;
for(let n=0;n<12;n++){const b=document.createElement('button');b.type='button';b.textContent=notes[n];b.dataset.note=n;b.onclick=()=>{selectedNote=n;refreshPitch();draw()};$('pitchNote').append(b)}
for(const octave of [3,4]){const b=document.createElement('button');b.type='button';b.textContent=String(octave);b.dataset.octave=octave;b.onclick=()=>{selectedOctave=octave;refreshPitch();draw()};$('pitchOctave').append(b)}
function refreshPitch(){$('pitchDisplay').textContent=notes[selectedNote]+selectedOctave;for(const b of $('pitchNote').children){const selected=+b.dataset.note===selectedNote;b.classList.toggle('active',selected);b.setAttribute('aria-pressed',String(selected))}for(const b of $('pitchOctave').children){const selected=+b.dataset.octave===selectedOctave;b.classList.toggle('active',selected);b.setAttribute('aria-pressed',String(selected))}}
refreshPitch();for(let bpm=120;bpm<=150;bpm+=5){const el=document.createElement('option');el.textContent=String(bpm);$('bpm').append(el)}
let live=null;let busy=false;
function syncMora(){const old=+$('mora').value,allowed=$('guidePattern').value==='flat'?[4,6,8,10,12]:[4,8,12];$('mora').replaceChildren(...allowed.map(n=>new Option(String(n),String(n))));$('mora').value=String(allowed.find(n=>n>=old)??allowed[allowed.length-1]);draw()}
function settings(){return {midi:12*(selectedOctave+1)+selectedNote,bpm:+$('bpm').value,mora:+$('mora').value,pattern:$('drum').value,guidePattern:$('guidePattern').value,accompaniment:accompanimentPercent/100}}
// v1.0.6: Use the same mode names as Random Pitch Generator; keep ASCII filenames.
function guideLabel(s){return {flat:'普通',whole_step:'歌连1',major:'歌连2'}[s.guidePattern]}
function guideSuffix(s){return s.guidePattern==='flat'?'':s.guidePattern==='whole_step'?'_singing1':'_singing2'}
// v1.0.1: Display actual sung pitches in singing modes only.
function pitchName(midi){return notes[midi%12]+(Math.floor(midi/12)-1)}
function draw(){let s=settings(),html='',singing=s.guidePattern!=='flat';const preview=$('guidePreview');preview.hidden=!singing;preview.textContent=singing?'Guide：'+Array.from({length:4},(_,i)=>pitchName(s.midi+guideOffset(s,i))).join(' → '):'';// v1.0.4: One preview note per beat, at the normal singing tempo.
for(let i=0;i<4+s.mora;i++)html+=`<div class="beat ${i<4?'count':''}"><strong>${i<4?((singing?true:i===0||i===2)?'P':'·'):(i-3)}</strong><span>${i<4?'准备':'录音'}</span>${singing?(i<4?`<div>${pitchName(s.midi+guideOffset(s,i))}</div>`:`<div>${pitchName(s.midi+guideOffset(s,i-4))}</div>`):''}</div>`;$('beats').innerHTML=html}['bpm','mora','drum'].forEach(id=>$(id).addEventListener('change',draw));$('guidePattern').addEventListener('change',syncMora);// v1.0.2: Discrete volume buttons reuse the pitch-button styling.
function refreshAccompaniment(){ $('accompanimentValue').textContent=accompanimentPercent+'%';for(const b of $('accompanimentButtons').children){const active=+b.dataset.volume===accompanimentPercent;b.classList.toggle('active',active);b.setAttribute('aria-pressed',String(active))}}
for(const v of [0,20,40,60,80,100]){const b=document.createElement('button');b.type='button';b.textContent=v+'%';b.dataset.volume=v;b.onclick=()=>{accompanimentPercent=v;refreshAccompaniment()};$('accompanimentButtons').append(b)}
refreshAccompaniment();draw();
$('downloadTxt').onclick=()=>{const s=settings(),blob=new Blob([txtExport(s)],{type:'text/plain;charset=utf-8'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=`${notes[s.midi%12].replace('#','s')}${Math.floor(s.midi/12)-1}_${s.mora}mora_${s.bpm}_${s.pattern}${guideSuffix(s)}.txt`;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1200);$('status').textContent='TXT 已生成'};
$('downloadMidi').onclick=()=>{
 const s=settings(),blob=midiExport(s),url=URL.createObjectURL(blob),a=document.createElement('a');
 a.href=url;a.download=`${notes[s.midi%12].replace('#','s')}${Math.floor(s.midi/12)-1}_${s.mora}mora_${s.bpm}_${s.pattern}${guideSuffix(s)}.mid`;
 document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1200);
 $('status').textContent='MIDI 已生成';
};
$('listen').onclick=async()=>{if(live){await live.close();live=null}const s=settings();live=new (window.AudioContext||window.webkitAudioContext)({sampleRate:44100});arrange(live,live.destination,s);$('status').textContent='试听中：'+notes[s.midi%12]+(Math.floor(s.midi/12)-1)+' / '+s.mora+'mora / '+s.bpm+' BPM / '+guideLabel(s)};
$('stop').onclick=async()=>{if(live){await live.close();live=null}$('status').textContent='已停止'};
$('download').onclick=async()=>{if(busy)return;busy=true;$('download').disabled=true;$('status').textContent='正在渲染 WAV…';try{const s=settings(),len=Math.ceil((4+s.mora+3)*60/s.bpm*44100),ctx=new OfflineAudioContext(2,len,44100);render(ctx,s);const buf=await ctx.startRendering(),blob=toWav(buf),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=`${notes[s.midi%12].replace('#','s')}${Math.floor(s.midi/12)-1}_${s.mora}mora_${s.bpm}_${s.pattern}${guideSuffix(s)}.wav`;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1200);$('status').textContent='WAV 已生成'}catch(err){$('status').textContent='渲染失败：'+err.message}finally{busy=false;$('download').disabled=false}};
