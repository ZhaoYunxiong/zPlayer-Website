<script setup lang="ts">
import { ref } from 'vue'
import sea from '../../assets/welcome/Ocean0.jpg'
import hills from '../../assets/welcome/Mountain.webp'
import stars from '../../assets/welcome/Interstellar.jpg'
import beach from '../../assets/welcome/Coast.webp'
import rain from '../../assets/welcome/summer-meeting.webp'
import gravity from '../../assets/welcome/Gravity.jpg'
import { withBase } from 'vitepress'
import { useStoryScroll } from './useStoryScroll'
const host = ref<HTMLElement>()
const { visible, reduced } = useStoryScroll(host)
const artwork = [stars, sea, hills, rain, gravity, beach]
const sources = ['本地硬盘','NAS','WebDAV','Emby','Jellyfin','飞牛影视']
</script>

<template>
  <div ref="host" class="sources zp-width" :class="{ active: visible && !reduced }">
    <h2>散落各处，尽在一处。</h2>
    <div class="diagram">
      <svg viewBox="0 0 800 196" preserveAspectRatio="none" aria-hidden="true">
        <g v-for="i in 2" :key="i" :transform="i===2 ? 'translate(800 0) scale(-1 1)' : ''">
          <path v-for="(y,j) in [26,98,170]" :key="j" :d="'M120 '+y+' C280 '+y+' 240 98 370 98'" />
        </g>
      </svg>
      <div class="streams" aria-hidden="true">
        <img v-for="(src,i) in artwork" :key="src" :src="src" loading="lazy" alt=""
          :style="{ '--y': (i%3 - 1) * 72 + 'px', '--delay': (i%3)*.45 + Math.floor(i/3)*.2 + 's' }">
      </div>
      <span v-for="name in sources" :key="name">{{ name }}</span>
      <img :src="withBase('/assets/logo.png')" alt="zPlayer" width="80" height="80" loading="lazy">
    </div>
  </div>
</template>

<style scoped>
.sources { text-align:center; padding-top:clamp(64px,8vw,124px); }
.diagram { max-width:800px; margin:40px auto 24px; position:relative; display:grid;
  grid-template-columns:30% 1fr 30%; grid-template-rows:repeat(3,52px); gap:20px 0; align-items:center; }
.diagram svg { position:absolute; width:100%; height:100%; inset:0; stroke:var(--line); fill:none; stroke-width:1.6; }
.active path { stroke:var(--vp-c-brand-1); stroke-dasharray:7 10; opacity:.6; animation:flow 2.6s linear 2; }
.active path:nth-child(2) { animation-delay:.15s; }
.active path:nth-child(3) { animation-delay:.3s; }
@keyframes flow { to { stroke-dashoffset:-170; } }
.diagram span { position:relative; grid-column:1; width:min(100%,152px); border:1px solid var(--line); background:var(--vp-c-bg);
  border-radius:13px; padding:12px 0; font-size:clamp(13px,1.4vw,17px); font-weight:550; box-shadow:0 7px 22px #1b40640a; }
.diagram span:nth-of-type(n+4) { grid-column:3; justify-self:end; }
.diagram span:nth-of-type(3n+1) { grid-row:1; }
.diagram span:nth-of-type(3n+2) { grid-row:2; }
.diagram span:nth-of-type(3n) { grid-row:3; }
.streams { position:absolute; inset:0; pointer-events:none; }
.streams img { position:absolute; left:18%; top:50%; opacity:0; width:clamp(20px,4vw,34px);
  aspect-ratio:2/3; object-fit:cover; border-radius:4px; box-shadow:0 4px 10px #0d2a5940; }
.streams img:nth-child(n+4) { left:82%; }
.active .streams img { animation:gather 1.95s var(--delay) 2 both; }
@keyframes gather {
  0% { transform:translate(-50%,calc(-50% + var(--y))) scale(.6); }
  18% { opacity:1; transform:translate(-50%,calc(-50% + var(--y) * .9)); }
  72% { opacity:1; }
  100% { left:50%; transform:translate(-50%,-50%) scale(.5); opacity:0; }
}
.diagram > img { grid-area:2/2; justify-self:center; width:min(56%,100px); position:relative; border-radius:22%; background:var(--vp-c-bg); padding:3%; box-shadow:0 12px 52px var(--halo); }
@media(max-width:760px) {
  .diagram { margin:20px auto 14px; }
  .diagram svg { left:8%; width:84%; }
  .diagram span { padding:8px 0; }
}
</style>
