# UTAU BGM Generator v1.0.6

作者：itsukiMNE

用于 UTAU 音源录制的独立网页 BGM 生成器。解压后使用浏览器打开 `index.html` 即可，无需安装其他软件或下载音频采样。

## 使用方法

选择 Guide Pitch、BPM、Mora 数、Guide Pattern 、Drum Pattern 和伴奏音量，点击试听。使用 OREMO 时，请导出同一组参数的 WAV 和 TXT。Advanced 中可以导出 MIDI。请保持解压后的文件结构不变。MIDI 没有标准三角波音色，因此使用独立的 GM 陶笛音轨近似准备音；试听与 WAV 使用实际三角波。

## 参数

- Guide Pitch：C3～B4，默认 C4。
- BPM：120～150，步长 5。
- Mora：普通模式 4、6、8、10、12；歌连续音模式 4、8、12。默认 8。
- Drum Pattern：Offbeat（默认）、Backbeat。
- Accompaniment Volume：0/20/40/60/80/100% 六档按钮，默认 40%，仅调整风琴和鼓组；试听或导出时应用。MIDI 使用通道音量控制。
- WAV：44100 Hz、16 bit、双声道。

## Guide Pattern

以 C4 为例，每个音占一拍：

| 模式 | 旋律 |
| --- | --- |
| 普通（默认） | C4 C4 C4 C4 |
| 歌连1 | C4 D4 C4 D4 |
| 歌连2 | C4 D4 C4 B3 |

所有模式的 Organ 伴奏降低一个八度。歌连1与歌连2采用 I–V–I–V 和弦进行（随所选音高移调）。歌连续音模式使用专用 Organ 伴奏，准备阶段使用三角波音色，以正式发声速度预演四个音。Guide Pattern 下方显示四拍旋律，节拍位置显示准备音高及正式发声音高。切换到歌连续音时，6 mora 自动调整为 8，10 mora 调整为 12。歌连续音导出文件名附加 singing1 或 singing2。可使用 [UTAU Random Pitch Generator](https://itsukimne.github.io/utau-random-pitch-generator/) 规划多音阶录音。

## 录音时间

以 BGM 开始为 beat 0：普通模式的两次准备提示位于 beat 0 和 2，歌连续音模式在 beat 0、1、2、3 预演四个音；录音在 beat 2 开始；正式发声从 beat 4 开始，每个 mora 占一拍。发声结束后 1.6 拍停止录音，2 拍保存并切换下一条，再保留一拍静音。TXT 使用 sec 格式，时间保留两位小数。

## 署名与注意事项

节奏参考「樹月式６モーラガイドBGM」使用的 MIDI。

本版本为测试版，尚需实际试听并验证 OREMO 录音效果。

## 更新记录

### v1.0.6
- 统一模式名称为普通、歌连1、歌连2，显示旋律说明；导出文件名使用 singing1 / singing2。
- 不改变 Guide、Organ、鼓组及录音时间。

### v1.0.5
- 删除 Symmetric、Chromatic，将 Alternating 替换为 Whole Step（0、+2、0、+2 半音）。
- Whole Step 与 Major 共用 I–V–I–V 和弦进行，保留各自的 Guide 旋律。
- 所有模式的 Organ 降低一个八度，试听、WAV 和 MIDI 同步生效；鼓组、Guide 音色及录音时间保持不变。

