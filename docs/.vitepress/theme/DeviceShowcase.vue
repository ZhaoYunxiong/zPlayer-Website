<script setup lang="ts">
import { withBase } from 'vitepress'
import desktop from '../../assets/screenshots/home.webp'
import tablet from '../../assets/screenshots/history-recap-player.webp'
import phone from '../../assets/welcome/recap-compact.webp'

const platforms = [
  { name: 'Windows', id: 'windows' },
  { name: 'Android', id: 'android' },
  { name: 'iPhone 和 iPad', id: 'ios' }
]
</script>

<template>
  <section class="zp-devices" id="devices">
    <div class="zp-width">
      <p class="zp-label">多端体验 · 界面预览</p>
      <h2>一座私人影院，<span>随处入座。</span></h2>
      <p>在电脑上整理收藏，拿起手机或平板，挑一部喜欢的电影。</p>
      <div class="devices" role="group" aria-label="桌面媒体库与新版回顾的多尺寸界面预览">
        <div class="monitor">
          <div class="display"><img :src="desktop" width="1727" height="1258" alt="Windows 版媒体库首页" loading="lazy"></div>
          <span></span>
        </div>
        <div class="tablet display">
          <img :src="tablet" width="1150" height="715" alt="横屏沉浸回顾界面预览" loading="lazy">
        </div>
        <div class="phone display">
          <img :src="phone" width="362" height="739" alt="新版年度回顾窄屏布局预览" loading="lazy">
        </div>
      </div>
      <nav aria-label="分平台安装指南">
        <a v-for="device in platforms" :key="device.id"
           :href="withBase('/docs/getting-started/install#' + device.id)">
          {{ device.name }}
          <svg class="zp-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M7 7h10v10"/></svg>
        </a>
      </nav>
    </div>
  </section>
</template>

<style scoped>
.zp-devices {
  position: relative;
  padding: clamp(72px,8vw,132px) 0 44px;
  text-align: center;
  background: radial-gradient(ellipse 70% 43% at 50% 60%, var(--halo), transparent), linear-gradient(color-mix(in srgb, var(--halo) 30%, transparent), transparent 220px);
}
.zp-label { justify-content: center; }
.zp-label::before { display: none; }
.zp-devices p { text-wrap: balance; }
.devices {
  position: relative;
  isolation: isolate;
  perspective: 1400px;
  width: min(100%,1060px);
  aspect-ratio: 100/54;
  margin: clamp(34px,5vw,70px) auto clamp(32px,4vw,54px);
  container-type: inline-size;
  pointer-events: none;
}
.devices::before {
  content: ''; position: absolute; inset: 85% -6% -6%; z-index: -1;
  background: radial-gradient(ellipse closest-side, #0d234c4d, transparent);
}
.display {
  border-radius: 1.6cqw;
  background: #0a0d12;
  padding: 1cqw;
  box-shadow: inset 0 0 0 .11cqw #14161b, inset 0 0 0 .25cqw #7d899a, inset 0 .32cqw .12cqw #e5e9ef, 0 2.4cqw 5cqw -2.5cqw #0a1c3c88;
}
.display img { display: block; width: 100%; height: 100%; object-fit: cover; border-radius: .72cqw; }
.monitor, .phone, .tablet { position: absolute; }
.monitor { top: 0; left: 11%; width: 66%; }
.monitor .display { aspect-ratio: 1.52; }
.monitor img { object-position: top; }
.monitor span {
  position: absolute; inset: 99% 40% auto; height: 7.2cqw; z-index: -1;
  background: linear-gradient(180deg,#515862,#b5bcc5 72%,#fafafa 96%,#aaa);
  clip-path: polygon(14% 0,86% 0,94% 92%,100% 100%,0 100%,6% 92%);
}
.monitor::after {
  content: ''; position: absolute; inset: 115% 33% auto; height: .95cqw;
  background: linear-gradient(#fafbfe,#8d98a1); border-radius: 1cqw; box-shadow: 0 .5cqw .7cqw #15203955;
}
.tablet { width: 43%; bottom: 2%; right: 1.5%; aspect-ratio: 1.54; transform: rotateY(-7deg); border-radius: 2cqw; padding: 1.15cqw; }
.tablet img { border-radius: 1cqw; }
.phone { width: 15.5%; bottom: .6%; left: 3%; aspect-ratio: .475; padding: .64cqw; border-radius: 2.5cqw; transform: rotateY(7deg); }
.phone img { background: #f7f8fa; border-radius: 1.97cqw; padding-top: 2cqw; object-position: center top; }
.phone::after { content: ''; position: absolute; left: 36%; top: 1.15cqw; width: 28%; height: 1.1cqw; border-radius: 1cqw; background: #12151c; }
nav { display: flex; justify-content: center; gap: clamp(16px,4vw,64px); }
nav a { display: inline-flex; align-items: center; gap: .35em; color: var(--vp-c-brand-1); font-weight: 600; padding-block: 10px; font-size: clamp(13px,1.4vw,18px); }
nav svg { width: 1em; height: 1em; transition: transform .3s; }
nav a:hover svg { transform: translate(2px,-2px); }
@media (max-width: 760px) {
  h2 span { display: block; }
  .devices { width: 109%; margin-inline: -4.5%; }
  .zp-devices { padding-bottom: 12px; }
}
@media(prefers-reduced-motion: no-preference) {
  .zp-seen .monitor { animation: float-in 1s cubic-bezier(.15,.75,.2,1) backwards; }
  .zp-seen .tablet { animation: float-in 1s .16s cubic-bezier(.15,.75,.2,1) backwards; }
  .zp-seen .phone { animation: float-in 1s .27s cubic-bezier(.15,.75,.2,1) backwards; }
  @keyframes float-in { from { opacity: 0; translate: 0 14%; scale: .95; } }
}
@supports (animation-timeline: view()) {
  @media (min-width: 901px) and (prefers-reduced-motion: no-preference) {
    .zp-seen .devices { view-timeline-name: --devices; }
    .zp-seen .phone, .zp-seen .tablet, .zp-seen .monitor {
      animation: depth linear both;
      animation-timeline: --devices;
      animation-range: entry 0% exit 98%;
    }
    .monitor { --travel: -3%; }
    .tablet { --travel: 9%; }
    .phone { --travel: 15%; }
    @keyframes depth {
      0% { opacity: 0; translate: 0 var(--travel); }
      27% { opacity: 1; }
      100% { translate: 0 calc(-1 * var(--travel)); }
    }
  }
}
</style>
