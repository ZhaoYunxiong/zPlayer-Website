<script setup lang="ts">
import { ref } from 'vue'
const flipped = ref(false)
</script>

<template>
  <button type="button" class="ticket" :class="{ flipped }" :aria-pressed="flipped"
    aria-label="翻转光影票根示例" @click="flipped = !flipped">
    <span class="paper">
      <span class="face front" :aria-hidden="flipped">
        <span class="print">
          <span>zPlayer　/　光影票根</span>
          <strong>夏夜来信</strong>
          <span>2026.08.16　·　20:30　·　客厅</span>
        </span>
        <span class="stub"><span>NO. 0816</span><span class="seal">初次观影</span><span class="code"></span></span>
      </span>
      <span class="face back" :aria-hidden="!flipped">
        <span>我的观后感　/　夏夜来信</span>
        <strong>片尾的灯亮起来时，<br>刚好听见窗外的蝉鸣。</strong>
        <span>和家人一起　 ·　 ★★★★★</span>
      </span>
    </span>
    <span class="flip-hint">
      <svg viewBox="0 0 24 24" class="zp-icon" aria-hidden="true"><path d="M20 10a8 8 0 1 0-2 8M20 4v6h-6"/></svg>
      {{ flipped ? '翻回票面' : '点击翻看票根示例' }}
    </span>
  </button>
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
  transform-style: preserve-3d;
  transform: rotate(-4deg);
  transition: transform .75s cubic-bezier(.22,.75,.26,1);
  font-size: 2.45cqw;
  line-height: 1.3;
  font-weight: 600;
  letter-spacing: .04em;
}
.ticket:hover .paper { transform: translateY(-5px) rotate(-2deg); }
.ticket.flipped .paper { transform: rotate(2deg) rotateY(180deg); }
.face {
  position: absolute;
  inset: 0;
  color: #142642;
  background: #fff6e1;
  border-radius: 2cqw;
  box-shadow: 0 2px 2px #3a210f26, 0 22px 42px -12px #412a1740;
  backface-visibility: hidden;
}
.front { display: grid; grid-template-columns: 74% 26%; }
.print, .back { display: flex; flex-direction: column; padding: 4.5cqw; }
.print {
  color: white;
  border-radius: 2cqw 0 0 2cqw;
  background: linear-gradient(#14233e55, transparent 32%, #101e38ec 100%), url('./evening.svg') center / cover;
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
.stub::before, .stub::after {
  content: '';
  position: absolute;
  left: -2cqw;
  top: -2cqw;
  width: 4cqw;
  height: 4cqw;
  background: var(--vp-c-bg);
  border-radius: 50%;
}
.stub::after { top: auto; bottom: -2cqw; }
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
.back { transform: rotateY(180deg); justify-content: space-between; }
.back strong { font-size: 4.5cqw; line-height: 1.5; }
.back span:last-child { color: #974326; }
.flip-hint {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 7px;
  color: var(--muted);
  font-size: 14px;
  margin-top: 9%;
}
.flip-hint svg { width: 16px; }
</style>
