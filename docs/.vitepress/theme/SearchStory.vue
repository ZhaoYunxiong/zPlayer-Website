<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { withBase } from 'vitepress'
import PlaybackDemo from './PlaybackDemo.vue'
import { useStoryScroll } from './useStoryScroll'
import harbor from '../../assets/welcome/summer-harbor.webp'
import shelter from '../../assets/welcome/summer-shelter.webp'
import meeting from '../../assets/welcome/summer-meeting.webp'
import walk from '../../assets/welcome/summer-walk.webp'

// 按匹配度展示预置结果，播放和进度条预览则使用同一份数据的时间顺序。
const query = '男女主角第一次在雨中见面'
const clips = [
  {
    title: '站台初遇', time: '12:36', end: '13:09', image: meeting,
    tags: ['雨中初遇', '末班车', '橙色雨伞'], match: '86.34%',
    line: '他在站台边停下，向她倾了倾伞。两人第一次说上了话。'
  },
  {
    title: '雨夜等车', time: '06:14', end: '06:42', image: shelter,
    tags: ['公交站', '等车', '夜雨'], match: '72.56%',
    line: '末班车还没来，她独自在站台等雨停。'
  },
  {
    title: '共伞回家', time: '18:52', end: '19:24', image: walk,
    tags: ['海岸', '共伞', '灯塔'], match: '68.91%',
    line: '他们撑着同一把伞沿海岸走，远处的灯塔亮了。'
  }
].map(clip => {
  const [minutes, seconds] = clip.time.split(':').map(Number)
  return { ...clip, at: minutes * 60 + seconds }
})
const story = {
  name: '夏夜来信.mp4',
  frames: [{ at: 0, image: harbor }, ...clips].sort((a, b) => a.at - b.at)
}

const scenes = [
  { label: '内容搜索', copy: '只记得他们在雨中初遇？一句话，就能找回那一幕。', path: 'content-modules#content-search' },
  { label: '播放中提问', copy: '「他们之前认识吗？」边看边问，答案就在画面里。', path: 'content-modules#playback-ai' },
  { label: '章节与剧情', copy: '从 AI 生成的章节里，沿着一条剧情线，找到散落在影片各处的片段。', path: 'content-modules#ai-chapters' },
  { label: '实时字幕', copy: '在 Windows 上，外语对白边播边译，没有字幕也能跟上剧情。', path: 'whisper' }
]
const frame = ref<HTMLElement>()
const player = ref<InstanceType<typeof PlaybackDemo>>()
const { visible, reduced } = useStoryScroll(frame)
const scene = ref(0)
const position = ref(86)
const expanded = ref<number>()
const tick = ref(0)
const paused = ref(false)
const finished = ref(false)
const auto = ref(true)
const plot = computed(() => scene.value === 2)
const panel = computed(() => scene.value === 0 || plot.value)
const results = computed(() => plot.value || tick.value > query.length)
const ordered = computed(() => plot.value ? [...clips].sort((a,b) => a.at - b.at) : clips)
const inMeeting = computed(() => position.value >= clips[0].at && position.value < clips[2].at)
const action = computed(() => {
  if (finished.value) return '重新演示 AI 观影'
  return paused.value ? '继续演示 AI 观影' : '暂停演示 AI 观影'
})

function select(index: number, cycle = false) {
  player.value?.pause()
  auto.value = cycle
  scene.value = index
  tick.value = 0
  expanded.value = undefined
  paused.value = finished.value = false
  position.value = index === 0 ? 86 : clips[0].at
  if (reduced.value) settle()
}
function settle() {
  tick.value = query.length + 3
  if (scene.value === 0) expanded.value = clips[0].at
  position.value = clips[0].at
  finished.value = true
}
function toggle() {
  if (finished.value) select(auto.value ? 0 : scene.value, auto.value)
  else paused.value = !paused.value
}
function takeControl() {
  // 接管控制栏后停止自动切换，避免下一幕覆盖手动选择。
  auto.value = false
  tick.value = query.length + 3
  finished.value = true
}
function locate(at: number) {
  takeControl()
  position.value = at
}
function expand(at: number) {
  takeControl()
  expanded.value = expanded.value === at ? undefined : at
}
watch(reduced, value => { if (value) settle() })
watch([visible, paused, finished, tick, scene, reduced], (_, __, cleanup) => {
  if (!visible.value || paused.value || finished.value || reduced.value) return
  let delay = 2200
  let advance = true
  if (scene.value === 0 && tick.value < query.length + 3) {
    advance = false
    delay = 100
    if (tick.value === 0) delay = 520
    if (tick.value === query.length) delay = 450
    if (tick.value === query.length + 1) delay = 600
    if (tick.value === query.length + 2) delay = 1050
  } else if (scene.value === 1) {
    delay = 8200
  } else if (plot.value) {
    advance = tick.value >= 2
    delay = advance ? 2800 : 1450
  } else if (scene.value === 3) {
    advance = tick.value >= 2
    delay = advance ? 3400 : 1200
  }
  const timer = window.setTimeout(() => {
    if (advance) {
      // 窄屏时列表在画面下方，自动切换会改变页面高度，保留手动选幕。
      if (auto.value && window.innerWidth > 900 && scene.value < scenes.length - 1) select(scene.value + 1, true)
      else finished.value = true
      return
    }
    tick.value++
    if (scene.value === 0) {
      if (tick.value === query.length + 2) expanded.value = clips[0].at
      if (tick.value === query.length + 3) position.value = clips[0].at
    } else if (plot.value) {
      const clip = ordered.value[tick.value - 1]
      expanded.value = clip.at
      position.value = clip.at
    }
  }, delay)
  cleanup(() => clearTimeout(timer))
})
</script>

<template>
  <section id="content-search" class="search-story">
    <div class="zp-width">
      <p class="zp-label">AI 观影演示</p>
      <h2>看到哪，问到哪。</h2>
      <div class="choices" role="group" aria-label="AI 观影场景">
        <button v-for="(item,i) in scenes" :key="item.label" type="button" :aria-pressed="scene===i" @click="select(i)">{{ item.label }}</button>
        <button v-if="!reduced" class="toggle" type="button" :aria-label="action" @click="toggle">
          <svg class="zp-icon" viewBox="0 0 24 24" aria-hidden="true">
            <path v-if="finished" d="M4 10a8 8 0 1 1 1 7M4 4v6h6"/>
            <path v-else-if="paused" d="m7 4 12 8-12 8Z"/>
            <path v-else d="M8 5v14m8-14v14"/>
          </svg>
        </button>
      </div>
      <p class="description">{{ scenes[scene].copy }}</p>
      <div class="movie" ref="frame" role="group" aria-label="《夏夜来信》AI 观影演示"
        :class="{ panel, frozen: paused || !visible }">
        <PlaybackDemo ref="player" :story="story" v-model:position="position" @update:position="takeControl"
          @pointerdown="takeControl" @keydown="takeControl">
          <div class="rain" v-if="visible && !paused && !finished && !reduced" aria-hidden="true">
            <i v-for="n in 52" :key="n" :style="{ left: (n * 47 % 100) + '%', animationDelay: -((n * 173) % 740) + 'ms', animationDuration: (620 + n % 7 * 51) + 'ms' }"></i>
          </div>
          <div v-if="scene===1 && inMeeting" class="reply">这是他们第一次说话。他把伞往她那边挪了挪。</div>
          <div v-if="scene===3 && inMeeting" class="subtitle">
            <span v-show="tick>=1">Would you like to share my umbrella?</span>
            <b v-show="tick>=2">要一起撑伞吗？</b>
          </div>
        </PlaybackDemo>
        <div v-if="panel" class="drawer" :key="scene">
          <div class="heading">列表</div>
          <div class="tabs"><span>播放列表</span><span :class="{ active: plot }">内容结构</span><span :class="{ active: !plot }">内容搜索</span></div>
          <template v-if="plot">
            <div class="query"><span>剧情线</span><span>⌄　✦</span></div>
            <div class="plot-info"><span>相遇</span>　归途<br>一场雨让两个陌生人在车站相遇。从第一次问好，到共撑一把伞走过海岸。</div>
          </template>
          <div v-else class="query">
            <span>{{ query.slice(0,tick) }}<i v-if="!results && !paused"></i></span>
            <svg class="zp-icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="7"/><path d="m16 16 5 5"/></svg>
          </div>
          <div class="results" :class="{ found: results }">
            <div v-for="(clip, i) in ordered" :key="clip.at" class="entry">
              <div class="row">
                <button class="summary" type="button" :aria-expanded="expanded === clip.at" :disabled="!results" @click="expand(clip.at)">
                  <img :src="clip.image" loading="lazy" alt="">
                  <span>{{ clip.title }}<small>00:{{ clip.time }} ~ 00:{{ clip.end }}</small></span>
                  <svg class="zp-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="m5 9 7 7 7-7"/></svg>
                </button>
                <button type="button" class="locate" :class="{ cue: i === 0 && expanded === clip.at && !paused && !finished && !plot }"
                  :disabled="!results" :aria-label="'定位到' + clip.title + ' ' + clip.time" title="定位到片段开始时间" @click="locate(clip.at)">
                  <svg class="zp-icon" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M20 10q0 5-8 12Q4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="3"/>
                  </svg>
                </button>
              </div>
              <div class="details" :class="{ open: expanded === clip.at }" :aria-hidden="expanded !== clip.at">
                <div>
                  <div class="tags"><span v-for="tag in clip.tags" :key="tag">#{{ tag }}</span></div>
                  {{ clip.line }}<template v-if="!plot"><br>匹配度：{{ clip.match }}</template>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <a class="zp-link" :href="withBase('/docs/player/' + scenes[scene].path)">了解{{ scenes[scene].label }}</a>
    </div>
  </section>
</template>

<style scoped>
.search-story {
  text-align: center;
  padding: clamp(56px, 6vw, 98px) 0 clamp(70px, 6vw, 98px);
  background: radial-gradient(ellipse at 50% 58%, #307ba61f, transparent 66%), linear-gradient(transparent, var(--surface) 44%, transparent);
}
.zp-label { justify-content: center; }
.zp-label::before { display: none; }
.movie {
  --drawer-width: 0%;
  position: relative; isolation: isolate; container-type: inline-size;
  width: min(100%, 1100px);
  overflow: hidden; margin: clamp(28px, 4vw, 56px) auto 0;
  border-radius: 10px; color: #fff; background: #0a1620;
  box-shadow: 0 35px 75px -35px #061b3d88, 0 3px 12px #04193621;
}
.rain { position: absolute; inset: 0; pointer-events: none; }
.rain i {
  position: absolute; width: 1px; top: -6%; height: 5%; opacity: .24;
  background: linear-gradient(transparent, #d8ecf9);
  animation: rainfall linear infinite;
}
@keyframes rainfall {
  from { transform: rotate(-7deg); }
  to { transform: translate(6cqw, 65cqw) rotate(-7deg); }
}
.drawer {
  position: absolute; inset: 0 .5% 0 auto; width: var(--drawer-width);
  padding: 1.55em .86em; border: 1px solid #ffffff26; border-radius: .5em;
  background: #10151eac; backdrop-filter: blur(28px) saturate(115%);
  display: flex; flex-direction: column; text-align: left;
  font: 400 max(11px, 1.28cqw)/1.4 "Segoe UI", "Microsoft YaHei", sans-serif;
}
.heading, .tabs { font-size: 1.23em; }
.tabs { display: flex; gap: 1.1em; margin: 1.1em 0 .5em; }
.tabs .active::after {
  content: ''; display: block; height: 2px; background: #ae9fff; margin-top: .38em; border-radius: 2px;
}
.query { display: flex; align-items: center; justify-content: space-between; padding: .38em .8em; background: #ffffff12; border-radius: .3em; border-bottom: 1px solid #ffffff66; }
.query i { display: inline-block; margin-left: 2px; height: 1em; border-left: 1px solid; vertical-align: middle; }
.drawer svg { width: 1.15em; height: 1.15em; }
.results { margin-top: .86em; overflow-y: auto; scrollbar-width: thin; scrollbar-color: #ffffff61 transparent; }
.entry {
  border-radius: .35em; background: #ffffff0c; border: 1px solid #0002;
  opacity: 0; transform: translateY(6px); transition: opacity .3s, transform .4s;
}
.entry + .entry { margin-top: .8em; }
.found .entry { opacity: 1; transform: none; }
.found .entry:nth-child(2) { transition-delay: .09s; }
.found .entry:nth-child(3) { transition-delay: .18s; }
.row { position: relative; background: #ffffff09; }
.row button { font: inherit; }
.row button:hover, .row .cue { background: #ffffff1c; }
.row button:focus-visible { outline-color: #b9afff; outline-offset: -3px; }
.summary { display: flex; align-items: center; width: 100%; text-align: left; gap: .55em; padding: .55em .85em; }
.summary img { width: 3.7em; height: 3.7em; object-fit: cover; border-radius: .3em; }
.summary small { display: block; font-size: .84em; margin-top: .7em; font-variant-numeric: tabular-nums; }
.summary svg { margin-left: auto; width: .94em; transition: transform .2s; }
.summary[aria-expanded=true] svg { transform: rotate(180deg); }
.locate { position: absolute; inset: 50% 2.35em auto auto; transform: translateY(-50%); display: grid; place-items: center; width: 2.65em; height: 2.65em; border-radius: .35em; }
.details { display: grid; grid-template-rows: 0fr; transition: grid-template-rows .22s; }
.details.open { grid-template-rows: 1fr; }
.details > div { overflow: hidden; padding-inline: 5.1em .85em; }
.details > div::after { content: ''; display: block; height: .8em; }
.tags { display: flex; flex-wrap: wrap; gap: .65em; margin-block: .85em; }
.tags span { padding: .2em .3em; border: 1px solid #ffffffad; border-radius: .25em; }
.choices { display:flex; gap:clamp(10px,2.6vw,36px); justify-content:center; align-items:center; margin:28px auto 16px; }
.choices button { scroll-margin-block:100px; padding:9px 0; color:var(--muted); font-size:clamp(12px,2.4vw,16px); border-bottom:2px solid transparent; }
.choices button[aria-pressed=true] { color:var(--vp-c-brand-1); border-color:currentColor; font-weight:600; }
.choices .toggle { display:grid; place-items:center; width:30px; padding:5px; }
.choices button:hover { color:var(--vp-c-brand-1); }
.search-story .description { font-size:clamp(14px,1.3vw,18px); }
@media(min-width:901px) {
  .movie { max-width:clamp(820px, calc((100svh - 225px) * 1.77778), 1100px); margin-top:30px; }
}
.movie.panel { --drawer-width:29%; --story-dock:47%; }
.reply,.subtitle { position:absolute; left:0; width:100%; color:white; pointer-events:none; font-weight:600;
  font-size:clamp(11px,2.2cqw,24px); paint-order:stroke fill; -webkit-text-stroke: .24cqw #131321; text-shadow:0 1px 4px #000; }
.reply { top:14%; white-space:nowrap; -webkit-text-stroke-color:#584caf; }
.subtitle { bottom:max(22%,100px); display:grid; gap:.15em; }
.subtitle b { color:#ffefb5; font-size:1.16em; }
.plot-info { padding-top:1em; }
.plot-info span { display:inline-block; background:#b1a5fd; padding:.22em .6em; color:#1a1431; border-radius:4px; margin-bottom:.5em; }
@media(prefers-reduced-motion:no-preference) {
  .reply { animation:answer 8s linear; }
  .frozen .reply { animation-play-state:paused; }
  .drawer { animation:open-panel .32s ease-out; }
  .subtitle>* { animation:appear-line .36s ease-out; }
}
@keyframes answer { from { transform:translateX(72%); } 24% { transform:translateX(14%); } to { transform:translateX(0); } }
@keyframes open-panel { from { opacity:0; transform:translateX(24px); } }
@keyframes appear-line { from { opacity:0; transform:translateY(5px); } }
@media(max-width:900px) {
  .search-story .description { min-height:3.7em; }
  .reply { white-space:normal; padding-inline:5%; }
  .subtitle { bottom:35%; }
}
@media(max-width:480px) {
  .choices { gap:0; justify-content:space-between; }
  .choices .toggle { width:22px; padding:2px; }
  .choices button { font-size:clamp(10px,3.1vw,14px); }
}
@media (max-width: 900px) {
  .movie { max-width: 670px; }
  .drawer { position: relative; width: 100%; inset: auto; border-radius: 0; border: none; background: #1b2632; font-size: 14px; padding: 14px; }
  .heading { display: none; }
  .tabs { margin-top: 0; }
  .query { padding-block: 8px; }
  .results { min-height: 25em; }
  .entry + .entry { margin-top: 5px; }
  .summary img { width: 5.5em; height: 3.2em; }
  .locate { width: 44px; height: 44px; }
  .details > div { padding-inline: .85em; }
}
@media (max-width: 760px) {
  h2 span { display: block; }
  .description { text-wrap: balance; }
}
@media (max-width: 370px) {
  .drawer { padding: 10px; font-size: 13px; }
  .summary img { width: 3.25em; }
  .summary small { font-size: .8em; }
}
</style>
