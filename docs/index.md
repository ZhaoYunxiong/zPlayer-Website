---
layout: page
pageClass: zplayer-site
titleTemplate: false
description: zPlayer 是面向 Windows、Android 和 iOS 的媒体库与播放器，支持本地文件、NAS、媒体服务器、在线媒体和局域网设备同步。
---

<script setup>
import { onMounted, onUnmounted, ref } from 'vue'
import QualityCompare from './.vitepress/theme/QualityCompare.vue'
import TrackingStory from './.vitepress/theme/TrackingStory.vue'
import FeatureMosaic from './.vitepress/theme/FeatureMosaic.vue'
import HomeHero from './.vitepress/theme/HomeHero.vue'
import PlaybackDemo from './.vitepress/theme/PlaybackDemo.vue'
import SyncPreview from './.vitepress/theme/SyncPreview.vue'
import { syncExamples } from './.vitepress/theme/syncExamples'
import LibraryTour from './.vitepress/theme/LibraryTour.vue'
import SearchStory from './.vitepress/theme/SearchStory.vue'
import MemoryStory from './.vitepress/theme/MemoryStory.vue'
import DeviceShowcase from './.vitepress/theme/DeviceShowcase.vue'
import './.vitepress/theme/home.css'

const landing = ref(null)
let observer

// 内容默认可读，只在演示首次进入视口时播放动效。
onMounted(() => {
  if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue
      entry.target.classList.add('zp-seen')
      observer.unobserve(entry.target)
    }
  }, { rootMargin: '0px 0px -6% 0px' })
  landing.value.querySelectorAll('.play-demo, .zp-playback, .zp-sync .zp-pair, .zp-devices, .zp-start')
    .forEach(element => observer.observe(element))
})
onUnmounted(() => observer?.disconnect())
</script>

<main ref="landing" class="zp-home">
  <HomeHero />
  <section class="zp-cinema" id="playback">
    <div class="zp-width">
      <p class="zp-label">播放器</p>
      <h2>沉浸在每一帧。</h2>
      <PlaybackDemo />
      <div class="zp-playback">
        <a href="./docs/player/danmaku">
          <svg class="zp-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M2 14h3l3-9 5 14 3-9 2 4h4"/></svg>
          <h3>观影高能曲线</h3>
          <p>弹幕越密集，曲线越高。哪一幕最让人沸腾，一眼就能找到。</p>
        </a>
        <a href="./docs/player/subtitles">
          <svg class="zp-icon" viewBox="0 0 24 24" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="3"/><path d="M6 12h4m4 0h4M6 16h12"/></svg>
          <h3>多轨字幕与翻译</h3>
          <p>原文和译文同屏，听懂对白里的意思，也读出原话的韵味。</p>
        </a>
        <a href="./docs/player/video-quality">
          <svg class="zp-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 3H4v5m11-5h5v5M4 16v5h5m11-5v5h-5M12 7l1.5 3.5L17 12l-3.5 1.5L12 17l-1.5-3.5L7 12l3.5-1.5Z"/></svg>
          <h3>画质增强</h3>
          <p>动画的线条更清晰，快速移动的镜头也更流畅。</p>
        </a>
      </div>
      <a class="zp-link" href="./docs/player/">探索更多播放功能</a>
      <QualityCompare />
    </div>
  </section>
  <LibraryTour />
  <TrackingStory />
  <SearchStory />
  <section class="zp-sync zp-width" id="device-sync">
    <p class="zp-label">设备同步</p>
    <h2>换台设备，<span>一切如常。</span></h2>
    <p>Windows 和 Android 在同一局域网配对，无需账号。六类内容，每台设备都能单独选择。</p>
    <SyncPreview />
    <ul class="zp-sync-types" aria-label="可同步的六类内容">
      <li v-for="item in syncExamples" :key="item.label">
        <svg viewBox="0 0 24 24" class="zp-icon" aria-hidden="true"><path :d="item.icon" /></svg>
        <b>{{ item.label }}</b>
        <small>{{ item.detail }}</small>
      </li>
    </ul>
    <div>
      <a class="zp-link" href="./docs/sync/device-sync">了解设备配对</a>
      <a class="zp-link" href="./docs/sync/device-sync#source-transfer">导入媒体来源</a>
    </div>
  </section>
  <MemoryStory />
  <DeviceShowcase />
  <FeatureMosaic />
  <details class="zp-directory zp-width">
    <summary>探索全部功能与使用指南</summary>
    <nav aria-label="功能文档">
      <div>
        <h3>媒体库</h3>
        <a class="zplayer-home-advantage-title" href="./docs/media/file-services">媒体库管理</a>
        <a class="zplayer-home-advantage-title" href="./docs/media/connections/media-servers">同步媒体服务器</a>
        <a class="zplayer-home-advantage-title" href="./docs/media/online-media">在线媒体</a>
        <a class="zplayer-home-advantage-title" href="./docs/media/home-management">首页管理</a>
        <a class="zplayer-home-advantage-title" href="./docs/media/home/media-detail">媒体详情</a>
        <a class="zplayer-home-advantage-title" href="./docs/media/discovery">发现与追剧日历</a>
      </div>
      <div>
        <h3>播放体验</h3>
        <a class="zplayer-home-advantage-title" href="./docs/player/engine-and-decoder">智能播放引擎</a>
        <a class="zplayer-home-advantage-title" href="./docs/media/home/favorites-and-history#继续观看">快速启动与续播</a>
        <a class="zplayer-home-advantage-title" href="./docs/player/video-quality">画面预设与滤镜</a>
        <a class="zplayer-home-advantage-title" href="./docs/player/audio">音频控制中心</a>
        <a class="zplayer-home-advantage-title" href="./docs/player/subtitles">多字幕系统</a>
        <a class="zplayer-home-advantage-title" href="./docs/player/whisper">AI 实时字幕</a>
      </div>
      <div>
        <h3>智能与回顾</h3>
        <a class="zplayer-home-advantage-title" href="./docs/settings/ai">AI 智能助手</a>
        <a class="zplayer-home-advantage-title" href="./docs/settings/ai#视觉模型与多模态">多模态 AI</a>
        <a class="zplayer-home-advantage-title" href="./docs/player/content-modules">书签与笔记系统</a>
        <a class="zplayer-home-advantage-title" href="./docs/media/history">播放历史</a>
        <a class="zplayer-home-advantage-title" href="./docs/media/history/viewing-recap">观看回顾</a>
        <a class="zplayer-home-advantage-title" href="./docs/media/ticket-album">光影票根</a>
        <a class="zplayer-home-advantage-title" href="./docs/media/home/highlights">精彩片段</a>
      </div>
      <div>
        <h3>设备与工具</h3>
        <a class="zplayer-home-advantage-title" href="./docs/sync/device-sync">设备同步</a>
        <a class="zplayer-home-advantage-title" href="./docs/getting-started/android">Android 版</a>
        <a class="zplayer-home-advantage-title" href="./docs/tools/casting-and-sharing">投屏与 WebDAV 共享</a>
        <a class="zplayer-home-advantage-title" href="./docs/tools/media-toolbox">媒体处理工具箱</a>
        <a class="zplayer-home-advantage-title" href="./docs/media/downloads">下载中心</a>
        <a class="zplayer-home-advantage-title" href="./docs/tools/storage-box">隐私与加密播放</a>
        <a class="zplayer-home-advantage-title" href="./docs/media/online/js-site-generation">AI 生成站点</a>
      </div>
    </nav>
    <a class="zp-link" href="./docs/features">查看完整文档索引</a>
  </details>
  <section id="install" class="zp-start zp-width">
    <img src="/assets/logo.png" alt="" width="68" height="68" loading="lazy" />
    <h2>打开你的私人影院。</h2>
    <p>适用于 Windows、Android、iPhone 和 iPad</p>
    <div>
      <a class="zp-primary" href="./docs/getting-started/install">下载与安装</a>
      <a class="zp-link" href="./docs/">使用文档</a>
    </div>
  </section>
  <div class="zp-contact zp-width">
    <a href="mailto:panda8833657@live.com">panda8833657@live.com</a>
    <a href="https://github.com/ZhaoYunxiong/zPlayer-Support" target="_blank" rel="noopener noreferrer">反馈与支持 ↗</a>
  </div>
</main>
