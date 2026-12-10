'use strict';
// v1.0.7: UI translations only; export contents and settings are language-independent.
const bgmTranslations={
  "zh": {
    "intro": "普通模式的两次准备 Guide 相隔两拍；歌连续音模式使用三角波提示音，每拍预演一个音。正式发声从 beat 4 开始。所有声音由浏览器生成，无外部采样。",
    "usage": "VCV / CVVC / 特殊音素可以共用。单数 mora 的 BGM 请使用 n+1 mora 的 BGM。",
    "pitch": "录音音阶",
    "octave": "八度",
    "noteAria": "Guide 音名",
    "octaveAria": "Guide 八度",
    "mora": "Mora 数",
    "pattern": "Guide 模式",
    "flat": "普通",
    "whole_step": "歌连1",
    "major": "歌连2",
    "patternHint": "歌连1：全音交替；歌连2：围绕基准音上下变化。歌连支持 4 / 8 / 12 mora",
    "drum": "鼓组模式",
    "offbeat": "Offbeat（默认）",
    "volume": "伴奏音量",
    "volumeHint": "仅调整风琴与鼓组，Guide 钢琴音量不变。",
    "listen": "试听",
    "stop": "停止",
    "download": "导出 WAV · 44100 Hz",
    "downloadTxt": "导出 TXT · OREMO",
    "advanced": "高级选项 · MIDI 导出",
    "downloadMidi": "导出 MIDI",
    "beats": "节拍位置",
    "prep": "准备",
    "vocal": "发声",
    "guide": "Guide：",
    "timing": "普通模式准备提示位于 beat 0 和 beat 2；歌连续音模式在 beat 0、1、2、3 使用三角波预演四个音；正式发声从 beat 4 开始，每个 mora 占一拍。录音在 BGM 播放后 2 拍开始；正式节拍之后两拍内停止录音并切换下一条，再额外保留一拍静音。",
    "credit": "节奏参考「樹月式６モーラガイドBGM」使用的 MIDI。",
    "txtDone": "TXT 已生成",
    "midiDone": "MIDI 已生成",
    "playing": "试听中：",
    "stopped": "已停止",
    "rendering": "正在渲染 WAV…",
    "wavDone": "WAV 已生成",
    "failed": "渲染失败："
  },
  "ja": {
    "intro": "通常モードでは2拍間隔で2回の準備音が鳴ります。歌連続音モードでは三角波で1拍につき1音を予告します。beat 4 から発声します。すべての音はブラウザで生成され、外部サンプルは使用しません。",
    "usage": "連続音・CVVC・特殊音素の収録に共用できます。奇数モーラの場合は n+1 モーラのBGMを使用してください。",
    "pitch": "収録音階",
    "octave": "オクターブ",
    "noteAria": "ガイド音名",
    "octaveAria": "ガイドのオクターブ",
    "mora": "モーラ数",
    "pattern": "ガイドパターン",
    "flat": "通常",
    "whole_step": "歌連続音1",
    "major": "歌連続音2",
    "patternHint": "歌連続音1：全音で交互に発声。歌連続音2：基準音の上下に変化。4 / 8 / 12 モーラに対応。",
    "drum": "ドラムパターン",
    "offbeat": "Offbeat（デフォルト）",
    "volume": "伴奏音量",
    "volumeHint": "オルガンとドラムの音量のみ調整します。ガイドピアノの音量は変わりません。",
    "listen": "試聴",
    "stop": "停止",
    "download": "WAV出力 · 44100 Hz",
    "downloadTxt": "TXT出力 · OREMO",
    "advanced": "詳細設定 · MIDI出力",
    "downloadMidi": "MIDI出力",
    "beats": "拍位置",
    "prep": "準備",
    "vocal": "発声",
    "guide": "ガイド：",
    "timing": "通常モードの準備音は beat 0 と 2、歌連続音モードでは beat 0、1、2、3 に三角波で4音を予告します。発声は beat 4 から、1モーラにつき1拍です。録音は BGM 開始から2拍後に始まり、発声終了後2拍以内に録音を停止して次の項目へ進み、さらに1拍の無音を確保します。",
    "credit": "リズムは「樹月式６モーラガイドBGM」で使用したMIDIを参考にしています。",
    "txtDone": "TXTを出力しました",
    "midiDone": "MIDIを出力しました",
    "playing": "試聴中：",
    "stopped": "停止しました",
    "rendering": "WAVを生成中…",
    "wavDone": "WAVを出力しました",
    "failed": "WAVの生成に失敗しました："
  },
  "en": {
    "intro": "Normal mode plays two count-in cues two beats apart. Melodic modes preview one note per beat using a triangle wave. Vocalization starts at beat 4. All sounds are generated in the browser without external samples.",
    "usage": "For VCV, CVVC and extra phonemes. For an odd mora count n, use the n+1 mora BGM.",
    "pitch": "Recording Pitch",
    "octave": "Octave",
    "noteAria": "Guide note",
    "octaveAria": "Guide octave",
    "mora": "Mora Count",
    "pattern": "Guide Pattern",
    "flat": "Normal",
    "whole_step": "Melodic 1",
    "major": "Melodic 2",
    "patternHint": "Melodic 1: alternating whole steps. Melodic 2: notes above and below the base pitch. Both support 4 / 8 / 12 mora.",
    "drum": "Drum Pattern",
    "offbeat": "Offbeat (Default)",
    "volume": "Accompaniment Volume",
    "volumeHint": "Adjusts organ and drums only; guide piano volume is unchanged.",
    "listen": "Preview",
    "stop": "Stop",
    "download": "Export WAV · 44100 Hz",
    "downloadTxt": "Export TXT · OREMO",
    "advanced": "Advanced · MIDI Export",
    "downloadMidi": "Export MIDI",
    "beats": "Beat Positions",
    "prep": "Count-in",
    "vocal": "Vocal",
    "guide": "Guide: ",
    "timing": "Normal count-in cues occur at beats 0 and 2. Melodic modes preview four notes with a triangle wave at beats 0–3. Vocalization starts at beat 4, one beat per mora. Recording starts two beats after BGM playback begins. Recording stops and advances to the next entry within two beats after vocalization ends, followed by one extra silent beat.",
    "credit": "Rhythm based on the MIDI used for 「樹月式６モーラガイドBGM」.",
    "txtDone": "TXT exported",
    "midiDone": "MIDI exported",
    "playing": "Previewing: ",
    "stopped": "Stopped",
    "rendering": "Rendering WAV…",
    "wavDone": "WAV exported",
    "failed": "Rendering failed: "
  }
};
let bgmLanguage='zh';
const tr=key=>bgmTranslations[bgmLanguage][key];
let statusKey='',statusDetail='';
function renderStatus(){
 const el=document.getElementById('status');
 el.textContent=statusKey ? tr(statusKey)+(typeof statusDetail==='function'?statusDetail():statusDetail) : '';
}
function setBgmStatus(key,detail=''){statusKey=key;statusDetail=detail;renderStatus()}
function applyBgmLanguage(lang){
 bgmLanguage=lang;
 document.documentElement.lang=lang==='zh'?'zh-CN':lang;
 document.querySelectorAll('[data-i18n]').forEach(el=>{el.textContent=tr(el.dataset.i18n)});
 document.querySelectorAll('[data-i18n-aria]').forEach(el=>el.setAttribute('aria-label',tr(el.dataset.i18nAria)));
 document.querySelectorAll('[data-lang]').forEach(el=>{const active=el.dataset.lang===lang;el.classList.toggle('active',active);el.setAttribute('aria-pressed',String(active))});
 // Redraw labels only. Never reset settings or restart audio.
 draw();renderStatus();
}
function initBgmLanguage(){
 document.querySelectorAll('[data-lang]').forEach(el=>el.addEventListener('click',()=>applyBgmLanguage(el.dataset.lang)));
 applyBgmLanguage('zh');
}
