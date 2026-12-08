'use strict';
const freq=m=>440*Math.pow(2,(m-69)/12);
function note(ctx,dest,midi,at,duration,gain,kind){let f=freq(midi),o1=ctx.createOscillator(),o2=ctx.createOscillator(),env=ctx.createGain(),filter=ctx.createBiquadFilter();o1.type=kind==='piano'?'sine':'square';o2.type='sine';o1.frequency.value=f;o2.frequency.value=kind==='piano'?f*2.005:f*2;filter.type='lowpass';filter.frequency.value=kind==='piano'?3100:2200;let peak=gain*(kind==='piano'?.78:1);env.gain.setValueAtTime(.00001,at);env.gain.exponentialRampToValueAtTime(Math.max(.001,peak),at+.008);if(kind==='piano'){env.gain.exponentialRampToValueAtTime(Math.max(.0001,peak*.25),at+.19);env.gain.exponentialRampToValueAtTime(.00001,at+Math.max(.36,duration+.38))}else{env.gain.setValueAtTime(peak*.75,at+.065);env.gain.setValueAtTime(peak*.6,at+Math.max(.08,duration-.045));env.gain.exponentialRampToValueAtTime(.00001,at+duration+.045)}let a=ctx.createGain(),b=ctx.createGain();a.gain.value=kind==='piano'?1:.19;b.gain.value=kind==='piano'?.17:.82;o1.connect(a).connect(filter);o2.connect(b).connect(filter);filter.connect(env).connect(dest);o1.start(at);o2.start(at);const end=at+Math.max(.5,duration+.45);o1.stop(end);o2.stop(end)}
function noiseBuffer(ctx){let len=Math.floor(ctx.sampleRate*.25),buffer=ctx.createBuffer(1,len,ctx.sampleRate),data=buffer.getChannelData(0),seed=1234567;for(let i=0;i<len;i++){seed=(Math.imul(seed,1664525)+1013904223)>>>0;data[i]=(seed/4294967295)*2-1}return buffer}
function drum(ctx,dest,type,at,noise){if(type==='kick'){const o=ctx.createOscillator(),g=ctx.createGain();o.type='sine';o.frequency.setValueAtTime(130,at);o.frequency.exponentialRampToValueAtTime(52,at+.11);g.gain.setValueAtTime(.0001,at);g.gain.linearRampToValueAtTime(.22,at+.008);g.gain.exponentialRampToValueAtTime(.0001,at+.2);o.connect(g).connect(dest);o.start(at);o.stop(at+.21);return}let src=ctx.createBufferSource(),f=ctx.createBiquadFilter(),g=ctx.createGain();src.buffer=noise;f.type=type==='hat'?'highpass':'bandpass';f.frequency.value=type==='hat'?6600:1750;f.Q.value=type==='hat'?.8:.65;g.gain.setValueAtTime(.0001,at);g.gain.linearRampToValueAtTime(type==='hat'?.045:.12,at+.003);g.gain.exponentialRampToValueAtTime(.0001,at+(type==='hat'?.075:.15));src.connect(f).connect(g).connect(dest);src.start(at);src.stop(at+.21)}

// v1.0.4: Distinct triangle preparation cue; same beat spacing as the sung guide.
function previewNote(ctx,dest,midi,at,duration,gain){
 const o=ctx.createOscillator(),env=ctx.createGain();
 o.type='triangle';o.frequency.value=freq(midi);
 env.gain.setValueAtTime(.00001,at);
 env.gain.exponentialRampToValueAtTime(gain*.78,at+.008);
 env.gain.exponentialRampToValueAtTime(.00001,at+duration+.04);
 o.connect(env).connect(dest);o.start(at);o.stop(at+duration+.045);
}
function arrange(ctx,dest,s){let beat=60/s.bpm,duration=(4+s.mora+3)*beat;let noise=noiseBuffer(ctx); // 19.mid: guide at beat 0,2; then 4..(4+mora-1)
// v1.0.4: Only singing preparation uses the new timbre.
guideEvents(s).forEach(e=>e.preview?previewNote(ctx,dest,s.midi+e.offset,e.beat*beat,e.length*beat,.19):note(ctx,dest,s.midi+e.offset,e.beat*beat,e.length*beat,.19,'piano'));
// v1.0.1: Apply one gain to organ and drums only, leaving Guide untouched.
const accompaniment=ctx.createGain();accompaniment.gain.value=s.accompaniment;accompaniment.connect(dest);
// 19.mid: organ plays G,E,G,C on successive half-beat positions, starting beat 4.
for(let i=0;i<s.mora*2;i++)note(ctx,accompaniment,s.midi+organOffset(s,i),(4+i*.5)*beat,.44*beat,.068,'organ');
for(let i=0;i<s.mora;i++){let at=(4+i)*beat;if(s.pattern==='offbeat'){if(i%2===0)drum(ctx,accompaniment,'kick',at,noise);else {drum(ctx,accompaniment,'snare',at,noise);drum(ctx,accompaniment,'hat',at+.5*beat,noise)}}else{drum(ctx,accompaniment,i%4===1||i%4===3?'snare':'kick',at,noise);drum(ctx,accompaniment,'hat',at+.5*beat,noise)}}return duration}
function render(ctx,s){const total=arrange(ctx,ctx.destination,s);return total}
