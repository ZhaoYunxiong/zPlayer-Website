<script setup lang="ts">
import { ref, watch } from 'vue'
import { withBase } from 'vitepress'
import { useStoryScroll } from './useStoryScroll'
import before from '../../assets/welcome/anime-original.webp'
import after from '../../assets/welcome/anime-enhanced.webp'

// 桌面端 libmpv + portable_config/mpv.conf，分别关闭着色器和应用 builtin.shader.anime4k-hq。
// demo-frame.webp 按 2 倍输出后在 (1410, 555) 无损截取 640 × 390，两侧不再单独调整。
const split = ref(50)
const compare = ref<HTMLElement>()
const { visible, reduced } = useStoryScroll(compare)
const manual = ref(false)
let elapsed = 0

// 离屏时保留动画位置。用户接管后，分界线停在选中的位置。
watch([visible, reduced, manual], (_, __, cleanup) => {
  if (!visible.value || reduced.value || manual.value) return

  const start = performance.now() - elapsed
  let frame = requestAnimationFrame(move)
  function move(now: number) {
    elapsed = now - start
    split.value = 50 - 26 * Math.sin(elapsed * 2 * Math.PI / 6400)
    frame = requestAnimationFrame(move)
  }
  cleanup(() => cancelAnimationFrame(frame))
})
</script>

<template>
  <div id="quality" class="quality">
    <div>
      <p class="zp-label">画质增强</p>
      <h2>看清每一笔。</h2>
      <p>放大两倍，依然看得清细细的发丝和眼里的光。</p>
      <a class="zp-link" :href="withBase('/docs/player/video-quality')">了解画质增强</a>
    </div>
    <div ref="compare" class="compare" :style="{ '--split': split + '%' }">
      <img :src="after" loading="lazy" width="640" height="390" alt="画质增强后的动画线条">
      <img :src="before" loading="lazy" width="640" height="390" alt="同一帧的原始画面">
      <span v-show="split > 18">原画面</span><span v-show="split < 82">增强后</span>
      <div class="divider" aria-hidden="true"><i>‹　›</i></div>
      <input type="range" min="0" max="100" v-model.number="split" aria-label="对比画质增强前后的效果"
        :aria-valuetext="'原画面占 ' + Math.round(split) + '%'"
        @pointerdown="manual = true" @focus="manual = true" @input="manual = true">
    </div>
  </div>
</template>

<style scoped>
.quality { display:grid; grid-template-columns: 38% 56%; justify-content:space-between; align-items:center;
  max-width:1080px; margin:clamp(44px,6vw,86px) auto 0; text-align:left; }
.quality .zp-label { justify-content:flex-start; }
.quality h2 { font-size:clamp(32px,3.3vw,48px); }
.quality p:not(.zp-label) { font-size:clamp(15px,1.3vw,18px); text-wrap:pretty; }
.compare { position:relative; overflow:hidden; border-radius:16px; box-shadow:0 16px 52px #0205165e; }
.compare img { width:100%; height:auto; }
.compare img + img { position:absolute; inset:0; clip-path:inset(0 calc(100% - var(--split)) 0 0); }
.compare span { position:absolute; top:14px; left:14px; font-size:12px; padding:3px 9px; background:#17131ba8; border-radius:7px; }
.compare span + span { left:auto; right:14px; }
.divider { position:absolute; inset:0 auto 0 var(--split); width:2px; background:white; box-shadow:0 0 4px #0003; }
.divider i { display:grid; place-items:center; position:absolute; top:50%; transform:translate(-50%,-50%);
  color:#1d202d; width:40px; height:40px; border-radius:50%; background:#fff; font:20px/1 sans-serif; letter-spacing:-1px; box-shadow:0 2px 12px #0002; }
.compare input { position:absolute; inset:0; width:100%; height:100%; margin:0; opacity:0; cursor:ew-resize; }
.compare:focus-within { outline:3px solid #91c2ff; outline-offset:5px; }
@media(max-width:760px) {
  .quality { grid-template-columns:1fr; gap:24px; }
  .compare span { top:8px; left:8px; font-size:11px; }
  .compare span + span { right:8px; }
}
</style>
