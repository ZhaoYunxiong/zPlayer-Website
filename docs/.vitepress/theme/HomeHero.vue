<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { withBase } from 'vitepress'
import home from '../../assets/screenshots/home.webp'
import player from '../../assets/screenshots/player.webp'
import RecapPreview from './RecapPreview.vue'
import SyncPreview from './SyncPreview.vue'

const slides = [
  {
    label: '媒体库', glow: '#80bdff',
    icon: 'M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z',
    title: ['从文件夹，', '到私人影院。'],
    copy: ['本地、NAS 和媒体服务器里的影片，', '在一个片库里，随时接着看。'],
    image: home,
    alt: 'zPlayer 首页的媒体推荐、继续观看和媒体库'
  },
  {
    label: '播放器', glow: '#ffbc99',
    icon: 'M4 4h16q2 0 2 2v12q0 2-2 2H4q-2 0-2-2V6q0-2 2-2Z M10 8.5l5.5 3.5-5.5 3.5Z',
    title: ['每一帧，', '都合你心意。'],
    copy: ['调好画面和字幕，沿着高能进度条，', '找到想再看一遍的片段。'],
    image: player,
    alt: 'zPlayer 播放画面与悬浮控制栏'
  },
  {
    label: '设备同步', glow: '#65dfd0',
    icon: 'M12 17H4q-2 0-2-2V5q0-2 2-2h14q2 0 2 2v2 M6 21h6 M9 17v4 M16 10h5q1 0 1 1v9q0 1-1 1h-5q-1 0-1-1v-9q0-1 1-1Z',
    title: ['换台设备，', '片单跟着你。'],
    copy: ['局域网配对，无需账号。', '从收藏到播放进度，六类内容按需同步。'],
    preview: SyncPreview
  },
  {
    label: '观看回顾', glow: '#bda3fa',
    icon: 'M3 10a9 9 0 1 1 2.2 8M3 4v6h6M12 7v5l3 2',
    title: ['这一年，', '看过的故事。'],
    copy: ['年初的第一部电影，隔了 67 天又追的剧。', '按月或按年，播放你的观影回顾。'],
    preview: RecapPreview
  }
]
const selected = ref(0)
const slide = computed(() => slides[selected.value])

const platforms = [
  {
    id: 'windows', name: 'Windows', action: '下载 Windows 版',
    href: 'https://apps.microsoft.com/detail/9n2p3rq5vxxj?hl=zh-CN&gl=CN'
  },
  { id: 'android', name: 'Android', action: '下载 Android 版', href: withBase('/docs/getting-started/install#android') },
  { id: 'ios', name: 'iOS 安装指南', action: '查看 iOS 安装指南', href: withBase('/docs/getting-started/install#ios') }
]
const preferred = ref(platforms[0])
const alternatives = computed(() => platforms.filter(p => p.id !== preferred.value.id))

// 服务端保留三个下载入口，挂载后再按设备调整顺序。iPad 可能使用桌面版 UA。
onMounted(() => {
  const { userAgent, maxTouchPoints } = navigator
  if (/Android/i.test(userAgent)) {
    preferred.value = platforms[1]
  } else if (/iPhone|iPad|iPod/i.test(userAgent) || (/Macintosh/.test(userAgent) && maxTouchPoints > 1)) {
    preferred.value = platforms[2]
  }
})
</script>

<template>
  <section id="overview" class="zp-hero zp-width" aria-label="zPlayer 产品概览">
    <div class="zp-stage" :style="{ '--glow': slide.glow }">
      <div class="zp-lead">
        <div aria-live="polite" aria-atomic="true" class="zp-intro-wrap">
          <Transition name="zp-copy">
            <div :key="slide.label">
              <p class="zp-label">{{ selected === 0 ? '媒体库与播放器' : slide.label }}<template v-if="slide.preview === RecapPreview"> · 新版预览</template></p>
              <h1>{{ slide.title[0] }}<br>{{ slide.title[1] }}</h1>
              <p class="zp-intro">{{ slide.copy[0] }}<br>{{ slide.copy[1] }}</p>
            </div>
          </Transition>
        </div>
        <a class="zp-primary" :href="preferred.href">
          <svg v-if="preferred.id === 'windows'" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
            <path d="M0 0h9.3v9.3H0zM10.7 0H20v9.3h-9.3zM0 10.7h9.3V20H0zM10.7 10.7H20V20h-9.3z"/>
          </svg>
          <svg v-else class="zp-icon" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M12 3v12m-5-5 5 5 5-5M3 16v4h18v-4"/>
          </svg>
          {{ preferred.action }}
        </a>
        <div class="zp-other">
          <a v-for="platform in alternatives" :key="platform.id" :href="platform.href">{{ platform.name }}</a>
        </div>
      </div>
      <div class="zp-visual">
        <Transition name="zp-switch">
          <div :key="selected" class="zp-preview">
            <img v-if="slide.image" :class="{ 'zp-library': selected === 0 }"
              :src="slide.image" :alt="slide.alt" fetchpriority="high">
            <component :is="slide.preview" v-else />
          </div>
        </Transition>
      </div>
    </div>
    <div class="zp-selector" role="group" aria-label="切换产品预览">
      <button v-for="(item, index) in slides" :key="item.label" type="button"
        :aria-pressed="selected === index" @click="selected = index">
        <svg class="zp-icon" viewBox="0 0 24 24" aria-hidden="true"><path :d="item.icon" /></svg>
        {{ item.label }}
      </button>
      <button class="zp-next" type="button" aria-label="下一项预览" @click="selected = (selected + 1) % slides.length">
        0{{ selected + 1 }} / 0{{ slides.length }}
        <svg class="zp-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h16M13 5l7 7-7 7"/></svg>
      </button>
    </div>
  </section>
</template>
