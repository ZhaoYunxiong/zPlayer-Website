<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue'
import mountain from '../../assets/welcome/Mountain-full.webp'
import ocean from '../../assets/welcome/Ocean-backdrop.webp'
import reef from '../../assets/welcome/Ocean1.jpg'
import coast from '../../assets/welcome/Coast-full.webp'

// 与文档中客户端渲染图共用一组示例。观看时间和作品均为演示数据。
const moments = [
  { id: 'peak', image: mountain, title: '山巅之上', date: '1月3日', event: '本年第一次观看',
    lines: ['2026-01-03 · 20:00'], visits: ['01-03 · 20:00'] },
  { id: 'ocean', image: ocean, title: '深蓝之境', date: '4月21日', event: '隔了 67 天，接着看',
    lines: ['2026-02-13 → 2026-04-21', '已看 1 → 2 集'], visits: ['04-21 · 20:00', '02-13 · 20:00'] },
  { id: 'reef', image: reef, title: '珊瑚家园', date: '9月18日', event: '重看了 1 次',
    lines: ['2026-09-18'], visits: ['09-18 · 20:00', '07-25 · 20:00'] },
  { id: 'coast', image: coast, title: '日落海岸', date: '12月20日', event: '本年最近一次观看',
    lines: ['2026-12-20 · 20:00'], visits: ['12-20 · 20:00'] }
]
const stats = '8 部作品　·　12.5 小时　·　10 个观影日'
const cover = ref(0)
const modal = ref<HTMLDialogElement>()
const mode = ref<'film' | 'detail' | null>(null)
const scene = ref(0)
const paused = ref(false)
const finished = ref(false)
const current = computed(() => moments[scene.value - 1])
const artwork = computed(() => current.value ?? moments[cover.value])
const toggleLabel = computed(() => finished.value ? '重新播放回顾' : paused.value ? '继续播放' : '暂停')
let touch: Touch | undefined

function changeCover(direction: number) {
  cover.value = (cover.value + direction + moments.length) % moments.length
}

function jump(index: number) {
  if (index < 0 || index > moments.length) return
  if (finished.value) paused.value = false
  scene.value = index
  finished.value = false
}

function openPreview(detailIndex?: number) {
  mode.value = detailIndex === undefined ? 'film' : 'detail'
  jump(detailIndex === undefined ? 0 : detailIndex + 1)
  paused.value = false
  modal.value?.showModal()
}

function advance() {
  if (scene.value < moments.length) jump(scene.value + 1)
  else finished.value = true
}

function toggle() {
  if (finished.value) jump(0)
  else paused.value = !paused.value
}

function onKey(event: KeyboardEvent) {
  if (mode.value !== 'film') return
  if (event.key === 'ArrowRight') jump(scene.value + 1)
  else if (event.key === 'ArrowLeft') jump(scene.value - 1)
  else if (event.code === 'Space') toggle()
  else return
  event.preventDefault()
}

function swipe(event: TouchEvent) {
  if (!touch || mode.value !== 'film') return
  const dx = event.changedTouches[0].clientX - touch.clientX
  const dy = event.changedTouches[0].clientY - touch.clientY
  touch = undefined
  if (Math.abs(dx) > Math.max(55, Math.abs(dy) * 1.5)) jump(scene.value - Math.sign(dx))
}

function pauseOnBlur() {
  if (mode.value === 'film') paused.value = true
}
onMounted(() => window.addEventListener('blur', pauseOnBlur))
onUnmounted(() => window.removeEventListener('blur', pauseOnBlur))
</script>

<template>
  <div class="recap" :class="{ feature: $slots.default }" role="group" aria-label="年度观看回顾示例">
    <div class="banner">
      <div class="art" aria-hidden="true">
        <img v-for="(m, i) in moments" :key="m.id" :src="m.image" :class="[m.id, { active: cover === i }]" alt="" loading="lazy">
      </div>
      <slot>
        <div class="edition"><span>2026</span>年度回顾</div>
        <div class="stats">{{ stats }}</div>
      </slot>
      <div class="actions">
        <button class="play" type="button" @click="openPreview()">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3 21 12 6 21Z"/></svg>播放回顾
        </button>
        <span aria-live="polite">{{ moments[cover].title }}</span>
        <button class="round" type="button" aria-label="上一张封面" @click="changeCover(-1)">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m15 5-7 7 7 7" fill="none" stroke="currentColor" stroke-width="2"/></svg>
        </button>
        <button class="round" type="button" aria-label="下一张封面" @click="changeCover(1)">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 5 7 7-7 7" fill="none" stroke="currentColor" stroke-width="2"/></svg>
        </button>
      </div>
    </div>
    <div class="memories">
      <b>观影时刻</b>
      <div class="moments">
        <button v-for="(m, i) in moments" :key="m.id" type="button" :aria-label="m.date + '，' + m.title + '，' + m.event" @click="openPreview(i)">
          <img :src="m.image" :class="m.id" alt="" loading="lazy">
          <time>{{ m.date }}</time>
          <strong>{{ m.title }}</strong>
          <small>{{ m.event }}</small>
        </button>
      </div>
    </div>
    <dialog ref="modal" :class="[mode, { paused }]" aria-label="观看回顾预览" @close="mode = null"
      @keydown="onKey" @click.self="modal?.close()" @touchstart.passive="touch = $event.touches[0]" @touchend.passive="swipe">
      <div v-if="mode" class="screen">
        <div class="art" aria-hidden="true">
          <img v-for="m in moments" :key="m.id" :src="m.image" :class="[m.id, { active: artwork.id === m.id }]" alt="">
        </div>
        <div v-if="mode === 'film'" class="progress">
          <button v-for="n in moments.length + 1" :key="n" :aria-label="'第 ' + n + ' 幕'" :aria-current="scene === n - 1 ? 'step' : undefined"
            type="button" @click="jump(n - 1)">
            <i v-if="scene >= n - 1" :class="{ running: scene === n - 1 }" @animationend.self="advance"></i>
          </button>
        </div>
        <div class="bar">
          <span>2026　观看回顾</span>
          <button class="round" type="button" aria-label="关闭回顾预览" @click="modal?.close()">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5l14 14M19 5 5 19" stroke="currentColor" stroke-width="1.6"/></svg>
          </button>
        </div>
        <div :key="scene" class="caption">
          <span v-if="current">{{ current.event }}</span>
          <strong>{{ current?.title ?? '这一年，看过的故事' }}</strong>
          <template v-if="current">
            <div v-for="line in current.lines" :key="line">{{ line }}</div>
          </template>
          <div v-else>{{ stats }}</div>
        </div>
        <div v-if="mode === 'film'" class="controls">
          <button type="button" class="round" aria-label="上一幕" :disabled="!scene" @click="jump(scene - 1)">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 4h2v16H5zM19 4 7 12l12 8Z"/></svg>
          </button>
          <button type="button" class="round toggle" :aria-label="toggleLabel" @click="toggle">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path v-if="finished" d="M20 10a8 8 0 1 0-1 7M20 4v6h-6" stroke="currentColor" stroke-width="2" fill="none"/>
              <path v-else-if="paused" d="M6 3 21 12 6 21Z"/>
              <path v-else d="M5 4h5v16H5zM14 4h5v16h-5z"/>
            </svg>
          </button>
          <button type="button" class="round" aria-label="下一幕" :disabled="scene === moments.length" @click="jump(scene + 1)">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M17 4h2v16h-2zM5 4l12 8-12 8Z"/></svg>
          </button>
        </div>
      </div>
      <div v-if="mode === 'detail' && current" class="visits">
        <b>观看记录</b>
        <div v-for="visit in current.visits" :key="visit">2026-{{ visit }}<span>1 小时 15 分钟</span></div>
        <button type="button" @click="modal?.close()">关闭</button>
      </div>
    </dialog>
  </div>
</template>

<style scoped>
.recap {
  position: relative;
  container-type: inline-size;
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  background: var(--surface);
  text-align: left;
  border-radius: 14px;
  box-shadow: 0 28px 65px -20px #183d6940, 0 6px 15px -6px #2e526a21;
}
.recap.feature { background: #071122; color: white; box-shadow: none; border-radius: 0; }
.banner, .screen {
  isolation: isolate;
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  color: white;
  background: #071122;
  padding: 5cqw 6cqw;
}
.banner { flex: 1; justify-content: center; }
.feature .banner { padding: clamp(28px, 3.6vw, 58px) 8% 0; justify-content: flex-start; }
.art, .art img, .art::after, .moments img, .moments button::after { position: absolute; inset: 0; width: 100%; height: 100%; }
.art { z-index: -1; overflow: hidden; }
.art img, .moments img { object-fit: cover; }
.art img { opacity: 0; transition: opacity .65s; }
.art img.active { opacity: 1; }
.peak { object-position: center 21%; scale: -1 1; }
.coast { object-position: center 27%; scale: -1 1; }
.art::after, .moments button::after { content: ''; }
.art::after {
  background: linear-gradient(90deg, #081830e8, #0818308c 40%, transparent 90%),
              linear-gradient(transparent 54%, #020d22a6);
}
.feature .banner .peak { object-position: center 14%; }
.feature .banner .art::after {
  background: linear-gradient(180deg, #071122ee, #07112285 37%, transparent 67%, #071122),
              linear-gradient(90deg, #0711228a, transparent 70%);
}
.edition { display: flex; align-items: baseline; font-size: max(12px, 2.8cqw); gap: 2.8cqw; }
.edition span { font: 300 12.5cqw/1 'Segoe UI Light', 'Segoe UI', sans-serif; letter-spacing: -.06em; }
.stats { margin-top: 2cqw; font-size: max(11px, 2.25cqw); }
.actions, .bar, .controls, .progress { display: flex; align-items: center; width: 100%; gap: 1.3cqw; }
.actions { padding-top: 4cqw; font-size: max(12px, 2.3cqw); }
.feature .actions { margin-top: auto; padding-top: 14cqw; font-size: 14px; }
.actions span { margin-left: auto; margin-right: 1cqw; font-size: .9em; text-shadow: 0 1px 5px #000; }
.play, .round {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: 40px;
  background: white;
  height: max(34px, 2.75em);
  padding: 0 1.25em;
  color: #101c32;
  font-weight: 600;
  gap: .5em;
}
.round {
  width: max(34px, 2.6em);
  height: max(34px, 2.6em);
  padding: 0;
  background: #0b193481;
  border: 1px solid #ffffff75;
  color: white;
}
.round:enabled:hover { background: #4a6084cc; }
.play:hover, .round.toggle:hover { background: #d9eaff; }
.round:disabled { opacity: .4; cursor: default; }
svg { width: 1.15em; height: 1.15em; fill: currentColor; }
.memories { padding: 3.4cqw 4cqw 4cqw; font-size: max(13px, 2.6cqw); }
.feature .memories { padding: 4cqw 8% 7%; font-size: 16px; }
.moments { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 1.7cqw; margin-top: 2cqw; }
.moments button {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  position: relative;
  isolation: isolate;
  border-radius: 1.35cqw;
  overflow: hidden;
  padding: 1.6cqw;
  color: #fff;
  text-align: left;
  line-height: 1.45;
  height: 18cqw;
  background: #13223b;
}
.moments img { z-index: -2; transition: transform .4s; }
.moments button:hover img { transform: scale(1.06); }
.moments button::after { z-index: -1; background: linear-gradient(#04132596,transparent 33%,#030c1bf0); }
.moments .peak { object-position: center 80%; scale: none; }
.moments strong { margin-top: auto; font-size: 2.55cqw; }
.moments time, .moments small { font-size: 1.78cqw; white-space: nowrap; }
.feature .moments { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 2.2cqw; }
.feature .moments button { height: 23cqw; padding: 2.3cqw; }
.feature .moments strong { font-size: clamp(15px, 3.4cqw, 20px); }
.feature .moments time, .feature .moments small { font-size: clamp(11px, 2.25cqw, 14px); }
@container (max-width: 520px) {
  .recap:not(.feature) .moments button { height: 16cqw; }
  .recap:not(.feature) .moments time, .recap:not(.feature) .moments small { display: none; }
  .recap:not(.feature) .moments strong { font-size: max(11px, 2.8cqw); }
  .actions span { width: 0; height: 0; overflow: hidden; white-space: nowrap; }
  .recap:not(.feature) .banner { padding-block: 3cqw; }
  .recap:not(.feature) .stats, .recap:not(.feature) .memories { line-height: 1.4; }
  .feature .moments button { height: max(94px, 25cqw); }
}
@media (max-width: 760px) {
  .recap.feature { min-height: min(152vw, 780px); }
  .feature .banner { padding: 32px 7% 0; }
  .feature .memories { padding-inline: 7%; }
  .recap:not(.feature) { border-radius: 9px; }
}

:global(html:has(.recap dialog[open])) { overflow: hidden; }
dialog {
  margin: auto;
  border: 0;
  padding: 0;
  color: var(--vp-c-text-1);
  background: var(--vp-c-bg);
  text-align: left;
  border-radius: 16px;
  max-height: 94dvh;
  width: min(92vw, 490px);
}
dialog::backdrop { background: #030d1ec7; backdrop-filter: blur(7px); }
dialog.film { width: 100vw; height: 100dvh; max-width: none; max-height: none; border-radius: 0; }
.screen { padding: 18px 5%; min-height: 260px; }
.film .screen { height: 100%; padding: max(12px, env(safe-area-inset-top)) 3vw max(4vh, env(safe-area-inset-bottom)); }
.film .art::after { background: linear-gradient(90deg,#071426ed,transparent 86%),linear-gradient(#02081587,transparent 35%,#020815b0); }
.film .peak { object-position: center 15%; }
.bar { justify-content: space-between; font-size: 15px; }
.screen .round { min-width: 44px; min-height: 44px; font-size: 17px; }
.caption { margin: auto 0 0; padding-top: 32px; line-height: 1.6; }
.caption strong { display: block; font-size: 28px; margin-block: 5px; }
.film .caption { margin: auto 5vw; padding: 20px 0; font-size: clamp(16px, 1.6vw, 26px); }
.film .caption strong { font-size: clamp(30px, 5vw, 80px); line-height: 1.25; margin-block: .35em; text-wrap: balance; }
.progress { gap: 6px; }
.progress button { flex: 1; position: relative; height: 30px; }
.progress button::before, .progress i { position: absolute; inset: calc(50% - 1px) 0 auto; height: 3px; background: white; }
.progress button::before { content: ''; opacity: .34; }
.progress i.running { animation: progress 7.5s linear both; transform-origin: left; }
.paused .progress i.running, .paused .screen img.active { animation-play-state: paused; }
@keyframes progress { from { transform: scaleX(0); } }
.controls { justify-content: center; gap: 18px; font-size: 18px; }
.round.toggle { width: 56px; height: 56px; color: #10192b; background: white; }
.visits { padding: 20px 5%; }
.visits div { display: flex; justify-content: space-between; font-size: 14px; margin-top: 12px; }
.visits button { display: block; margin: 20px auto 0; padding: 6px 24px; background: var(--vp-c-bg-soft); border-radius: 8px; }
@media (prefers-reduced-motion: no-preference) {
  .film .art img.active { animation: recede 7.5s ease-in-out both; }
  .film .caption { animation: appear .4s ease-out; }
  .paused.film .art img.active { animation-play-state: paused; }
}
@keyframes recede { from { transform: scale(1.055); } }
@keyframes appear { from { opacity: 0; transform: translateY(8px); } }
@media (max-aspect-ratio: 4/5) {
  .film .caption { margin-bottom: 9vh; }
  .film .art::after { background: linear-gradient(#06122599,transparent 32%,#041122cd 72%,#03091a); }
  .film .ocean { object-position: 76% center; }
}
@media (max-height: 480px) {
  .film .caption { padding: 4px 0; font-size: 14px; }
  .film .caption strong { font-size: 28px; }
  .film .screen { padding-block: 4px; }
}
</style>
