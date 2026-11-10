# UTAU BGM Generator v0.9

Author: itsukiMNE

A standalone browser-based recording BGM generator. Open `index.html` locally or host it on GitHub Pages.

## Controls
- Guide Pitch: chromatic C3–B4, separate note/octave buttons.
- BPM: 120–150, step 5.
- Mora: 2 / 4 / 6 / 8 / 10 / 12 (default 8). Odd-mora users are advised in the UI to choose the next higher even mora; there is no automatic conversion.
- Drum: Offbeat / Straight / Backbeat.
- WAV (44.1 kHz) and OREMO TXT are primary exports; MIDI is under Advanced.

## Timing and TXT
- Two Guide entries at beat positions 0 and 2; vocal cues start at beat position 4.
- Recording starts at beat 2 after BGM playback begins (1.0 seconds at 120 BPM), scaling with BPM.
- Vocal end reference: beat position 4 + selected mora.
- Recording stop: 1.6 beats after vocal end.
- Save/next: two beats after vocal end.
- Two ending beats have no new drum hits. WAV and MIDI include one additional beat of silence after the Save/Next cue at +2 beats, for a total duration of (4 + mora + 3) beats.
- TXT follows the six-event `sec` format of the supplied OREMO configuration, uses simple English annotations, and formats time values to two decimal places.
- The TXT tool URL is `https://itsukimne.github.io/utau-bgm-generator`.

## Attribution
Rhythmic reference: MIDI used for 樹月式６モーラガイドBGM.

## Notes
The WAV's synthesized timbre will depend on browser audio behavior. Test TXT and WAV with OREMO before public distribution.

## v0.6 changes
- Mora selector includes even choices only; no odd-mora conversion.
- Removed the word “piano” from the visible Guide introduction.
- TXT metadata shows one Mora field; event times use one decimal place.
- Recording Stop moved to vocal end +1.6 beats; Save and Next remains at +2 beats.
- WAV and MIDI lengths gain one silent beat after Save and Next. Core played patterns are unchanged.

## v0.7 changes
- Recording Start is fixed at 0.4 seconds after BGM playback starts, at all BPM values.
- No other timing or audio-generation changes.

## v0.8 changes
- Updated TXT project URL to the GitHub Pages path.
- Removed the redundant `# by itsukiMNE` comment from TXT exports.

## v0.9 changes
- Recording Start now occurs at beat 2 (1.0s at 120 BPM), scaled by BPM.
- TXT timestamps now use two decimal places.
- Other timing, WAV and MIDI generation are unchanged.
