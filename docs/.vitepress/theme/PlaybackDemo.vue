<script setup lang="ts">
import { computed, onUnmounted, ref } from 'vue'
import { withBase } from 'vitepress'
import search from '../../assets/screenshots/player-content-search.webp'

// 同步区复用同一播放器，两台设备只展示进度，不截获点击或键盘焦点。
const props = defineProps<{ device?: 'desktop' | 'phone' }>()
const phone = props.device === 'phone'

// 用官网原图的静帧演示桌面控制栏，字幕和章节为交互样例。
const duration = 23 * 60 + 40
const chapters = [
  [0, '下课以后，在老地方见吧。', 'Meet me at our usual spot after class.'],
  [200, '你还记得那天的事吗？', 'Do you remember that day?'],
  [310, '今天的风有点凉。', 'The breeze is a little chilly today.'],
  [495, '等一下，我有话想说。', 'Wait, there’s something I want to say.'],
  [598, '其实，我一直都记得。', 'Actually, I never forgot.'],
  [710, '我们一起回家吧。', 'Let’s walk home together.'],
  [805, '外面好像下雪了。', 'I think it’s snowing outside.'],
  [931, '原来你也在这里。', 'So you’re here, too.'],
  [1065, '谢谢你一直等我。', 'Thank you for waiting for me.'],
  [1182, '那就明天见。', 'See you tomorrow, then.']
] as const
const frame = ref<HTMLElement>()
const bilingual = ref(true)
const comments = ref(true)
const position = ref(props.device ? 821 : 39)
const preview = ref<number>()
const panel = ref<'settings' | 'chapters' | 'search' | null>(null)
const speed = ref(1)
const playing = ref(false)
const current = computed(() => chapters.filter(([at]) => at <= position.value).length - 1)
const line = computed(() => chapters[current.value])
let timer: ReturnType<typeof setInterval> | undefined

function clock(seconds: number) {
  return [0, Math.floor(seconds / 60), Math.floor(seconds % 60)]
    .map(n => String(n).padStart(2, '0')).join(':')
}

function pause() {
  clearInterval(timer)
  playing.value = false
}

function seek(seconds: number) {
  position.value = Math.max(0, Math.min(duration, seconds))
  if (position.value >= duration) pause()
}

function togglePlayback() {
  if (playing.value) return pause()
  if (position.value === duration) seek(0)
  playing.value = true
  timer = setInterval(() => seek(position.value + speed.value), 1000)
}
onUnmounted(pause)

function previewAt(event: PointerEvent) {
  const box = (event.currentTarget as HTMLInputElement).parentElement!.getBoundingClientRect()
  const progress = Math.max(0, Math.min(1, (event.clientX - box.left) / box.width))
  preview.value = Math.round(duration * progress)
}

async function fullscreen() {
  if (document.fullscreenElement) await document.exitFullscreen()
  else if (frame.value?.requestFullscreen && document.fullscreenEnabled) await frame.value.requestFullscreen()
  else frame.value?.classList.toggle('expanded')
}
</script>

<template>
  <div :class="device ? ['device-frame', device] : 'play-demo'" :inert="!!device">
    <div ref="frame" class="frame" role="group" aria-label="zPlayer 桌面播放器预览" @keydown.esc="panel = null; frame?.classList.remove('expanded')">
      <div class="scene" @click.self="panel = null">
        <div class="titlebar">
          <img :src="withBase('/assets/logo.png')" alt="zPlayer">
          <span>12. 就这样天使大人迎来了重要的日子 - 关于邻家的天使大人不知不觉把我惯成了废人这档子事 S02E12.mkv</span>
          <svg v-if="phone" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h1m6 0h1m6 0h1" stroke-width="3"/></svg>
          <svg v-else viewBox="0 0 144 36" aria-hidden="true"><path d="M19 18h10m38-5h10v10H67zM115 13l10 10m0-10-10 10"/></svg>
        </div>
        <div v-if="!device && comments" class="comments" aria-hidden="true">
          <span>拜托快点第三季</span><span>这一幕真的好温柔</span>
          <span>终于等到这里了！</span><span>跪求第三季！拜托！</span>
        </div>
        <div v-if="!device" class="lines" :key="line[0]">
          <strong>{{ line[1] }}</strong>
          <span v-if="bilingual">{{ line[2] }}</span>
        </div>
        <div class="dock">
          <div class="tools">
            <button type="button" title="播放设置" :aria-expanded="panel === 'settings'" @click="panel = panel === 'settings' ? null : 'settings'">
              <svg viewBox="0 0 24 24"><path d="M10 1h4l.6 3 2.8 1.6 2.9-.8 2 3.5-2.2 2v3.4l2.2 2-2 3.5-2.9-.8-2.8 1.6-.6 3h-4l-.6-3-2.8-1.6-2.9.8-2-3.5 2.2-2v-3.4l-2.2-2 2-3.5 2.9.8L9.4 4Z"/><circle cx="12" cy="12" r="4"/></svg>
            </button>
            <span class="spacer"></span>
            <span class="desktop" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M2 9h4l5-5v16l-5-5H2zM14 9q3 3 0 6m3-9q6 6 0 12m3-15q7 9 0 18"/></svg></span>
            <span class="desktop" v-if="!phone" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="m13 2 9 9-6 2-5 7-7-7 7-5zM8 16l-6 6"/></svg></span>
            <button type="button" title="快退 10 秒" @click="seek(position - 10)">
              <svg viewBox="0 0 24 24"><path d="M12 4 2 12l10 8zm10 0-10 8 10 8z"/></svg>
            </button>
            <button type="button" title="上一章节" @click="seek(chapters[Math.max(0, current - 1)][0])">
              <svg viewBox="0 0 24 24"><path d="M3 2v20M21 3 7 12l14 9Z"/></svg>
            </button>
            <button type="button" class="play" :title="playing ? '暂停演示' : '播放演示'" @click="togglePlayback">
              <svg viewBox="0 0 24 24"><path :d="playing || phone ? 'M5 3h4v18H5zM15 3h4v18h-4z' : 'M4 3Q4 1 6 2L21 11Q23 12 21 13L6 22Q4 23 4 21Z'"/></svg>
            </button>
            <button type="button" title="下一章节" @click="seek(chapters[current + 1]?.[0] ?? duration)">
              <svg viewBox="0 0 24 24"><path d="M21 2v20M3 3l14 9-14 9Z"/></svg>
            </button>
            <button type="button" title="快进 10 秒" @click="seek(position + 10)">
              <svg viewBox="0 0 24 24"><path d="m2 4 10 8-10 8zm10 0 10 8-10 8z"/></svg>
            </button>
            <button type="button" title="切换演示倍速" @click="speed = speed === 2 ? 1 : speed + .5">
              <svg v-if="!phone && speed === 1" viewBox="0 0 24 24"><path d="M8 1h10l-4 8h6L6 23l3-10H5Z"/></svg>
              <span v-else>{{ speed }}×</span>
            </button>
            <button v-if="!phone" type="button" title="全屏预览" @click="fullscreen">
              <svg viewBox="0 0 24 24"><path d="M3 21 21 3M3 13v8h8M13 3h8v8"/></svg>
            </button>
            <span class="spacer"></span>
            <button type="button" title="内容搜索截图" :aria-expanded="panel === 'search'" @click="panel = panel === 'search' ? null : 'search'">
              <svg viewBox="0 0 24 24"><path d="M10 2Q10 9 3 10q7 1 7 8 1-7 8-8-7-1-8-8ZM18 13q0 4-4 5 4 1 4 5 1-4 5-5-4-1-5-5Z"/></svg>
            </button>
            <button type="button" title="章节列表" :aria-expanded="panel === 'chapters'" @click="panel = panel === 'chapters' ? null : 'chapters'">
              <svg viewBox="0 0 24 24"><path d="M1 3h17M1 12h22M1 21h14"/></svg>
            </button>
          </div>
          <div class="track">
            <span>{{ clock(position) }}</span>
            <div class="seek" :style="{ '--played': position / duration * 100 + '%' }">
              <svg viewBox="0 0 400 20" preserveAspectRatio="none" aria-hidden="true">
                <path fill="currentColor" d="M0 20 3 8 5 14 10 16 15 15 19 4 24 14 31 15 36 16 40 12 45 16 51 15 55 20 60 16 66 18 70 15 76 18 89 19 93 17 97 11 101 17 106 14 111 16 119 12 122 15 130 14 135 19 144 12 150 14 157 11 167 16 174 14 181 17 192 13 199 15 202 19 212 15 219 14 223 11 230 16 238 12 245 17 249 16 255 4 261 12 265 18 272 12 277 15 284 10 291 12 295 6 305 14 315 12 323 8 332 14 346 11 350 17 361 10 365 16 374 18 381 14 386 0 392 9 400 14V20Z"/>
              </svg>
              <i v-for="[at] in chapters" :key="at" :style="{ left: at / duration * 100 + '%' }"></i>
              <input type="range" min="0" :max="duration" :value="position" aria-label="拖动高能进度条预览字幕"
                :aria-valuetext="clock(position)" @input="seek(($event.target as HTMLInputElement).valueAsNumber)"
                @pointermove="previewAt" @pointerleave="preview = undefined" @pointercancel="preview = undefined">
              <div v-if="preview !== undefined" class="preview" :style="{ left: preview / duration * 100 + '%' }">
                <img src="./demo-frame.webp" alt="">{{ clock(preview) }}
              </div>
            </div>
            <span>{{ clock(duration) }}</span>
          </div>
        </div>
        <aside v-if="panel" class="panel">
          <button type="button" class="close" aria-label="关闭面板" @click="panel = null">×</button>
          <template v-if="panel === 'settings'">
            <b>播放设置</b>
            <label><input v-model="bilingual" type="checkbox">双语字幕</label>
            <label><input v-model="comments" type="checkbox">显示弹幕</label>
          </template>
          <img v-else-if="panel === 'search'" :src="search" alt="zPlayer 内容搜索界面截图">
          <template v-else>
            <b>章节列表</b>
            <button v-for="[at, text] in chapters" :key="at" type="button" @click="seek(at); panel = null">{{ clock(at) }}　{{ text }}</button>
          </template>
        </aside>
      </div>
    </div>
  </div>
</template>

<style scoped>
.play-demo {
  width: min(100%, 1100px);
  margin: 40px auto 0;
}
.frame {
  position: relative;
  overflow: hidden;
  aspect-ratio: 16 / 9;
  border-radius: 10px;
  box-shadow: 0 28px 66px #01040a80;
  container: player / inline-size;
  background: #000;
}
.scene {
  position: absolute;
  inset: 0;
  margin: auto;
  aspect-ratio: 16 / 9;
  width: 100%;
  max-height: 100%;
  background: url('./demo-frame.webp') center / cover;
  color: white;
  line-height: 1.3;
  font-family: "Segoe UI", "Microsoft YaHei", sans-serif;
  text-shadow: 0 1px 3px #0009;
}
.frame.expanded { position: fixed; inset: 0; width: 100%; height: 100%; z-index: 100; }
.frame:is(:fullscreen, .expanded) { border-radius: 0; }
.frame:is(:fullscreen, .expanded) .scene { width: min(100vw, 177.7778vh); container: player / inline-size; }
.titlebar, .tools, .track { display: flex; align-items: center; }
.titlebar {
  height: 5.6%;
  padding: 0 1%;
  font-size: max(10px, 1.18cqw);
  gap: .9em;
  background: linear-gradient(#0009, transparent);
}
.titlebar img { width: 1.6em; }
.titlebar span { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.titlebar svg { margin-left: auto; width: 11%; flex: none; }
.scene svg { fill: none; stroke: currentColor; stroke-width: 1.35; stroke-linejoin: round; stroke-linecap: round; }
.comments, .lines { pointer-events: none; }
.lines, .comments span {
  position: absolute;
  white-space: nowrap;
  font-weight: 700;
  paint-order: stroke fill;
  -webkit-text-stroke: max(2px, .33cqw) #15131b;
  text-shadow: 0 2px 2px #15131b;
}
.lines { bottom: max(21%, 104px); width: 100%; display: grid; font-size: max(12px, 2.15cqw); line-height: 1.42; }
.lines span { font-size: .82em; color: #fff3c9; }
.comments span { font-size: max(10px, 1.65cqw); top: 14%; left: 6%; }
.comments span:nth-child(2) { top: 8%; left: 70%; color: #ffd680; }
.comments span:nth-child(3) { top: 23%; left: 30%; }
.comments span:nth-child(4) { top: 33%; left: 11%; }

/* 桌面端 MediaControl 的双排面板，按可用画面宽度缩放。 */
.dock {
  position: absolute;
  bottom: 3%;
  left: 50%;
  transform: translateX(-50%);
  width: clamp(480px, 49%, 760px);
  max-width: 96%;
  container-type: inline-size;
  overflow: visible;
  border-radius: .65cqw;
  background: #25233460;
  backdrop-filter: blur(22px) saturate(1.35);
  box-shadow: 0 6px 22px #0005, inset 0 0 0 1px #ffffff29;
}
.tools { height: 9cqw; padding: 0 1%; }
.tools button, .tools .desktop {
  display: grid;
  place-items: center;
  width: 7.7%;
  height: 90%;
  border-radius: 5px;
  font-size: 2.6cqw;
}
.tools button:first-child, .tools button:last-child { width: 5%; }
.tools button:hover, .tools button[aria-expanded=true] { background: #fff3; }
.tools .spacer { flex: 1; }
.tools svg { width: 3.1cqw; filter: drop-shadow(0 1px 1px #0004); }
.tools .play svg { width: 4.6cqw; }
.tools button:nth-last-child(2) { width: 5%; }
.track {
  height: 7.6cqw;
  padding: 0 2%;
  gap: 2%;
  font-size: 2.27cqw;
  font-variant-numeric: tabular-nums;
}
.seek { position: relative; flex: 1; }
.seek svg {
  position: absolute;
  top: .35cqw;
  left: 0;
  width: 100%;
  height: 3.4cqw;
  stroke: none;
  color: #ffffff90;
}
.seek i {
  position: absolute;
  bottom: 0;
  width: .29cqw;
  height: 2.4cqw;
  background: white;
}
.seek i::before {
  content: '';
  position: absolute;
  left: 50%;
  transform: translateX(-50%);
  top: -.6cqw;
  width: 1.55cqw;
  height: 1.55cqw;
  border: .32cqw solid white;
  background: #49484c;
  border-radius: 50%;
}
.seek::before {
  content: '';
  position: absolute;
  inset: -.32cqw 0 auto;
  height: .64cqw;
  background: linear-gradient(90deg, white var(--played), #ffffff87 var(--played));
}
.seek input {
  appearance: none;
  position: absolute;
  inset: -3.8cqw -1.6cqw;
  width: calc(100% + 3.2cqw);
  height: 7.6cqw;
  background: transparent;
  cursor: pointer;
}
.seek input::-webkit-slider-thumb {
  appearance: none;
  width: 3.2cqw;
  height: 3.2cqw;
  border-radius: 50%;
  border: .8cqw solid #49484c;
  background: #aa99ff;
}
.seek input::-moz-range-thumb {
  width: 1.6cqw;
  height: 1.6cqw;
  border-radius: 50%;
  border: .8cqw solid #49484c;
  background: #aa99ff;
}
.preview {
  position: absolute;
  bottom: 5cqw;
  transform: translateX(-50%);
  width: 28cqw;
  pointer-events: none;
  background: #16151ef5;
  padding: 3px;
  border-radius: 6px;
  box-shadow: 0 4px 16px #0005;
  font-size: max(10px, 2cqw);
}
.preview img { border-radius: 4px; margin-bottom: 3px; }
.panel {
  position: absolute;
  inset: 5% 1.5% auto auto;
  max-height: 90%;
  overflow: auto;
  padding: 14px;
  background: #1a1a21ed;
  border-radius: 8px;
  text-align: left;
  font-size: clamp(12px, 1.35cqw, 18px);
}
.panel img { width: min(32cqw, 240px); }
.panel label, .panel button { display: block; padding: 8px; }
.panel button:hover { background: #fff2; }
.panel label input { margin-right: 8px; }
.panel b { display: block; margin: 6px 45px 10px 8px; }
.panel .close { position: sticky; float: right; top: 0; line-height: 1; font-size: 18px; }
@container player (max-width: 620px) {
  .titlebar { height: 10%; }
  .titlebar svg { width: 20%; }
  .comments span:nth-child(2) { top: 15%; left: 65%; }
  .dock { background: #1717228c; }
  .tools .desktop, .tools button:nth-last-child(2) { display: none; }
  .tools button, .tools button:first-child, .tools button:last-child { width: 11%; }
  .tools { height: 10cqw; }
  .tools svg { width: 4.5cqw; }
  .tools .play svg { width: 6cqw; }
  .track { font-size: 2.9cqw; }
  .lines { bottom: 36%; }
  .panel img { width: 50cqw; }
}

/* 缩放的是设备里的完整窗口，不能根据缩略图宽度折叠桌面控件。 */
.device-frame, .device-frame .frame { width: 100%; height: 100%; }
.device-frame .frame { container-name: device; border-radius: 0; box-shadow: none; }
.device-frame .titlebar { font-size: 1.4cqw; }
.device-frame .dock { width: 55%; backdrop-filter: blur(8px); }
.phone .titlebar { height: 10%; font-size: 2.1cqw; }
.phone .titlebar svg { width: 4%; }
.phone .dock {
  width: 76%;
  bottom: 4%;
  border-radius: 1.5cqw;
  background: linear-gradient(#303743b8, #10131ace);
}
.phone .tools { height: 9cqw; display: grid; grid-template-columns: repeat(4, 11%) 12% repeat(5, 8.8%); }
.phone .tools > * { width: 100%; }
.phone .tools .spacer { display: none; }
.phone .tools svg { width: 4cqw; }
.phone .play svg { width: 5cqw; }
.phone .tools button:nth-child(n+4):nth-child(-n+8) svg { fill: currentColor; }
.phone .seek::before { background: linear-gradient(90deg, #5677fc var(--played), #ffffff87 var(--played)); }
.phone .seek input::-webkit-slider-thumb { background: white; border-color: #0003; }
.phone .seek input::-moz-range-thumb { background: white; border-color: #0003; }
@media (prefers-reduced-motion: no-preference) {
  .zp-seen .device-frame .seek { animation: align-positions .85s .15s ease-out backwards; }
  .zp-seen .phone .seek { animation-delay: 1.4s; }
  .zp-seen .phone .dock { animation: captions .45s 1.3s backwards; }
  .zp-seen .comments span { animation: drift 3.6s ease-out backwards; }
  .zp-seen .comments span:nth-child(even) { animation-delay: .35s; }
  .lines { animation: captions .2s ease-out; }
}
@keyframes drift { from { transform: translateX(95cqw); } }
@keyframes captions { from { opacity: 0; } }
@keyframes align-positions {
  from { clip-path: inset(-5cqw 100% -5cqw -2cqw); }
  to { clip-path: inset(-5cqw -2cqw -5cqw -2cqw); }
}
</style>
