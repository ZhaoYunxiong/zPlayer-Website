<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { withBase } from 'vitepress'
import { useStoryScroll } from './useStoryScroll'
import harbor from '../../assets/welcome/summer-harbor.webp'
import shelter from '../../assets/welcome/summer-shelter.webp'
import meeting from '../../assets/welcome/summer-meeting.webp'
import walk from '../../assets/welcome/summer-walk.webp'

// 本地预置的短片分镜，只演示客户端的检索流程。
const query = '男女主角第一次在雨中见面'
const clips = [
  { title: '雨夜等车', time: '06:14', end: '06:42', image: shelter, line: '末班车还没来，她独自在站台等雨停。' },
  { title: '站台初遇', time: '12:36', end: '13:09', image: meeting, line: '他撑着橙色的伞，第一次和她打招呼。' },
  { title: '共伞回家', time: '18:52', end: '19:24', image: walk, line: '他们沿着海岸走，远处的灯塔亮了。' }
]
const frame = ref<HTMLElement>()
const { visible, reduced } = useStoryScroll(frame)
const tick = ref(0)
const selected = ref(-1)
const paused = ref(false)
const done = ref(false)
const current = computed(() => clips[selected.value])
const clock = computed(() => current.value?.time ?? '01:' + (26 + Math.floor(tick.value / 5)))
const progress = computed(() => {
  const [min, sec] = clock.value.split(':').map(Number)
  return (min * 60 + sec) / (23 * 60 + 40) * 100 + '%'
})
const results = computed(() => tick.value > query.length)
function choose(index: number) {
  selected.value = index
  tick.value = query.length + 1
  done.value = true
}
function toggle() {
  if (done.value) {
    tick.value = 0
    selected.value = -1
    paused.value = done.value = false
  } else {
    paused.value = !paused.value
  }
}
watch(reduced, value => { if (value) choose(1) })
watch([visible, paused, done, tick, reduced], (_, __, cleanup) => {
  if (!visible.value || paused.value || done.value || reduced.value) return
  let delay = 102
  if (tick.value === 0) delay = 720
  if (tick.value === query.length) delay = 490
  if (results.value) delay = 1200
  const timer = window.setTimeout(() => {
    if (results.value) choose(1)
    else tick.value++
  }, delay)
  cleanup(() => clearTimeout(timer))
})
</script>

<template>
  <section id="content-search" class="search-story">
    <div class="zp-width">
      <p class="zp-label">AI 内容搜索</p>
      <h2>记得那一幕，<span>就能找到。</span></h2>
      <p class="description">为影片建好索引，输入记得的情节。点选片段，回到那一秒。</p>
      <div class="movie" ref="frame" role="group" aria-label="《夏夜来信》内容搜索演示">
        <div class="footage">
          <img :src="harbor" alt="" loading="lazy">
          <img v-for="(clip,i) in clips" :key="clip.time" :src="clip.image" :class="{ shown: selected === i }" alt="" loading="lazy">
          <div class="rain" v-if="visible && !paused && !done && !reduced" aria-hidden="true">
            <i v-for="n in 52" :key="n" :style="{ left: (n * 47 % 73) + '%', animationDelay: -((n * 173) % 740) + 'ms', animationDuration: (620 + n % 7 * 51) + 'ms' }"></i>
          </div>
          <div class="title"><img :src="withBase('/assets/logo.png')" alt="">夏夜来信.mp4</div>
          <div class="timeline">
            <span>{{ clock }}</span>
            <div class="rail">
              <i :style="{width:progress}"></i>
              <b v-for="(time, i) in [26.34,53.24,79.72]" :key="i" :style="{left:time+'%'}" v-show="results"></b>
            </div>
            <span>23:40</span>
          </div>
        </div>
        <div class="drawer">
          <div class="tools">
            <b>内容搜索</b>
            <button v-if="!reduced" type="button" @click="toggle"
              :aria-label="done ? '重新演示内容搜索' : paused ? '继续搜索演示' : '暂停搜索演示'">
              <svg class="zp-icon" viewBox="0 0 24 24" aria-hidden="true">
                <path v-if="done" d="M4 10a8 8 0 1 1 1 7M4 4v6h6"/>
                <path v-else-if="paused" d="m7 4 12 8-12 8Z"/>
                <path v-else d="M8 5v14m8-14v14"/>
              </svg>
            </button>
          </div>
          <div class="query">
            <span aria-hidden="true">{{ query.slice(0,tick) }}<i v-if="!results && !paused"></i></span>
            <svg class="zp-icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="7"/><path d="m16 16 5 5"/></svg>
          </div>
          <div class="results" :class="{ found: results }">
            <button v-for="(clip,i) in clips" :key="clip.time" type="button"
              :aria-pressed="selected === i" :disabled="!results" @click="choose(i)">
              <img :src="clip.image" loading="lazy" alt="">
              <span><strong>{{ clip.title }}</strong><small>{{ clip.time }} – {{ clip.end }}</small></span>
              <svg class="zp-icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="2"/><path d="M12 1v4M12 19v4M1 12h4m14 0h4"/></svg>
            </button>
          </div>
          <div class="summary" aria-live="polite">{{ current?.line }}</div>
        </div>
      </div>
      <a class="zp-link" :href="withBase('/docs/player/content-modules#content-search')">了解 AI 配置与内容索引</a>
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
  position: relative; isolation: isolate; container-type: inline-size;
  width: min(100%, 1060px); aspect-ratio: 2.04;
  overflow: hidden; margin: clamp(28px, 4vw, 56px) auto 12px;
  text-align: left; border-radius: 18px; color: #fff; background: #0a1620;
  box-shadow: 0 35px 75px -35px #061b3d88, 0 3px 12px #04193621;
}
.footage { position: absolute; inset: 0; overflow: hidden; }
.footage > img {
  position: absolute; width: 76%; height: 100%; object-fit: cover; opacity: 0;
  transition: opacity .65s; mask-image: linear-gradient(90deg, black 70%,transparent);
}
.footage > img:first-of-type, .footage > .shown { opacity: 1; }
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
.footage::after {
  content: ''; position: absolute; inset: 0; background: linear-gradient(#03121c80, transparent 18%, transparent 68%, #020e19db);
}
.title, .timeline { display: flex; align-items: center; position: absolute; z-index: 1; }
.title { top: 3.5%; left: 2%; gap: 8px; font-size: max(12px, 1.34cqw); }
.title img { width: 1.5em; }
.timeline { inset: auto 37% 5% 3%; gap: 1.5cqw; font: 500 max(12px,1.3cqw)/1.2 'Segoe UI', sans-serif; font-variant-numeric: tabular-nums; }
.rail { position: relative; flex: 1; height: 4px; background: #ffffff59; border-radius: 5px; }
.rail i { position: absolute; inset: 0 auto 0 0; background: #87ccff; border-radius: inherit; transition: width .7s cubic-bezier(.2,.7,.2,1); }
.rail i::after, .rail b { content: ''; position: absolute; top: 50%; background: #fff; transform: translate(-50%, -50%); border-radius: 50%; }
.rail i::after { left: 100%; width: 12px; height: 12px; box-shadow: 0 0 10px #2b90f7; z-index: 1; }
.rail b { width: 5px; height: 5px; }
.drawer {
  position: absolute; inset: 4% 2% 4% auto; width: 33%; padding: 1.8cqw;
  border-radius: 1.2cqw; border: 1px solid #ffffff30; background: linear-gradient(150deg,#1d3946b8,#172635b8);
  backdrop-filter: blur(30px); font-size: 1.48cqw;
}
.tools, .query, .results button { display: flex; align-items: center; justify-content: space-between; }
.tools { font-size: 1.95cqw; }
.tools button { font-size: 16px; display: grid; place-items: center; width: 32px; height: 32px; border-radius: 50%; }
.tools button:hover { background: #ffffff20; }
.drawer svg { width: 1.1em; height: 1.1em; }
.query { margin: 1.15cqw 0 1.6cqw; padding: 1cqw; background: #06132077; border-bottom: 2px solid #83ccfe; border-radius: .6cqw; line-height: 1.4; }
.query i { display: inline-block; margin-left: 2px; height: 1em; border-left: 1px solid; vertical-align: middle; }
.results { display: grid; gap: .8cqw; }
.results button {
  font-size: inherit;
  width: 100%; border: 1px solid transparent; padding: .8cqw; border-radius: .8cqw; line-height: 1.5;
  text-align: left; background: #ffffff09; opacity: 0; transform: translateY(6px);
  transition: opacity .3s, transform .4s, background .3s;
}
.results.found button { opacity: 1; transform: none; }
.results.found button:nth-child(2) { transition-delay: .09s; }
.results.found button:nth-child(3) { transition-delay: .18s; }
.results button:hover { background: #ffffff19; }
.results button[aria-pressed=true] { background: #96d9ff23; border-color: #9edaff99; }
.results img { width: 34%; aspect-ratio: 1.75; object-fit: cover; border-radius: .5cqw; }
.results span { flex: 1; margin-left: 1cqw; }
.results small { display: block; opacity: .78; font-variant-numeric: tabular-nums; }
.summary { padding-top: 1.3cqw; color: #d3e4ed; font-size: 1.3cqw; line-height: 1.5; }
@media(max-width: 900px) {
  .movie { max-width: 670px; aspect-ratio: auto; }
  .footage { position: relative; aspect-ratio: 1.76; }
  .footage > img { width: 100%; mask-image: none; }
  .timeline { inset: auto 4% 6%; }
  .drawer { position: relative; width: 100%; inset: auto; border-radius: 0; border: none; font-size: 14px; padding: 14px 5% 20px; }
  .tools { font-size: 17px; }
  .query { border-radius: 5px; margin: 8px 0 14px; padding: 10px; }
  .results { grid-template-columns: repeat(3,minmax(0,1fr)); gap: 2cqw; }
  .results button { padding: 0; display: block; overflow: hidden; border-radius: 7px; }
  .results img { width: 100%; border-radius: 0; }
  .results svg { display: none; }
  .results span { display: block; text-align: center; margin: 6px 0; font-size: clamp(12px, 3.5cqw, 15px); }
  .results small { font-size: clamp(9px, 2.6cqw, 12px); }
  .summary { min-height: 32px; padding-top: 12px; font-size: 13px; }
}
@media(max-width: 760px) {
  h2 span { display: block; }
  .description { text-wrap: balance; }
  .movie { border-radius: 12px; }
}
</style>
