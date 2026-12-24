<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'
import PlaybackDemo from './PlaybackDemo.vue'
import { syncExamples } from './syncExamples'

const diagram = ref<HTMLElement>()
const visible = ref(false)
const paused = ref(false)
let observer: IntersectionObserver | undefined

onMounted(() => {
  if (!('IntersectionObserver' in window)) {
    visible.value = true
    return
  }
  observer = new IntersectionObserver(([entry]) => {
    visible.value = entry.isIntersecting
  })
  observer.observe(diagram.value!)
})
onUnmounted(() => observer?.disconnect())
</script>

<template>
  <div ref="diagram" class="zp-pair" :class="{ moving: visible && !paused }">
    <div class="stage">
      <svg class="routes wide" viewBox="0 0 100 30" aria-hidden="true">
        <path d="M34 13Q54.5 -1 75 13"/>
        <path d="M75 17Q54.5 31 34 17"/>
      </svg>
      <svg class="routes narrow" viewBox="0 0 100 74" aria-hidden="true">
        <path d="M19 32Q8 63 54 62"/>
        <path d="M81 48Q95 15 59 15"/>
      </svg>
      <div class="zp-monitor"><div class="zp-film"><PlaybackDemo device="desktop" /></div></div>
      <div class="zp-phone"><div class="zp-film"><PlaybackDemo device="phone" /></div></div>
      <div v-for="(item, index) in syncExamples" :key="item.label" class="transfer"
        :class="{ returning: index % 2, still: index < 2 }" :style="{ '--index': index }" aria-hidden="true">
        <img :src="item.image" alt="">
        <div><b>{{ item.label }}</b><small>{{ item.sample }}</small></div>
        <svg viewBox="0 0 24 24" class="zp-icon"><path :d="item.icon" /></svg>
      </div>
      <button type="button" class="motion" :aria-label="paused ? '继续同步动画' : '暂停同步动画'"
        @click="paused = !paused">
        <svg viewBox="0 0 24 24" class="zp-icon" aria-hidden="true">
          <path v-if="paused" fill="currentColor" d="M6 4 20 12 6 20Z"/>
          <g v-else>
            <path class="arrows" d="M4 10a8 8 0 0 1 13.5-3.7L20 9m0-5v5h-5M20 14a8 8 0 0 1-13.5 3.7L4 15m0 5v-5h5"/>
            <path class="pause" d="M8 5v14M16 5v14" stroke-width="3"/>
          </g>
        </svg>
      </button>
    </div>
  </div>
</template>

<style scoped>
.zp-pair {
  width: 100%;
  position: relative;
  container-type: inline-size;
}
.stage {
  position: relative;
  width: 100%;
  aspect-ratio: 100 / 30;
  isolation: isolate;
  background: radial-gradient(ellipse closest-side at 55% 50%, var(--halo), transparent);
}
.routes {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  fill: none;
  stroke: var(--vp-c-brand-1);
  stroke-width: .16;
  stroke-dasharray: .28 .54;
  stroke-linecap: round;
  opacity: .48;
}
.narrow { display: none; }
.zp-monitor, .zp-phone {
  position: absolute;
  aspect-ratio: 16 / 9;
  background: #161c26;
  box-shadow: 0 0 0 1px #091425, inset 0 0 0 2px #687386, 0 1.3cqw 2.4cqw -.75cqw #0b27464d;
}
.zp-monitor {
  width: 38%;
  top: 4.3cqw;
  left: 1.6%;
  border-radius: 2.6% / 4.6%;
}
.zp-monitor::after {
  content: '';
  position: absolute;
  inset: 99% -4% -3%;
  background: linear-gradient(#dde3ec, #8994a5);
  border-radius: 1% 1% 4% 4% / 15% 15% 80% 80%;
}
.zp-phone {
  width: 28%;
  top: 7.125cqw;
  right: .4%;
  border-radius: 9% / 16%;
}
.zp-film {
  position: absolute;
  inset: 3.5% 2%;
  border-radius: 1.3% / 2.3%;
  overflow: hidden;
}
.zp-phone .zp-film {
  inset: 6% 3.5%;
  border-radius: 7% / 13%;
}
.motion {
  display: grid;
  place-items: center;
  position: absolute;
  top: 50%;
  left: 54.5%;
  translate: -50% -50%;
  width: max(3.7cqw, 36px);
  aspect-ratio: 1;
  border-radius: 50%;
  background: #1765dc;
  color: white;
  box-shadow: 0 .5cqw 1.6cqw #1867e038;
}
.motion svg { width: 56%; height: auto; }
.motion .pause, .motion:is(:hover, :focus-visible) .arrows { display: none; }
.motion:is(:hover, :focus-visible) .pause { display: block; }

/* 两条线路各有三张卡。每张走完一程就隐去，在原设备等待下一轮。 */
.transfer {
  --start: 34cqw, 13cqw;
  --quarter: 44.25cqw, 7.75cqw;
  --mid: 54.5cqw, 6cqw;
  --last: 64.75cqw, 7.75cqw;
  --end: 75cqw, 13cqw;
  position: absolute;
  inset: 0 auto auto 0;
  translate: -50% -50%;
  opacity: 0;
  display: flex;
  align-items: center;
  width: 17.2cqw;
  padding: .7cqw;
  gap: .85cqw;
  border-radius: 1.1cqw;
  border: 1px solid var(--line);
  background: var(--vp-c-bg);
  color: var(--ink);
  box-shadow: 0 .6cqw 1.75cqw -.3cqw #11376330;
  text-align: left;
  line-height: 1.4;
  font-size: 1.28cqw;
  white-space: nowrap;
  pointer-events: none;
  animation: transmit 12s linear calc(-1.3s - var(--index) * 2s) infinite paused;
}
.returning {
  --start: 75cqw, 17cqw;
  --quarter: 64.75cqw, 22.25cqw;
  --mid: 54.5cqw, 24cqw;
  --last: 44.25cqw, 22.25cqw;
  --end: 34cqw, 17cqw;
}
.transfer img { width: 3.5cqw; height: 4.3cqw; object-fit: cover; border-radius: .55cqw; }
.transfer small { display: block; color: var(--muted); font-size: 1cqw; margin-top: .2cqw; }
.transfer svg { margin: 0 .2cqw 0 auto; width: 1.7cqw; height: auto; color: var(--vp-c-brand-1); }
.moving .transfer, .moving .routes path { animation-play-state: running; }
.routes path { animation: flow 1.6s linear infinite paused; }

@keyframes transmit {
  0% { transform: translate(var(--start)) scale(.28); opacity: 0; }
  6% { transform: translate(var(--quarter)) scale(.88); opacity: 1; }
  18% { transform: translate(var(--mid)) scale(1); opacity: 1; }
  30% { transform: translate(var(--last)) scale(.88); opacity: 1; }
  36%, 100% { transform: translate(var(--end)) scale(.28); opacity: 0; }
}
@keyframes flow { to { stroke-dashoffset: -4.1; } }

@container (max-width: 800px) {
  .stage { aspect-ratio: 100 / 74; }
  .wide { display: none; }
  .narrow { display: block; stroke-width: .32; stroke-dasharray: .6 1.04; }
  .zp-monitor { top: 1cqw; left: 3%; width: 60%; }
  .zp-phone { top: 46.5cqw; width: 48%; }
  .motion { top: 55.5%; left: 45%; width: max(7.5cqw, 28px); }
  .transfer {
    --start: 19cqw, 32cqw;
    --quarter: 17.1cqw, 45.5cqw;
    --mid: 22.25cqw, 55cqw;
    --last: 34.6cqw, 60.5cqw;
    --end: 54cqw, 62cqw;
    width: 29cqw;
    padding: 1.2cqw;
    gap: 1.5cqw;
    border-radius: 2cqw;
    font-size: 2.35cqw;
  }
  .returning {
    --start: 81cqw, 48cqw;
    --quarter: 84.9cqw, 33.56cqw;
    --mid: 82.5cqw, 23.25cqw;
    --last: 73.9cqw, 17.06cqw;
    --end: 59cqw, 15cqw;
  }
  .transfer img { width: 6.3cqw; height: 8cqw; border-radius: 1cqw; }
  .transfer small { font-size: 1.8cqw; }
  .transfer svg { width: 2.8cqw; }
}
@container (max-width: 520px) {
  .transfer { padding: 2cqw; font-size: 3.85cqw; }
  .transfer img, .transfer small { display: none; }
  .transfer svg { width: 4.75cqw; }
}
@media (prefers-reduced-motion: reduce) {
  .motion { display: none; }
  .transfer, .routes path { animation: none; }
  .transfer.still { opacity: 1; transform: translate(var(--mid)); }
}
</style>
