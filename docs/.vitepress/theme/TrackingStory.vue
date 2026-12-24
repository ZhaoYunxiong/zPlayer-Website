<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { withBase } from 'vitepress'
import { useStoryScroll } from './useStoryScroll'
import PlaybackDemo from './PlaybackDemo.vue'
import sea from '../../assets/welcome/Ocean-backdrop.webp'
import coast from '../../assets/welcome/Coast-full.webp'
import summit from '../../assets/welcome/Mountain-full.webp'

const series = [
  { name: '深蓝之境', episodes: ['珊瑚家园','蓝色洋流','远洋旅途','潮间带'], time: '20:00', tint: '#20546b', image: sea },
  { name: '山巅之上', episodes: ['清晨出发','林间小径','穿过云海','雪线之上','峰顶日出'], time: '19:30', tint: '#634439', image: summit },
  { name: '日落海岸', episodes: ['岸边','潮汐之间','暮色','归航'], time: '21:00', tint: '#704052', image: coast }
]
const days = Array.from({ length: 35 }, (_, i) => {
  const day = i + 1
  const starts = [4, 2, 6]
  const index = starts.findIndex(start => day <= 30 && (day - start) % 7 === 0)
  if (index < 0) return { day }
  const number = 1 + (day - starts[index]) / 7
  const item = series[index]
  return { day, show: { ...item, number, episode: item.episodes[number - 1], ready: day <= 18, watched: day < 16 } }
})
const stage = ref<HTMLElement>()
const { visible, reduced } = useStoryScroll(stage)
const selected = ref(18)
const entry = computed(() => days[selected.value - 1].show!)
const back = ref(false)
const schedule = ref(false)
const demo = ref(false)
const automated = ref(true)
const previewing = ref(false)
const entered = ref(false)
const progress = computed(() => selected.value === 18 ? 42 : 0)
const playLabel = computed(() => {
  if (entry.value.watched) return '重播'
  return progress.value ? '续播 · 42%' : '播放'
})
const story = computed(() => ({
  name: entry.value.name + ' · 第 ' + entry.value.number + ' 集.mkv',
  frames: [{ at: 0, image: entry.value.image }]
}))

function select(day: number) {
  automated.value = previewing.value = false
  selected.value = day
  back.value = schedule.value = demo.value = false
}
function flip() {
  automated.value = false
  back.value = !back.value
  schedule.value = !entry.value.ready
}
function play() {
  automated.value = false
  demo.value = true
}
function replay() {
  select(18)
  automated.value = true
}
// 自动续播只短暂展示，手动打开的播放器由用户关闭。
watch([previewing, visible, reduced], (_, __, cleanup) => {
  if (!previewing.value || !visible.value) return
  const timer = window.setTimeout(() => select(selected.value), reduced.value ? 0 : 3600)
  cleanup(() => clearTimeout(timer))
})
watch([visible, reduced, automated], (_, __, cleanup) => {
  if (!visible.value) return
  entered.value = true
  if (!automated.value || reduced.value) return
  const timers = [
    window.setTimeout(() => { back.value = true }, 3000),
    window.setTimeout(() => { back.value = false }, 5650),
    window.setTimeout(() => { play(); previewing.value = true }, 7100)
  ]
  cleanup(() => timers.forEach(clearTimeout))
})
</script>

<template>
  <section id="tracking" class="tracking">
    <div class="zp-width">
      <p class="zp-label">追剧日历</p>
      <h2>期待的故事，准时赴约。</h2>
      <p>哪天播、在哪看、追到哪一集，打开日历就知道。</p>
      <div class="stage" ref="stage" :class="{ entered, playing: demo }">
        <div class="month">
          <strong>2026 年 6 月</strong>
          <div class="grid">
            <span v-for="d in '一二三四五六日'" :key="d">{{ d }}</span>
            <template v-for="{ day, show } in days" :key="day">
              <button v-if="show" type="button" :aria-pressed="selected === day"
                :aria-label="'6 月 ' + day + ' 日 ' + show.name + ' 第 ' + show.number + ' 集'"
                @click="select(day)">
                <b :class="{ today: day===18 }">{{ day }}</b>
                <small :class="{ ready: show.ready, watched: show.watched }" :style="{ '--d': day * 34 + 'ms' }">
                  <i></i><span>{{ show.name }}</span>
                </small>
              </button>
              <div v-else :class="{ next: day > 30 }">{{ day > 30 ? day - 30 : day }}</div>
            </template>
          </div>
          <div class="key"><i class="ready"></i>已找到资源<i></i>仅有排期<i class="watched"></i>已观看</div>
        </div>
        <div class="day" :key="selected">
          <strong>6月{{ selected }}日</strong><span>星期{{ '一二三四五六日'[(selected-1)%7] }}　1 集</span>
          <Transition name="screen" mode="out-in">
            <div v-if="demo" class="playing-area" @pointerdown="previewing = false" @keydown="previewing = false">
              <PlaybackDemo :story="story" :position="Math.round(1420*progress/100)" />
              <button class="return" type="button" @click="select(selected)">返回日历</button>
            </div>
            <div v-else class="ticket" :class="{ flipped: back }" :style="{ '--tint': entry.tint }">
              <div class="face front" :inert="back">
                <div class="body">
                  <b>{{ entry.name }}</b>
                  <em>第 {{ entry.number }} 集</em>
                  <div class="line"><div :style="{ width: progress+'%' }"></div></div>
                  <small>{{ entry.episode }}</small>
                  <button v-if="entry.ready" type="button" @click="play">▷　{{ playLabel }}</button>
                  <small v-else>还有 {{ selected - 18 }} 天</small>
                </div>
                <button class="stub" type="button" @click="flip">
                  <span>星期{{ '一二三四五六日'[(selected-1)%7] }}</span>
                  <b>{{ entry.time }}</b><span>6月{{ selected }}日</span><span>本地时间</span>
                  <strong>{{ entry.ready ? '2 个片源' : '排期信息' }} ›</strong><i></i>
                </button>
              </div>
              <div class="face back" :inert="!back">
                <div class="body">
                  <strong>{{ entry.name }}</strong>
                  <div class="options">
                    <button type="button" :aria-pressed="!schedule" @click="automated=false; schedule=false">片源</button>
                    <button type="button" :aria-pressed="schedule" @click="automated=false; schedule=true">排期信息</button>
                  </div>
                  <template v-if="schedule"><span>TMDB</span><small>2026-06-{{ String(selected).padStart(2,'0') }}　{{ entry.time }}</small></template>
                  <template v-else-if="entry.ready">
                    <button class="source" type="button" @click="play">家庭 NAS　首选 <span>▷</span></button>
                    <button class="source" type="button" @click="play">Emby <span>▷</span></button>
                  </template>
                  <span v-else>暂无片源</span>
                </div>
                <button class="stub" type="button" @click="flip">
                  <b>{{ entry.time }}</b><span>6月{{ selected }}日</span><strong>返回正面</strong><i></i>
                </button>
              </div>
            </div>
          </Transition>
          <div v-if="!demo && !reduced" class="hint">
            <button type="button" @click="automated ? select(selected) : replay()">{{ automated ? '暂停演示' : '重新演示' }}</button>
          </div>
        </div>
      </div>
      <a class="zp-link" :href="withBase('/docs/media/tracking-calendar')">了解追剧日历</a>
    </div>
  </section>
</template>

<style scoped>
.tracking { padding:clamp(60px,7vw,100px) 0; background:linear-gradient(transparent,var(--surface) 60%,transparent); text-align:center; }
.tracking .zp-label { justify-content:center; }
.tracking .zp-label::before { display:none; }
.stage { margin:44px auto 12px; display:grid; grid-template-columns:58% 40%; justify-content:space-between;
  max-width:1120px; font-size:clamp(12px,1.08vw,15px); text-align:left; line-height:1.4; }
.month,.day { border-radius:16px; background:var(--vp-c-bg); border:1px solid var(--line); padding:1.55em;
  box-shadow:0 22px 48px -22px #16385e25; min-width:0; }
.month>strong,.day>strong { font-size:1.55em; font-weight:600; }
.day>span { margin-left:1em; color:var(--muted); }
.grid { display:grid; grid-template-columns:repeat(7,minmax(0,1fr)); margin:1.6em 0 1em; gap:3px; text-align:center; }
.grid>span,.next,.key,.hint { color:var(--muted); }
.next { opacity:.5; }
.grid>span { padding-bottom:.5em; }
.grid button,.grid>div { display:flex; flex-direction:column; align-items:center; border:1px solid transparent; border-radius:8px; padding:.35em 0; min-height:4.55em; }
.grid button { background:var(--surface); }
.grid button[aria-pressed=true], .grid button:hover { border-color:var(--vp-c-brand-1); }
.grid b { font-weight:550; padding:0 .3em; }
.today { color:white; border-radius:12px; background:#1667cb; }
.grid small { margin-top:.45em; font-size:.8em; white-space:nowrap; display:flex; align-items:center; gap:.36em; }
.grid i,.key i { display:inline-block; width:7px; height:7px; border-radius:50%; border:1px solid var(--muted); }
.ready i,.key i.ready { border-color:#317de7; background:#317de7; }
.watched i,.key i.watched { background:#2aab81; border-color:#2aab81; }
.key,.hint { display:flex; align-items:center; font-size:.86em; }
.key i { margin-right:6px; }
.key i:not(:first-child) { margin-left:18px; }
.day { perspective:1200px; }
@media(min-width:761px) {
  .day { display:grid; grid-template-columns:auto 1fr; grid-template-rows:auto 1fr auto; align-items:center; }
  .day .ticket,.playing-area { grid-column:1/-1; width:100%; margin-block:1.1em; }
  .day .hint { grid-column:1/-1; margin-top:0; }
}
.ticket { position:relative; margin-top:2em; aspect-ratio:1.88; font-size:clamp(12px,1.2vw,16px); transform-style:preserve-3d; transition:transform .68s cubic-bezier(.2,.65,.2,1); }
.flipped,.back { transform:rotateY(180deg); }
.face { position:absolute; inset:0; display:grid; grid-template-columns:72% 28%; backface-visibility:hidden;
  border-radius:9px; overflow:hidden; color:white; background:linear-gradient(130deg,var(--tint),#192534);
  box-shadow:0 14px 24px -12px #0e213955; }
.body,.stub { display:flex; flex-direction:column; justify-content:space-between; }
.body { align-items:flex-start; padding:6% 8%; }
.body b { font:700 1.54em/1.2 'STSong',serif; letter-spacing:.05em; }
.body em { font:500 1.05em/1.2 sans-serif; }
.body small { opacity:.84; }
.body button { font-size:.88em; }
.body button:hover { color:#ffe2ab; }
.line { width:100%; height:3px; background:#ffffff40; }
.line div { height:100%; background:#f3c987; }
.stub { align-items:center; background:#eee8dc; color:#30343b; font-size:.78em; padding:12% 0; border-left:1px dashed #76685a; }
.stub b { font-size:1.8em; font-weight:600; }
.stub strong { font-weight:550; }
.stub:hover strong { text-decoration:underline; }
.stub i { width:72%; height:10%; background:repeating-linear-gradient(90deg,#30343b 0 1px,transparent 1px 3px,#30343b 3px 6px,transparent 6px 7px); }
.options { display:flex; gap:1em; }
.options button[aria-pressed=true] { border-bottom:2px solid #ecd5ac; }
.source { display:flex; justify-content:space-between; width:100%; padding-block:.24em; }
.hint { margin-top:2em; justify-content:flex-end; }
.hint button,.return { color:var(--vp-c-brand-1); }
.playing-area { --story-dock:96%; margin-top:1.5em; border-radius:9px; overflow:hidden; text-align:center; }
.return { margin-top:1em; padding:6px 12px; }
.screen-enter-active,.screen-leave-active { transition:opacity .25s, transform .38s; }
.screen-enter-from,.screen-leave-to { opacity:0; transform:scale(.93); }
@media(prefers-reduced-motion:no-preference) {
  .stage:not(.entered) .grid small { opacity:0; }
  .entered .grid small { animation:arrive .5s var(--d) backwards; }
  .entered .day { animation:arrive .68s .7s backwards; }
}
@keyframes arrive { from { opacity:0; transform:translateY(-12px); } }
@media(max-width:1050px) {
  .grid small span { display:none; }
  .stage { grid-template-columns:49% 49%; }
}
@media(max-width:760px) {
  .stage { display:flex; flex-direction:column; gap:12px; max-width:460px; margin-top:24px; }
  .tracking h2 { font-size:clamp(24px,6.9vw,32px); }
  .month,.day { padding:15px; }
  .grid { margin:12px 0; }
  .grid button,.grid>div { min-height:3.4em; }
  .ticket { margin-top:1.1em; font-size:clamp(12px,3.7vw,16px); }
  .hint { margin-top:1.3em; font-size:12px; }
}
</style>
