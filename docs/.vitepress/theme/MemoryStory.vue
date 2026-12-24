<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'
import { withBase } from 'vitepress'
import RecapPreview from './RecapPreview.vue'
import RecapInsights from './RecapInsights.vue'
import TicketPreview from './TicketPreview.vue'
import { useStoryScroll } from './useStoryScroll'

const host = ref<HTMLElement>()
const recap = ref<HTMLElement>()
const album = ref<HTMLElement>()
const tickets = ref<InstanceType<typeof TicketPreview>>()
const showingTickets = ref(false)
const insights = ref(false)
let lastStep = 0
let transition: Animation | undefined
const { reduced, visible } = useStoryScroll(host, progress => {
  const step = Math.min(2, Math.floor(progress * 3))
  if (step !== lastStep && !recap.value?.querySelector('dialog[open]')) {
    lastStep = step
    show(step === 2, step === 1)
  }
})

function show(next: boolean, portrait = false) {
  insights.value = portrait
  if (next === showingTickets.value) return
  transition?.cancel()
  showingTickets.value = next
  if (!next) {
    tickets.value?.choose(0)
    return
  }
  const source = recap.value?.querySelector('.moments button')?.getBoundingClientRect()
  const paper = album.value?.querySelector<HTMLElement>('.ticket')
  if (!source || !paper || reduced.value || !visible.value || !paper.animate) return
  // 新票面从对应的观影时刻展开，始终保持原始比例，滚动方向反转时允许中断。
  const end = paper.getBoundingClientRect()
  const x = source.left + source.width / 2 - end.left - end.width / 2
  const y = source.top + source.height / 2 - end.top - end.height / 2
  transition = paper.animate([
    { transform: `translate(${x}px, ${y}px) scale(${source.width / end.width}) rotate(4deg)` },
    { transform: 'translateY(-4%) scale(1.03) rotate(-1deg)', offset: .78 },
    { transform: 'none' }
  ], { duration: 880, easing: 'cubic-bezier(.18,.73,.23,1)' })
}

function onHash() {
  if (location.hash === '#ticket-album') show(true)
  else if (location.hash === '#recap') show(false)
}
onMounted(() => {
  onHash()
  window.addEventListener('hashchange', onHash)
})
onUnmounted(() => {
  transition?.cancel()
  window.removeEventListener('hashchange', onHash)
})
</script>

<template>
  <section id="recap" ref="host" class="memory" :class="{ keepsake: showingTickets }">
    <div class="spread zp-width">
      <div class="copy">
        <p class="zp-label">观看回顾与光影票根</p>
        <h2>看过的故事，<br>留下来的时光。</h2>
        <div class="tabs" role="group" aria-label="回顾与票根演示">
          <button type="button" :aria-pressed="!showingTickets && !insights" @click="show(false)">观看回顾</button>
          <button type="button" :aria-pressed="insights" @click="show(false, true)">观影画像</button>
          <button type="button" :aria-pressed="showingTickets" @click="show(true)">光影票根</button>
        </div>
        <div class="story-copy" :key="Number(showingTickets)*2+Number(insights)">
          <template v-if="showingTickets">
            <p>看完电影或一整季剧，留一张票根。翻到背面，记下那天和谁一起看，还有哪句台词一直记到今天。</p>
            <a class="zp-link" :href="withBase('/docs/media/ticket-album')">了解光影票根</a>
          </template>
          <template v-else-if="insights">
            <p>深夜放映员，还是周末影院常客？看看自己的观影习惯，再按「深夜放映厅」「久别重逢」翻看这一年的片单。</p>
            <a class="zp-link" :href="withBase('/docs/media/history/viewing-recap')">观影画像 · 新版预览</a>
          </template>
          <template v-else>
            <p>从年初的第一部电影，到隔了 67 天又接着看的剧。按月或按年，播放属于你的观影回顾。</p>
            <a class="zp-link" :href="withBase('/docs/media/history/viewing-recap')">观看回顾 · 新版预览</a>
          </template>
        </div>
      </div>
      <div class="visual">
        <div class="recap-side" ref="recap" :inert="showingTickets || insights" :style="{ visibility: insights ? 'hidden' : undefined }"><RecapPreview /></div>
        <RecapInsights v-if="insights" />
        <div class="album-side" ref="album" :inert="!showingTickets"><TicketPreview ref="tickets" /></div>
      </div>
    </div>
    <span id="ticket-album" aria-hidden="true"></span>
  </section>
</template>

<style scoped>
.memory {
  position: relative;
  isolation: isolate;
  --night: #0b1424;
  --surface: #101e34;
  --story-accent: #9accff;
  color: #fafbff;
  background: radial-gradient(ellipse at 76% 60%, #223c5a, transparent 59%), var(--night);
}
.memory::before {
  content: ''; position: absolute; inset: 0; z-index: -1;
  background: radial-gradient(ellipse at 70% 52%, #6d402f, #211b25 58%, #121622);
  opacity: 0; transition: opacity .85s;
}
.keepsake { --story-accent: #ffd2a3; --night: #482e29; }
.keepsake::before { opacity: 1; }
.spread { display: grid; grid-template-columns: 37% 57%; align-items: center; justify-content: space-between; padding-block: clamp(75px, 8vw, 140px); }
.memory .zp-label, .memory .zp-link { color: var(--story-accent); }
.memory .zp-link:hover { color: white; }
.memory .story-copy p { color: #c6d0e1; min-height: 5.55em; font-size: clamp(15px,1.18vw,18px); }
.keepsake .story-copy p { color: #eee1d8; }
.tabs { display: flex; gap: clamp(12px,2vw,26px); margin-block: 28px 18px; border-bottom: 1px solid #ffffff2b; }
.tabs button { min-height: 46px; position: relative; color: #bdc7d6; font-size: 15px; }
.tabs button[aria-pressed=true], .tabs button:hover { color: white; }
.tabs button[aria-pressed=true]::after { content: ''; height: 2px; position: absolute; inset: auto 0 -1px; background: var(--story-accent); }
.visual { position: relative; width: 100%; aspect-ratio: 1.32; }
.recap-side, .album-side { position: absolute; inset: 0; transition: opacity .42s; }
.recap-side { border-radius: 15px; box-shadow: 0 24px 90px -20px #0008, 0 0 0 1px #ffffff25; }
.album-side { display: grid; align-items: center; opacity: 0; pointer-events: none; }
.keepsake .album-side { opacity: 1; pointer-events: auto; }
.keepsake .recap-side { opacity: 0; pointer-events: none; }
#ticket-album { position: absolute; top: 0; scroll-margin-top: 64px; }
@media(prefers-reduced-motion: no-preference) {
  .story-copy { animation: lift .48s both; }
  .keepsake :deep(.wall button) { animation: lift .55s calc(.45s + var(--order) * .09s) backwards; }
  .keepsake :deep(.seal) { animation: stamp .45s .63s backwards; }
  @keyframes lift { from { opacity: 0; transform: translateY(16px); } }
  @keyframes stamp { from { opacity: 0; transform: rotate(-24deg) scale(1.7); } }
}
@media (min-width: 901px) and (min-height: 620px) and (prefers-reduced-motion: no-preference) {
  .memory { min-height: calc(195svh - 64px); }
  .spread { position: sticky; top: 64px; height: calc(100svh - 64px); padding: 0; }
  .visual { max-width: calc((100svh - 162px) * 1.32); justify-self: center; }
  #ticket-album { top: 80svh; }
}
@media(max-width: 900px) {
  .spread { display: flex; flex-direction: column; gap: 38px; padding-block: 66px; }
  .copy { width: min(100%,610px); }
  .visual { max-width: 610px; }
  .tabs { margin: 14px 0; }
  .memory .story-copy p { min-height: 3.7em; }
  .story-copy .zp-link { margin-top: 12px; }
}
@media(max-width: 500px) {
  .visual { aspect-ratio: 1.18; }
  .memory .story-copy p { min-height: 5.25em; }
}
</style>
