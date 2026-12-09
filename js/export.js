'use strict';
function toWav(buf){let n=buf.length,ch=2,ab=new ArrayBuffer(44+n*ch*2),dv=new DataView(ab),p=0;function str(s){for(let i=0;i<s.length;i++)dv.setUint8(p++,s.charCodeAt(i))}function u16(v){dv.setUint16(p,v,true);p+=2}function u32(v){dv.setUint32(p,v,true);p+=4}str('RIFF');u32(36+n*ch*2);str('WAVE');str('fmt ');u32(16);u16(1);u16(ch);u32(buf.sampleRate);u32(buf.sampleRate*ch*2);u16(ch*2);u16(16);str('data');u32(n*ch*2);let left=buf.getChannelData(0),right=buf.numberOfChannels>1?buf.getChannelData(1):left;for(let i=0;i<n;i++)for(let c of [left[i],right[i]]){c=Math.max(-1,Math.min(1,c));dv.setInt16(p,c<0?Math.round(c*32768):Math.round(c*32767),true);p+=2}return new Blob([ab],{type:'audio/wav'})}
// v0.2: Export Standard MIDI File type 1 with the same beat positions as WAV.
// Percussion uses GM channel 10; piano and organ are independent tracks.
function midiExport(s){
 const ppq=480,events=[];
 const add=(track,channel,pitch,start,length,velocity)=>{
  const on=Math.round(start*ppq),off=Math.round((start+length)*ppq);
  (events[track]??=[]).push({tick:on,order:1,bytes:[0x90|channel,pitch,velocity]},{tick:off,order:0,bytes:[0x80|channel,pitch,0]});
 };
 // v1.0.4: Use a separate GM ocarina track for singing preparation (GM has no triangle oscillator patch).
 guideEvents(s).forEach(e=>add(e.preview?3:0,e.preview?2:0,s.midi+e.offset,e.beat,e.length,92));
 for(let i=0;i<s.mora*2;i++)add(1,1,s.midi+organOffset(s,i),4+i*.5,.44,70);
 for(let i=0;i<s.mora;i++){
  const beat=4+i;
  if(s.pattern==='offbeat'){
   if(i%2===0)add(2,9,36,beat,.15,88);
   else{add(2,9,38,beat,.15,82);add(2,9,42,beat+.5,.075,55)}
  }else{
   add(2,9,(i%4===1||i%4===3)?38:36,beat,.15,85);add(2,9,42,beat+.5,.075,55);
  }
 }
 const variable=n=>{let v=n>>>0,a=[v&127];while((v>>>=7)>0)a.unshift((v&127)|128);return a};
 const chunk=(type,data)=>[...Array.from(type,c=>c.charCodeAt(0)),(data.length>>>24)&255,(data.length>>>16)&255,(data.length>>>8)&255,data.length&255,...data];
 const tempo=Math.round(60000000/s.bpm),tempoBytes=[0,255,81,3,(tempo>>16)&255,(tempo>>8)&255,tempo&255,0,255,47,0];
 const names=['Guide Piano','Organ','Drums','Preparation Guide'];
 const trackCount=s.guidePattern==='flat'?3:4;
 const tracks=[chunk('MTrk',tempoBytes)];
 for(let t=0;t<trackCount;t++){
  const label=Array.from(names[t],c=>c.charCodeAt(0));
  const data=[0,255,3,label.length,...label];
  if(t<2)data.push(0,0xc0|t,t===0?0:19); // GM acoustic grand piano / church organ
  // v1.0.1: MIDI accompaniment volume via channel volume, preserving original at 100%.
  if(t===3)data.push(0,0xc2,79); // GM ocarina, approximation of triangle cue
  if((t===1||t===2)&&s.accompaniment!==1)data.push(0,0xb0|(t===1?1:9),7,Math.round(100*s.accompaniment));
  const sorted=(events[t]||[]).sort((a,b)=>a.tick-b.tick||a.order-b.order);
  let prev=0;for(const e of sorted){data.push(...variable(e.tick-prev),...e.bytes);prev=e.tick}
  // v0.6: Keep the MIDI track alive for the extra silent beat after Save and Next.
  data.push(...variable(Math.max(0,Math.round((4+s.mora+3)*ppq)-prev)),255,47,0);tracks.push(chunk('MTrk',data));
 }
 const header=chunk('MThd',[0,1,0,trackCount+1,(ppq>>8)&255,ppq&255]);
 return new Blob([new Uint8Array([...header,...tracks.flat()])],{type:'audio/midi'});
}
// v0.4: OREMO config keeps the six control fields of the supplied TXT reference.
function txtExport(s){const beat=60/s.bpm,voiceStart=4*beat,voiceEnd=(4+s.mora)*beat;const f=x=>x.toFixed(2);return ['sec','#','# Made with UTAU BGM Generator','# https://itsukimne.github.io/utau-bgm-generator','#',`# Guide: ${notes[s.midi%12]}${Math.floor(s.midi/12)-1} | Mora: ${s.mora} | BPM: ${s.bpm}${s.guidePattern==='flat'?'':' | Guide Pattern: '+(s.guidePattern==='whole_step'?'Singing 1':'Singing 2')}`,'#','# No, Time, Rec Start, Rec Stop, Next, Repeat, Comment','1, 0, 0, 0, 0, 0, BGM Start',`2, ${f(2*beat)}, 1, 0, 0, 0, Recording Start`,`3, ${f(voiceStart)}, 0, 0, 0, 0, Vocal Start`,`4, ${f(voiceEnd)}, 0, 0, 0, 0, Vocal End`,`5, ${f(voiceEnd+1.6*beat)}, 0, 1, 0, 0, Recording Stop`,`6, ${f(voiceEnd+2*beat)}, 0, 0, 1, 1, Save and Next`].join('\r\n')+'\r\n'}
