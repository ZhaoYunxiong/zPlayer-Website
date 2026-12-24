<script setup lang="ts">
import { computed, ref } from 'vue'
import mountain from '../../assets/welcome/Mountain-full.webp'
import summer from '../../assets/welcome/summer-meeting.webp'
import coast from '../../assets/welcome/Coast-full.webp'
import sea from '../../assets/welcome/Ocean-backdrop.webp'

const tickets = [
  { title: '山巅之上', image: mountain, date: '01.03', time: '20:00', place: '客厅', stamp: '初次观影', note: '山脚下的帐篷亮起来时，\n我们约好了春天一起出发。' },
  { title: '深蓝之境', image: sea, date: '06.12', time: '21:10', place: '书房', stamp: '看完一季', note: '看完最后一集，\n终于决定去海边过夏天。' },
  { title: '夏夜来信', image: summer, date: '08.16', time: '20:30', place: '客厅', stamp: '初次观影', note: '散场的时候雨停了，\n刚好听见窗外的蝉鸣。' },
  { title: '日落海岸', image: coast, date: '12.20', time: '20:00', place: '卧室', stamp: '重温', note: '第二次看到这片海，\n才注意到远处回家的船。' }
]
function image(url: string) {
  return `linear-gradient(#10254066, transparent 35%, #091424ed), url("${url}")`
}
const selected = ref(0)
const ticket = computed(() => tickets[selected.value])
const flipped = ref(false)
function choose(index: number) {
  flipped.value = false
  selected.value = index
}
defineExpose({ choose })
</script>

<template>
  <div class="album">
  <button type="button" class="ticket" :class="{ flipped }" :aria-pressed="flipped"
    aria-label="翻转光影票根示例" @click="flipped = !flipped">
    <span class="paper" :key="selected">
      <span class="face front" :aria-hidden="flipped">
        <span class="print" :class="{ peak: selected === 0 }" :style="{ backgroundImage: image(ticket.image) }">
          <span>zPlayer　/　光影票根</span>
          <strong>{{ ticket.title }}</strong>
          <span>2026.{{ ticket.date }}　·　{{ ticket.time }}　·　{{ ticket.place }}</span>
        </span>
        <span class="stub"><span>NO. {{ ticket.date.replace(".", "") }}</span><span class="seal">{{ ticket.stamp }}</span><span class="code"></span></span>
      </span>
      <span class="face back" :aria-hidden="!flipped">
        <span>我的观后感　/　{{ ticket.title }}</span>
        <strong>{{ ticket.note }}</strong>
        <span>和家人一起　 ·　 ★★★★★</span>
      </span>
    </span>
    <span class="flip-hint">
      <svg viewBox="0 0 24 24" class="zp-icon" aria-hidden="true"><path d="M20 10a8 8 0 1 0-2 8M20 4v6h-6"/></svg>
      {{ flipped ? '翻回票面' : '翻到背面' }}
    </span>
  </button>
  <div class="wall" role="group" aria-label="票根墙示例">
    <button v-for="(item,i) in tickets" :key="item.title" type="button" :aria-label="'查看票根 ' + item.title"
      :aria-pressed="i === selected" @click="choose(i)" :style="{ '--order': i }">
      <span :class="{ peak: i === 0 }" :style="{ backgroundImage: image(item.image) }">{{ item.title }}</span>
      <small>{{ item.date }}</small>
    </button>
  </div>
</div>
</template>

<style scoped>
.ticket {
  display: block;
  width: 100%;
  container-type: inline-size;
  perspective: 1300px;
  text-align: left;
}
.paper {
  display: block;
  position: relative;
  aspect-ratio: 2.22;
  margin: 4% 3% 0;
  perspective: 1300px;
  font-size: max(9px,2.45cqw);
  line-height: 1.3;
  font-weight: 600;
  letter-spacing: .04em;
}
.ticket:not(.flipped):hover .front { transform: translateY(-5px) rotate(-2deg); }
.ticket.flipped .front { transform: rotate(2deg) rotateY(180deg); }
.ticket.flipped .back { transform: rotate(2deg) rotateY(0); }
.face {
  position: absolute;
  inset: 0;
  color: #142642;
  background: #fff6e1;
  border-radius: 2cqw;
  box-shadow: 0 2px 2px #3a210f26, 0 22px 42px -12px #412a1740;
  backface-visibility: hidden;
  transition: transform .75s cubic-bezier(.22,.75,.26,1);
}
.front {
  display: grid;
  grid-template-columns: 74% 26%;
  transform: rotate(-4deg) rotateY(0);
  mask: radial-gradient(circle at 74% 0%, transparent 1.95cqw, black 2.1cqw),
        radial-gradient(circle at 74% 100%, transparent 1.95cqw, black 2.1cqw);
  mask-composite: intersect;
}
.print, .back { display: flex; flex-direction: column; padding: 4.5cqw; }
.print {
  color: white;
  border-radius: 2cqw 0 0 2cqw;
  background-position: center 33%;
  background-size: cover;
}
.print strong { margin: auto 0 2cqw; font-size: 6.4cqw; letter-spacing: .05em; }
.stub {
  position: relative;
  border-left: 2px dashed #bda98b;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-evenly;
  font-family: Consolas, monospace;
}
.seal {
  display: grid;
  place-items: center;
  width: 16cqw;
  height: 16cqw;
  border: .75cqw double;
  border-radius: 50%;
  transform: rotate(-12deg);
  color: #bf4a33;
  font-size: 3cqw;
}
.code { width: 70%; height: 5cqw; background: repeating-linear-gradient(90deg, #15233d 0 1px, transparent 1px 3px, #15233d 3px 6px, transparent 6px 8px, #15233d 8px 10px, transparent 10px 12px); }
.back { transform: rotate(-4deg) rotateY(-180deg); justify-content: space-between; }
.back strong { font-size: 4.5cqw; line-height: 1.5; white-space: pre-line; }
.back span:last-child { color: #974326; }
.flip-hint {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 7px;
  color: #dde6f7;
  font-size: 14px;
  margin-top: 7%;
}
.flip-hint svg { width: 16px; }
.album { container-type: inline-size; }
.wall { display: grid; grid-template-columns: repeat(4, minmax(0,1fr)); gap: 2cqw; margin: 5cqw 1cqw 1cqw; }
.wall button {
  display: flex;
  font-size: max(10px, 1.92cqw);
  color: #142642;
  background: #fff6e1;
  overflow: hidden;
  border-radius: 1cqw;
  aspect-ratio: 1.85;
  line-height: 1.35;
  transition: transform .3s;
}
.wall button:hover { transform: translateY(-4px); }
.wall button[aria-pressed=true] { outline: 2px solid #ffd4a0; outline-offset: 3px; }
.wall span { display: flex; flex: 1; color: white; align-items: end; padding: 0 0 1cqw 1cqw; background-size: cover; background-position: center 30%; }
.wall small { writing-mode: vertical-rl; align-self: center; padding: .4cqw; font-family: monospace; }
.print.peak, .wall .peak { background-position: center 80%; }
@media(prefers-reduced-motion: no-preference) {
  .paper { animation: develop .45s backwards; }
  @keyframes develop { from { opacity: .2; } to { opacity: 1; } }
}
</style>
