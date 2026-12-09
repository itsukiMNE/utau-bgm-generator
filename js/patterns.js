'use strict';
// v1.0.1: Shared pitch and accompaniment rules for WAV and MIDI.
// v1.0.5: Keep Flat and Major; replace Alternating with Whole Step.
const guidePatterns={flat:[0],whole_step:[0,2,0,2],major:[0,2,0,-1]};
// Each pair represents two half-beat organ notes. Both singing patterns use I–V–I–V.
// Whole Step ends on degree 2, so its fourth beat uses the same accompaniment as beat 2.
const organPatterns={whole_step:[[7,4],[7,-1],[7,4],[7,-1]],major:[[7,4],[7,-1],[7,4],[7,2]]};
function guideOffset(s,i){const p=guidePatterns[s.guidePattern];return p[i%p.length]}
// v1.0.5: Lower Organ by one octave in every mode, shared by WAV/preview and MIDI.
function organOffset(s,i){return (s.guidePattern==='flat'?[7,4,7,0][i%4]:organPatterns[s.guidePattern][Math.floor(i/2)%4][i%2])-12}
// v1.0.1: Both preparation cues use the selected Guide Pitch; Straight removed from WAV and MIDI.
// v1.0.1: Both preparation cues use the first sung pitch.
// v1.0.4: Singing preview uses four full beats and a distinct triangle cue; Flat is unchanged.
function guideEvents(s){const prep=s.guidePattern==='flat'?[0,2]:[0,1,2,3];return [...prep.map((b,i)=>({beat:b,offset:guideOffset(s,i),length:.5,preview:s.guidePattern!=='flat'})),...Array.from({length:s.mora},(_,i)=>({beat:4+i,offset:guideOffset(s,i),length:.5}))]}
